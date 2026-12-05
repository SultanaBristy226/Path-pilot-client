import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Video, MessageSquare, AlertCircle, Check, X, Clock, Search, 
  Sparkles, User, ArrowRight, ShieldAlert, Zap, CheckCircle2
} from 'lucide-react';
import { api } from '../../lib/api.js';
import { Button, ErrorBox, Empty } from '../../components/ui.jsx';
import { useAuth } from '../../lib/auth.jsx';

/* =====================================================================
   STYLES (Matching Dashboard & NewCourse)
   ===================================================================== */

const STYLES = `
@keyframes lr-rise { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
@keyframes lr-float { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(4%,-5%,0) scale(1.1)} }
@keyframes lr-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes lr-pulse { 0%{box-shadow:0 0 0 0 rgba(16,185,129,.55)} 70%{box-shadow:0 0 0 12px rgba(16,185,129,0)} 100%{box-shadow:0 0 0 0 rgba(16,185,129,0)} }
@keyframes lr-blink { 0%,100%{opacity:1} 50%{opacity:0} }
@keyframes lr-pop { 0%{transform:scale(.8);opacity:0} 60%{transform:scale(1.1)} 100%{transform:scale(1);opacity:1} }

.lr-rise { animation: lr-rise .7s cubic-bezier(.2,.7,.2,1) backwards; }
.lr-float { animation: lr-float 18s ease-in-out infinite; }
.lr-float-slow { animation: lr-float 26s ease-in-out infinite reverse; }
.lr-pop { animation: lr-pop .4s cubic-bezier(.2,.7,.2,1) backwards; }
.lr-caret { animation: lr-blink 1s steps(1) infinite; }

.lr-title {
  background: linear-gradient(100deg,#FFFFFF 0%,#BFDBFE 45%,#FFFFFF 75%,#93C5FD 100%);
  background-size: 200% auto; -webkit-background-clip:text; background-clip:text; color:transparent;
  animation: lr-shimmer 9s linear infinite;
}

.lr-grid-bg {
  background-image:
    linear-gradient(rgba(255,255,255,.06) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.06) 1px, transparent 1px);
  background-size: 36px 36px;
  mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%);
  -webkit-mask-image: radial-gradient(ellipse at 70% 30%, #000 10%, transparent 70%);
}

.lr-spot {
  background-image: radial-gradient(260px circle at var(--mx,-999px) var(--my,-999px), rgba(96,165,250,.16), transparent 65%);
}

.lr-live-dot { animation: lr-pulse 2s infinite; }

@media (prefers-reduced-motion: reduce) {
  .lr-rise,.lr-float,.lr-float-slow,.lr-title,.lr-pop,.lr-live-dot { animation:none !important; }
}
`;

const delay = (ms) => ({ animationDelay: `${ms}ms` });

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
      onMouseMove={onMove} onMouseLeave={onLeave} style={style}
      className={`lr-spot rounded-[1.75rem] border border-[#BFDBFE]/60 bg-white/85 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/70 ${className}`}
    >
      {children}
    </div>
  );
}

/* =====================================================================
   MOCK DATA (Replace with real API calls later)
   ===================================================================== */

const INITIAL_REQUESTS = [
  { id: 1, student: 'Nusrat Jahan', topic: 'Quadratics', message: 'I am stuck on factoring when the leading coefficient is not 1. Can we do a quick example?', time: '2 min ago', status: 'pending', isUrgent: true },
  { id: 2, student: 'Tanvir Hasan', topic: 'Linear Equations', message: 'Why does the sign flip when we multiply by a negative?', time: '15 min ago', status: 'pending', isUrgent: false },
  { id: 3, student: 'Mahin Rahman', topic: 'Fractions', message: 'I missed the last 10 minutes of the class. Can you review the last slide?', time: '24 min ago', status: 'pending', isUrgent: false },
  { id: 4, student: 'Sadia Akter', topic: 'Algebra Basics', message: 'Is the assignment due tonight or tomorrow?', time: '1 hr ago', status: 'pending', isUrgent: false },
];

