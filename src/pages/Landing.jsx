import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import {
  Rocket, Sparkles, Brain, MessageSquare, ShieldCheck, ArrowRight,
  Moon, Sun, GraduationCap, Code2, Library, Users, Play,
  BookOpen, Menu, X, Github, Twitter, Mail, Linkedin, ChevronRight,
  ChevronLeft, CheckCircle2, TrendingUp, Award,
} from 'lucide-react';
import { Button } from '../components/ui.jsx';
import { useTheme } from '../lib/theme.jsx';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how' },
  { label: 'For Students', href: '#students' },
  { label: 'For Teachers', href: '#teachers' },
];

const HERO_SLIDES = [
  {
    image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80',
    tag: 'Collaborative Learning',
    title: 'Learn Together, Grow Faster',
    subtitle: 'Study groups and peer collaboration across your university',
  },
  {
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    tag: 'AI Tutor',
    title: 'Personalized Help, 24/7',
    subtitle: 'Answers grounded in your actual course materials',
  },
  {
    image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80',
    tag: 'Adaptive Paths',
    title: 'Study Smarter, Not Harder',
    subtitle: 'Learning paths that adapt to your pace and level',
  },
  {
    image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80',
    tag: 'CodePath Lab',
    title: 'Master Programming',
    subtitle: 'Learn through hints, not just answers',
  },
];

const FEATURES = [
  { icon: Brain, title: 'AI Learning DNA', desc: 'A living profile of strengths, gaps, and pace for every student.' },
  { icon: Code2, title: 'CodePath Lab', desc: 'Learn programming through progressive hints, not just answers.' },
  { icon: MessageSquare, title: 'AI Tutor', desc: 'Answers grounded in your course materials with source references.' },
  { icon: Library, title: 'Digital Library', desc: 'Books, papers, bookmarks, and reading progress tracking.' },
  { icon: Users, title: 'Group Study', desc: 'Department and course-wise collaboration spaces.' },
  { icon: ShieldCheck, title: 'Teacher-Approved AI', desc: 'Human-in-the-loop verification of all AI-generated content.' },
];

const STEPS = [
  { icon: GraduationCap, title: 'Enroll & Diagnose', desc: 'Take a smart diagnostic that maps your current knowledge.' },
  { icon: Brain, title: 'Get Your DNA', desc: 'AI builds your personal learning profile and roadmap.' },
  { icon: BookOpen, title: 'Learn Adaptively', desc: 'Lessons, quizzes, and tutoring adapt to your level.' },
  { icon: Award, title: 'Master & Progress', desc: 'Unlock advanced topics as you demonstrate mastery.' },
];

const STATS = [
  { value: '15,000+', label: 'Active students' },
  { value: '12', label: 'Departments' },
  { value: '500+', label: 'Courses' },
  { value: '98%', label: 'Satisfaction' },
];

