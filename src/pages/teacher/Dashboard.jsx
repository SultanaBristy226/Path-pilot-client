import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Plus, BookOpen, Users, Sparkles, FolderOpen, ArrowRight, Layers, Search, LayoutGrid,
  List, Video, TrendingUp, TrendingDown, AlertTriangle, Send, Check, Trophy, FileText,
  MessageSquare, UserPlus, ChevronDown, X,
} from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import { Button, ErrorBox, Empty } from '../../components/ui.jsx';
import { useAuth } from '../../lib/auth.jsx';

/* =====================================================================
   SAMPLE DATA
   Courses, modules and materials come from your API (api.listCourses).
   Everything below is sample data so the layout is complete. Replace each
   constant with a real endpoint when it is ready. Sections that use sample
   data show a small "Sample" tag.
   ===================================================================== */

const SAMPLE_STUDENTS_TOTAL = 128;

const ENGAGEMENT = {
  '7d': {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    values: [42, 58, 51, 74, 69, 38, 63],
  },
  '30d': {
    labels: Array.from({ length: 30 }, (_, i) => `Day ${i + 1}`),
    values: Array.from({ length: 30 }, (_, i) => Math.round(52 + 16 * Math.sin(i / 3) + (i % 5) * 3 + i * 0.5)),
  },
};

const TOPIC_MASTERY = [
  { name: 'Arithmetic', v: 88 },
  { name: 'Fractions', v: 74 },
  { name: 'Algebra Basics', v: 63 },
  { name: 'Linear Equations', v: 52 },
  { name: 'Quadratics', v: 41 },
  { name: 'Functions', v: 35 },
];

const AT_RISK = [
  { id: 1, name: 'Nusrat Jahan', course: 'Algebra', progress: 22, note: 'No activity for 6 days' },
  { id: 2, name: 'Tanvir Hasan', course: 'Algebra', progress: 31, note: 'Failed the last 2 quizzes' },
  { id: 3, name: 'Mahin Rahman', course: 'Functions', progress: 38, note: 'Stuck on Quadratics' },
  { id: 4, name: 'Sadia Akter', course: 'Fractions', progress: 44, note: 'Late on 3 assignments' },
];

const ACTIVITY = [
  { id: 1, icon: Trophy, text: '14 students passed the Algebra Basics quiz', time: '20 min ago' },
  { id: 2, icon: FileText, text: 'New material added to Linear Equations', time: '2 hours ago' },
  { id: 3, icon: MessageSquare, text: '5 new questions in the doubt forum', time: '4 hours ago' },
  { id: 4, icon: UserPlus, text: '3 students joined Quadratics', time: 'Yesterday' },
];

const SESSIONS = [
  { id: 1, title: 'Live doubt session', when: 'Today, 8:00 PM', course: 'Algebra', today: true },
  { id: 2, title: 'Assignment review', when: 'Tomorrow, 10:00 AM', course: 'Functions', today: false },
];

const ACCENTS = [
  'from-[#2563EB] to-[#1E3A8A]',
  'from-[#0EA5E9] to-[#2563EB]',
  'from-[#6366F1] to-[#2563EB]',
  'from-emerald-500 to-[#2563EB]',
];

/* =====================================================================
   STYLES AND SMALL HELPERS
   ===================================================================== */