/* =====================================================================
   SUB-COMPONENTS
   ===================================================================== */

function Initials({ name }) {
  const t = name.split(' ').map((w) => w[0]).slice(0, 2).join('');
  return (
    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] text-sm font-extrabold text-white shadow-md">
      {t}
    </span>
  );
}

function RequestCard({ req, onAction, index }) {
  const isPending = req.status === 'pending';
  const isAccepted = req.status === 'accepted';

  return (
    <Panel
      className={`lr-rise relative overflow-hidden p-5 transition-all duration-300 ${
        isPending ? 'hover:-translate-y-1 hover:border-[#2563EB]/50 hover:shadow-[0_15px_40px_-18px_rgba(37,99,235,.35)]' : 'opacity-60 grayscale-[20%]'
      }`}
      style={delay(100 + index * 60)}
    >
      {req.isUrgent && isPending && (
        <span className="absolute right-0 top-0 flex h-8 w-8 items-center justify-center rounded-bl-xl bg-rose-500/10 text-rose-500">
          <Zap className="h-4 w-4" />
        </span>
      )}

      <div className="flex gap-4">
        <Initials name={req.student} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">{req.student}</h3>
            <span className="rounded-md bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA]">
              {req.topic}
            </span>
            {req.isUrgent && isPending && (
              <span className="rounded-md bg-rose-500/10 px-2 py-0.5 text-[10px] font-bold text-rose-600 dark:text-rose-400">
                Urgent
              </span>
            )}
          </div>
          
          <p className={`mt-2 text-sm font-medium leading-relaxed ${isPending ? 'text-[#1E3A8A]/80 dark:text-[#BFDBFE]/80' : 'text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50'}`}>
            "{req.message}"
          </p>
          
          <div className="mt-4 flex items-center justify-between">
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-[#1E3A8A]/40 dark:text-[#BFDBFE]/40">
              <Clock className="h-3 w-3" /> {req.time}
            </span>

            {isPending ? (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => onAction(req.id, 'rejected')}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 text-xs font-bold text-rose-600 transition-colors hover:bg-rose-100 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-400 dark:hover:bg-rose-500/20"
                >
                  <X className="h-3.5 w-3.5" /> Dismiss
                </button>
                <button
                  onClick={() => onAction(req.id, 'accepted')}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white shadow-md transition-all hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-lg"
                >
                  <Video className="h-3.5 w-3.5" /> Join Live
                </button>
              </div>
            ) : (
              <span className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold ${
                isAccepted ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' : 'bg-slate-500/10 text-slate-500'
              }`}>
                {isAccepted ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />} 
                {isAccepted ? 'Accepted' : 'Dismissed'}
              </span>
            )}
          </div>
        </div>
      </div>
    </Panel>
  );
}

/* =====================================================================
   MAIN PAGE
   ===================================================================== */

export default function LiveRequests() {
  const { user } = useAuth();
  
  // Using local state for demo. Replace with useAsync(() => api.getLiveRequests())
  const [requests, setRequests] = useState(INITIAL_REQUESTS);
  const [filter, setFilter] = useState('pending'); // 'pending' | 'resolved'
  const [query, setQuery] = useState('');

  // Simulated "Live" feeling - auto update the timer
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setTick(t => t + 1), 10000); // every 10s
    return () => clearInterval(id);
  }, []);

  const handleAction = (id, newStatus) => {
    setRequests(prev => prev.map(r => r.id === id ? { ...r, status: newStatus } : r));
  };

  const visibleRequests = useMemo(() => {
    const q = query.trim().toLowerCase();
    return requests.filter(r => {
      const matchFilter = filter === 'pending' ? r.status === 'pending' : r.status !== 'pending';
      const matchQuery = !q || r.student.toLowerCase().includes(q) || r.topic.toLowerCase().includes(q) || r.message.toLowerCase().includes(q);
      return matchFilter && matchQuery;
    });
  }, [requests, filter, query]);

  const pendingCount = requests.filter(r => r.status === 'pending').length;

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-10">
      <style>{STYLES}</style>

      {/* ============ HERO ============ */}
      <section className="lr-rise relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-7 text-white shadow-[0_24px_60px_-18px_rgba(37,99,235,.5)] sm:p-9">
        <div className="lr-grid-bg pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="lr-float pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[#60A5FA]/25 blur-3xl" aria-hidden="true" />
        <div className="lr-float-slow pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-[#BFDBFE]/15 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-bold text-[#DCEAF7] backdrop-blur-md">
              <span className="lr-live-dot h-2 w-2 rounded-full bg-emerald-400" /> 
              Live Feed
            </div>
            <h1 className="lr-title mt-4 font-display text-3xl font-extrabold leading-tight sm:text-4xl">
              Live Requests
            </h1>
            <p className="mt-2 max-w-lg text-sm font-medium text-white/70">
              Respond to student doubts instantly, launch live sessions, or dismiss them to keep your queue clean.
            </p>
          </div>
          
          <div className="flex shrink-0 gap-3">
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
              <p className="text-[11px] font-bold uppercase tracking-wide text-white/60">In Queue</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-white">{pendingCount}</p>
            </div>
            <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-xl">
              <p className="text-[11px] font-bold uppercase tracking-wide text-white/60">Resolved</p>
              <p className="mt-1 font-display text-3xl font-extrabold text-white">{requests.length - pendingCount}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ============ TOOLBAR ============ */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Tabs */}
        <div className="inline-flex rounded-xl bg-[#2563EB]/10 p-1" role="group" aria-label="Filter requests">
          <button
            onClick={() => setFilter('pending')}
            aria-pressed={filter === 'pending'}
            className={`flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-bold transition-all ${
              filter === 'pending' ? 'bg-white text-[#1E3A8A] shadow-sm dark:bg-[#2563EB] dark:text-white' : 'text-[#1E3A8A]/60 hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white'
            }`}
          >
            Active Queue
            {pendingCount > 0 && (
              <span className="grid h-5 w-5 place-items-center rounded-full bg-[#2563EB] text-[10px] text-white dark:bg-white dark:text-[#2563EB]">
                {pendingCount}
              </span>
            )}
          </button>
          <button
            onClick={() => setFilter('resolved')}
            aria-pressed={filter === 'resolved'}
            className={`rounded-lg px-4 py-2 text-sm font-bold transition-all ${
              filter === 'resolved' ? 'bg-white text-[#1E3A8A] shadow-sm dark:bg-[#2563EB] dark:text-white' : 'text-[#1E3A8A]/60 hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white'
            }`}
          >
            Resolved
          </button>
        </div>

        {/* Search */}
        <label className="relative w-full max-w-xs">
          <span className="sr-only">Search requests</span>
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#1E3A8A]/45 dark:text-[#BFDBFE]/45" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by student or topic..."
            className="w-full rounded-xl border border-[#BFDBFE]/70 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-[#1E3A8A] outline-none transition-all placeholder:text-[#1E3A8A]/40 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/15 dark:border-white/10 dark:bg-[#1E293B]/70 dark:text-white dark:placeholder:text-[#BFDBFE]/40"
          />
        </label>
      </div>

      {/* ============ LIST ============ */}
      <section className="grid gap-4">
        {visibleRequests.length === 0 ? (
          <div className="lr-rise rounded-[1.75rem] border border-dashed border-[#BFDBFE] p-12 text-center dark:border-white/10">
            <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-emerald-500/10 text-emerald-500">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <p className="font-display text-lg font-bold text-[#1E3A8A] dark:text-white">All caught up!</p>
            <p className="mt-1 text-sm font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
              {filter === 'pending' ? 'No pending requests in the queue.' : 'No resolved requests match your search.'}
            </p>
          </div>
        ) : (
          visibleRequests.map((req, i) => (
            <RequestCard key={req.id} req={req} index={i} onAction={handleAction} />
          ))
        )}
      </section>
    </div>
  );
}