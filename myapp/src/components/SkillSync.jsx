import { useState, useEffect, useRef } from "react";
import {
  FiMenu as Menu,
  FiX as X,
  FiArrowRight as ArrowRight,
  FiArrowLeft as ArrowLeft,
  FiTarget as Target,
  FiCompass as Compass,
  FiLayers as Layers,
  FiTrendingUp as TrendingUp,
  FiCheckCircle as CheckCircle2,
  FiCircle as Circle,
  FiStar as Sparkles,
  FiMail as Mail,
  FiLock as Lock,
  FiUser as User,
  FiChevronDown as ChevronDown,
  FiRotateCcw as RotateCcw,
  FiGithub as Github,
  FiLinkedin as LinkedIn,
  FiTwitter as Twitter,
  FiCode as Code2,
  FiServer as Server,
  FiTerminal as Terminal,
  FiCoffee as Coffee,
  FiDatabase as Database,
  FiGitBranch as GitBranch,
  FiGrid as LayoutGrid,
  FiBarChart2 as BarChart3,
  FiEdit2 as PenTool,
  FiCloud as Cloud,
  FiCpu as Cpu,
  FiPieChart as PieChart,
  FiMessageCircle as MessageCircle,
  FiUsers as Users,
  FiMapPin as MapPin,
} from "react-icons/fi";
import { BsPalette as Palette } from "react-icons/bs";
import { FiLayout as Puzzle } from "react-icons/fi";
import { TbRocket as Rocket } from "react-icons/tb";
import { TbAtom as Atom } from "react-icons/tb";
import { BiBrain as Brain } from "react-icons/bi";
import { BsTable as Sheet } from "react-icons/bs";
import { GiCrown as Crown } from "react-icons/gi";
const Braces = Code2; // Reuse Code icon for Braces

/* ----------------------------------------------------------------------- */
/* DATA                                                                    */
/* ----------------------------------------------------------------------- */

const SKILL_ICONS = {
  HTML: Code2,
  CSS: Palette,
  JavaScript: Braces,
  React: Atom,
  Django: Server,
  Python: Terminal,
  Java: Coffee,
  SQL: Database,
  Git: GitBranch,
  Github: Github,
  Bootstrap: LayoutGrid,
  "Machine Learning": Brain,
  "Data Analysis": BarChart3,
  "UI Design": PenTool,
  "Cloud Computing": Cloud,
  Linux: Cpu,
  "Power BI": PieChart,
  Excel: Sheet,
  "Communication Skills": MessageCircle,
  "Problem Solving": Puzzle,
  Teamwork: Users,
  Leadership: Crown,
};

const SKILLS = Object.keys(SKILL_ICONS);

const CAREER_CATEGORIES = [
  {
    category: "Technology Careers",
    roles: [
      "Frontend Developer", "Backend Developer", "Full Stack Developer",
      "Python Developer", "Java Developer", "Mobile App Developer",
      "UI/UX Designer", "Data Analyst", "Data Scientist", "AI/ML Engineer",
      "Cybersecurity Analyst", "Cloud Engineer", "DevOps Engineer",
    ],
  },
  {
    category: "Business Careers",
    roles: [
      "Business Analyst", "Project Manager", "Product Manager",
      "Digital Marketing Specialist", "HR Executive",
    ],
  },
  {
    category: "Engineering Careers",
    roles: [
      "Mechanical Engineer", "Civil Engineer", "Electrical Engineer",
      "Electronics Engineer",
    ],
  },
  {
    category: "Creative Careers",
    roles: ["Graphic Designer", "Content Writer", "Video Editor"],
  },
];

const ROLE_REQUIREMENTS = {
  "Frontend Developer": ["HTML", "CSS", "JavaScript", "React", "Bootstrap", "Git", "GitHub"],
  "Backend Developer": ["Python", "Java", "SQL", "Django", "Git", "GitHub", "Linux"],
  "Full Stack Developer": ["HTML", "CSS", "JavaScript", "React", "Django", "SQL", "Git", "GitHub"],
  "Python Developer": ["Python", "Django", "SQL", "Git", "GitHub", "Linux"],
  "Java Developer": ["Java", "SQL", "Git", "GitHub", "Linux", "Problem Solving"],
  "Mobile App Developer": ["JavaScript", "React", "Git", "GitHub", "UI Design", "Problem Solving"],
  "UI/UX Designer": [ "UI Design", "HTML", "CSS", "Communication Skills", "Problem Solving"],
  "Data Analyst": ["Excel", "SQL", "Power BI", "Data Analysis", "Python", "Communication Skills"],
  "Data Scientist": ["Python", "Machine Learning", "Data Analysis", "SQL", "Power BI", "Problem Solving"],
  "AI/ML Engineer": ["Python", "Machine Learning", "Data Analysis", "SQL", "Git", "GitHub", "Problem Solving"],
  "Cybersecurity Analyst": ["Linux", "SQL", "Python", "Problem Solving", "Communication Skills"],
  "Cloud Engineer": ["Cloud Computing", "Linux", "Python", "Git", "GitHub", "Problem Solving"],
  "DevOps Engineer": ["Linux", "Cloud Computing", "Git", "GitHub", "Python", "Problem Solving"],
  "Business Analyst": ["Excel", "SQL", "Data Analysis", "Power BI", "Communication Skills", "Problem Solving"],
  "Project Manager": ["Communication Skills", "Leadership", "Teamwork", "Problem Solving", "Excel"],
  "Product Manager": ["Communication Skills", "Leadership", "Data Analysis", "Problem Solving", "Teamwork"],
  "Digital Marketing Specialist": ["Communication Skills", "Data Analysis", "Excel", "Power BI", "Teamwork"],
  "HR Executive": ["Communication Skills", "Leadership", "Teamwork", "Problem Solving", "Excel"],
  "Mechanical Engineer": ["Problem Solving", "Teamwork", "Communication Skills", "Excel"],
  "Civil Engineer": ["Problem Solving", "Teamwork", "Communication Skills", "Excel"],
  "Electrical Engineer": ["Problem Solving", "Teamwork", "Communication Skills", "Excel"],
  "Electronics Engineer": ["Problem Solving", "Teamwork", "Communication Skills", "Excel", "Linux"],
  "Graphic Designer": ["UI Design", "Communication Skills", "Problem Solving"],
  "Content Writer": ["Communication Skills", "Problem Solving", "Teamwork"],
  "Video Editor": ["Communication Skills", "Problem Solving", "Teamwork"],
};

