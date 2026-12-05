import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles, ArrowLeft, ArrowRight, Wand2, Lightbulb, BookOpen, Layers,
  Target, Clock, GraduationCap, Check, X, RefreshCw, Rocket, Zap,
  ListChecks, ShieldCheck, Gauge, ChevronRight, Command,
} from 'lucide-react';
import { api } from '../../lib/api.js';
import { Button, Field, ErrorBox } from '../../components/ui.jsx';

/* =====================================================================
   STYLES
   Same visual language as TeacherDashboard: rise/float/shimmer/pulse,
   plus a few page-specific effects (magnet glow, type-in, ticker).
   ===================================================================== */

const STYLES = `
@keyframes nc-rise { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes nc-float { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(4%,-5%,0) scale(1.1)} }
@keyframes nc-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes nc-pulse { 0%{box-shadow:0 0 0 0 rgba(37,99,235,.45)} 70%{box-shadow:0 0 0 10px rgba(37,99,235,0)} 100%{box-shadow:0 0 0 0 rgba(37,99,235,0)} }
@keyframes nc-blink { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes nc-spin { to{transform:rotate(360deg)} }
@keyframes nc-glow { 0%,100%{opacity:.55} 50%{opacity:1} }
@keyframes nc-pop { 0%{transform:scale(.4);opacity:0} 60%{transform:scale(1.15)} 100%{transform:scale(1);opacity:1} }

.nc-rise { animation: nc-rise .7s cubic-bezier(.2,.7,.2,1) backwards; }
.nc-float { animation: nc-float 18s ease-in-out infinite; }
.nc-float-slow { animation: nc-float 26s ease-in-out infinite reverse; }
.nc-glow { animation: nc-glow 4s ease-in-out infinite; }
.nc-pop { animation: nc-pop .5s cubic-bezier(.2,.7,.2,1) backwards; }
.nc-spin { animation: nc-spin 1s linear infinite; }
.nc-caret { animation: nc-blink 1s steps(1) infinite; }

.nc-title {
  background: linear-gradient(100deg,#FFFFFF 0%,#BFDBFE 45%,#FFFFFF 75%,#93C5FD 100%);
  background-size: 200% auto; -webkit-background-clip:text; background-clip:text; color:transparent;
  animation: nc-shimmer 9s linear infinite;
}

.nc-grid-bg {
  background-image:
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%);
}

.nc-spot {
  background-image: radial-gradient(260px circle at var(--mx,-999px) var(--my,-999px), rgba(96,165,250,.16), transparent 65%);
}

.nc-magnet { transition: transform .35s cubic-bezier(.2,.7,.2,1); }
.nc-magnet:hover { transform: translateY(-2px); }

.nc-skel {
  background: linear-gradient(100deg, rgba(37,99,235,.06) 30%, rgba(96,165,250,.18) 50%, rgba(37,99,235,.06) 70%);
  background-size: 200% 100%; animation: nc-shimmer 1.6s linear infinite;
}

.nc-scan { animation: nc-pulse 2s infinite; }

@media (prefers-reduced-motion: reduce) {
  .nc-rise,.nc-float,.nc-float-slow,.nc-title,.nc-pop,.nc-spin,.nc-glow,.nc-caret,.nc-skel,.nc-scan { animation:none !important; }
}
`;

const delay = (ms) => ({ animationDelay: `${ms}ms` });

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/* =====================================================================
   SHARED PRIMITIVES (mirrored from TeacherDashboard)
   ===================================================================== */

function Panel({ children, className = '', style }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  const onLeave = (e) => {
    e.currentTarget.style.setProperty('--mx', '-999px');
    e.currentTarget.style.setProperty('--my', '-999px');
  };
  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={style}
      className={`nc-spot rounded-[1.75rem] border border-[#BFDBFE]/60 bg-white/85 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/70 ${className}`}
    >
      {children}
    </div>
  );
}

function SectionTitle({ icon: Icon, children, right }) {
  return (
    <div className="mb-4 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-[#1E3A8A] dark:text-white">
        <Icon className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" /> {children}
      </h2>
      {right}
    </div>
  );
}

/* =====================================================================
   DATA
   ===================================================================== */