const STYLES = `
@keyframes tp-rise { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes tp-float { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(4%,-5%,0) scale(1.1)} }
@keyframes tp-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes tp-draw { to{stroke-dashoffset:0} }
@keyframes tp-fade { from{opacity:0} to{opacity:1} }
@keyframes tp-pulse { 0%{box-shadow:0 0 0 0 rgba(16,185,129,.55)} 70%{box-shadow:0 0 0 8px rgba(16,185,129,0)} 100%{box-shadow:0 0 0 0 rgba(16,185,129,0)} }

.tp-rise { animation: tp-rise .7s cubic-bezier(.2,.7,.2,1) backwards; }
.tp-float { animation: tp-float 18s ease-in-out infinite; }
.tp-float-slow { animation: tp-float 26s ease-in-out infinite reverse; }
.tp-draw { stroke-dasharray:1; stroke-dashoffset:1; animation: tp-draw 1.4s cubic-bezier(.2,.7,.2,1) .2s forwards; }
.tp-fade { opacity:0; animation: tp-fade 1s ease .9s forwards; }
.tp-live { animation: tp-pulse 2s infinite; }

.tp-title {
  background: linear-gradient(100deg,#FFFFFF 0%,#BFDBFE 45%,#FFFFFF 75%,#93C5FD 100%);
  background-size: 200% auto; -webkit-background-clip:text; background-clip:text; color:transparent;
  animation: tp-shimmer 9s linear infinite;
}

.tp-grid-bg {
  background-image:
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%);
}

.tp-spot {
  background-image: radial-gradient(260px circle at var(--mx,-999px) var(--my,-999px), rgba(96,165,250,.16), transparent 65%);
}

.tp-skel {
  background: linear-gradient(100deg, rgba(37,99,235,.06) 30%, rgba(96,165,250,.18) 50%, rgba(37,99,235,.06) 70%);
  background-size: 200% 100%; animation: tp-shimmer 1.6s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .tp-rise,.tp-float,.tp-float-slow,.tp-title,.tp-fade,.tp-live,.tp-skel { animation:none !important; }
  .tp-fade { opacity:1; }
  .tp-draw { animation:none !important; stroke-dashoffset:0; }
}
`;

const delay = (ms) => ({ animationDelay: `${ms}ms` });

function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

function useCountUp(target, duration = 1100) {
  const [v, setV] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion()) { setV(target); return undefined; }
    let raf;
    let start;
    const tick = (t) => {
      if (start === undefined) start = t;
      const p = Math.min(1, (t - start) / duration);
      setV(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return v;
}

/** Mounts false, flips to true on the next frame, so width and offset transitions play. */
function useMounted() {
  const [m, setM] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setM(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return m;
}

/** Surface with a soft light that follows the cursor. */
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
      className={`tp-spot rounded-[1.75rem] border border-[#BFDBFE]/60 bg-white/85 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/70 ${className}`}
    >
      {children}
    </div>
  );
}

function SampleTag() {
  return (
    <span className="rounded-md bg-[#2563EB]/10 px-1.5 py-0.5 text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA]">
      Sample
    </span>
  );
}

function SectionTitle({ icon: Icon, children, sample, right }) {
  return (
    <div className="mb-5 flex items-center justify-between gap-3">
      <h2 className="flex items-center gap-2 font-display text-lg font-extrabold text-[#1E3A8A] dark:text-white">
        <Icon className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" /> {children}
        {sample && <SampleTag />}
      </h2>
      {right}
    </div>
  );
}

/* =====================================================================
   STAT CARD
   ===================================================================== */

