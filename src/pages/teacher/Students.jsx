import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, X, Users, CheckCircle2, AlertTriangle, MoonStar, ChevronRight, Send, Check,
  Flame, Clock, Target, TrendingUp, Plus,
} from 'lucide-react';
import {
  PremiumStyles, PageTitle, Panel, StatTile, Initials, MasteryBar, Toast, useNote, delay,
} from '../../components/Premium.jsx';

/* =====================================================================
   SAMPLE DATA  (replace with your real API data later)
   Status is derived from the numbers below, so changing the data keeps
   the filters, counts and suggested actions consistent.
   ===================================================================== */

const TOPICS = ['Arithmetic', 'Fractions', 'Algebra Basics', 'Linear Equations', 'Quadratics', 'Functions'];
const TOPIC_OFFSET = [14, 8, 0, -8, -16, -22];

const STUDENTS = [
  { id: 1,  name: 'Nusrat Jahan',   sid: 'CSE-24-101', course: 'Algebra',   progress: 22, avg: 41, streak: 0,  days: 6 },
  { id: 2,  name: 'Tanvir Hasan',   sid: 'CSE-24-102', course: 'Algebra',   progress: 31, avg: 38, streak: 1,  days: 2 },
  { id: 3,  name: 'Mahin Rahman',   sid: 'CSE-24-103', course: 'Functions', progress: 38, avg: 52, streak: 2,  days: 1 },
  { id: 4,  name: 'Sadia Akter',    sid: 'CSE-24-104', course: 'Fractions', progress: 44, avg: 47, streak: 0,  days: 3 },
  { id: 5,  name: 'Rafi Ahmed',     sid: 'CSE-24-105', course: 'Algebra',   progress: 71, avg: 78, streak: 9,  days: 0 },
  { id: 6,  name: 'Ishrat Karim',   sid: 'CSE-24-106', course: 'Functions', progress: 88, avg: 91, streak: 14, days: 0 },
  { id: 7,  name: 'Arif Hossain',   sid: 'CSE-24-107', course: 'Fractions', progress: 63, avg: 69, streak: 5,  days: 1 },
  { id: 8,  name: 'Lamia Chowdhury',sid: 'CSE-24-108', course: 'Algebra',   progress: 54, avg: 66, streak: 4,  days: 1 },
  { id: 9,  name: 'Zayan Mahmud',   sid: 'CSE-24-109', course: 'Functions', progress: 17, avg: 59, streak: 0,  days: 9 },
  { id: 10, name: 'Fariha Islam',   sid: 'CSE-24-110', course: 'Fractions', progress: 92, avg: 95, streak: 21, days: 0 },
  { id: 11, name: 'Shakil Mia',     sid: 'CSE-24-111', course: 'Algebra',   progress: 58, avg: 72, streak: 6,  days: 2 },
  { id: 12, name: 'Tasnim Sultana', sid: 'CSE-24-112', course: 'Functions', progress: 76, avg: 83, streak: 11, days: 0 },
];

const clamp = (n) => Math.max(5, Math.min(100, n));

function enrich(s) {
  const mastery = TOPICS.map((name, i) => ({
    name,
    v: clamp(s.avg + TOPIC_OFFSET[i] + (((s.id * 7 + i * 5) % 9) - 4)),
  }));
  let status = 'track';
  if (s.days >= 5) status = 'inactive';
  else if (s.avg < 50 || s.progress < 40) status = 'attention';
  const weakest = [...mastery].sort((a, b) => a.v - b.v);
  return { ...s, mastery, status, weak: weakest.slice(0, 2).map((m) => m.name) };
}

const ALL = STUDENTS.map(enrich);

