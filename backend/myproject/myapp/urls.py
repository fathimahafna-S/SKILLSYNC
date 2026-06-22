from django.urls import path
from myapp import views

urlpatterns = [
    path('', views.home, name="home"),
    path('items/', views.items, name="items"),
    path('items/<str:item_id>/', views.item_detail, name="item_detail"),
    path('status/', views.mongodb_status, name="mongodb_status"),
]
