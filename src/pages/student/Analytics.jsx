import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid,
  RadarChart, PolarGrid, PolarAngleAxis, Radar,
  BarChart, Bar as RBar,
  RadialBarChart, RadialBar, PolarRadiusAxis,
} from 'recharts';
import { TrendingUp, TrendingDown, Target, Sparkles } from 'lucide-react';
import { useTheme } from '../../lib/theme.jsx';

/* =====================================================================
   SAMPLE DATA  (replace with your real API / store data later)
   ===================================================================== */

const TOPICS = [
  { id: 'num', title: 'Number Systems', mastery: 92 },
  { id: 'frac', title: 'Fractions & Decimals', mastery: 84 },
  { id: 'alg', title: 'Algebra Basics', mastery: 71 },
  { id: 'geo', title: 'Geometry Foundations', mastery: 63 },
  { id: 'lin', title: 'Linear Equations', mastery: 46 },
  { id: 'quad', title: 'Quadratic Equations', mastery: 28 },
];

const WEEKLY = [
  { day: 'Mon', minutes: 40, goal: 45 },
  { day: 'Tue', minutes: 55, goal: 45 },
  { day: 'Wed', minutes: 30, goal: 45 },
  { day: 'Thu', minutes: 62, goal: 45 },
  { day: 'Fri', minutes: 48, goal: 45 },
  { day: 'Sat', minutes: 70, goal: 45 },
  { day: 'Sun', minutes: 35, goal: 45 },
];

const SUBJECTS = [
  { subject: 'Algebra', score: 74 },
  { subject: 'Geometry', score: 63 },
  { subject: 'Calculus', score: 41 },
  { subject: 'Statistics', score: 58 },
  { subject: 'Arithmetic', score: 90 },
  { subject: 'Logic', score: 66 },
];

const PROGRESS_OVER_TIME = [
  { week: 'W1', mastery: 22 },
  { week: 'W2', mastery: 29 },
  { week: 'W3', mastery: 35 },
  { week: 'W4', mastery: 41 },
  { week: 'W5', mastery: 50 },
  { week: 'W6', mastery: 55 },
  { week: 'W7', mastery: 62 },
  { week: 'W8', mastery: 67 },
];

/* =====================================================================
   THEME-AWARE CHART COLORS
   ===================================================================== */

function useChartColors() {
  const { theme } = useTheme();
  const dark = theme === 'dark';
  return {
    dark,
    primary: dark ? '#60A5FA' : '#2563EB',
    deep: '#1E3A8A',
    soft: '#60A5FA',
    tick: dark ? 'rgba(191,219,254,.7)' : 'rgba(30,58,138,.7)',
    grid: dark ? 'rgba(255,255,255,.08)' : 'rgba(37,99,235,.12)',
    track: dark ? 'rgba(255,255,255,.08)' : '#DBEAFE',
    goalBar: dark ? 'rgba(96,165,250,.18)' : '#BFDBFE',
    tooltip: {
      background: dark ? 'rgba(15,23,42,.95)' : 'rgba(255,255,255,.96)',
      border: `1px solid ${dark ? 'rgba(191,219,254,.15)' : 'rgba(191,219,254,.9)'}`,
      borderRadius: 14,
      color: dark ? '#fff' : '#1E3A8A',
      fontSize: 12,
      boxShadow: '0 20px 40px -15px rgba(37,99,235,.35)',
    },
  };
}

/* =====================================================================
   SMALL UI PIECES
   ===================================================================== */

const STYLES = `
@keyframes an-rise { from{opacity:0;transform:translateY(24px)} to{opacity:1;transform:translateY(0)} }
@keyframes an-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes an-aurora { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(5%,-4%,0) scale(1.12)} }
@keyframes an-pulse { 0%{transform:scale(.8);opacity:.7} 100%{transform:scale(2.2);opacity:0} }

.an-rise { opacity:0; animation: an-rise .8s cubic-bezier(.2,.7,.2,1) forwards; }
.an-aurora { animation: an-aurora 18s ease-in-out infinite; }

.an-grad-text {
  background: linear-gradient(100deg,#1E3A8A 0%,#2563EB 40%,#1E3A8A 70%,#2563EB 100%);
  background-size: 200% auto;
  -webkit-background-clip:text; background-clip:text; color:transparent;
  animation: an-shimmer 8s linear infinite;
}
.dark .an-grad-text {
  background-image: linear-gradient(100deg,#BFDBFE 0%,#60A5FA 40%,#BFDBFE 70%,#60A5FA 100%);
}

.an-card { position:relative; overflow:hidden; --mx:50%; --my:50%;
  transition: transform .35s ease, box-shadow .35s ease, border-color .35s ease; }
.an-card::before {
  content:''; position:absolute; inset:0; opacity:0; pointer-events:none; transition:opacity .35s ease;
  background: radial-gradient(380px circle at var(--mx) var(--my), rgba(96,165,250,.18), transparent 60%);
}
.an-card:hover { transform: translateY(-4px); }
.an-card:hover::before { opacity:1; }

@media (prefers-reduced-motion: reduce) {
  .an-rise { animation:none; opacity:1; }
  .an-aurora { animation:none; }
}
`;