const STATUS = {
  track:     { label: 'On track',        chip: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300', dot: 'bg-emerald-500' },
  attention: { label: 'Needs attention', chip: 'bg-amber-500/10 text-amber-700 dark:text-amber-300',       dot: 'bg-amber-500' },
  inactive:  { label: 'Inactive',        chip: 'bg-slate-400/15 text-slate-600 dark:text-slate-300',       dot: 'bg-slate-400' },
};

const FILTERS = [
  ['all', 'All students'],
  ['track', 'On track'],
  ['attention', 'Needs attention'],
  ['inactive', 'Inactive'],
];

const lastActive = (d) => (d === 0 ? 'Today' : d === 1 ? 'Yesterday' : `${d} days ago`);

function suggestion(s) {
  if (s.status === 'inactive') return `No activity for ${s.days} days. A personal message is more likely to bring them back than an automatic reminder.`;
  if (s.status === 'attention') return `Assign short practice on ${s.weak[0]}. Their lowest scores are in ${s.weak.join(' and ')}.`;
  return 'Doing well. Consider an advanced challenge so they stay engaged.';
}

/* =====================================================================
   DETAIL DRAWER
   ===================================================================== */

function Drawer({ s, onClose, sent, onMessage }) {
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const tiles = [
    [Target, 'Progress', `${s.progress}%`],
    [TrendingUp, 'Avg score', `${s.avg}%`],
    [Flame, 'Streak', `${s.streak} d`],
    [Clock, 'Last active', lastActive(s.days)],
  ];

  return (
    <div className="fixed inset-0 z-50">
      <div className="tp-overlay absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label={`${s.name} details`}
        className="tp-slide absolute right-0 top-0 flex h-full w-full max-w-md flex-col overflow-y-auto border-l border-[#BFDBFE]/60 bg-white shadow-2xl dark:border-white/10 dark:bg-[#111A2E]"
      >
        <div className="flex items-start gap-4 border-b border-[#BFDBFE]/60 p-6 dark:border-white/10">
          <Initials name={s.name} size="h-14 w-14 text-lg" />
          <div className="min-w-0 flex-1">
            <h2 className="truncate font-display text-xl font-extrabold text-[#1E3A8A] dark:text-white">{s.name}</h2>
            <p className="mt-0.5 font-mono text-xs font-semibold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{s.sid}</p>
            <span className={`mt-2 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${STATUS[s.status].chip}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${STATUS[s.status].dot}`} /> {STATUS[s.status].label}
            </span>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-[#1E3A8A] transition-colors hover:bg-[#2563EB]/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] dark:text-[#BFDBFE] dark:hover:bg-white/10"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-6 p-6">
          <div className="grid grid-cols-2 gap-3">
            {tiles.map(([Icon, k, v]) => (
              <div key={k} className="rounded-2xl bg-[#2563EB]/8 p-3.5 dark:bg-white/5">
                <p className="flex items-center gap-1.5 text-[11px] font-bold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  <Icon className="h-3.5 w-3.5" /> {k}
                </p>
                <p className="mt-1 font-display text-lg font-extrabold text-[#1E3A8A] dark:text-white">{v}</p>
              </div>
            ))}
          </div>

          <div>
            <h3 className="mb-3 font-display text-sm font-bold text-[#1E3A8A] dark:text-white">Topic mastery</h3>
            <div className="space-y-3.5">
              {s.mastery.map((m, i) => <MasteryBar key={m.name} {...m} index={i} />)}
            </div>
          </div>

          <div className="rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-4">
            <p className="text-xs font-bold text-[#2563EB] dark:text-[#60A5FA]">Suggested action</p>
            <p className="mt-1.5 text-sm font-medium leading-relaxed text-[#1E3A8A] dark:text-white">{suggestion(s)}</p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              disabled={sent}
              onClick={onMessage}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,.6)] transition-all hover:-translate-y-0.5 disabled:opacity-60 disabled:hover:translate-y-0 dark:from-[#60A5FA] dark:to-[#2563EB]"
            >
              {sent ? <Check className="h-4 w-4" /> : <Send className="h-4 w-4" />}
              {sent ? 'Message sent' : 'Send message'}
            </button>
            <Link
              to="/teacher/new"
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-[#BFDBFE] py-2.5 text-sm font-bold text-[#1E3A8A] transition-colors hover:bg-[#2563EB]/10 dark:border-white/10 dark:text-[#BFDBFE] dark:hover:bg-white/10"
            >
              <Plus className="h-4 w-4" /> Create practice
            </Link>
          </div>
        </div>
      </aside>
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function Students() {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState('all');
  const [sort, setSort] = useState('risk');
  const [openId, setOpenId] = useState(null);
  const [sent, setSent] = useState({});
  const [note, setNote] = useNote();
  const searchRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => {
      const tag = document.activeElement?.tagName;
      if (e.key === '/' && tag !== 'INPUT' && tag !== 'TEXTAREA' && openId === null) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [openId]);

  const counts = useMemo(() => {
    const c = { all: ALL.length, track: 0, attention: 0, inactive: 0 };
    ALL.forEach((s) => { c[s.status] += 1; });
    return c;
  }, []);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ALL.filter(
      (s) =>
        (filter === 'all' || s.status === filter) &&
        (!q || s.name.toLowerCase().includes(q) || s.sid.toLowerCase().includes(q) || s.course.toLowerCase().includes(q)),
    );
    const by = {
      risk: (a, b) => a.progress + a.avg - (b.progress + b.avg),
      name: (a, b) => a.name.localeCompare(b.name),
      score: (a, b) => b.avg - a.avg,
      active: (a, b) => a.days - b.days,
    };
    return [...list].sort(by[sort]);
  }, [query, filter, sort]);

  const open = ALL.find((s) => s.id === openId);

  const openStudent = (id, el) => { openerRef.current = el; setOpenId(id); };
  const closeStudent = () => {
    setOpenId(null);
    requestAnimationFrame(() => openerRef.current?.focus());
  };

  const message = (s) => {
    setSent((x) => ({ ...x, [s.id]: true }));
    setNote(`Message sent to ${s.name.split(' ')[0]} (simulated)`);
  };

  const avgMastery = Math.round(ALL.reduce((n, s) => n + s.avg, 0) / ALL.length);

  return (
    <div className="mx-auto w-full max-w-7xl pb-10">
      <PremiumStyles />
      <PageTitle title="Students" sub="Track progress, spot who is falling behind, and reach out in one click. All figures on this page are sample data." />

      <section className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4" aria-label="Overview">
        <StatTile index={0} label="Total students" value={counts.all} icon={Users} tone="from-[#2563EB] to-[#1E3A8A]" />
        <StatTile index={1} label="On track" value={counts.track} icon={CheckCircle2} tone="from-emerald-500 to-emerald-700" />
        <StatTile index={2} label="Need attention" value={counts.attention} icon={AlertTriangle} tone="from-amber-500 to-amber-600" />
        <StatTile index={3} label="Class average" value={avgMastery} icon={TrendingUp} tone="from-[#6366F1] to-[#4338CA]" />
      </section>

      {/* toolbar */}
      <div className="tp-rise mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between" style={delay(280)}>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by status">
          {FILTERS.map(([key, label]) => (
            <button
              key={key}
              type="button"
              aria-pressed={filter === key}
              onClick={() => setFilter(key)}
              className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                filter === key
                  ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] dark:text-white'
                  : 'border-[#BFDBFE] text-[#1E3A8A]/60 hover:text-[#2563EB] dark:border-white/10 dark:text-[#BFDBFE]/60 dark:hover:text-white'
              }`}
            >
              {label}
              <span className="rounded-full bg-[#2563EB]/10 px-1.5 text-[10px] tabular-nums text-[#2563EB] dark:text-[#60A5FA]">{counts[key]}</span>
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <label className="relative">
            <span className="sr-only">Search students</span>
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45" />
            <input
              ref={searchRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Name, ID or course (press /)"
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
            <span className="sr-only">Sort students</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="rounded-xl border border-[#BFDBFE]/70 bg-white px-3 py-2.5 text-sm font-bold text-[#1E3A8A] outline-none focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 dark:border-white/10 dark:bg-[#1E293B] dark:text-white"
            >
              <option value="risk">Most at risk first</option>
              <option value="name">Name A to Z</option>
              <option value="score">Highest score</option>
              <option value="active">Recently active</option>
            </select>
          </label>
        </div>
      </div>

      {/* list */}
      <Panel className="tp-rise overflow-hidden p-0" style={delay(340)}>
        <div className="hidden grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.4fr)_70px_110px_140px_20px] gap-4 border-b border-[#BFDBFE]/60 px-5 py-3 text-[11px] font-extrabold text-[#1E3A8A]/55 dark:border-white/10 dark:text-[#BFDBFE]/55 md:grid">
          <span>Student</span><span>Course</span><span>Progress</span><span>Score</span><span>Last active</span><span>Status</span><span />
        </div>

        {rows.length === 0 ? (
          <div className="p-10 text-center">
            <p className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">No students match these filters</p>
            <button
              type="button"
              onClick={() => { setQuery(''); setFilter('all'); }}
              className="mt-2 text-sm font-bold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <ul>
            {rows.map((s) => (
              <li key={s.id} className="border-b border-[#BFDBFE]/40 last:border-b-0 dark:border-white/5">
                <button
                  type="button"
                  onClick={(e) => openStudent(s.id, e.currentTarget)}
                  className="group grid w-full grid-cols-[auto_minmax(0,1fr)] items-center gap-x-4 gap-y-2 px-5 py-4 text-left transition-colors hover:bg-[#2563EB]/5 focus-visible:bg-[#2563EB]/5 focus-visible:outline-none dark:hover:bg-white/5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1.4fr)_70px_110px_140px_20px]"
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <Initials name={s.name} />
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-bold text-[#1E3A8A] dark:text-white">{s.name}</span>
                      <span className="block font-mono text-[11px] font-medium text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">{s.sid}</span>
                    </span>
                  </span>

                  <span className="hidden text-sm font-semibold text-[#1E3A8A]/75 dark:text-[#BFDBFE]/75 md:block">{s.course}</span>

                  <span className="hidden items-center gap-2 md:flex">
                    <span className="h-2 flex-1 overflow-hidden rounded-full bg-[#DBEAFE] dark:bg-white/10">
                      <span
                        className={`block h-full rounded-full bg-gradient-to-r ${s.progress < 40 ? 'from-amber-500 to-amber-400' : 'from-[#2563EB] to-[#60A5FA]'}`}
                        style={{ width: `${s.progress}%` }}
                      />
                    </span>
                    <span className="w-9 text-right text-xs font-bold tabular-nums text-[#1E3A8A] dark:text-white">{s.progress}%</span>
                  </span>

                  <span className="hidden text-sm font-bold tabular-nums text-[#1E3A8A] dark:text-white md:block">{s.avg}%</span>
                  <span className="hidden text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65 md:block">{lastActive(s.days)}</span>

                  <span className="col-span-2 flex flex-wrap items-center gap-2 md:col-span-1">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold ${STATUS[s.status].chip}`}>
                      <span className={`h-1.5 w-1.5 rounded-full ${STATUS[s.status].dot}`} /> {STATUS[s.status].label}
                    </span>
                    <span className="text-[11px] font-semibold text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55 md:hidden">
                      {s.course}, {s.progress}% done, {lastActive(s.days)}
                    </span>
                  </span>

                  <ChevronRight className="hidden h-4 w-4 text-[#1E3A8A]/40 transition-transform group-hover:translate-x-1 dark:text-[#BFDBFE]/40 md:block" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </Panel>

      {open && <Drawer s={open} onClose={closeStudent} sent={!!sent[open.id]} onMessage={() => message(open)} />}
      <Toast text={note} />
    </div>
  );
}