const TEMPLATES = [
  {
    id: 'python',
    icon: BookOpen,
    tone: 'from-[#2563EB] to-[#1E3A8A]',
    title: 'Python Foundations',
    blurb: 'From zero to functions with coding exercises in every module.',
    prompt: 'Create a beginner-friendly Python learning website. Cover syntax, variables, control flow, functions, and small projects. Include coding exercises and quizzes for each module.',
    chips: ['12 modules', 'Beginner', 'Exercises'],
  },
  {
    id: 'algebra',
    icon: Layers,
    tone: 'from-emerald-500 to-emerald-700',
    title: 'Algebra Refresher',
    blurb: 'Diagnose gaps, then rebuild mastery step by step.',
    prompt: 'Create an algebra refresher course for students weak in fundamentals. Start with arithmetic and fractions, then linear equations, then quadratics. Include diagnostic quizzes and worked examples.',
    chips: ['8 modules', 'Remedial', 'Quizzes'],
  },
  {
    id: 'webdev',
    icon: Rocket,
    tone: 'from-[#6366F1] to-[#4338CA]',
    title: 'Web Dev Sprint',
    blurb: 'HTML, CSS and JS in one fast project-driven course.',
    prompt: 'Create a project-based web development course covering HTML, CSS and JavaScript. Each module ends with a small buildable project such as a portfolio page, a quiz app and a todo app.',
    chips: ['10 modules', 'Project-based', 'Intermediate'],
  },
  {
    id: 'physics',
    icon: Target,
    tone: 'from-amber-500 to-amber-600',
    title: 'Physics Essentials',
    blurb: 'Concepts first, then problem-solving drills.',
    prompt: 'Create an introductory physics course covering kinematics, forces, energy and momentum. Emphasise conceptual understanding first, followed by graduated problem sets.',
    chips: ['9 modules', 'Beginner', 'Problem sets'],
  },
];

const AUDIENCE = [
  { id: 'beginner', label: 'Beginners', icon: Lightbulb },
  { id: 'intermediate', label: 'Intermediate', icon: GraduationCap },
  { id: 'advanced', label: 'Advanced', icon: ShieldCheck },
];

const LENGTHS = [
  { id: 'short', label: 'Short', hint: '~4 modules', icon: Zap },
  { id: 'standard', label: 'Standard', hint: '~8 modules', icon: ListChecks },
  { id: 'deep', label: 'Deep dive', hint: '~12 modules', icon: Gauge },
];

const PROMPT_IDEAS = [
  'Create a Python learning website with coding exercises.',
  'Build a fractions bootcamp for grade 6 with visual quizzes.',
  'Design a crash course on linear equations for 2 weeks.',
  'Generate a JavaScript course with a project in every module.',
];

const STEPS = [
  { key: 'describe', label: 'Describe' },
  { key: 'generate', label: 'Generate' },
  { key: 'ready', label: 'Ready' },
];

/* =====================================================================
   HOOKS
   ===================================================================== */

/** Types out text character by character. */
function useTypewriter(text, speed = 26, enabled = true) {
  const [out, setOut] = useState(prefersReducedMotion() ? text : '');
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) { setOut(text); return undefined; }
    setOut('');
    let i = 0;
    const id = setInterval(() => {
      i += 1;
      setOut(text.slice(0, i));
      if (i >= text.length) clearInterval(id);
    }, speed);
    return () => clearInterval(id);
  }, [text, speed, enabled]);
  return out;
}