function StatCard({ label, value, icon: Icon, tone, sample, index }) {
  const n = useCountUp(value);
  return (
    <Panel className="tp-rise group flex items-center gap-4 p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_45px_-18px_rgba(37,99,235,.35)]" style={delay(120 + index * 70)}>
      <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-gradient-to-br text-white shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${tone}`}>
        <Icon className="h-6 w-6" />
      </span>
      <div className="min-w-0">
        <p className="flex items-center gap-2 text-xs font-bold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
          {label} {sample && <SampleTag />}
        </p>
        <p className="font-display text-3xl font-extrabold tabular-nums text-[#1E3A8A] dark:text-white">{n}</p>
      </div>
    </Panel>
  );
}

/* =====================================================================
   ENGAGEMENT CHART (SVG, draws itself, hover tooltip)
   ===================================================================== */

const CW = 640;
const CH = 230;
const PX = 38;
const PT = 16;
const PB = 30;

function EngagementChart({ values, labels }) {
  const [hover, setHover] = useState(null);
  const n = values.length;
  const max = Math.max(20, Math.ceil(Math.max(...values) / 20) * 20);
  const x = (i) => PX + (i * (CW - PX * 2)) / (n - 1);
  const y = (v) => PT + (1 - v / max) * (CH - PT - PB);
  const pts = values.map((v, i) => [x(i), y(v)]);

  const line = pts
    .map((p, i) => {
      if (i === 0) return `M${p[0]},${p[1]}`;
      const mid = (pts[i - 1][0] + p[0]) / 2;
      return `C${mid},${pts[i - 1][1]} ${mid},${p[1]} ${p[0]},${p[1]}`;
    })
    .join(' ');
  const area = `${line} L${x(n - 1)},${CH - PB} L${x(0)},${CH - PB} Z`;
  const step = n > 10 ? 5 : 1;

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    setHover(Math.round(ratio * (n - 1)));
  };

  return (
    <div className="relative">
      <svg
        viewBox={`0 0 ${CW} ${CH}`}
        className="block h-auto w-full"
        role="img"
        aria-label={`Active students per day. Peak ${Math.max(...values)}, average ${Math.round(values.reduce((a, b) => a + b, 0) / n)}.`}
      >
        <defs>
          <linearGradient id="tp-area" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
          </linearGradient>
        </defs>

        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const gy = PT + (1 - t) * (CH - PT - PB);
          return (
            <g key={t}>
              <line x1={PX} x2={CW - PX} y1={gy} y2={gy} className="stroke-[#BFDBFE]/70 dark:stroke-white/10" strokeDasharray={t === 0 ? '' : '4 6'} />
              <text x={PX - 8} y={gy + 4} textAnchor="end" className="fill-[#1E3A8A]/50 text-[10px] font-semibold dark:fill-[#BFDBFE]/50">
                {Math.round(max * t)}
              </text>
            </g>
          );
        })}

        <path d={area} fill="url(#tp-area)" className="tp-fade" />
        <path d={line} pathLength="1" fill="none" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" className="tp-draw" />

        {labels.map((l, i) =>
          i % step === 0 ? (
            <text key={i} x={x(i)} y={CH - 8} textAnchor="middle" className="fill-[#1E3A8A]/50 text-[10px] font-semibold dark:fill-[#BFDBFE]/50">
              {n > 10 ? l.replace('Day ', 'D') : l}
            </text>
          ) : null,
        )}

        {hover !== null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={PT} y2={CH - PB} stroke="#3B82F6" strokeOpacity="0.4" strokeDasharray="3 4" />
            <circle cx={x(hover)} cy={y(values[hover])} r="6" className="fill-white stroke-[#3B82F6]" strokeWidth="3" />
          </g>
        )}

        <rect
          x={PX}
          y={PT}
          width={CW - PX * 2}
          height={CH - PT - PB}
          fill="transparent"
          onMouseMove={onMove}
          onMouseLeave={() => setHover(null)}
        />
      </svg>

      {hover !== null && (
        <div
          className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-full rounded-xl bg-[#1E3A8A] px-3 py-1.5 text-center text-xs font-bold text-white shadow-xl dark:bg-white dark:text-[#0F172A]"
          style={{ left: `${(x(hover) / CW) * 100}%`, top: `${(y(values[hover]) / CH) * 100 - 3}%` }}
        >
          <span className="block text-[10px] font-semibold opacity-70">{labels[hover]}</span>
          {values[hover]} active
        </div>
      )}
    </div>
  );
}

/* =====================================================================
   SMALL VISUALS
   ===================================================================== */

function Ring({ value, size = 44 }) {
  const mounted = useMounted();
  const r = (size - 6) / 2;
  const c = 2 * Math.PI * r;
  const color = value >= 40 ? '#F59E0B' : '#F43F5E';
  return (
    <span className="relative grid shrink-0 place-items-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth="4" className="stroke-[#DBEAFE] dark:stroke-white/10" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={mounted ? c * (1 - value / 100) : c}
          style={{ transition: 'stroke-dashoffset 1.2s cubic-bezier(.2,.7,.2,1)' }}
        />
      </svg>
      <span className="absolute text-[10px] font-extrabold text-[#1E3A8A] dark:text-white">{value}%</span>
    </span>
  );
}

function MasteryBar({ name, v, index }) {
  const mounted = useMounted();
  const tone =
    v >= 75 ? 'from-emerald-500 to-emerald-400'
    : v >= 55 ? 'from-[#2563EB] to-[#60A5FA]'
    : v >= 40 ? 'from-amber-500 to-amber-400'
    : 'from-rose-500 to-rose-400';
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-xs font-bold">
        <span className="text-[#1E3A8A] dark:text-white">{name}</span>
        <span className="tabular-nums text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{v}%</span>
      </div>
      <div className="h-2.5 overflow-hidden rounded-full bg-[#DBEAFE] dark:bg-white/10">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${tone}`}
          style={{
            width: mounted ? `${v}%` : '0%',
            transition: `width 1.1s cubic-bezier(.2,.7,.2,1) ${index * 90}ms`,
          }}
        />
      </div>
    </div>
  );
}