function Card({ children, className = '', delay = 0 }) {
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };
  return (
    <div
      onMouseMove={onMove}
      style={{ animationDelay: `${delay}ms` }}
      className={`an-rise an-card rounded-[1.75rem] p-6 bg-white dark:bg-[#1E293B]/60 border border-[#BFDBFE]/60 dark:border-white/10 hover:border-[#2563EB]/50 dark:hover:border-[#60A5FA]/30 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] hover:shadow-[0_30px_70px_-25px_rgba(37,99,235,.4)] backdrop-blur-xl ${className}`}
    >
      <div className="relative">{children}</div>
    </div>
  );
}

function CardTitle({ title, sub, right }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-3">
      <div>
        <h3 className="font-display text-base font-bold tracking-tight text-[#1E3A8A] dark:text-white">{title}</h3>
        {sub && <p className="mt-0.5 text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{sub}</p>}
      </div>
      {right && (
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-xl bg-[#2563EB]/10 dark:bg-white/10 ring-1 ring-[#2563EB]/15 dark:ring-white/10">
          {right}
        </span>
      )}
    </div>
  );
}

function PageHeader({ title, sub }) {
  return (
    <div className="relative mb-8">
      <div className="an-aurora pointer-events-none absolute -top-16 -left-10 h-56 w-56 rounded-full bg-[#60A5FA]/25 dark:bg-[#2563EB]/20 blur-[90px]" />
      <div className="relative an-rise">
        <span className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#2563EB]/10 dark:bg-white/10 px-3 py-1 text-[10px] font-extrabold uppercase tracking-widest text-[#1E3A8A] dark:text-[#BFDBFE] ring-1 ring-[#2563EB]/20 dark:ring-white/10">
          <Sparkles className="h-3 w-3" /> Sample data
        </span>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight an-grad-text">{title}</h1>
        {sub && <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">{sub}</p>}
      </div>
    </div>
  );
}

/* Animated progress bar. `tone` picks the gradient. */
function Bar({ value, tone = 'brand' }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setW(Math.max(0, Math.min(100, value))));
    return () => cancelAnimationFrame(id);
  }, [value]);
  const tones = {
    brand: 'from-[#2563EB] to-[#60A5FA]',
    success: 'from-emerald-500 to-emerald-300',
    warning: 'from-amber-500 to-amber-300',
  };
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#DBEAFE] dark:bg-white/10">
      <div
        className={`h-full rounded-full bg-gradient-to-r ${tones[tone]} transition-[width] duration-1000 ease-out`}
        style={{ width: `${w}%` }}
      />
    </div>
  );
}

function useCountUp(to, dur = 1400) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const start = performance.now();
    let raf;
    const tick = (t) => {
      const p = Math.min((t - start) / dur, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 4))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to, dur]);
  return n;
}

