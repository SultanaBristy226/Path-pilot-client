import { Link } from 'react-router-dom';
import { useState, useEffect, useRef } from 'react';
import {
  Sparkles, Brain, MessageSquare, ShieldCheck, ArrowRight,
  Moon, Sun, GraduationCap, Code2, Library, Users, Play,
  BookOpen, Menu, X, Github, Twitter, Mail, Linkedin, ChevronRight,
  ChevronLeft, CheckCircle2, TrendingUp, Award,
} from 'lucide-react';
import { Button } from '../components/ui.jsx';
import { useTheme } from '../lib/theme.jsx';
import Logo from '../components/Logo.jsx';

const NAV_LINKS = [
  { label: 'Features', href: '#features' },
  { label: 'How it Works', href: '#how' },
  { label: 'For Students', href: '#students' },
  { label: 'For Teachers', href: '#teachers' },
];

const HERO_SLIDES = [
  { image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1200&q=80', tag: 'Collaborative Learning', title: 'Learn Together, Grow Faster', subtitle: 'Study groups and peer collaboration across your university' },
  { image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80', tag: 'AI Tutor', title: 'Personalized Help, 24/7', subtitle: 'Answers grounded in your actual course materials' },
  { image: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80', tag: 'Adaptive Paths', title: 'Study Smarter, Not Harder', subtitle: 'Learning paths that adapt to your pace and level' },
  { image: 'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=1200&q=80', tag: 'CodePath Lab', title: 'Master Programming', subtitle: 'Learn through hints, not just answers' },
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
  { to: 15000, suffix: '+', label: 'Active students' },
  { to: 12, suffix: '', label: 'Departments' },
  { to: 500, suffix: '+', label: 'Courses' },
  { to: 98, suffix: '%', label: 'Satisfaction' },
];

const MARQUEE = ['AI Learning DNA', 'CodePath Lab', 'AI Tutor', 'Digital Library', 'Group Study', 'Adaptive Paths', 'Teacher-Approved AI', 'Live Classes'];

/* ---------- Animation helpers ---------- */

function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') { setSeen(true); return; }
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect(); } },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen];
}

function Reveal({ children, delay = 0, className = '' }) {
  const [ref, seen] = useInView();
  return (
    <div ref={ref} style={{ transitionDelay: `${delay}ms` }} className={`pp-reveal ${seen ? 'pp-in' : ''} ${className}`}>
      {children}
    </div>
  );
}

function CountUp({ to, suffix = '' }) {
  const [ref, seen] = useInView(0.4);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    const dur = 1600;
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setN(Math.round(to * eased));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to]);
  return <span ref={ref}>{n.toLocaleString()}{suffix}</span>;
}

function SpotlightCard({ children, className = '' }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={onMove} className={`pp-spot ${className}`}>
      {children}
    </div>
  );
}