function Initials({ name }) {
  const t = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-xs font-extrabold text-white shadow-md">
      {t}
    </span>
  );
}

/* =====================================================================
   COURSES
   ===================================================================== */

function CourseCard({ c, index, list }) {
  const mods = c.modules?.length || 0;
  const mats = c.materials?.length || 0;
  return (
    <Panel
      className={`tp-rise group relative overflow-hidden p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_24px_50px_-18px_rgba(37,99,235,.4)] ${
        list ? 'flex flex-col gap-4 sm:flex-row sm:items-center' : 'flex flex-col'
      }`}
      style={delay(60 + index * 60)}
    >
      <span className={`absolute left-0 top-0 h-full w-1 bg-gradient-to-b ${ACCENTS[index % ACCENTS.length]} opacity-80`} aria-hidden="true" />

      <div className={`flex min-w-0 items-start gap-4 pl-2 ${list ? 'sm:flex-1' : ''}`}>
        <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br text-white shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-3 ${ACCENTS[index % ACCENTS.length]}`}>
          <BookOpen className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h3 className="truncate font-display text-lg font-bold text-[#1E3A8A] transition-colors group-hover:text-[#2563EB] dark:text-white dark:group-hover:text-[#60A5FA]">
            {c.title}
          </h3>
          <p className="mt-1 line-clamp-2 text-sm font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{c.description}</p>
        </div>
      </div>

      <div className={`flex items-center gap-2 pl-2 ${list ? '' : 'mt-4'}`}>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-[11px] font-bold text-[#2563EB] dark:text-[#60A5FA]">
          <Layers className="h-3 w-3" /> {mods} {mods === 1 ? 'module' : 'modules'}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-2.5 py-1 text-[11px] font-bold text-[#2563EB] dark:text-[#60A5FA]">
          <FolderOpen className="h-3 w-3" /> {mats}
        </span>
      </div>

      <Link
        to={`/teacher/course/${c.id}`}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#2563EB]/10 px-4 py-2.5 text-sm font-bold text-[#2563EB] transition-all hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:text-[#60A5FA] dark:hover:text-white ${
          list ? '' : 'mt-5 w-full'
        }`}
      >
        Manage <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </Panel>
  );
}