/** Simulated generation progress that eases toward ~95% then waits. */
function useGenerationProgress(active) {
  const [p, setP] = useState(0);
  useEffect(() => {
    if (!active) { setP(0); return undefined; }
    let raf;
    let start;
    const tick = (t) => {
      if (start === undefined) start = t;
      const elapsed = (t - start) / 1000;
      const eased = 95 * (1 - Math.pow(1 - Math.min(1, elapsed / 3.2), 3));
      setP(Math.min(95, Math.round(eased)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active]);
  return p;
}

/* =====================================================================
   SUB COMPONENTS
   ===================================================================== */

function Stepper({ step }) {
  const idx = STEPS.findIndex((s) => s.key === step);
  return (
    <ol className="flex items-center gap-2" aria-label="Progress">
      {STEPS.map((s, i) => {
        const done = i < idx;
        const active = i === idx;
        return (
          <li key={s.key} className="flex items-center gap-2">
            <span
              className={`grid h-7 w-7 place-items-center rounded-full text-[11px] font-extrabold transition-all ${
                done
                  ? 'bg-emerald-500 text-white'
                  : active
                    ? 'bg-[#2563EB] text-white shadow-[0_0_0_4px_rgba(37,99,235,.18)]'
                    : 'bg-[#2563EB]/10 text-[#1E3A8A]/50 dark:bg-white/10 dark:text-[#BFDBFE]/50'
              }`}
            >
              {done ? <Check className="h-3.5 w-3.5" /> : i + 1}
            </span>
            <span className={`hidden text-xs font-bold sm:inline ${active ? 'text-[#1E3A8A] dark:text-white' : 'text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45'}`}>
              {s.label}
            </span>
            {i < STEPS.length - 1 && <ChevronRight className="h-3.5 w-3.5 text-[#1E3A8A]/25 dark:text-[#BFDBFE]/25" />}
          </li>
        );
      })}
    </ol>
  );
}

function TemplateCard({ t, active, onSelect, index }) {
  const Icon = t.icon;
  return (
    <button
      type="button"
      onClick={() => onSelect(t)}
      aria-pressed={active}
      style={delay(120 + index * 60)}
      className={`nc-rise nc-magnet group relative overflow-hidden rounded-2xl border p-4 text-left transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
        active
          ? 'border-[#2563EB] bg-[#2563EB]/5 shadow-[0_12px_30px_-14px_rgba(37,99,235,.5)] dark:bg-[#2563EB]/10'
          : 'border-[#BFDBFE]/60 bg-white hover:border-[#2563EB]/50 dark:border-white/10 dark:bg-[#1E293B]/60'
      }`}
    >
      <span className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${t.tone} ${active ? 'opacity-100' : 'opacity-0'} transition-opacity`} aria-hidden="true" />
      <span className={`grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${t.tone}`}>
        <Icon className="h-5 w-5" />
      </span>
      <p className="mt-3 font-display text-sm font-bold text-[#1E3A8A] dark:text-white">{t.title}</p>
      <p className="mt-1 line-clamp-2 text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{t.blurb}</p>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {t.chips.map((c) => (
          <span key={c} className="rounded-md bg-[#2563EB]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA]">{c}</span>
        ))}
      </div>
      <span className={`absolute right-3 top-3 grid h-5 w-5 place-items-center rounded-full border transition-all ${active ? 'border-[#2563EB] bg-[#2563EB] text-white nc-pop' : 'border-[#BFDBFE] text-transparent dark:border-white/20'}`}>
        <Check className="h-3 w-3" />
      </span>
    </button>
  );
}

function IdeaChip({ text, onPick }) {
  return (
    <button
      type="button"
      onClick={() => onPick(text)}
      className="nc-magnet inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE]/70 bg-white/60 px-3 py-1.5 text-[11px] font-bold text-[#1E3A8A]/70 transition-colors hover:border-[#2563EB]/50 hover:text-[#2563EB] dark:border-white/10 dark:bg-white/5 dark:text-[#BFDBFE]/70 dark:hover:text-white"
    >
      <Lightbulb className="h-3 w-3" /> {text.length > 46 ? `${text.slice(0, 46)}…` : text}
    </button>
  );
}

function Toggle({ options, value, onChange, ariaLabel }) {
  return (
    <div className="inline-flex rounded-xl bg-[#2563EB]/10 p-1" role="group" aria-label={ariaLabel}>
      {options.map((o) => {
        const Icon = o.icon;
        return (
          <button
            key={o.id}
            type="button"
            aria-pressed={value === o.id}
            onClick={() => onChange(o.id)}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
              value === o.id
                ? 'bg-white text-[#1E3A8A] shadow-sm dark:bg-[#2563EB] dark:text-white'
                : 'text-[#1E3A8A]/60 hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white'
            }`}
          >
            {Icon && <Icon className="h-3.5 w-3.5" />}
            {o.label}
          </button>
        );
      })}
    </div>
  );
}