function Row({ label, value, tone, children }) {
  return (
    <div>
      <div className="mb-1.5 flex justify-between text-sm">
        <span className="font-semibold text-[#1E3A8A] dark:text-white">{label}</span>
        <span className="font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{value}%</span>
      </div>
      {children ?? <Bar value={value} tone={tone} />}
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function Analytics() {
  const c = useChartColors();
  const axis = { tickLine: false, axisLine: false, tick: { fill: c.tick, fontSize: 11 } };

  const mastery = Object.fromEntries(TOPICS.map((t) => [t.id, t.mastery]));
  const overall = Math.round(TOPICS.reduce((a, t) => a + t.mastery, 0) / TOPICS.length);
  const shown = useCountUp(overall);
  const ranked = [...TOPICS].sort((a, b) => b.mastery - a.mastery);

  const goals = [
    { t: 'Reach 60% in Linear Equations', v: Math.min(100, Math.round((mastery.lin / 60) * 100)) },
    { t: 'Study 5 hours this week', v: 82 },
    { t: 'Complete 2 diagnostics', v: 50 },
  ];

  return (
    <div className="mx-auto w-full max-w-7xl">
      <style>{STYLES}</style>
      <PageHeader title="Learning Analytics" sub="All figures are sample data for demonstration" />

      <div className="grid gap-5 lg:grid-cols-3">
        {/* Overall mastery */}
        <Card delay={50}>
          <CardTitle title="Overall Mastery" sub="Across Mathematics" />
          <div className="relative h-52">
            <ResponsiveContainer>
              <RadialBarChart innerRadius="72%" outerRadius="100%" data={[{ v: overall }]} startAngle={90} endAngle={-270}>
                <defs>
                  <linearGradient id="an-radial" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#1E3A8A" />
                  </linearGradient>
                </defs>
                <PolarRadiusAxis type="number" domain={[0, 100]} tick={false} axisLine={false} />
                <RadialBar dataKey="v" cornerRadius={20} fill="url(#an-radial)" background={{ fill: c.track }} />
              </RadialBarChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 grid place-items-center">
              <div className="text-center">
                <p className="font-display text-5xl font-extrabold an-grad-text">{shown}%</p>
                <p className="mt-1 flex items-center justify-center gap-1 text-xs font-bold text-emerald-600 dark:text-emerald-300">
                  <TrendingUp className="h-3 w-3" /> +28 pts in 8 weeks
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Progress over time */}
        <Card className="lg:col-span-2" delay={120}>
          <CardTitle title="Learning Progress Over Time" sub="Weekly mastery average" />
          <div className="h-56">
            <ResponsiveContainer>
              <AreaChart data={PROGRESS_OVER_TIME}>
                <defs>
                  <linearGradient id="an-area" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={c.primary} stopOpacity={0.45} />
                    <stop offset="100%" stopColor={c.primary} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={c.grid} />
                <XAxis dataKey="week" {...axis} />
                <YAxis {...axis} width={30} />
                <Tooltip contentStyle={c.tooltip} />
                <Area dataKey="mastery" stroke={c.primary} strokeWidth={2.5} fill="url(#an-area)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Radar */}
        <Card delay={190}>
          <CardTitle title="Subject-wise Performance" />
          <div className="h-60">
            <ResponsiveContainer>
              <RadarChart data={SUBJECTS}>
                <PolarGrid stroke={c.grid} />
                <PolarAngleAxis dataKey="subject" tick={{ fill: c.tick, fontSize: 10 }} />
                <Tooltip contentStyle={c.tooltip} />
                <Radar dataKey="score" stroke={c.primary} strokeWidth={2} fill={c.primary} fillOpacity={0.3} />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Weekly activity */}
        <Card className="lg:col-span-2" delay={260}>
          <CardTitle title="Weekly Learning Activity" sub="Minutes studied vs. 45-min daily goal" />
          <div className="h-60">
            <ResponsiveContainer>
              <BarChart data={WEEKLY}>
                <defs>
                  <linearGradient id="an-bar" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#60A5FA" />
                    <stop offset="100%" stopColor="#2563EB" />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={c.grid} />
                <XAxis dataKey="day" {...axis} />
                <YAxis {...axis} width={30} />
                <Tooltip contentStyle={c.tooltip} cursor={{ fill: c.dark ? 'rgba(255,255,255,.04)' : 'rgba(37,99,235,.06)' }} />
                <RBar dataKey="goal" fill={c.goalBar} radius={[6, 6, 0, 0]} />
                <RBar dataKey="minutes" fill="url(#an-bar)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Strongest */}
        <Card delay={330}>
          <CardTitle title="Strongest Topics" right={<TrendingUp className="h-4 w-4 text-emerald-600 dark:text-emerald-300" />} />
          <div className="space-y-4">
            {ranked.slice(0, 3).map((t) => (
              <Row key={t.id} label={t.title} value={t.mastery} tone="success" />
            ))}
          </div>
        </Card>

        {/* Needs improvement */}
        <Card delay={400}>
          <CardTitle title="Requires Improvement" right={<TrendingDown className="h-4 w-4 text-amber-600 dark:text-amber-300" />} />
          <div className="space-y-4">
            {ranked.slice(-3).reverse().map((t) => (
              <Link key={t.id} to={`/app/map?topic=${t.id}`} className="block rounded-xl transition-opacity hover:opacity-80">
                <Row label={t.title} value={t.mastery} tone="warning" />
              </Link>
            ))}
          </div>
        </Card>

        {/* Goals */}
        <Card delay={470}>
          <CardTitle title="Next Learning Goals" right={<Target className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" />} />
          <div className="space-y-4">
            {goals.map((g) => (
              <Row key={g.t} label={g.t} value={g.v} />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}