const SAMPLE_RESULTS = {
  role: "Full Stack Developer",
  match: 75,
  have: ["HTML", "CSS", "JavaScript", "React", "Git"],
  missing: ["Django", "SQL", "GitHub"],
  learningPath: [
    "Learn Django",
    "Learn SQL",
    "Learn GitHub",
    "Build Full Stack Projects",
    "Create Portfolio Projects",
  ],
};

/* ----------------------------------------------------------------------- */
/* UTILITIES                                                                */
/* ----------------------------------------------------------------------- */

function Reveal({ children, className = "", delay = 0, as = "div" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.15 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const Tag = as;
  return (
    <Tag
      ref={ref}
      className={`ss-reveal ${visible ? "is-visible" : ""} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

function useCountUp(target, duration = 1200, trigger = true) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!trigger) return;
    let raf;
    const start = performance.now();
    const from = 0;
    function tick(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(from + (target - from) * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    }
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration, trigger]);
  return value;
}

/* ----------------------------------------------------------------------- */
/* BRAND MARK                                                               */
/* ----------------------------------------------------------------------- */

function BrandMark({ size = 34 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <defs>
        <linearGradient id="brandGrad" x1="0" y1="0" x2="40" y2="40">
          <stop offset="0" stopColor="#2C74B3" />
          <stop offset="1" stopColor="#0A2647" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#brandGrad)" />
      <circle cx="13" cy="24" r="4" fill="#F5F9FF" />
      <circle cx="27" cy="16" r="4" fill="#F5F9FF" />
      <path
        d="M16 21.5 C18 17, 22 17, 24 18.5"
        stroke="#F5F9FF"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/* ----------------------------------------------------------------------- */
/* NAVBAR                                                                   */
/* ----------------------------------------------------------------------- */

function Navbar({ page, goTo }) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { id: "home", label: "Home" },
    { id: "dashboard", label: "Dashboard" },
    { id: "results", label: "Results" },
  ];

  function handleGo(id) {
    setOpen(false);
    goTo(id);
  }

  return (
    <header className={`ss-nav ${scrolled || page !== "home" ? "ss-nav--solid" : ""}`}>
      <div className="ss-nav__inner">
        <button className="ss-nav__brand" onClick={() => handleGo("home")}>
          <BrandMark />
          <span>SkillSync</span>
        </button>

        <nav className="ss-nav__links">
          {links.map((l) => (
            <button
              key={l.id}
              className={`ss-nav__link ${page === l.id ? "is-active" : ""}`}
              onClick={() => handleGo(l.id)}
            >
              {l.label}
            </button>
          ))}
        </nav>

        <div className="ss-nav__actions">
          <button className="ss-btn ss-btn--ghost ss-btn--sm" onClick={() => handleGo("login")}>
            Log in
          </button>
          <button className="ss-btn ss-btn--primary ss-btn--sm" onClick={() => handleGo("register")}>
            Get started
          </button>
        </div>

        <button className="ss-nav__burger" onClick={() => setOpen((o) => !o)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="ss-nav__mobile">
          {links.map((l) => (
            <button key={l.id} className="ss-nav__mobile-link" onClick={() => handleGo(l.id)}>
              {l.label}
            </button>
          ))}
          <div className="ss-nav__mobile-actions">
            <button className="ss-btn ss-btn--ghost" onClick={() => handleGo("login")}>
              Log in
            </button>
            <button className="ss-btn ss-btn--primary" onClick={() => handleGo("register")}>
              Get started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* ----------------------------------------------------------------------- */
/* HERO ILLUSTRATION (signature "bridge / sync" motif)                     */
/* ----------------------------------------------------------------------- */

function BridgeIllustration() {
  const bridgePath = "M118,196 C190,84 252,84 330,150";
  return (
    <svg viewBox="0 0 460 320" className="ss-bridge-svg" role="img" aria-label="Bridging current skills to a target career">
      <defs>
        <linearGradient id="bridgeLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2C74B3" stopOpacity="0.2" />
          <stop offset="1" stopColor="#2C74B3" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* ground glow */}
      <ellipse cx="230" cy="278" rx="170" ry="18" fill="#2C74B3" opacity="0.08" />

      {/* bridge path */}
      <path d={bridgePath} fill="none" stroke="url(#bridgeLine)" strokeWidth="2.5" strokeDasharray="6 7" className="ss-bridge-path" />

      {/* sync pulses traveling the bridge */}
      {[0, 1, 2].map((i) => (
        <circle key={i} r="4.5" fill="#9FD0F5">
          <animateMotion dur="3.2s" begin={`${i * 1.05}s`} repeatCount="indefinite" path={bridgePath} />
          <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.1;0.85;1" dur="3.2s" begin={`${i * 1.05}s`} repeatCount="indefinite" />
        </circle>
      ))}

      {/* left cluster: current skills */}
      <g className="ss-float-slow">
        <circle cx="100" cy="220" r="40" fill="#144272" opacity="0.5" />
        <circle cx="100" cy="220" r="30" fill="#0A2647" />
        <text x="100" y="225" textAnchor="middle" fill="#F5F9FF" fontSize="11" fontFamily="Space Grotesk, sans-serif" fontWeight="600">
          YOUR
        </text>
        <text x="100" y="237" textAnchor="middle" fill="#9FD0F5" fontSize="9" fontFamily="Inter, sans-serif">
          skills
        </text>
      </g>
      <g className="ss-float-mid">
        <rect x="32" y="148" width="50" height="24" rx="8" fill="#FFFFFF" />
        <text x="57" y="164" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#144272" fontWeight="600">
          HTML
        </text>
      </g>
      <g className="ss-float-fast">
        <rect x="120" y="118" width="48" height="24" rx="8" fill="#FFFFFF" />
        <text x="144" y="134" textAnchor="middle" fontSize="10" fontFamily="JetBrains Mono, monospace" fill="#144272" fontWeight="600">
          CSS
        </text>
      </g>

      {/* right node: target role */}
      <g className="ss-float-mid">
        <circle cx="356" cy="150" r="46" fill="#2C74B3" opacity="0.18" />
        <circle cx="356" cy="150" r="34" fill="#2C74B3" />
        <path d="M356 136 L356 162 M345 150 L367 150" stroke="#F5F9FF" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="356" cy="150" r="6" fill="#F5F9FF" />
      </g>
      <text x="356" y="206" textAnchor="middle" fill="#0A2647" fontSize="12" fontFamily="Space Grotesk, sans-serif" fontWeight="700">
        Dream Role
      </text>
    </svg>
  );
}

/* ----------------------------------------------------------------------- */
/* HOME                                                                     */
/* ----------------------------------------------------------------------- */

const FEATURES = [
  { icon: Target, title: "Smart Skill Matching", desc: "Tell us what you already know and we map it directly against what your target role really demands." },
  { icon: Compass, title: "Personalized Roadmap", desc: "Get an ordered, step-by-step learning path built from your exact gaps — not a generic course list." },
  { icon: Layers, title: "23+ In-Demand Skills", desc: "From HTML to Machine Learning, choose from a curated set of skills spanning tech, business and design." },
  { icon: TrendingUp, title: "Track Your Readiness", desc: "A live match score shows exactly how close you are to being interview-ready for the role you want." },
];

const STATS = [
  { value: 25, suffix: "+", label: "Career roles covered" },
  { value: 23, suffix: "", label: "Trackable skills" },
  { value: 92, suffix: "%", label: "Users who found their gap" },
  { value: 4, suffix: "", label: "Career categories" },
];

function StatBlock({ stat }) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  const val = useCountUp(stat.value, 1400, inView);
  return (
    <div ref={ref} className="ss-stat">
      <div className="ss-stat__value">
        {val}
        {stat.suffix}
      </div>
      <div className="ss-stat__label">{stat.label}</div>
    </div>
  );
}

function Home({ goTo }) {
  return (
    <>
      <section className="ss-hero">
        <div className="ss-hero__bg" aria-hidden="true">
          <span className="ss-blob ss-blob--1" />
          <span className="ss-blob ss-blob--2" />
        </div>
        <div className="ss-hero__inner">
          <div className="ss-hero__copy">
            <span className="ss-eyebrow">
              <Sparkles size={14} /> SkillSync
            </span>
            <h1 className="ss-hero__headline">Discover Your Career Readiness</h1>
            <p className="ss-hero__tagline">Bridge the gap between your skills and your dream career.</p>
            <p className="ss-hero__desc">
              Select a target role, mark the skills you already have, and SkillSync builds a precise
              readiness score plus a personalized roadmap to close the gap — in minutes, not guesswork.
            </p>
            <div className="ss-hero__cta">
              <button className="ss-btn ss-btn--primary ss-btn--lg" onClick={() => goTo("register")}>
                Get Started <ArrowRight size={18} />
              </button>
              <button className="ss-btn ss-btn--ghost ss-btn--lg" onClick={() => goTo("results")}>
                View sample results
              </button>
            </div>
          </div>
          <div className="ss-hero__art">
            <BridgeIllustration />
          </div>
        </div>
      </section>

      <section className="ss-section">
        <Reveal className="ss-section__head">
          <span className="ss-eyebrow ss-eyebrow--dark">Why SkillSync</span>
          <h2>Everything you need to close the gap</h2>
        </Reveal>
        <div className="ss-features">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={i * 80} className="ss-feature-card">
              <div className="ss-feature-card__icon">
                <f.icon size={22} />
              </div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="ss-stats-band">
        <div className="ss-stats-band__inner">
          {STATS.map((s) => (
            <StatBlock key={s.label} stat={s} />
          ))}
        </div>
      </section>

      <section className="ss-section ss-about">
        <Reveal className="ss-about__card">
          <div className="ss-about__icon">
            <Rocket size={26} />
          </div>
          <h2>Built for students and job seekers</h2>
          <p>
            Most career advice is generic. SkillSync isn't — it compares the skills you actually have
            against the real requirements of the role you're targeting, then turns the difference into a
            short, ordered list of what to learn next. No noise, just the path from where you are to
            where you want to be.
          </p>
          <button className="ss-btn ss-btn--primary" onClick={() => goTo("dashboard")}>
            Try the analyzer <ArrowRight size={16} />
          </button>
        </Reveal>
      </section>
    </>
  );
}

/* ----------------------------------------------------------------------- */
/* LOGIN / REGISTER                                                         */
/* ----------------------------------------------------------------------- */

function AuthShell({ children, badge }) {
  return (
    <section className="ss-auth">
      <div className="ss-hero__bg" aria-hidden="true">
        <span className="ss-blob ss-blob--1" />
        <span className="ss-blob ss-blob--2" />
      </div>
      <div className="ss-auth__card">
        <div className="ss-auth__brand">
          <BrandMark size={30} />
          <span>SkillSync</span>
        </div>
        <span className="ss-eyebrow">{badge}</span>
        {children}
      </div>
    </section>
  );
}

function Field({ icon: Icon, ...props }) {
  return (
    <label className="ss-field">
      <Icon size={16} className="ss-field__icon" />
      <input {...props} />
    </label>
  );
}

function Login({ goTo }) {
  const [submitted, setSubmitted] = useState(false);
  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    goTo("dashboard");
  }
  return (
    <AuthShell badge="Welcome back">
      <h1 className="ss-auth__title">Log in to SkillSync</h1>
      <p className="ss-auth__sub">Pick up your skill gap analysis where you left off.</p>
      <form className="ss-form" onSubmit={handleSubmit}>
        <Field icon={Mail} type="email" placeholder="Email address" required />
        <Field icon={Lock} type="password" placeholder="Password" required />
        <button type="submit" className="ss-btn ss-btn--primary ss-btn--full">
          Log in <ArrowRight size={16} />
        </button>
      </form>
      <p className="ss-auth__switch">
        New to SkillSync?{" "}
        <button onClick={() => goTo("register")}>Create an account</button>
      </p>
    </AuthShell>
  );
}

function Register({ goTo }) {
  function handleSubmit(e) {
    e.preventDefault();
    goTo("dashboard");
  }
  return (
    <AuthShell badge="Start free">
      <h1 className="ss-auth__title">Create your account</h1>
      <p className="ss-auth__sub">Map your skills against any career in under two minutes.</p>
      <form className="ss-form" onSubmit={handleSubmit}>
        <Field icon={User} type="text" placeholder="Full name" required />
        <Field icon={Mail} type="email" placeholder="Email address" required />
        <Field icon={Lock} type="password" placeholder="Password" required />
        <Field icon={Lock} type="password" placeholder="Confirm password" required />
        <button type="submit" className="ss-btn ss-btn--primary ss-btn--full">
          Register <ArrowRight size={16} />
        </button>
      </form>
      <p className="ss-auth__switch">
        Already have an account? <button onClick={() => goTo("login")}>Log in</button>
      </p>
    </AuthShell>
  );
}

/* ----------------------------------------------------------------------- */
/* DASHBOARD                                                                */
/* ----------------------------------------------------------------------- */

function CareerSelector({ value, onChange }) {
  return (
    <label className="ss-select">
      <span className="ss-select__label">Target career role</span>
      <div className="ss-select__control">
        <select value={value} onChange={(e) => onChange(e.target.value)}>
          <option value="" disabled>
            Choose the role you're aiming for
          </option>
          {CAREER_CATEGORIES.map((group) => (
            <optgroup key={group.category} label={group.category}>
              {group.roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </optgroup>
          ))}
        </select>
        <ChevronDown size={18} className="ss-select__chevron" />
      </div>
    </label>
  );
}

function SkillSelector({ selected, onToggle }) {
  return (
    <div className="ss-skills-grid">
      {SKILLS.map((skill) => {
        const Icon = SKILL_ICONS[skill];
        const isSelected = selected.has(skill);
        return (
          <button
            key={skill}
            className={`ss-skill-card ${isSelected ? "is-selected" : ""}`}
            onClick={() => onToggle(skill)}
            type="button"
          >
            <span className="ss-skill-card__check">
              <CheckCircle2 size={16} />
            </span>
            <Icon size={20} className="ss-skill-card__icon" />
            <span>{skill}</span>
          </button>
        );
      })}
    </div>
  );
}

function Dashboard({ onAnalyze, userName = "there" }) {
  const [role, setRole] = useState("");
  const [selected, setSelected] = useState(new Set());

  function toggleSkill(skill) {
    setSelected((prev) => {
      const next = new Set(prev);
      next.has(skill) ? next.delete(skill) : next.add(skill);
      return next;
    });
  }

  const canAnalyze = role !== "" && selected.size > 0;

  function handleAnalyze() {
    if (!canAnalyze) return;
    const required = ROLE_REQUIREMENTS[role] || [];
    const have = required.filter((s) => selected.has(s));
    const missing = required.filter((s) => !selected.has(s));
    const match = required.length ? Math.round((have.length / required.length) * 100) : 0;
    const learningPath = [
      ...missing.map((s) => `Learn ${s}`),
      `Build real-world ${role} projects`,
      "Create a portfolio to showcase your work",
    ];
    onAnalyze({ role, match, have, missing, learningPath });
  }

  return (
    <section className="ss-dashboard">
      <div className="ss-dashboard__inner">
        <Reveal className="ss-welcome-card">
          <div>
            <span className="ss-eyebrow ss-eyebrow--dark">Skill Gap Analyzer</span>
            <h1>Welcome back, {userName} 👋</h1>
            <p>Pick a target role and tell us what you already know — we'll handle the math.</p>
          </div>
          <div className="ss-welcome-card__badge">
            <Sparkles size={18} />
            <span>{selected.size} skill{selected.size === 1 ? "" : "s"} selected</span>
          </div>
        </Reveal>

        <Reveal delay={80} className="ss-panel">
          <h2 className="ss-panel__title">1. Where are you headed?</h2>
          <CareerSelector value={role} onChange={setRole} />
        </Reveal>

        <Reveal delay={140} className="ss-panel">
          <h2 className="ss-panel__title">2. What skills do you already have?</h2>
          <p className="ss-panel__hint">Tap every skill that applies. You can change this anytime.</p>
          <SkillSelector selected={selected} onToggle={toggleSkill} />
        </Reveal>

        <div className="ss-dashboard__footer">
          <p>{canAnalyze ? "Ready when you are." : "Select a role and at least one skill to continue."}</p>
          <button className="ss-btn ss-btn--primary ss-btn--lg" disabled={!canAnalyze} onClick={handleAnalyze}>
            Analyze my readiness <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* RESULTS                                                                  */
/* ----------------------------------------------------------------------- */

function Gauge({ match }) {
  const size = 220;
  const stroke = 16;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setMounted(true), 150);
    return () => clearTimeout(t);
  }, []);
  const animated = useCountUp(match, 1400, mounted);
  const offset = circumference - (mounted ? match / 100 : 0) * circumference;

  return (
    <div className="ss-gauge">
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="gaugeGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#2C74B3" />
            <stop offset="1" stopColor="#0A2647" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(20,66,114,0.12)" strokeWidth={stroke} fill="none" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="url(#gaugeGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{
            transition: "stroke-dashoffset 1.4s cubic-bezier(.16,1,.3,1)",
            transform: "rotate(-90deg)",
            transformOrigin: "50% 50%",
          }}
        />
      </svg>
      <div className="ss-gauge__center">
        <span className="ss-gauge__value">{animated}%</span>
        <span className="ss-gauge__label">match score</span>
      </div>
    </div>
  );
}

function SkillBadge({ skill, type }) {
  const Icon = SKILL_ICONS[skill] || Circle;
  return (
    <span className={`ss-badge ss-badge--${type}`}>
      <Icon size={14} /> {skill}
    </span>
  );
}

function Results({ data, onBack, onRestart }) {
  const { role, match, have, missing, learningPath } = data;
  const haveRatio = have.length + missing.length ? Math.round((have.length / (have.length + missing.length)) * 100) : 0;

  return (
    <section className="ss-results">
      <div className="ss-results__inner">
        <Reveal className="ss-results__head">
          <div>
            <span className="ss-eyebrow ss-eyebrow--dark">Your readiness report</span>
            <h1>{role}</h1>
            <p>Here's exactly where you stand, and the shortest path to closing the gap.</p>
          </div>
          <div className="ss-results__head-actions">
            <button className="ss-btn ss-btn--ghost ss-btn--sm" onClick={onBack}>
              <ArrowLeft size={15} /> Edit selections
            </button>
            <button className="ss-btn ss-btn--primary ss-btn--sm" onClick={onRestart}>
              <RotateCcw size={15} /> New analysis
            </button>
          </div>
        </Reveal>

        <Reveal delay={80} className="ss-results__hero-card">
          <Gauge match={match} />
          <div className="ss-results__hero-bars">
            <div className="ss-mini-bar">
              <div className="ss-mini-bar__top">
                <span>Skills acquired</span>
                <span>{have.length}</span>
              </div>
              <div className="ss-mini-bar__track">
                <div className="ss-mini-bar__fill ss-mini-bar__fill--have" style={{ width: `${haveRatio}%` }} />
              </div>
            </div>
            <div className="ss-mini-bar">
              <div className="ss-mini-bar__top">
                <span>Skills to learn</span>
                <span>{missing.length}</span>
              </div>
              <div className="ss-mini-bar__track">
                <div className="ss-mini-bar__fill ss-mini-bar__fill--gap" style={{ width: `${100 - haveRatio}%` }} />
              </div>
            </div>
          </div>
        </Reveal>

        <div className="ss-results__columns">
          <Reveal delay={120} className="ss-panel ss-panel--have">
            <h2 className="ss-panel__title">
              <CheckCircle2 size={18} /> Skills you have
            </h2>
            <div className="ss-badge-row">
              {have.length ? have.map((s) => <SkillBadge key={s} skill={s} type="have" />) : <p className="ss-panel__hint">None yet — every required skill is still ahead of you.</p>}
            </div>
          </Reveal>
          <Reveal delay={180} className="ss-panel ss-panel--missing">
            <h2 className="ss-panel__title">
              <Target size={18} /> Missing skills
            </h2>
            <div className="ss-badge-row">
              {missing.length ? missing.map((s) => <SkillBadge key={s} skill={s} type="missing" />) : <p className="ss-panel__hint">None — you already cover every required skill.</p>}
            </div>
          </Reveal>
        </div>

        <Reveal delay={220} className="ss-panel ss-roadmap">
          <h2 className="ss-panel__title">
            <Compass size={18} /> Recommended learning path
          </h2>
          <ol className="ss-timeline">
            {learningPath.map((step, i) => (
              <li key={step} className="ss-timeline__item">
                <span className="ss-timeline__num">{i + 1}</span>
                <span className="ss-timeline__text">{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}

/* ----------------------------------------------------------------------- */
/* FOOTER                                                                   */
/* ----------------------------------------------------------------------- */

function Footer({ goTo }) {
  return (
    <footer className="ss-footer">
      <div className="ss-footer__top">
        <div className="ss-footer__brand">
          <div className="ss-auth__brand">
            <BrandMark size={28} />
            <span>SkillSync</span>
          </div>
          <p>Bridge the gap between your skills and your dream career.</p>
        </div>
        <div className="ss-footer__col">
          <h4>Product</h4>
          <button onClick={() => goTo("home")}>Home</button>
          <button onClick={() => goTo("dashboard")}>Analyzer</button>
          <button onClick={() => goTo("results")}>Sample report</button>
        </div>
        <div className="ss-footer__col">
          <h4>Account</h4>
          <button onClick={() => goTo("login")}>Log in</button>
          <button onClick={() => goTo("register")}>Register</button>
        </div>
        <div className="ss-footer__col">
          <h4>Connect</h4>
          <div className="ss-footer__social">
            <a href="#" aria-label="GitHub" onClick={(e) => e.preventDefault()}><Github size={17} /></a>
            <a href="#" aria-label="LinkedIn" onClick={(e) => e.preventDefault()}><LinkedIn size={17} /></a>
            <a href="#" aria-label="Twitter" onClick={(e) => e.preventDefault()}><Twitter size={17} /></a>
          </div>
        </div>
      </div>
      <div className="ss-footer__bottom">
        <span>© {new Date().getFullYear()} SkillSync. All rights reserved.</span>
        <span className="ss-footer__tag"><MapPin size={13}/> Made for students &amp; job seekers</span>
      </div>
    </footer>
  );
}

/* ----------------------------------------------------------------------- */
/* APP                                                                      */
/* ----------------------------------------------------------------------- */

export default function App() {
  const [page, setPage] = useState("home");
  const [resultsData, setResultsData] = useState(null);

  function goTo(next) {
    setPage(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleAnalyze(data) {
    setResultsData(data);
    goTo("results");
  }

  const activeResults = resultsData || SAMPLE_RESULTS;

  return (
    <div className="ss-app">
      <style>{CSS}</style>
      <Navbar page={page} goTo={goTo} />

      {page === "home" && <Home goTo={goTo} />}
      {page === "login" && <Login goTo={goTo} />}
      {page === "register" && <Register goTo={goTo} />}
      {page === "dashboard" && <Dashboard onAnalyze={handleAnalyze} />}
      {page === "results" && (
        <Results data={activeResults} onBack={() => goTo("dashboard")} onRestart={() => { setResultsData(null); goTo("dashboard"); }} />
      )}

      <Footer goTo={goTo} />
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* CSS                                                                      */
/* ----------------------------------------------------------------------- */

const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600&display=swap');

:root{
  --navy:#0A2647;
  --royal:#144272;
  --bright:#2C74B3;
  --white:#FFFFFF;
  --bg-light:#F5F9FF;
  --have:#2C74B3;
  --gap-color:#F2A93B;
  --font-display:'Space Grotesk', sans-serif;
  --font-body:'Inter', sans-serif;
  --font-mono:'JetBrains Mono', monospace;
  --radius-lg:22px;
  --radius-md:14px;
  --radius-sm:10px;
  --shadow-soft:0 20px 50px -20px rgba(10,38,71,0.25);
  --shadow-card:0 10px 30px -12px rgba(10,38,71,0.18);
}

*{box-sizing:border-box;}
.ss-app{
  font-family:var(--font-body);
  color:var(--navy);
  background:var(--bg-light);
  overflow-x:hidden;
}
.ss-app h1,.ss-app h2,.ss-app h3{
  font-family:var(--font-display);
  color:var(--navy);
  margin:0;
  line-height:1.15;
}
.ss-app p{ margin:0; line-height:1.65; color:#4a6383; }
.ss-app button{ font-family:var(--font-body); cursor:pointer; border:none; background:none; }
.ss-app select, .ss-app input{ font-family:var(--font-body); }
.ss-app a{ color:inherit; text-decoration:none; }

/* reveal */
.ss-reveal{ opacity:0; transform:translateY(26px); transition:opacity .7s cubic-bezier(.16,1,.3,1), transform .7s cubic-bezier(.16,1,.3,1); }
.ss-reveal.is-visible{ opacity:1; transform:none; }

/* buttons */
.ss-btn{
  display:inline-flex; align-items:center; justify-content:center; gap:8px;
  padding:13px 26px; border-radius:999px; font-weight:600; font-size:0.95rem;
  transition:transform .25s ease, box-shadow .25s ease, background .25s ease, color .25s ease;
  white-space:nowrap;
}
.ss-btn--primary{ background:linear-gradient(135deg,var(--bright),var(--royal)); color:var(--white); box-shadow:0 12px 24px -8px rgba(44,116,179,0.55); }
.ss-btn--primary:hover{ transform:translateY(-2px); box-shadow:0 16px 30px -8px rgba(44,116,179,0.65); }
.ss-btn--primary:disabled{ opacity:0.45; cursor:not-allowed; transform:none; box-shadow:none; }
.ss-btn--ghost{ background:rgba(20,66,114,0.06); color:var(--royal); }
.ss-btn--ghost:hover{ background:rgba(20,66,114,0.12); }
.ss-btn--sm{ padding:9px 18px; font-size:0.85rem; }
.ss-btn--lg{ padding:16px 32px; font-size:1.02rem; }
.ss-btn--full{ width:100%; }

/* eyebrow */
.ss-eyebrow{
  display:inline-flex; align-items:center; gap:6px;
  font-family:var(--font-mono); font-size:0.72rem; letter-spacing:0.06em; text-transform:uppercase;
  background:rgba(255,255,255,0.6); color:var(--royal); padding:6px 14px; border-radius:999px;
  border:1px solid rgba(20,66,114,0.15); margin-bottom:16px;
}
.ss-eyebrow--dark{ background:rgba(20,66,114,0.08); }

/* navbar */
.ss-nav{ position:fixed; top:0; left:0; right:0; z-index:100; transition:background .3s ease, box-shadow .3s ease, backdrop-filter .3s ease; padding:14px 0; }
.ss-nav--solid{ background:rgba(245,249,255,0.85); backdrop-filter:blur(14px); box-shadow:0 4px 20px -10px rgba(10,38,71,0.15); }
.ss-nav__inner{ max-width:1180px; margin:0 auto; padding:0 28px; display:flex; align-items:center; gap:28px; }
.ss-nav__brand{ display:flex; align-items:center; gap:10px; font-family:var(--font-display); font-weight:700; font-size:1.15rem; color:var(--navy); margin-right:auto; }
.ss-nav__links{ display:flex; gap:8px; }
.ss-nav__link{ padding:9px 16px; border-radius:999px; font-weight:600; font-size:0.92rem; color:var(--royal); opacity:0.7; transition:opacity .2s, background .2s; }
.ss-nav__link:hover{ opacity:1; }
.ss-nav__link.is-active{ opacity:1; background:rgba(20,66,114,0.08); }
.ss-nav__actions{ display:flex; gap:10px; }
.ss-nav__burger{ display:none; color:var(--navy); }
.ss-nav__mobile{ display:none; }

/* hero */
.ss-hero{ position:relative; padding:170px 28px 110px; overflow:hidden; }
.ss-hero__bg{ position:absolute; inset:0; z-index:0; }
.ss-blob{ position:absolute; border-radius:50%; filter:blur(60px); opacity:0.35; }
.ss-blob--1{ width:420px; height:420px; background:var(--bright); top:-160px; right:-120px; }
.ss-blob--2{ width:320px; height:320px; background:var(--royal); bottom:-140px; left:-100px; }
.ss-hero__inner{ position:relative; z-index:1; max-width:1180px; margin:0 auto; display:grid; grid-template-columns:1.05fr 0.95fr; gap:50px; align-items:center; }
.ss-hero__headline{ font-size:clamp(2.3rem,4.6vw,3.4rem); font-weight:700; margin-bottom:14px; }
.ss-hero__tagline{ font-family:var(--font-display); font-size:1.15rem; color:var(--royal); font-weight:600; margin-bottom:16px; }
.ss-hero__desc{ max-width:520px; margin-bottom:30px; font-size:1.02rem; }
.ss-hero__cta{ display:flex; gap:14px; flex-wrap:wrap; }
.ss-hero__art{ display:flex; justify-content:center; }
.ss-bridge-svg{ width:100%; max-width:460px; }
.ss-bridge-path{ stroke-dashoffset:0; }
.ss-float-slow{ animation:floatY 5.5s ease-in-out infinite; }
.ss-float-mid{ animation:floatY 4.2s ease-in-out infinite; }
.ss-float-fast{ animation:floatY 3.4s ease-in-out infinite; }
@keyframes floatY{ 0%,100%{ transform:translateY(0); } 50%{ transform:translateY(-8px); } }

/* generic section */
.ss-section{ max-width:1180px; margin:0 auto; padding:90px 28px; }
.ss-section__head{ text-align:center; max-width:560px; margin:0 auto 50px; }
.ss-section__head h2{ font-size:clamp(1.7rem,3vw,2.3rem); }

/* features */
.ss-features{ display:grid; grid-template-columns:repeat(4,1fr); gap:22px; }
.ss-feature-card{ background:var(--white); border-radius:var(--radius-lg); padding:30px 24px; box-shadow:var(--shadow-card); border:1px solid rgba(20,66,114,0.06); transition:transform .3s ease, box-shadow .3s ease; }
.ss-feature-card:hover{ transform:translateY(-6px); box-shadow:var(--shadow-soft); }
.ss-feature-card__icon{ width:48px; height:48px; border-radius:14px; background:linear-gradient(135deg,var(--bright),var(--royal)); color:var(--white); display:flex; align-items:center; justify-content:center; margin-bottom:18px; }
.ss-feature-card h3{ font-size:1.08rem; margin-bottom:8px; }
.ss-feature-card p{ font-size:0.9rem; }

/* stats band */
.ss-stats-band{ background:linear-gradient(135deg,var(--navy),var(--royal)); padding:60px 28px; }
.ss-stats-band__inner{ max-width:1100px; margin:0 auto; display:grid; grid-template-columns:repeat(4,1fr); text-align:center; gap:24px; }
.ss-stat__value{ font-family:var(--font-mono); font-size:clamp(1.8rem,3vw,2.4rem); font-weight:600; color:var(--white); }
.ss-stat__label{ color:#bcd6f0; font-size:0.85rem; margin-top:6px; }

/* about */
.ss-about__card{ background:linear-gradient(135deg,rgba(255,255,255,0.7),rgba(255,255,255,0.4)); backdrop-filter:blur(10px); border:1px solid rgba(255,255,255,0.5); border-radius:var(--radius-lg); padding:54px; text-align:center; max-width:760px; margin:0 auto; box-shadow:var(--shadow-card); }
.ss-about__icon{ width:54px; height:54px; border-radius:16px; background:linear-gradient(135deg,var(--bright),var(--royal)); color:var(--white); display:flex; align-items:center; justify-content:center; margin:0 auto 20px; }
.ss-about__card h2{ font-size:1.6rem; margin-bottom:14px; }
.ss-about__card p{ margin-bottom:26px; }

/* auth */
.ss-auth{ position:relative; min-height:calc(100vh - 76px); display:flex; align-items:center; justify-content:center; padding:150px 24px 80px; overflow:hidden; }
.ss-auth__card{ position:relative; z-index:1; background:rgba(255,255,255,0.65); backdrop-filter:blur(18px); border:1px solid rgba(255,255,255,0.6); border-radius:var(--radius-lg); padding:42px 38px; max-width:420px; width:100%; box-shadow:var(--shadow-soft); }
.ss-auth__brand{ display:flex; align-items:center; gap:10px; font-family:var(--font-display); font-weight:700; font-size:1.1rem; margin-bottom:18px; color:var(--navy); }
.ss-auth__title{ font-size:1.5rem; margin-bottom:6px; }
.ss-auth__sub{ margin-bottom:26px; font-size:0.92rem; }
.ss-form{ display:flex; flex-direction:column; gap:14px; }
.ss-field{ display:flex; align-items:center; gap:10px; background:rgba(255,255,255,0.8); border:1px solid rgba(20,66,114,0.15); border-radius:var(--radius-sm); padding:13px 16px; transition:border-color .2s, box-shadow .2s; }
.ss-field:focus-within{ border-color:var(--bright); box-shadow:0 0 0 3px rgba(44,116,179,0.15); }
.ss-field__icon{ color:var(--royal); flex-shrink:0; }
.ss-field input{ border:none; background:none; outline:none; flex:1; font-size:0.95rem; color:var(--navy); }
.ss-auth__switch{ text-align:center; margin-top:22px; font-size:0.9rem; }
.ss-auth__switch button{ color:var(--bright); font-weight:600; }

/* dashboard */
.ss-dashboard{ padding:150px 24px 90px; }
.ss-dashboard__inner{ max-width:920px; margin:0 auto; display:flex; flex-direction:column; gap:24px; }
.ss-welcome-card{ background:linear-gradient(135deg,var(--navy),var(--royal)); color:var(--white); border-radius:var(--radius-lg); padding:34px 36px; display:flex; justify-content:space-between; align-items:center; gap:20px; box-shadow:var(--shadow-soft); flex-wrap:wrap; }
.ss-welcome-card h1{ color:var(--white); font-size:1.5rem; margin:6px 0 8px; }
.ss-welcome-card p{ color:#cfe1f3; }
.ss-welcome-card__badge{ display:flex; align-items:center; gap:8px; background:rgba(255,255,255,0.12); padding:10px 18px; border-radius:999px; font-size:0.88rem; white-space:nowrap; }
.ss-panel{ background:var(--white); border-radius:var(--radius-lg); padding:30px 34px; box-shadow:var(--shadow-card); border:1px solid rgba(20,66,114,0.06); }
.ss-panel__title{ font-size:1.12rem; display:flex; align-items:center; gap:8px; margin-bottom:14px; }
.ss-panel__hint{ font-size:0.88rem; margin-bottom:18px; }

.ss-select{ display:flex; flex-direction:column; gap:8px; }
.ss-select__label{ font-size:0.8rem; font-weight:600; color:var(--royal); text-transform:uppercase; letter-spacing:0.04em; }
.ss-select__control{ position:relative; }
.ss-select select{ width:100%; padding:15px 44px 15px 18px; border-radius:var(--radius-sm); border:1.5px solid rgba(20,66,114,0.18); background:var(--bg-light); color:var(--navy); font-size:0.96rem; font-weight:500; appearance:none; transition:border-color .2s; }
.ss-select select:focus{ outline:none; border-color:var(--bright); }
.ss-select__chevron{ position:absolute; right:16px; top:50%; transform:translateY(-50%); color:var(--royal); pointer-events:none; }

.ss-skills-grid{ display:grid; grid-template-columns:repeat(4,1fr); gap:12px; }
.ss-skill-card{ position:relative; display:flex; flex-direction:column; align-items:center; gap:8px; padding:18px 10px; border-radius:var(--radius-md); border:1.5px solid rgba(20,66,114,0.12); background:var(--bg-light); font-size:0.82rem; font-weight:600; color:var(--royal); transition:transform .2s ease, box-shadow .2s ease, border-color .2s ease, background .2s ease; }
.ss-skill-card:hover{ transform:translateY(-3px); border-color:rgba(44,116,179,0.4); }
.ss-skill-card__icon{ color:var(--bright); }
.ss-skill-card__check{ position:absolute; top:8px; right:8px; color:var(--bright); opacity:0; transform:scale(0.5); transition:opacity .2s, transform .2s; }
.ss-skill-card.is-selected{ background:linear-gradient(135deg,rgba(44,116,179,0.12),rgba(20,66,114,0.14)); border-color:var(--bright); color:var(--navy); box-shadow:0 0 0 3px rgba(44,116,179,0.15), 0 10px 24px -10px rgba(44,116,179,0.5); }
.ss-skill-card.is-selected .ss-skill-card__check{ opacity:1; transform:scale(1); }

.ss-dashboard__footer{ display:flex; justify-content:space-between; align-items:center; gap:16px; flex-wrap:wrap; padding:8px 6px; }
.ss-dashboard__footer p{ font-size:0.9rem; }

/* results */
.ss-results{ padding:150px 24px 90px; }
.ss-results__inner{ max-width:980px; margin:0 auto; display:flex; flex-direction:column; gap:24px; }
.ss-results__head{ display:flex; justify-content:space-between; align-items:flex-end; gap:20px; flex-wrap:wrap; }
.ss-results__head h1{ font-size:1.9rem; margin:6px 0; }
.ss-results__head-actions{ display:flex; gap:10px; }
.ss-results__hero-card{ background:var(--white); border-radius:var(--radius-lg); padding:38px; display:flex; align-items:center; gap:46px; box-shadow:var(--shadow-card); flex-wrap:wrap; }
.ss-gauge{ position:relative; flex-shrink:0; }
.ss-gauge__center{ position:absolute; inset:0; display:flex; flex-direction:column; align-items:center; justify-content:center; }
.ss-gauge__value{ font-family:var(--font-mono); font-size:2.3rem; font-weight:600; color:var(--navy); }
.ss-gauge__label{ font-size:0.8rem; color:var(--royal); text-transform:uppercase; letter-spacing:0.05em; }
.ss-results__hero-bars{ flex:1; min-width:220px; display:flex; flex-direction:column; gap:20px; }
.ss-mini-bar__top{ display:flex; justify-content:space-between; font-size:0.88rem; font-weight:600; color:var(--royal); margin-bottom:8px; }
.ss-mini-bar__track{ height:10px; border-radius:999px; background:rgba(20,66,114,0.1); overflow:hidden; }
.ss-mini-bar__fill{ height:100%; border-radius:999px; transition:width 1.2s cubic-bezier(.16,1,.3,1); }
.ss-mini-bar__fill--have{ background:linear-gradient(90deg,var(--bright),var(--royal)); }
.ss-mini-bar__fill--gap{ background:linear-gradient(90deg,var(--gap-color),#e08e1f); }

.ss-results__columns{ display:grid; grid-template-columns:1fr 1fr; gap:22px; }
.ss-panel--have{ border-left:4px solid var(--bright); }
.ss-panel--missing{ border-left:4px solid var(--gap-color); }
.ss-badge-row{ display:flex; flex-wrap:wrap; gap:10px; }
.ss-badge{ display:inline-flex; align-items:center; gap:6px; padding:8px 14px; border-radius:999px; font-size:0.84rem; font-weight:600; }
.ss-badge--have{ background:rgba(44,116,179,0.12); color:var(--royal); }
.ss-badge--missing{ background:rgba(242,169,59,0.15); color:#b5750f; }

.ss-roadmap{ border-left:4px solid var(--navy); }
.ss-timeline{ list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:0; position:relative; }
.ss-timeline__item{ display:flex; align-items:center; gap:16px; padding:14px 0; position:relative; }
.ss-timeline__item:not(:last-child)::after{ content:''; position:absolute; left:15px; top:42px; bottom:-14px; width:2px; background:rgba(20,66,114,0.15); }
.ss-timeline__num{ flex-shrink:0; width:32px; height:32px; border-radius:50%; background:linear-gradient(135deg,var(--bright),var(--royal)); color:var(--white); display:flex; align-items:center; justify-content:center; font-family:var(--font-mono); font-weight:600; font-size:0.85rem; z-index:1; }
.ss-timeline__text{ font-weight:600; color:var(--navy); font-size:0.95rem; }

/* footer */
.ss-footer{ background:var(--navy); color:#cfe1f3; padding:60px 28px 26px; }
.ss-footer__top{ max-width:1180px; margin:0 auto; display:grid; grid-template-columns:1.6fr 1fr 1fr 1fr; gap:36px; padding-bottom:36px; border-bottom:1px solid rgba(255,255,255,0.1); }
.ss-footer .ss-auth__brand{ color:var(--white); }
.ss-footer__brand p{ color:#9fc1e0; margin-top:10px; max-width:260px; font-size:0.9rem; }
.ss-footer__col h4{ color:var(--white); font-family:var(--font-display); font-size:0.95rem; margin-bottom:14px; }
.ss-footer__col{ display:flex; flex-direction:column; gap:10px; }
.ss-footer__col button{ color:#bcd6f0; text-align:left; font-size:0.88rem; transition:color .2s; }
.ss-footer__col button:hover{ color:var(--white); }
.ss-footer__social{ display:flex; gap:12px; }
.ss-footer__social a{ width:34px; height:34px; border-radius:50%; background:rgba(255,255,255,0.08); display:flex; align-items:center; justify-content:center; transition:background .2s; }
.ss-footer__social a:hover{ background:rgba(255,255,255,0.18); }
.ss-footer__bottom{ max-width:1180px; margin:0 auto; padding-top:22px; display:flex; justify-content:space-between; font-size:0.82rem; color:#86a8c9; flex-wrap:wrap; gap:10px; }
.ss-footer__tag{ display:flex; align-items:center; gap:6px; }

/* responsive */
@media (max-width:1024px){
  .ss-features{ grid-template-columns:repeat(2,1fr); }
  .ss-stats-band__inner{ grid-template-columns:repeat(2,1fr); gap:36px; }
  .ss-footer__top{ grid-template-columns:1fr 1fr; }
  .ss-results__columns{ grid-template-columns:1fr; }
  .ss-skills-grid{ grid-template-columns:repeat(3,1fr); }
}
@media (max-width:860px){
  .ss-hero__inner{ grid-template-columns:1fr; text-align:center; }
  .ss-hero__desc{ margin:0 auto 30px; }
  .ss-hero__cta{ justify-content:center; }
  .ss-hero__art{ order:-1; }
  .ss-nav__links,.ss-nav__actions{ display:none; }
  .ss-nav__burger{ display:flex; margin-left:auto; }
  .ss-nav__mobile{ display:flex; flex-direction:column; gap:6px; padding:16px 28px 22px; background:rgba(245,249,255,0.97); backdrop-filter:blur(14px); }
  .ss-nav__mobile-link{ padding:12px 6px; text-align:left; font-weight:600; color:var(--navy); border-bottom:1px solid rgba(20,66,114,0.08); }
  .ss-nav__mobile-actions{ display:flex; gap:10px; margin-top:12px; }
  .ss-welcome-card{ flex-direction:column; align-items:flex-start; }
}
@media (max-width:640px){
  .ss-features{ grid-template-columns:1fr; }
  .ss-stats-band__inner{ grid-template-columns:1fr 1fr; }
  .ss-footer__top{ grid-template-columns:1fr; }
  .ss-skills-grid{ grid-template-columns:repeat(2,1fr); }
  .ss-panel{ padding:24px 20px; }
  .ss-auth__card{ padding:32px 24px; }
  .ss-results__hero-card{ flex-direction:column; }
  .ss-results__head{ flex-direction:column; align-items:flex-start; }
}
`;