const STYLES = `
@keyframes pp-aurora { 0%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(6%,-5%,0) scale(1.15)} 100%{transform:translate3d(0,0,0) scale(1)} }
@keyframes pp-aurora2 { 0%{transform:translate3d(0,0,0) scale(1.1)} 50%{transform:translate3d(-8%,6%,0) scale(0.95)} 100%{transform:translate3d(0,0,0) scale(1.1)} }
@keyframes pp-float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-14px)} }
@keyframes pp-float2 { 0%,100%{transform:translateY(0) rotate(0)} 50%{transform:translateY(10px) rotate(1.5deg)} }
@keyframes pp-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes pp-marquee { from{transform:translateX(0)} to{transform:translateX(-50%)} }
@keyframes pp-spin { to{transform:rotate(360deg)} }
@keyframes pp-pulse-ring { 0%{transform:scale(.8);opacity:.7} 100%{transform:scale(2.2);opacity:0} }
@keyframes pp-twinkle { 0%,100%{opacity:.25;transform:scale(.7)} 50%{opacity:1;transform:scale(1.25)} }
@keyframes pp-rise { from{opacity:0;transform:translateY(28px)} to{opacity:1;transform:translateY(0)} }
@keyframes pp-stack { from{opacity:0;transform:translateX(-40px) scale(.96)} to{opacity:1;transform:translateX(0) scale(1)} }
@keyframes pp-sweep { 0%{transform:translateX(-120%) skewX(-18deg)} 60%,100%{transform:translateX(220%) skewX(-18deg)} }

.pp-aurora { animation: pp-aurora 16s ease-in-out infinite; }
.pp-aurora2 { animation: pp-aurora2 20s ease-in-out infinite; }
.pp-float { animation: pp-float 6s ease-in-out infinite; }
.pp-float2 { animation: pp-float2 8s ease-in-out infinite; }
.pp-marquee-track { animation: pp-marquee 32s linear infinite; }
.pp-marquee:hover .pp-marquee-track { animation-play-state: paused; }
.pp-twinkle { animation: pp-twinkle 3.2s ease-in-out infinite; }
.pp-hero-in { opacity:0; animation: pp-rise .9s cubic-bezier(.2,.7,.2,1) forwards; }
.pp-stack-in { opacity:0; animation: pp-stack .9s cubic-bezier(.2,.7,.2,1) forwards; }

/* Logo gradient text */
.pp-logo-grad {
  background: linear-gradient(100deg,#2563EB,#60A5FA);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.dark .pp-logo-grad {
  background-image: linear-gradient(100deg,#60A5FA,#BFDBFE);
}

/* Premium Shimmer Text */
.pp-grad-text {
  background: linear-gradient(100deg,#BFDBFE 0%,#ffffff 30%,#60A5FA 55%,#BFDBFE 80%);
  background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: pp-shimmer 7s linear infinite;
}
.pp-grad-text-dark {
  background: linear-gradient(100deg,#1E3A8A 0%,#2563EB 40%,#1E3A8A 70%,#2563EB 100%);
  background-size: 200% auto;
  -webkit-background-clip: text; background-clip: text; color: transparent;
  animation: pp-shimmer 8s linear infinite;
}
.dark .pp-grad-text-dark {
  background-image: linear-gradient(100deg,#BFDBFE 0%,#2563EB 40%,#BFDBFE 70%,#2563EB 100%);
}

/* Deep Premium Glassmorphism */
.pp-glass {
  background: linear-gradient(135deg, rgba(59,130,246,.15), rgba(30,58,138,.25));
  border: 1px solid rgba(191,219,254,.2);
  backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
  box-shadow: 0 24px 60px -15px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.1);
}
.dark .pp-glass {
  background: linear-gradient(135deg, rgba(30,58,138,.4), rgba(15,23,42,.6));
  border: 1px solid rgba(191,219,254,.15);
}

/* Floating hero cards: solid in light mode (readable over the dark photo), same glass as before in dark mode */
.pp-float-card {
  background: rgba(255,255,255,.95);
  border: 1px solid rgba(191,219,254,.95);
  backdrop-filter: blur(20px); -webkit-backdrop-filter: blur(20px);
  box-shadow: 0 24px 50px -18px rgba(37,99,235,.45), inset 0 1px 0 rgba(255,255,255,.9);
}
.dark .pp-float-card {
  background: linear-gradient(135deg, rgba(30,58,138,.4), rgba(15,23,42,.6));
  border: 1px solid rgba(191,219,254,.15);
  box-shadow: 0 24px 60px -15px rgba(0,0,0,.3), inset 0 1px 0 rgba(255,255,255,.1);
}

/* Animated Border Spin */
.pp-border-spin { position:relative; border-radius:1.75rem; padding:2px; overflow:hidden; }
.pp-border-spin::before {
  content:''; position:absolute; inset:-60%;
  background: conic-gradient(from 0deg, transparent 0 55%, #BFDBFE 75%, #60A5FA 88%, transparent 100%);
  animation: pp-spin 6s linear infinite;
}
.pp-border-spin > .pp-inner { position:relative; border-radius:calc(1.75rem - 2px); overflow:hidden; background:#0F172A; }

/* Button Sweep */
.pp-btn-primary { position:relative; overflow:hidden; isolation:isolate; }
.pp-btn-primary::after {
  content:''; position:absolute; inset:0; width:45%;
  background: linear-gradient(90deg, transparent, rgba(255,255,255,.4), transparent);
  animation: pp-sweep 3.6s ease-in-out infinite; z-index:-1;
}

.pp-reveal { opacity:0; transform: translateY(30px); transition: opacity .8s cubic-bezier(.2,.7,.2,1), transform .8s cubic-bezier(.2,.7,.2,1); }
.pp-reveal.pp-in { opacity:1; transform:none; }

.pp-spot { position:relative; overflow:hidden; --mx:50%; --my:50%; transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease; }
.pp-spot::before {
  content:''; position:absolute; inset:0; opacity:0; transition:opacity .35s ease; pointer-events:none;
  background: radial-gradient(380px circle at var(--mx) var(--my), rgba(96,165,250,.2), transparent 60%);
}
.pp-spot:hover { transform: translateY(-6px); }
.pp-spot:hover::before { opacity:1; }
.dark .pp-spot::before { background: radial-gradient(380px circle at var(--mx) var(--my), rgba(191,219,254,.1), transparent 60%); }

@media (prefers-reduced-motion: reduce) {
  .pp-aurora,.pp-aurora2,.pp-float,.pp-float2,.pp-marquee-track,.pp-twinkle,.pp-grad-text,.pp-grad-text-dark,.pp-btn-primary::after,.pp-border-spin::before { animation: none !important; }
  .pp-hero-in,.pp-stack-in { animation: none !important; opacity:1 !important; }
  .pp-reveal { opacity:1; transform:none; transition:none; }
}
`;