function GenerationOverlay({ progress, prompt }) {
  const line = useTypewriter('Reading your prompt… designing modules… writing materials… building quizzes…', 18);
  return (
    <Panel className="nc-rise relative overflow-hidden p-6">
      <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#60A5FA]/25 blur-3xl nc-glow" aria-hidden="true" />
      <div className="relative flex items-center gap-3">
        <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white shadow-lg">
          <RefreshCw className="h-5 w-5 nc-spin" />
        </span>
        <div className="min-w-0">
          <p className="font-display text-sm font-extrabold text-[#1E3A8A] dark:text-white">Generating your course</p>
          <p className="truncate text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
            {line}<span className="nc-caret">▍</span>
          </p>
        </div>
        <span className="ml-auto font-display text-2xl font-extrabold tabular-nums text-[#2563EB] dark:text-[#60A5FA]">{progress}%</span>
      </div>

      <div className="relative mt-5 h-2.5 overflow-hidden rounded-full bg-[#DBEAFE] dark:bg-white/10">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-[width] duration-300"
          style={{ width: `${progress}%` }}
        />
        <span className="nc-scan pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-white/40 to-transparent dark:from-white/10" />
      </div>

      <div className="mt-5 rounded-xl border border-[#BFDBFE]/60 bg-[#F0F7FF]/70 p-3 text-xs font-medium italic text-[#1E3A8A]/70 dark:border-white/10 dark:bg-[#0F172A]/40 dark:text-[#BFDBFE]/70">
        “{prompt.length > 140 ? `${prompt.slice(0, 140)}…` : prompt}”
      </div>
    </Panel>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function NewCourse() {
  const nav = useNavigate();

  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [audience, setAudience] = useState('beginner');
  const [length, setLength] = useState('standard');
  const [template, setTemplate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const progress = useGenerationProgress(loading);
  const promptRef = useRef(null);
  const composeRef = useRef(null);

  const step = err ? 'describe' : loading ? 'generate' : 'describe';

  const effectivePrompt = useMemo(() => {
    if (!prompt.trim()) return '';
    const bits = [`Audience: ${audience}.`, `Target length: ${length}.`];
    return `${prompt.trim()}\n\n${bits.join(' ')}`;
  }, [prompt, audience, length]);

  const canSubmit = prompt.trim().length >= 12 && !loading;

  /* "/" focuses the prompt, Esc clears */
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      const typing = tag === 'INPUT' || tag === 'TEXTAREA';
      if (e.key === '/' && !typing) {
        e.preventDefault();
        promptRef.current?.focus();
      }
      if (e.key === 'Escape' && typing) {
        document.activeElement?.blur();
      }
      if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && canSubmit) {
        e.preventDefault();
        composeRef.current?.requestSubmit();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [canSubmit]);

  const applyTemplate = (t) => {
    const next = template?.id === t.id ? null : t;
    setTemplate(next);
    if (next) {
      setPrompt(next.prompt);
      if (!title.trim()) setTitle(next.title);
      promptRef.current?.focus();
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const c = await api.generateCourse({ prompt: effectivePrompt, title: title.trim() || undefined });
      nav(`/teacher/course/${c.id}`);
    } catch (e2) {
      setErr(e2);
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setPrompt('');
    setTitle('');
    setAudience('beginner');
    setLength('standard');
    setTemplate(null);
    setErr(null);
    promptRef.current?.focus();
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <style>{STYLES}</style>

      {/* ============ HERO ============ */}
      <section className="nc-rise relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-7 text-white shadow-[0_24px_60px_-18px_rgba(37,99,235,.5)] sm:p-9">
        <div className="nc-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="nc-float pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#60A5FA]/25 blur-3xl" aria-hidden="true" />
        <div className="nc-float-slow pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#BFDBFE]/15 blur-3xl" aria-hidden="true" />

        <div className="relative z-10">
          <Link
            to="/teacher"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#DCEAF7] backdrop-blur-md transition-colors hover:bg-white/20"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to dashboard
          </Link>

          <h1 className="nc-title mt-5 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
            Generate a course
          </h1>
          <p className="mt-2 max-w-xl text-sm font-medium text-white/70">
            Describe what you want to teach. AI builds modules, materials and quizzes — you refine and publish.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <Stepper step={step} />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5 text-[11px] font-bold text-white/80 backdrop-blur-md">
              <Command className="h-3 w-3" /> Ctrl/⌘ + Enter to generate · / to focus
            </span>
          </div>
        </div>
      </section>

      {/* ============ TEMPLATES ============ */}
      <section aria-label="Start from a template">
        <SectionTitle
          icon={Wand2}
          right={<span className="text-[11px] font-bold text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45">Click to prefill · click again to clear</span>}
        >
          Start from a template
        </SectionTitle>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {TEMPLATES.map((t, i) => (
            <TemplateCard key={t.id} t={t} index={i} active={template?.id === t.id} onSelect={applyTemplate} />
          ))}
        </div>
      </section>

      {/* ============ COMPOSER ============ */}
      <div className="grid gap-5 lg:grid-cols-3">
        <Panel className="nc-rise p-6 lg:col-span-2" style={delay(200)}>
          <SectionTitle icon={Sparkles}>Describe your course</SectionTitle>

          <form ref={composeRef} onSubmit={submit} className="space-y-5">
            <Field label="Course title (optional)">
              <input
                className="input"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Python Foundations"
                disabled={loading}
              />
            </Field>

            <Field
              label="Prompt"
              hint='Example: "Create a Python learning website with coding exercises."'
            >
              <div className="relative">
                <textarea
                  ref={promptRef}
                  className="input min-h-[140px] resize-y"
                  required
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value);
                    if (template) setTemplate(null);
                  }}
                  placeholder="What should students learn, and how? Mention topics, difficulty, and any exercises or quizzes you want."
                  disabled={loading}
                />
                <span className="pointer-events-none absolute bottom-2 right-3 text-[10px] font-bold tabular-nums text-[#1E3A8A]/35 dark:text-[#BFDBFE]/35">
                  {prompt.trim().length} chars
                </span>
              </div>
            </Field>

            <div className="flex flex-wrap gap-2">
              {PROMPT_IDEAS.map((idea) => (
                <IdeaChip key={idea} text={idea} onPick={(t) => { setPrompt(t); setTemplate(null); promptRef.current?.focus(); }} />
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  <GraduationCap className="h-3.5 w-3.5" /> Audience
                </p>
                <Toggle options={AUDIENCE} value={audience} onChange={setAudience} ariaLabel="Audience" />
              </div>
              <div>
                <p className="mb-2 flex items-center gap-1.5 text-xs font-bold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  <Clock className="h-3.5 w-3.5" /> Length
                </p>
                <Toggle options={LENGTHS} value={length} onChange={setLength} ariaLabel="Course length" />
              </div>
            </div>

            {err && <ErrorBox error={err} />}

            {loading ? (
              <GenerationOverlay progress={progress} prompt={effectivePrompt} />
            ) : (
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Button type="submit" disabled={!canSubmit}>
                  <Sparkles className="h-4 w-4" /> Generate course
                </Button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-bold text-[#1E3A8A]/60 transition-colors hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white"
                >
                  <X className="h-3.5 w-3.5" /> Clear
                </button>
                {!canSubmit && prompt.trim().length > 0 && (
                  <span className="text-[11px] font-semibold text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45">
                    Add a little more detail to continue.
                  </span>
                )}
              </div>
            )}
          </form>
        </Panel>

        {/* ============ LIVE PREVIEW ============ */}
        <div className="space-y-5">
          <Panel className="nc-rise p-6" style={delay(260)}>
            <SectionTitle icon={Lightbulb}>Live preview</SectionTitle>
            <p className="text-xs font-bold text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45">Course title</p>
            <p className="mt-1 font-display text-lg font-extrabold text-[#1E3A8A] dark:text-white">
              {title.trim() || <span className="text-[#1E3A8A]/30 dark:text-[#BFDBFE]/30">Untitled course</span>}
            </p>

            <div className="mt-4 space-y-2.5">
              {[
                ['Audience', AUDIENCE.find((a) => a.id === audience)?.label],
                ['Length', LENGTHS.find((l) => l.id === length)?.label],
                ['Template', template?.title || 'Custom'],
              ].map(([k, v]) => (
                <div key={k} className="flex items-center justify-between text-xs">
                  <span className="font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">{k}</span>
                  <span className="rounded-md bg-[#2563EB]/10 px-2 py-0.5 font-bold text-[#2563EB] dark:text-[#60A5FA]">{v}</span>
                </div>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-[#BFDBFE]/60 bg-[#F0F7FF]/70 p-3 dark:border-white/10 dark:bg-[#0F172A]/40">
              <p className="text-[10px] font-bold uppercase tracking-wide text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45">Prompt preview</p>
              <p className="mt-1 line-clamp-4 text-xs font-medium leading-relaxed text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70">
                {prompt.trim() || 'Your prompt will appear here.'}
              </p>
            </div>
          </Panel>

          <div className="nc-rise relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] p-6 text-white shadow-[0_20px_50px_-18px_rgba(37,99,235,.55)]" style={delay(320)}>
            <div className="nc-float pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#60A5FA]/30 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <p className="flex items-center gap-2 text-sm font-extrabold"><Sparkles className="h-4 w-4" /> What you get</p>
              <ul className="mt-3 space-y-2 text-xs font-medium text-white/85">
                {['Structured modules with objectives', 'Generated materials and examples', 'Quizzes to check mastery', 'Editable before publishing'].map((x) => (
                  <li key={x} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-300" /> {x}
                  </li>
                ))}
              </ul>
              <Link
                to="/teacher"
                className="group mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Back to dashboard <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}