from django.shortcuts import render
from django.http import JsonResponse, HttpResponse
from django.views.decorators.csrf import csrf_exempt
import json
from pymongo import MongoClient
from bson.objectid import ObjectId
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parent.parent

MONGO_URI = "mongodb://localhost:27017"
MONGO_DB = "mydatabase"
MONGO_COLLECTION = "items"

try:
    client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
    client.admin.command('ping')
    db = client[MONGO_DB]
    collection = db[MONGO_COLLECTION]
    print("✓ Connected to MongoDB successfully")
except Exception as e:
    print(f"✗ MongoDB connection failed: {e}")
    collection = None


def home(request):
    return render(request, 'home.html')


@csrf_exempt
def items(request):
    """GET all items, POST new item"""
    if not collection:
        return JsonResponse({'error': 'MongoDB connection failed'}, status=500)
    
    if request.method == 'GET':
        try:
            items_list = list(collection.find({}, {'_id': 1}))
            # Convert ObjectId to string for JSON serialization
            for item in items_list:
                item['_id'] = str(item['_id'])
            return JsonResponse({'items': items_list, 'count': len(items_list)})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    if request.method == 'POST':
        try:
            data = json.loads(request.body.decode('utf-8'))
            if not isinstance(data, dict):
                raise ValueError('Expected JSON object')
            result = collection.insert_one(data)
            return JsonResponse({
                'status': 'created',
                'item_id': str(result.inserted_id),
                'item': data
            }, status=201)
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    if request.method == 'DELETE':
        try:
            result = collection.delete_many({})
            return JsonResponse({'status': 'deleted', 'count': result.deleted_count})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return HttpResponse(status=405)


@csrf_exempt
def item_detail(request, item_id):
    """GET, UPDATE, DELETE a single item"""
    if not collection:
        return JsonResponse({'error': 'MongoDB connection failed'}, status=500)
    
    try:
        obj_id = ObjectId(item_id)
    except Exception:
        return JsonResponse({'error': 'Invalid item ID'}, status=400)

    if request.method == 'GET':
        try:
            item = collection.find_one({'_id': obj_id})
            if not item:
                return JsonResponse({'error': 'Item not found'}, status=404)
            item['_id'] = str(item['_id'])
            return JsonResponse(item)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    if request.method == 'PUT':
        try:
            data = json.loads(request.body.decode('utf-8'))
            result = collection.update_one({'_id': obj_id}, {'$set': data})
            if result.matched_count == 0:
                return JsonResponse({'error': 'Item not found'}, status=404)
            return JsonResponse({'status': 'updated', 'matched': result.matched_count})
        except json.JSONDecodeError:
            return JsonResponse({'error': 'Invalid JSON'}, status=400)
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    if request.method == 'DELETE':
        try:
            result = collection.delete_one({'_id': obj_id})
            if result.deleted_count == 0:
                return JsonResponse({'error': 'Item not found'}, status=404)
            return JsonResponse({'status': 'deleted', 'count': result.deleted_count})
        except Exception as e:
            return JsonResponse({'error': str(e)}, status=400)

    return HttpResponse(status=405)


@csrf_exempt
def mongodb_status(request):
    """Health check endpoint"""
    try:
        client.admin.command('ping')
        items_count = collection.count_documents({})
        return JsonResponse({
            'status': 'connected',
            'database': MONGO_DB,
            'collection': MONGO_COLLECTION,
            'items_count': items_count,
            'uri': MONGO_URI
        })
    except Exception as e:
        return JsonResponse({'status': 'disconnected', 'error': str(e)}, status=500)