export default function Landing() {
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const t = setInterval(() => setSlide((s) => (s + 1) % HERO_SLIDES.length), 5000);
    return () => clearInterval(t);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const nextSlide = () => setSlide((s) => (s + 1) % HERO_SLIDES.length);
  const prevSlide = () => setSlide((s) => (s - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500">
      <style>{STYLES}</style>

      {/* ============ NAVBAR ============ */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-white/70 dark:bg-[#0F172A]/70 backdrop-blur-2xl border-[#BFDBFE]/50 dark:border-white/10 shadow-[0_10px_40px_-15px_rgba(0,0,0,.1)]'
            : 'bg-transparent border-transparent'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-20 flex items-center justify-between gap-4">
          <Logo />

          <nav className="hidden lg:flex items-center gap-2">
            {NAV_LINKS.map((l) => (
              <a key={l.label} href={l.href} className="group relative px-5 py-2.5 text-sm font-semibold text-[#1E3A8A]/70 dark:text-[#BFDBFE]/80 hover:text-[#2563EB] dark:hover:text-white transition-colors">
                {l.label}
                <span className="absolute left-5 right-5 -bottom-0.5 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-[#2563EB] to-[#60A5FA] group-hover:scale-x-100 transition-transform duration-300" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={toggle} aria-label="Toggle theme" className="p-2.5 rounded-full text-[#1E3A8A] dark:text-[#BFDBFE] hover:bg-[#2563EB]/10 dark:hover:bg-white/10 hover:rotate-12 transition-all">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/login" className="hidden sm:block">
              <Button variant="ghost" size="sm" className="!text-[#1E3A8A] dark:!text-[#BFDBFE] hover:!bg-[#2563EB]/10 dark:hover:!bg-white/10 font-semibold">Sign in</Button>
            </Link>
            <Link to="/register" className="hidden sm:block">
              <Button size="sm" className="pp-btn-primary !bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] dark:!from-[#60A5FA] dark:!to-[#2563EB] !text-white !border-0 !font-bold shadow-[0_0_20px_-4px_rgba(37,99,235,.6)] hover:!opacity-90 transition-opacity">Get Started</Button>
            </Link>
            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="lg:hidden p-2 rounded-lg text-[#1E3A8A] dark:text-[#BFDBFE] hover:bg-[#2563EB]/10 dark:hover:bg-white/10">
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {open && (
          <div className="lg:hidden border-t border-[#BFDBFE]/50 dark:border-white/10 bg-white/90 dark:bg-[#0F172A]/95 backdrop-blur-2xl">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setOpen(false)} className="block px-3 py-3 rounded-xl text-sm font-medium text-[#1E3A8A] dark:text-[#BFDBFE] hover:bg-[#2563EB]/10 dark:hover:bg-white/10">{l.label}</a>
              ))}
              <div className="pt-2 grid grid-cols-2 gap-2">
                <Link to="/login" onClick={() => setOpen(false)}><Button variant="secondary" className="w-full">Sign in</Button></Link>
                <Link to="/register" onClick={() => setOpen(false)}><Button className="w-full !bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] dark:!from-[#60A5FA] dark:!to-[#2563EB] !text-white !border-0">Get Started</Button></Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* ============ HERO (Vibrant Blue Gradient) ============ */}
      <section className="relative overflow-hidden -mt-20 pt-20 bg-gradient-to-br from-[#EFF6FF] via-[#DBEAFE] to-[#BFDBFE] dark:from-[#0F172A] dark:via-[#1E293B] dark:to-[#0F172A] transition-colors duration-500">
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-[0.1] dark:opacity-[0.15]"
          style={{
            backgroundImage: 'linear-gradient(rgba(37,99,235,.4) 1px, transparent 1px), linear-gradient(90deg, rgba(37,99,235,.4) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(ellipse at 60% 40%, black 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at 60% 40%, black 20%, transparent 75%)',
          }}
        />
        {/* Aurora Blobs */}
        <div className="pp-aurora absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-[#60A5FA]/30 dark:bg-[#2563EB]/20 blur-[120px]" />
        <div className="pp-aurora2 absolute top-1/3 -right-32 h-[32rem] w-[32rem] rounded-full bg-[#BFDBFE]/40 dark:bg-[#60A5FA]/10 blur-[130px]" />
        <div className="pp-aurora absolute -bottom-40 left-1/3 h-[26rem] w-[26rem] rounded-full bg-[#1E3A8A]/10 dark:bg-[#1E3A8A]/40 blur-[100px]" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">
          <div className="text-center lg:text-left">
            <div className="pp-hero-in pp-glass inline-flex items-center gap-2 rounded-full px-5 py-2 text-xs font-bold text-[#1E3A8A] dark:text-[#BFDBFE] mb-8 uppercase tracking-widest" style={{ animationDelay: '.1s' }}>
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 rounded-full bg-emerald-500" style={{ animation: 'pp-pulse-ring 2s ease-out infinite' }} />
                <span className="relative h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <Sparkles className="h-4 w-4" />
              AI-Powered University Learning
            </div>

            <h1 className="pp-hero-in font-display text-5xl sm:text-6xl lg:text-[4.2rem] font-extrabold text-[#1E3A8A] dark:text-white leading-[1.05] tracking-tight" style={{ animationDelay: '.25s' }}>
              Your University.
              <br />
              <span className="pp-grad-text-dark">One Intelligent Platform.</span>
            </h1>

            <p className="pp-hero-in mt-8 text-lg text-[#1E3A8A]/70 dark:text-[#BFDBFE]/80 max-w-xl mx-auto lg:mx-0 leading-relaxed font-medium" style={{ animationDelay: '.4s' }}>
              PathPilot unites courses, AI tutoring, programming practice, digital library, and group study into one personalized academic ecosystem.
            </p>

            <div className="pp-hero-in mt-10 flex flex-wrap items-center justify-center lg:justify-start gap-4" style={{ animationDelay: '.55s' }}>
              <Link to="/register">
                <Button size="lg" className="!flex !flex-row !items-center !justify-center !gap-2 pp-btn-primary group !bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] dark:!from-[#60A5FA] dark:!to-[#2563EB] !text-white !font-extrabold !border-0 shadow-[0_10px_40px_-8px_rgba(37,99,235,.5)] hover:-translate-y-1 hover:shadow-[0_18px_50px_-8px_rgba(37,99,235,.7)] transition-all duration-300 rounded-full px-8 py-4 text-base">
                  Get Started <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/login">
                <Button size="lg" className="!flex !flex-row !items-center !justify-center !gap-2 pp-glass !text-[#1E3A8A] dark:!text-white rounded-full px-8 py-4 text-base hover:!bg-white/50 dark:hover:!bg-white/10 hover:-translate-y-1 transition-all duration-300 font-bold">
                  <Play className="h-5 w-5" /> Watch Demo
                </Button>
              </Link>
            </div>

            <div className="pp-hero-in mt-12 flex flex-wrap items-center justify-center lg:justify-start gap-x-8 gap-y-4 text-sm" style={{ animationDelay: '.7s' }}>
              {['15,000+ students', '12 departments', 'AI-approved content'].map((t) => (
                <div key={t} className="flex items-center gap-2 text-[#1E3A8A]/80 dark:text-[#BFDBFE]/90">
                  <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-300" />
                  <span className="font-semibold">{t}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Visual */}
          <div className="pp-stack-in relative" style={{ animationDelay: '.45s' }}>
            <div aria-hidden className="absolute -left-6 -bottom-8 w-[88%] h-[88%] rounded-[2.5rem] bg-[#60A5FA]/30 blur-md rotate-[-4deg]" />
            <div aria-hidden className="absolute -left-3 -bottom-4 w-[92%] h-[92%] rounded-[2.5rem] bg-[#BFDBFE]/50 rotate-[-2deg] ring-1 ring-white/50" />

            <div className="pp-border-spin shadow-[0_30px_80px_-20px_rgba(37,99,235,.5)] rounded-[2.5rem]">
              <div className="pp-inner rounded-[2.4rem]">
                <div className="relative h-[480px]">
                  {HERO_SLIDES.map((s, i) => (
                    <div key={i} className={`absolute inset-0 transition-all duration-[900ms] ease-out ${i === slide ? 'opacity-100 scale-100' : 'opacity-0 scale-110'}`}>
                      <img src={s.image} alt={s.title} className="w-full h-full object-cover" loading={i === 0 ? 'eager' : 'lazy'} />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#1E3A8A]/40 to-transparent" />
                      <div className="absolute bottom-0 left-0 right-0 p-8 pb-24 text-white">
                        <span className="pp-glass inline-block rounded-full px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white mb-4">{s.tag}</span>
                        <h3 className="font-display text-3xl font-extrabold leading-tight">{s.title}</h3>
                        <p className="text-base text-white/80 mt-2">{s.subtitle}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <button onClick={prevSlide} aria-label="Previous slide" className="pp-glass absolute left-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full text-white grid place-items-center hover:scale-110 hover:bg-white/20 transition-all"><ChevronLeft className="h-5 w-5" /></button>
                <button onClick={nextSlide} aria-label="Next slide" className="pp-glass absolute right-4 top-1/2 -translate-y-1/2 h-11 w-11 rounded-full text-white grid place-items-center hover:scale-110 hover:bg-white/20 transition-all"><ChevronRight className="h-5 w-5" /></button>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  {HERO_SLIDES.map((_, i) => (
                    <button key={i} onClick={() => setSlide(i)} aria-label={`Slide ${i + 1}`} className={`h-1.5 rounded-full transition-all duration-500 ${i === slide ? 'w-10 bg-white shadow-[0_0_10px_rgba(255,255,255,.9)]' : 'w-2 bg-white/30 hover:bg-white/60'}`} />
                  ))}
                </div>
              </div>
            </div>

            <div className="pp-float pp-float-card absolute -bottom-8 -left-4 sm:-left-10 rounded-2xl p-5 w-64">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-8 w-8 rounded-xl bg-gradient-to-br from-[#60A5FA] to-[#1E3A8A] ring-1 ring-white/30 grid place-items-center text-white"><MessageSquare className="h-4 w-4" /></div>
                <p className="text-sm font-bold text-[#1E3A8A] dark:text-white">AI Tutor</p>
                <span className="ml-auto flex items-center gap-1.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-300"><span className="h-1.5 w-1.5 rounded-full bg-emerald-600 dark:bg-emerald-300 animate-pulse" />Online</span>
              </div>
              <p className="text-xs text-[#1E3A8A]/80 dark:text-[#BFDBFE]/90 leading-relaxed font-medium">"Explain recursion with a real example"</p>
            </div>

            <div className="pp-float2 pp-float-card absolute -top-6 -right-3 sm:-right-6 rounded-2xl p-4 w-48">
              <div className="flex items-center gap-1.5 mb-1.5"><TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-300" /><p className="text-[10px] uppercase tracking-widest text-[#1E3A8A]/60 dark:text-[#BFDBFE]/70 font-bold">Streak</p></div>
              <p className="text-2xl font-extrabold text-[#1E3A8A] dark:text-white">12 days</p>
              <div className="mt-2 h-1 rounded-full bg-[#2563EB]/20 overflow-hidden"><div className="h-full w-[78%] rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA]" /></div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-[#F0F7FF] dark:from-[#0F172A] to-transparent" />
      </section>

      {/* ============ MARQUEE ============ */}
      <section className="pp-marquee relative overflow-hidden bg-white/50 dark:bg-[#0F172A] border-y border-[#BFDBFE]/50 dark:border-white/[0.08] py-5">
        <div className="pp-marquee-track flex w-max gap-12 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span key={i} className="flex items-center gap-12 text-sm font-bold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 uppercase tracking-widest">
              {m}
              <Sparkles className="h-4 w-4 text-[#2563EB]" />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#F0F7FF] dark:from-[#0F172A] to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#F0F7FF] dark:from-[#0F172A] to-transparent" />
      </section>

      {/* ============ STATS ============ */}
      <section className="relative bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500">
        <div className="mx-auto max-w-7xl px-6 py-20 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 90}>
              <div className="text-center">
                <p className="font-display text-4xl sm:text-6xl font-extrabold tracking-tight pp-grad-text-dark">
                  <CountUp to={s.to} suffix={s.suffix} />
                </p>
                <p className="text-sm font-semibold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 mt-2 uppercase tracking-wide">{s.label}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section id="features" className="relative bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500 mx-auto max-w-7xl px-6 py-24">
        <div className="pointer-events-none absolute inset-x-0 top-10 h-96 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,.15),transparent_70%)]" />
        <Reveal className="relative text-center mb-16">
          <span className="inline-block rounded-full bg-[#2563EB]/15 px-4 py-1.5 text-xs font-bold text-[#1E3A8A] dark:text-[#BFDBFE] ring-1 ring-[#2563EB]/30 mb-4 uppercase tracking-widest">Features</span>
          <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1E3A8A] dark:text-white tracking-tight leading-tight">
            Everything your university needs.<br />
            <span className="pp-grad-text-dark">In one intelligent platform.</span>
          </h2>
          <p className="mt-6 text-lg text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70 max-w-2xl mx-auto font-medium">From course materials to hint-based programming practice, PathPilot brings together every part of university life.</p>
        </Reveal>

        <div className="relative grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ icon: Icon, title, desc }, i) => (
            <Reveal key={title} delay={i * 80}>
              <SpotlightCard className="group h-full p-8 rounded-[2rem] bg-white dark:bg-[#1E293B]/60 border border-[#BFDBFE]/50 dark:border-white/10 hover:border-[#2563EB]/60 dark:hover:border-[#60A5FA]/30 shadow-[0_10px_40px_-20px_rgba(37,99,235,.2)] hover:shadow-[0_30px_70px_-25px_rgba(37,99,235,.4)] backdrop-blur-xl">
                <div className="relative">
                  <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white grid place-items-center mb-6 shadow-[0_8px_24px_-6px_rgba(37,99,235,.6)] group-hover:scale-110 group-hover:-rotate-6 transition-transform duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#1E3A8A] dark:text-white tracking-tight">{title}</h3>
                  <p className="text-base text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70 mt-2 leading-relaxed font-medium">{desc}</p>
                </div>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how" className="relative bg-gradient-to-b from-[#DBEAFE]/40 to-[#F0F7FF] dark:from-[#1E293B]/50 dark:to-[#0F172A] border-y border-[#BFDBFE]/50 dark:border-white/[0.08] transition-colors duration-500">
        <div className="mx-auto max-w-7xl px-6 py-28">
          <Reveal className="text-center mb-20">
            <span className="inline-block rounded-full bg-[#2563EB]/15 px-4 py-1.5 text-xs font-bold text-[#1E3A8A] dark:text-[#BFDBFE] ring-1 ring-[#2563EB]/30 mb-4 uppercase tracking-widest">How it works</span>
            <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-[#1E3A8A] dark:text-white tracking-tight">
              Four steps to your <span className="pp-grad-text-dark">personalized path</span>
            </h2>
          </Reveal>

          <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div aria-hidden className="hidden lg:block absolute top-[3.5rem] left-[10%] right-[10%] h-px bg-gradient-to-r from-transparent via-[#2563EB]/50 to-transparent" />
            {STEPS.map(({ icon: Icon, title, desc }, i) => (
              <Reveal key={title} delay={i * 120}>
                <SpotlightCard className="h-full p-8 rounded-[2rem] bg-white dark:bg-[#1E293B]/80 border border-[#BFDBFE]/50 dark:border-white/10 hover:border-[#2563EB]/60 shadow-lg hover:shadow-[0_30px_60px_-25px_rgba(37,99,235,.3)] backdrop-blur-md">
                  <div className="relative flex items-center gap-4 mb-6">
                    <div className="relative">
                      <span className="absolute inset-0 rounded-2xl bg-[#2563EB]/30" style={{ animation: 'pp-pulse-ring 3s ease-out infinite', animationDelay: `${i * 0.5}s` }} />
                      <div className="relative h-14 w-14 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white grid place-items-center shadow-md"><Icon className="h-6 w-6" /></div>
                    </div>
                    <span className="font-display text-4xl font-extrabold text-[#2563EB]/30 dark:text-[#BFDBFE]/20">0{i + 1}</span>
                  </div>
                  <h3 className="font-bold text-lg text-[#1E3A8A] dark:text-white mb-2">{title}</h3>
                  <p className="text-sm text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70 leading-relaxed font-medium">{desc}</p>
                </SpotlightCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FOR STUDENTS / TEACHERS ============ */}
      <section className="bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500 mx-auto max-w-7xl px-6 py-28 grid lg:grid-cols-2 gap-8">
        <Reveal>
          <div id="students" className="pp-noise relative h-full overflow-hidden rounded-[2.5rem] bg-[radial-gradient(120%_120%_at_100%_100%,#2563EB_0%,#1E3A8A_60%,#0F172A_100%)] p-10 sm:p-14 text-white shadow-[0_30px_80px_-30px_rgba(37,99,235,.9)] ring-1 ring-white/10">
            <div className="pp-aurora absolute -top-20 -right-20 h-72 w-72 rounded-full bg-[#60A5FA]/20 blur-3xl" />
            <div className="relative">
              <span className="pp-glass inline-block rounded-full px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest text-white mb-6">For Students</span>
              <h3 className="font-display text-3xl font-extrabold mb-4 tracking-tight">Learn at your own pace</h3>
              <p className="text-white/85 mb-8 leading-relaxed font-medium text-lg">Get a personalized roadmap, an AI tutor grounded in your materials, hint-based programming practice, and a full digital library.</p>
              <ul className="space-y-4 text-sm text-white/95 font-semibold mb-10">
                {['Personalized learning paths', 'AI tutor available 24/7', 'CodePath hints lab'].map((t) => (
                  <li key={t} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-emerald-300 shrink-0" /> {t}</li>
                ))}
              </ul>
              <Link to="/register" className="inline-block"><Button className="pp-btn-primary !bg-white !text-[#1E3A8A] !font-extrabold !border-0 shadow-lg hover:-translate-y-1 transition-transform rounded-full px-8 py-3">Start as Student</Button></Link>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <div id="teachers" className="relative h-full overflow-hidden rounded-[2.5rem] bg-white dark:bg-gradient-to-br dark:from-[#1E293B] dark:to-[#0F172A] p-10 sm:p-14 border border-[#BFDBFE]/50 dark:border-white/10 shadow-[0_30px_80px_-35px_rgba(37,99,235,.2)]">
            <div className="pp-aurora2 absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-[#2563EB]/15 blur-3xl" />
            <div className="relative">
              <span className="inline-block rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] text-white px-4 py-1.5 text-[10px] font-extrabold uppercase tracking-widest mb-6">For Teachers</span>
              <h3 className="font-display text-3xl font-extrabold mb-4 tracking-tight text-[#1E3A8A] dark:text-white">Teach with superpowers</h3>
              <p className="text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70 mb-8 leading-relaxed font-medium text-lg">Upload materials, generate quizzes, review AI content, and track student progress, all with full control.</p>
              <ul className="space-y-4 text-sm text-[#1E3A8A] dark:text-white font-semibold mb-10">
                {['Human-in-the-loop approval', 'Live class requests', 'Rich material management'].map((t) => (
                  <li key={t} className="flex items-center gap-3"><CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-300 shrink-0" /> {t}</li>
                ))}
              </ul>
              <Link to="/register" className="inline-block"><Button className="!bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] !text-white !border-0 !font-bold rounded-full px-8 py-3 hover:-translate-y-1 hover:shadow-[0_12px_30px_-8px_rgba(37,99,235,.7)] transition-all">Start as Teacher</Button></Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ CTA ============ */}
      <section className="bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500 mx-auto max-w-7xl px-6 pb-28">
        <Reveal>
          <div className="pp-noise relative overflow-hidden rounded-[2.5rem] bg-[radial-gradient(120%_140%_at_50%_120%,#2563EB_0%,#1E3A8A_55%,#0F172A_100%)] p-12 sm:p-20 text-center shadow-[0_40px_100px_-30px_rgba(37,99,235,.6)] ring-1 ring-white/10">
            <div className="pp-aurora absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#60A5FA]/20 blur-3xl" />
            <div className="pp-aurora2 absolute -bottom-24 right-1/4 h-96 w-96 rounded-full bg-[#2563EB]/30 blur-3xl" />
            <span className="pp-twinkle absolute top-12 right-[18%] h-2 w-2 rounded-full bg-white shadow-[0_0_18px_4px_rgba(255,255,255,.9)]" />
            <div className="relative z-10">
              <h2 className="font-display text-4xl sm:text-6xl font-extrabold text-white tracking-tight mb-6">Ready to personalize learning?</h2>
              <p className="text-xl text-white/85 max-w-2xl mx-auto font-medium mb-10">Join thousands of students and teachers using PathPilot every day.</p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/register"><Button size="lg" className="pp-btn-primary !bg-white !text-[#1E3A8A] !font-extrabold !border-0 shadow-[0_10px_40px_-8px_rgba(255,255,255,.3)] hover:-translate-y-1 transition-transform rounded-full px-10 py-4 text-base">Get Started Free</Button></Link>
                <Link to="/login"><Button size="lg" className="pp-glass !text-white rounded-full px-10 py-4 text-base hover:!bg-white/10 hover:-translate-y-1 transition-all font-bold">Sign In</Button></Link>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="border-t border-[#BFDBFE]/50 dark:border-white/[0.08] bg-white dark:bg-[#0F172A]/80 backdrop-blur-xl transition-colors duration-500">
        <div className="mx-auto max-w-7xl px-6 py-16">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="mb-6"><Logo /></div>
              <p className="text-base text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 max-w-xs leading-relaxed font-medium mb-8">Your Learning Journey, Your Own Path. The complete university learning ecosystem.</p>
              <div className="flex items-center gap-3">
                {[{ Icon: Github, label: 'GitHub' }, { Icon: Twitter, label: 'Twitter' }, { Icon: Linkedin, label: 'LinkedIn' }, { Icon: Mail, label: 'Email' }].map(({ Icon, label }) => (
                  <a key={label} href="#" aria-label={label} className="h-10 w-10 rounded-xl bg-[#2563EB]/10 dark:bg-[#1E293B] ring-1 ring-[#2563EB]/20 dark:ring-white/10 hover:bg-[#2563EB] hover:-translate-y-1 text-[#1E3A8A] dark:text-[#BFDBFE] hover:text-white grid place-items-center transition-all duration-300"><Icon className="h-5 w-5" /></a>
                ))}
              </div>
            </div>

            {[
              { title: 'Product', links: ['Features', 'CodePath', 'AI Tutor', 'Library', 'Pricing'] },
              { title: 'Company', links: ['About', 'Blog', 'Careers', 'Contact', 'Partners'] },
              { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Cookies'] },
            ].map((col) => (
              <div key={col.title}>
                <p className="font-bold text-[#1E3A8A] dark:text-white mb-4 text-sm uppercase tracking-wider">{col.title}</p>
                <ul className="space-y-3 text-sm font-medium">
                  {col.links.map((l) => (
                    <li key={l}><a href="#" className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 hover:text-[#2563EB] dark:hover:text-white hover:pl-1 transition-all duration-200">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-[#BFDBFE]/50 dark:border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 font-medium">© {new Date().getFullYear()} PathPilot. All rights reserved.</p>
            <p className="text-xs text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 font-medium">Built for university learners</p>
          </div>
        </div>
      </footer>
    </div>
  );
}