export default function Landing() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  const nextSlide = () => setSlide((s) => (s + 1) % HERO_SLIDES.length);
  const prevSlide = () => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="min-h-screen overflow-x-hidden bg-white dark:bg-navy-800">
      {/* ============ NAVBAR ============ */}
      <header className="sticky top-0 z-50 border-b border-navy-100/60 dark:border-white/[0.08] bg-white/85 dark:bg-navy-800/85 backdrop-blur-xl">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 dark:from-navy-200 dark:to-white grid place-items-center text-white dark:text-navy-900 shadow-sm group-hover:shadow-glow transition-shadow">
              <Rocket className="h-[18px] w-[18px]" />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight text-ink-900 dark:text-white">
              PathPilot
            </span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="px-4 py-2 rounded-lg text-sm font-medium text-ink-600 dark:text-navy-100 hover:text-navy-950 dark:hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="p-2 rounded-lg text-ink-600 dark:text-navy-100 hover:bg-navy-50 dark:hover:bg-white/10 transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
            </button>
            <Link to="/login" className="hidden sm:block">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link to="/register" className="hidden sm:block">
              <Button size="sm">Get Started</Button>
            </Link>
            <button
              onClick={() => setOpen((o) => !o)}
              className="lg:hidden p-2 rounded-lg text-ink-600 dark:text-navy-100 hover:bg-navy-50 dark:hover:bg-white/10"
              aria-label="Toggle menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-navy-100 dark:border-white/10 bg-white dark:bg-navy-800 animate-fade-in">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((l) => (
                <a
                  key={l.label}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="block px-3 py-2.5 rounded-lg text-sm font-medium text-ink-700 dark:text-navy-100 hover:bg-navy-50 dark:hover:bg-white/10"
                >
                  {l.label}
                </a>
              ))}
              <div className="pt-2 grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setOpen(false)}>
                  <Button variant="secondary" className="w-full">Sign in</Button>
                </Link>
                <Link to="/register" onClick={() => setOpen(false)}>
                  <Button className="w-full">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden bg-gradient-to-br from-white via-navy-50/60 to-navy-100/40 dark:from-navy-800 dark:via-navy-800 dark:to-navy-900">
        <div
          className="absolute inset-0 opacity-[0.04] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(15,23,42,.8) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,.8) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
        />
        <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-navy-200/50 dark:bg-navy-700/30 blur-3xl animate-float" />
        <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-navy-100/70 dark:bg-navy-600/20 blur-3xl animate-float-slow" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="text-center lg:text-left animate-fade-in-up">
            <div className="inline-flex items-center gap-2 rounded-full bg-white dark:bg-white/10 ring-1 ring-navy-200/70 dark:ring-white/15 px-4 py-1.5 text-xs font-semibold text-navy-800 dark:text-navy-100 mb-6 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-navy-600 dark:text-navy-300" />
              AI-Powered University Learning Platform
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-ink-900 dark:text-white leading-[1.1] tracking-tight">
              Your University.
              <br />
              <span className="bg-gradient-to-r from-navy-800 via-navy-700 to-navy-500 dark:from-navy-100 dark:via-white dark:to-navy-200 bg-clip-text text-transparent">
                One Intelligent Platform.
              </span>
            </h1>

            <p className="mt-6 text-lg text-ink-600 dark:text-navy-100 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              PathPilot unites courses, AI tutoring, programming practice, digital library, and group study into one personalized academic ecosystem.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <Link to="/register">
                <Button size="lg" className="!bg-navy-900 dark:!bg-white !text-white dark:!text-navy-900 hover:!bg-navy-800 dark:hover:!bg-navy-100">
                  Get Started <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="secondary" className="dark:!bg-white/10 dark:!text-white dark:!border-white/20 dark:hover:!bg-white/20">
                  <Play className="h-4 w-4" /> Watch Demo
                </Button>
              </Link>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-3 text-sm">
              {['15,000+ students', '12 departments', 'AI-approved content'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-ink-600 dark:text-navy-100">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="font-medium">{t}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative animate-fade-in">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl ring-1 ring-navy-200/60 dark:ring-white/10">
              <div className="relative h-[440px]">
                {HERO_SLIDES.map((s, i) => (
                  <div
                    key={i}
                    className={`absolute inset-0 transition-all duration-700 ease-out ${
                      i === slide ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                  >
                    <img
                      src={s.image}
                      alt={s.title}
                      className="w-full h-full object-cover"
                      loading={i === 0 ? 'eager' : 'lazy'}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/30 to-transparent" />
                    <div className="absolute bottom-0 left-0 right-0 p-7 text-white">
                      <span className="inline-block rounded-full bg-white/15 backdrop-blur px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/20 mb-3">
                        {s.tag}
                      </span>
                      <h3 className="font-display text-2xl font-extrabold leading-tight">{s.title}</h3>
                      <p className="text-sm text-white/80 mt-1">{s.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>

              <button
                onClick={prevSlide}
                className="absolute left-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur text-white grid place-items-center transition"
                aria-label="Previous"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-3 top-1/2 -translate-y-1/2 h-9 w-9 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur text-white grid place-items-center transition"
                aria-label="Next"
              >
                <ChevronRight className="h-4 w-4" />
              </button>

              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                {HERO_SLIDES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSlide(i)}
                    className={`h-1.5 rounded-full transition-all ${
                      i === slide ? 'w-7 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/70'
                    }`}
                    aria-label={`Slide ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="absolute -bottom-6 -left-4 sm:-left-8 rounded-2xl p-4 animate-float shadow-xl w-60 bg-white dark:bg-navy-700 border border-navy-200/60 dark:border-white/10">
              <div className="flex items-center gap-2 mb-1.5">
                <div className="h-7 w-7 rounded-lg bg-navy-900 dark:bg-white grid place-items-center text-white dark:text-navy-900">
                  <MessageSquare className="h-3.5 w-3.5" />
                </div>
                <p className="text-xs font-bold text-ink-900 dark:text-white">AI Tutor</p>
                <span className="ml-auto text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">Online</span>
              </div>
              <p className="text-[11px] text-ink-600 dark:text-navy-100 leading-relaxed">
                "Explain recursion with a real example"
              </p>
              <div className="mt-2 flex gap-1">
                <span className="h-1 w-1 rounded-full bg-navy-500 animate-pulse" />
                <span className="h-1 w-1 rounded-full bg-navy-500 animate-pulse" style={{ animationDelay: '150ms' }} />
                <span className="h-1 w-1 rounded-full bg-navy-500 animate-pulse" style={{ animationDelay: '300ms' }} />
              </div>
            </div>

            <div className="absolute -top-4 -right-4 rounded-2xl p-3.5 animate-float-slow shadow-xl w-44 bg-white dark:bg-navy-700 border border-navy-200/60 dark:border-white/10">
              <div className="flex items-center gap-1.5 mb-1">
                <TrendingUp className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <p className="text-[10px] uppercase tracking-wider text-ink-500 dark:text-navy-200 font-semibold">Streak</p>
              </div>
              <p className="text-xl font-extrabold text-navy-900 dark:text-white">12 days</p>
              <p className="text-[10px] text-ink-500 dark:text-navy-200">Keep it going</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="border-y border-navy-100/60 dark:border-white/[0.08] bg-white/60 dark:bg-navy-800/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-6">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <p className="font-display text-3xl sm:text-4xl font-extrabold text-navy-900 dark:text-white tracking-tight">
                {s.value}
              </p>
              <p className="text-sm text-ink-500 dark:text-navy-100 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="relative mx-auto max-w-7xl px-6 py-20">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold uppercase tracking-wider text-navy-600 dark:text-navy-200 mb-3">
            Features
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
            Everything your university needs.
            <br />
            <span className="bg-gradient-to-r from-navy-800 to-navy-500 dark:from-navy-100 dark:to-navy-300 bg-clip-text text-transparent">
              In one intelligent platform.
            </span>
          </h2>
          <p className="mt-4 text-ink-500 dark:text-navy-100 max-w-2xl mx-auto">
            From course materials to hint-based programming practice, PathPilot brings together every part of university life.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 animate-stagger">
          {FEATURES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="group relative p-6 rounded-2xl bg-white dark:bg-navy-700 border border-navy-100 dark:border-white/10 hover:border-navy-300 dark:hover:border-white/25 transition-all duration-300 hover:shadow-xl hover:-translate-y-1 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-navy-50/0 via-navy-50/0 to-navy-100/60 dark:from-navy-600/0 dark:via-navy-600/0 dark:to-navy-600/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative">
                <div className="h-11 w-11 rounded-xl bg-gradient-to-br from-navy-50 to-navy-100 dark:from-navy-600 dark:to-navy-700 text-navy-800 dark:text-navy-100 grid place-items-center mb-4 group-hover:from-navy-900 group-hover:to-navy-800 dark:group-hover:from-navy-100 dark:group-hover:to-white group-hover:text-white dark:group-hover:text-navy-900 transition-all duration-300">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display font-bold text-lg text-ink-900 dark:text-white tracking-tight">
                  {title}
                </h3>
                <p className="text-sm text-ink-500 dark:text-navy-100 mt-1.5 leading-relaxed">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="bg-gradient-to-b from-navy-50/60 to-white dark:from-navy-900 dark:to-navy-800 border-y border-navy-100/60 dark:border-white/[0.08]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-navy-600 dark:text-navy-200 mb-3">
              How it works
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-ink-900 dark:text-white tracking-tight">
              Four steps to your{' '}
              <span className="bg-gradient-to-r from-navy-800 to-navy-500 dark:from-navy-100 dark:to-navy-300 bg-clip-text text-transparent">
                personalized path
              </span>
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <div key={title} className="relative">
                <div className="p-6 h-full rounded-2xl bg-white dark:bg-navy-700 border border-navy-100 dark:border-white/10 hover:border-navy-300 dark:hover:border-white/25 transition-colors">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 dark:from-white dark:to-navy-100 text-white dark:text-navy-900 grid place-items-center">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-display text-2xl font-extrabold text-navy-200 dark:text-navy-600">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="font-bold text-ink-900 dark:text-white">{title}</h3>
                  <p className="text-sm text-ink-500 dark:text-navy-100 mt-1 leading-relaxed">{desc}</p>
                </div>
                {i < STEPS.length - 1 && (
                  <ChevronRight className="hidden lg:block absolute top-1/2 -right-4 h-5 w-5 text-navy-300 dark:text-navy-600" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FOR STUDENTS / TEACHERS ============ */}
      <section className="mx-auto max-w-7xl px-6 py-20 grid lg:grid-cols-2 gap-6">
        <div id="students" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-8 sm:p-10 text-white border border-navy-600/50 dark:border-white/10">
          <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-navy-500/30 blur-3xl" />
          <div className="relative">
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white ring-1 ring-white/25 mb-4">
              For Students
            </span>
            <h3 className="font-display text-2xl font-extrabold mb-3 tracking-tight">Learn at your own pace</h3>
            <p className="text-navy-100 mb-6 leading-relaxed">
              Get a personalized roadmap, an AI tutor grounded in your materials, hint-based programming practice, and a full digital library.
            </p>
            <ul className="space-y-2.5 text-sm text-navy-50">
              <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> Personalized learning paths</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> AI tutor available 24/7</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" /> CodePath hints lab</li>
            </ul>
            <Link to="/register" className="mt-7 inline-block">
              <Button className="!bg-white !text-navy-900 hover:!bg-navy-100">Start as Student</Button>
            </Link>
          </div>
        </div>

        <div id="teachers" className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-50 to-navy-100 dark:from-navy-700 dark:to-navy-800 p-8 sm:p-10 border border-navy-200 dark:border-white/10">
          <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-navy-200/50 dark:bg-navy-500/20 blur-3xl" />
          <div className="relative">
            <span className="inline-block rounded-full bg-navy-900 text-white dark:bg-white dark:text-navy-900 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider mb-4">
              For Teachers
            </span>
            <h3 className="font-display text-2xl font-extrabold mb-3 tracking-tight text-ink-900 dark:text-white">
              Teach with superpowers
            </h3>
            <p className="text-ink-600 dark:text-navy-100 mb-6 leading-relaxed">
              Upload materials, generate quizzes, review AI content, and track student progress — all with full control.
            </p>
            <ul className="space-y-2.5 text-sm text-ink-700 dark:text-navy-50">
              <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Human-in-the-loop approval</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Live class requests</li>
              <li className="flex items-center gap-2.5"><CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" /> Rich material management</li>
            </ul>
            <Link to="/register" className="mt-7 inline-block">
              <Button>Start as Teacher</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CTA ============ */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-gradient-to-br from-navy-700 via-navy-800 to-navy-900 p-10 sm:p-14 text-center relative overflow-hidden border border-navy-600/50 dark:border-white/10">
          <div className="absolute -top-24 -right-24 h-72 w-72 rounded-full bg-navy-500/30 blur-3xl" />
          <div className="absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-navy-600/30 blur-3xl" />
          <div className="relative">
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to personalize learning?
            </h2>
            <p className="mt-3 text-navy-100 max-w-xl mx-auto">
              Join thousands of students and teachers using PathPilot every day.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link to="/register">
                <Button size="lg" className="!bg-white !text-navy-900 hover:!bg-navy-100">
                  Get Started Free
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" variant="secondary" className="!bg-white/10 !text-white !border-white/20 hover:!bg-white/20">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-navy-100/60 dark:border-white/[0.08] bg-white/60 dark:bg-navy-800/60 backdrop-blur">
        <div className="mx-auto max-w-7xl px-6 py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <Link to="/" className="flex items-center gap-2.5 mb-4">
                <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-navy-700 to-navy-900 dark:from-navy-200 dark:to-white grid place-items-center text-white dark:text-navy-900 shadow-sm">
                  <Rocket className="h-[18px] w-[18px]" />
                </div>
                <span className="font-display font-extrabold text-lg tracking-tight text-ink-900 dark:text-white">
                  PathPilot
                </span>
              </Link>
              <p className="text-sm text-ink-500 dark:text-navy-100 max-w-xs leading-relaxed">
                Your Learning Journey, Your Own Path. The complete university learning ecosystem.
              </p>
              <div className="mt-5 flex items-center gap-2">
                {[
                  { Icon: Github, href: '#' },
                  { Icon: Twitter, href: '#' },
                  { Icon: Linkedin, href: '#' },
                  { Icon: Mail, href: '#' },
                ].map(({ Icon, href }, i) => (
                  <a
                    key={i}
                    href={href}
                    className="h-9 w-9 rounded-lg bg-navy-50 dark:bg-white/10 hover:bg-navy-100 dark:hover:bg-white/20 text-ink-600 dark:text-navy-100 hover:text-navy-950 dark:hover:text-white grid place-items-center transition-colors"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            {[
              { title: 'Product', links: ['Features', 'CodePath', 'AI Tutor', 'Library', 'Pricing'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact', 'Partners'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="font-semibold text-ink-900 dark:text-white mb-3 text-sm">{col.title}</p>
                <ul className="space-y-2 text-sm">
                  {col.links.map((l) => (
                    <li key={l}>
                      <a href="#" className="text-ink-500 dark:text-navy-100 hover:text-navy-900 dark:hover:text-white transition-colors">
                        {l}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-navy-100 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-3">
            <p className="text-sm text-ink-400 dark:text-navy-200">
              {new Date().getFullYear()} PathPilot. All rights reserved.
            </p>
            <p className="text-xs text-ink-400 dark:text-navy-200">
              Built for university learners
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}