function CourseSkeletons() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden="true">
      {[0, 1, 2].map((i) => (
        <div key={i} className="tp-skel h-44 rounded-[1.75rem] border border-[#BFDBFE]/40 dark:border-white/10" />
      ))}
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { data: courses, loading, error, refetch } = useAsync(() => api.listCourses(), []);

  const [range, setRange] = useState('7d');
  const [nudged, setNudged] = useState({});
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('title');
  const [view, setView] = useState('grid');
  const searchRef = useRef(null);
  const coursesRef = useRef(null);

  const totalModules = courses?.reduce((n, c) => n + (c.modules?.length || 0), 0) || 0;
  const totalMaterials = courses?.reduce((n, c) => n + (c.materials?.length || 0), 0) || 0;

  const firstName = (user?.name || 'Teacher').split(' ')[0];
  const hour = new Date().getHours();
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening';
  const today = new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

  /* press "/" to jump to course search */
  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const eng = ENGAGEMENT[range];
  const avg = Math.round(eng.values.reduce((a, b) => a + b, 0) / eng.values.length);
  const half = Math.floor(eng.values.length / 2);
  const firstAvg = eng.values.slice(0, half).reduce((a, b) => a + b, 0) / half;
  const lastAvg = eng.values.slice(-half).reduce((a, b) => a + b, 0) / half;
  const change = Math.round(((lastAvg - firstAvg) / firstAvg) * 100);

  const weakest = useMemo(() => TOPIC_MASTERY.reduce((a, b) => (b.v < a.v ? b : a)), []);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = (courses || []).filter(
      (c) => !q || c.title?.toLowerCase().includes(q) || c.description?.toLowerCase().includes(q),
    );
    const by = {
      title: (a, b) => (a.title || '').localeCompare(b.title || ''),
      modules: (a, b) => (b.modules?.length || 0) - (a.modules?.length || 0),
      materials: (a, b) => (b.materials?.length || 0) - (a.materials?.length || 0),
    };
    return [...list].sort(by[sort]);
  }, [courses, query, sort]);

  const stats = [
    { label: 'Active courses', value: courses?.length || 0, icon: BookOpen, tone: 'from-[#2563EB] to-[#1E3A8A]' },
    { label: 'Total modules', value: totalModules, icon: Sparkles, tone: 'from-emerald-500 to-emerald-700' },
    { label: 'Course materials', value: totalMaterials, icon: FolderOpen, tone: 'from-amber-500 to-amber-600' },
    { label: 'Students', value: SAMPLE_STUDENTS_TOTAL, icon: Users, tone: 'from-[#6366F1] to-[#4338CA]', sample: true },
  ];

  return (
    <div className="space-y-6 pb-10">
      <style>{STYLES}</style>

      {/* ============ HERO ============ */}
      <section className="tp-rise relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-7 text-white shadow-[0_24px_60px_-18px_rgba(37,99,235,.5)] sm:p-10">
        <div className="tp-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="tp-float pointer-events-none absolute -right-28 -top-28 h-72 w-72 rounded-full bg-[#60A5FA]/25 blur-3xl" aria-hidden="true" />
        <div className="tp-float-slow pointer-events-none absolute -bottom-28 -left-24 h-72 w-72 rounded-full bg-[#BFDBFE]/15 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#DCEAF7] backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Teacher workspace
            </span>
            <h1 className="tp-title mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl lg:text-5xl">
              {greeting}, {firstName}
            </h1>
            <p className="mt-3 max-w-xl text-base font-medium text-white/70">
              Build courses with AI, see where students struggle, and act on it before they fall behind.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/teacher/new"
                className="group inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-bold text-[#1E3A8A] shadow-lg shadow-black/20 transition-all hover:-translate-y-0.5 hover:bg-[#F0F7FF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                <Plus className="h-4 w-4 transition-transform group-hover:rotate-90" /> Create course
              </Link>
              <button
                type="button"
                onClick={() => coursesRef.current?.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' })}
                className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                My courses <ChevronDown className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="w-full shrink-0 rounded-3xl border border-white/15 bg-white/10 p-5 backdrop-blur-xl lg:w-72">
            <p className="text-xs font-bold text-white/60">{today}</p>
            <p className="mt-3 text-[11px] font-bold text-white/60">Next session</p>
            <div className="mt-2 flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/15">
                <Video className="h-5 w-5" />
              </span>
              <div>
                <p className="text-sm font-bold leading-tight">{SESSIONS[0].title}</p>
                <p className="mt-1 text-xs font-semibold text-[#BFDBFE]">{SESSIONS[0].when}</p>
              </div>
            </div>
            <p className="mt-4 text-[10px] font-semibold text-white/40">Sample session</p>
          </div>
        </div>
      </section>

      {/* ============ STATS ============ */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Overview">
        {stats.map((s, i) => <StatCard key={s.label} {...s} index={i} />)}
      </section>

      {/* ============ ROW A: engagement + needs attention ============ */}
      <section className="grid gap-5 lg:grid-cols-3">
        <Panel className="tp-rise p-6 lg:col-span-2" style={delay(200)}>
          <SectionTitle
            icon={TrendingUp}
            sample
            right={
              <div className="inline-flex rounded-xl bg-[#2563EB]/10 p-1" role="group" aria-label="Date range">
                {['7d', '30d'].map((r) => (
                  <button
                    key={r}
                    type="button"
                    aria-pressed={range === r}
                    onClick={() => setRange(r)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all ${
                      range === r
                        ? 'bg-white text-[#1E3A8A] shadow-sm dark:bg-[#2563EB] dark:text-white'
                        : 'text-[#1E3A8A]/60 hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white'
                    }`}
                  >
                    {r === '7d' ? '7 days' : '30 days'}
                  </button>
                ))}
              </div>
            }
          >
            Student engagement
          </SectionTitle>

          <div className="mb-4 flex flex-wrap items-end gap-x-8 gap-y-2">
            <div>
              <p className="text-xs font-bold text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">Average active students</p>
              <p className="font-display text-3xl font-extrabold tabular-nums text-[#1E3A8A] dark:text-white">{avg}</p>
            </div>
            <span
              className={`mb-1 inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                change >= 0
                  ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                  : 'bg-rose-500/10 text-rose-700 dark:text-rose-300'
              }`}
            >
              {change >= 0 ? <TrendingUp className="h-3.5 w-3.5" /> : <TrendingDown className="h-3.5 w-3.5" />}
              {change >= 0 ? '+' : ''}{change}% vs first half
            </span>
          </div>

          <EngagementChart key={range} values={eng.values} labels={eng.labels} />
        </Panel>

        <Panel className="tp-rise p-6" style={delay(260)}>
          <SectionTitle icon={AlertTriangle} sample>Needs attention</SectionTitle>
          <ul className="space-y-3">
            {AT_RISK.map((s) => {
              const sent = nudged[s.id];
              return (
                <li key={s.id} className="flex items-center gap-3 rounded-2xl border border-[#BFDBFE]/50 bg-[#F0F7FF]/70 p-3 transition-colors hover:border-[#2563EB]/40 dark:border-white/5 dark:bg-[#0F172A]/40">
                  <Initials name={s.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#1E3A8A] dark:text-white">{s.name}</p>
                    <p className="truncate text-[11px] font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{s.note}</p>
                    <button
                      type="button"
                      disabled={sent}
                      onClick={() => setNudged((n) => ({ ...n, [s.id]: true }))}
                      className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-bold text-[#2563EB] transition-colors hover:underline disabled:no-underline disabled:opacity-70 dark:text-[#60A5FA]"
                    >
                      {sent ? <Check className="h-3 w-3" /> : <Send className="h-3 w-3" />}
                      {sent ? 'Nudge sent' : 'Send a nudge'}
                    </button>
                  </div>
                  <Ring value={s.progress} />
                </li>
              );
            })}
          </ul>
        </Panel>
      </section>

      {/* ============ ROW B: mastery, insight + sessions, activity ============ */}
      <section className="grid gap-5 lg:grid-cols-3">
        <Panel className="tp-rise p-6" style={delay(300)}>
          <SectionTitle icon={Layers} sample>Class mastery</SectionTitle>
          <div className="space-y-4">
            {TOPIC_MASTERY.map((t, i) => <MasteryBar key={t.name} {...t} index={i} />)}
          </div>
        </Panel>

        <div className="space-y-5">
          <div className="tp-rise relative overflow-hidden rounded-[1.75rem] bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] p-6 text-white shadow-[0_20px_50px_-18px_rgba(37,99,235,.55)]" style={delay(340)}>
            <div className="tp-float pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-[#60A5FA]/30 blur-3xl" aria-hidden="true" />
            <div className="relative">
              <p className="flex items-center gap-2 text-sm font-extrabold">
                <Sparkles className="h-4 w-4" /> AI insight
                <span className="rounded-md bg-white/15 px-1.5 py-0.5 text-[10px] font-bold text-white/80">Sample</span>
              </p>
              <p className="mt-3 text-sm font-medium leading-relaxed text-white/85">
                {weakest.name} is your class's weakest topic at {weakest.v}% average mastery. A short practice module before the next session should help.
              </p>
              <Link
                to="/teacher/new"
                className="group mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-xs font-bold text-[#1E3A8A] transition-all hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                Generate practice module <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          <Panel className="tp-rise p-6" style={delay(380)}>
            <SectionTitle icon={Video} sample>Live sessions</SectionTitle>
            <ul className="space-y-3">
              {SESSIONS.map((s) => (
                <li key={s.id} className="flex items-center gap-3">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                    <Video className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-[#1E3A8A] dark:text-white">{s.title}</p>
                    <p className="text-[11px] font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{s.when} in {s.course}</p>
                  </div>
                  {s.today && <span className="tp-live h-2.5 w-2.5 shrink-0 rounded-full bg-emerald-500" title="Today" />}
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <Panel className="tp-rise p-6" style={delay(420)}>
          <SectionTitle icon={MessageSquare} sample>Recent activity</SectionTitle>
          <ul className="relative space-y-5 before:absolute before:bottom-2 before:left-[17px] before:top-2 before:w-px before:bg-[#BFDBFE] dark:before:bg-white/10">
            {ACTIVITY.map((a) => (
              <li key={a.id} className="relative flex gap-3">
                <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-[#BFDBFE] bg-white text-[#2563EB] dark:border-white/10 dark:bg-[#1E293B] dark:text-[#60A5FA]">
                  <a.icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold leading-snug text-[#1E3A8A] dark:text-white">{a.text}</p>
                  <p className="mt-0.5 text-[11px] font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">{a.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </section>

      {/* ============ COURSES ============ */}
      <section ref={coursesRef} className="scroll-mt-24 pt-2">
        <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="flex items-center gap-2 font-display text-2xl font-extrabold text-[#1E3A8A] dark:text-white">
            <BookOpen className="h-6 w-6 text-[#2563EB] dark:text-[#60A5FA]" /> Your courses
            {courses && <span className="text-sm font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">{courses.length}</span>}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <label className="relative">
              <span className="sr-only">Search courses</span>
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45" />
              <input
                ref={searchRef}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search courses (press /)"
                className="w-64 rounded-xl border border-[#BFDBFE]/70 bg-white py-2.5 pl-10 pr-9 text-sm font-medium text-[#1E3A8A] outline-none transition-all placeholder:text-[#1E3A8A]/40 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 dark:border-white/10 dark:bg-[#1E293B]/70 dark:text-white dark:placeholder:text-[#BFDBFE]/40"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-md text-[#1E3A8A]/50 hover:bg-[#2563EB]/10 dark:text-[#BFDBFE]/50"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </label>

            <label>
              <span className="sr-only">Sort courses</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="rounded-xl border border-[#BFDBFE]/70 bg-white px-3 py-2.5 text-sm font-bold text-[#1E3A8A] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 dark:border-white/10 dark:bg-[#1E293B] dark:text-white"
              >
                <option value="title">Name A to Z</option>
                <option value="modules">Most modules</option>
                <option value="materials">Most materials</option>
              </select>
            </label>

            <div className="inline-flex rounded-xl bg-[#2563EB]/10 p-1" role="group" aria-label="Layout">
              {[['grid', LayoutGrid, 'Grid view'], ['list', List, 'List view']].map(([v, Icon, label]) => (
                <button
                  key={v}
                  type="button"
                  aria-label={label}
                  aria-pressed={view === v}
                  onClick={() => setView(v)}
                  className={`grid h-9 w-9 place-items-center rounded-lg transition-all ${
                    view === v
                      ? 'bg-white text-[#2563EB] shadow-sm dark:bg-[#2563EB] dark:text-white'
                      : 'text-[#1E3A8A]/60 hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                </button>
              ))}
            </div>
          </div>
        </div>

        {loading && <CourseSkeletons />}
        {error && <ErrorBox error={error} onRetry={refetch} />}

        {!loading && !error && courses?.length === 0 && (
          <Empty
            title="No courses yet"
            hint="Generate your first AI course in seconds."
            action={<Link to="/teacher/new"><Button>Create Course</Button></Link>}
          />
        )}

        {!loading && courses?.length > 0 && visible.length === 0 && (
          <div className="rounded-[1.75rem] border border-dashed border-[#BFDBFE] p-10 text-center dark:border-white/10">
            <p className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">No courses match "{query}"</p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="mt-2 text-sm font-bold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
            >
              Clear search
            </button>
          </div>
        )}

        <div className={view === 'grid' ? 'grid gap-5 sm:grid-cols-2 lg:grid-cols-3' : 'grid gap-4'}>
          {visible.map((c, i) => <CourseCard key={c.id} c={c} index={i} list={view === 'list'} />)}
        </div>
      </section>
    </div>
  );
}