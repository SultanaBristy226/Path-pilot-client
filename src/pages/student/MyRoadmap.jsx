import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Signal, Lock, CheckCircle2, CircleDot, PlayCircle, X } from 'lucide-react';

/* =====================================================================
   SAMPLE DATA  (replace with your real API data later)
   Topics are listed in prerequisite order, so the roadmap reads top to bottom.
   Keep ids and prereqs the same as KnowledgeMap.jsx.
   ===================================================================== */

const TOPICS = [
  { id: 'arith', title: 'Arithmetic',       prereqs: [],                 difficulty: 'Easy',   minutes: 25, description: 'Operations on whole numbers, percentages and order of operations.', action: 'Practice percentage and mental-math drills.' },
  { id: 'frac',  title: 'Fractions',        prereqs: ['arith'],          difficulty: 'Easy',   minutes: 30, description: 'Adding, multiplying and converting fractions and decimals.',       action: 'Work through fraction addition with unlike denominators.' },
  { id: 'ratio', title: 'Ratios',           prereqs: ['arith'],          difficulty: 'Easy',   minutes: 25, description: 'Comparing quantities with ratios, rates and proportions.',         action: 'Solve 5 ratio word problems.' },
  { id: 'alg',   title: 'Algebra Basics',   prereqs: ['frac', 'ratio'],  difficulty: 'Medium', minutes: 40, description: 'Variables, expressions and simplifying with the distributive law.', action: 'Simplify 10 expressions, then check each step.' },
  { id: 'lin',   title: 'Linear Equations', prereqs: ['alg'],            difficulty: 'Medium', minutes: 45, description: 'Solving one-variable equations and reading slope and intercept.',  action: 'Solve equations that need two or more steps.' },
  { id: 'ineq',  title: 'Inequalities',     prereqs: ['lin'],            difficulty: 'Medium', minutes: 35, description: 'Solving and graphing linear inequalities on a number line.',       action: 'Practice flipping the sign when dividing by a negative.' },
  { id: 'quad',  title: 'Quadratics',       prereqs: ['alg', 'lin'],     difficulty: 'Hard',   minutes: 55, description: 'Factoring, roots and the quadratic formula.',                      action: 'Factor 6 quadratics, then verify with the formula.' },
  { id: 'func',  title: 'Functions',        prereqs: ['lin', 'quad'],    difficulty: 'Hard',   minutes: 50, description: 'Function notation, evaluating f(x) and reading graphs.',           action: 'Evaluate f(x) for several inputs and sketch the graph.' },
];

const BY_ID = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
const INITIAL_MASTERY = { arith: 90, frac: 72, ratio: 85, alg: 55, lin: 30, ineq: 0, quad: 0, func: 0 };

/* ---------- status (same rules as KnowledgeMap.jsx) ---------- */

const STATUS = {
  mastered: { label: 'Mastered',       icon: CheckCircle2, text: 'text-emerald-600 dark:text-emerald-300', chip: 'bg-emerald-500/10', ring: 'border-emerald-500', bar: 'from-emerald-500 to-emerald-400' },
  learning: { label: 'In progress',    icon: CircleDot,    text: 'text-[#2563EB] dark:text-[#60A5FA]',     chip: 'bg-[#2563EB]/10',   ring: 'border-[#2563EB]',   bar: 'from-[#2563EB] to-[#60A5FA]' },
  ready:    { label: 'Ready to start', icon: PlayCircle,   text: 'text-amber-600 dark:text-amber-300',     chip: 'bg-amber-500/10',   ring: 'border-amber-500',   bar: 'from-amber-500 to-amber-400' },
  locked:   { label: 'Locked',         icon: Lock,         text: 'text-slate-500 dark:text-slate-400',     chip: 'bg-slate-400/15',   ring: 'border-slate-400',   bar: 'from-slate-400 to-slate-300' },
};

const FILTERS = ['all', 'mastered', 'learning', 'ready', 'locked'];

function statusOf(t, mastery) {
  const m = mastery[t.id];
  if (m >= 80) return 'mastered';
  if (m >= 40) return 'learning';
  return t.prereqs.every((p) => mastery[p] >= 40) ? 'ready' : 'locked';
}

/* =====================================================================
   UI PIECES
   ===================================================================== */

function Bar({ value, tone }) {
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DBEAFE] dark:bg-white/10">
      <div
        className={`h-full rounded-full bg-gradient-to-r transition-[width] duration-700 ease-out ${tone}`}
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

function DetailModal({ topic, mastery, status, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [onClose]);

  const stats = [
    ['Mastery', `${mastery[topic.id]}%`],
    ['Difficulty', topic.difficulty],
    ['Time', `${topic.minutes}m`],
  ];

  return (
    <div className="fixed inset-0 z-50 grid place-items-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="roadmap-dialog-title"
        className="animate-fade-in relative w-full max-w-md rounded-[1.75rem] border border-[#BFDBFE]/70 bg-white p-6 shadow-[0_24px_60px_-15px_rgba(37,99,235,.35)] dark:border-white/10 dark:bg-[#1E293B]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-lg text-[#1E3A8A] hover:bg-[#2563EB]/10 dark:text-[#BFDBFE] dark:hover:bg-white/10"
        >
          <X className="h-4 w-4" />
        </button>

        <span className={`text-xs font-bold ${STATUS[status].text}`}>{STATUS[status].label}</span>
        <h2 id="roadmap-dialog-title" className="mt-1 pr-8 font-display text-xl font-extrabold text-[#1E3A8A] dark:text-white">
          {topic.title}
        </h2>
        <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">{topic.description}</p>

        <div className="mt-5 grid grid-cols-3 gap-3 text-center">
          {stats.map(([k, v]) => (
            <div key={k} className="rounded-xl bg-[#2563EB]/10 p-3 dark:bg-white/5">
              <p className="text-[11px] font-semibold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">{k}</p>
              <p className="mt-1 text-sm font-extrabold text-[#1E3A8A] dark:text-white">{v}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-3.5">
          <p className="text-xs font-bold text-[#2563EB] dark:text-[#60A5FA]">Recommended action</p>
          <p className="mt-1 text-sm font-medium text-[#1E3A8A] dark:text-white">{topic.action}</p>
        </div>

        <Link
          to={`/student/map?topic=${topic.id}`}
          className="mt-5 block rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] py-2.5 text-center text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,.6)] transition-all hover:-translate-y-0.5 dark:from-[#60A5FA] dark:to-[#2563EB]"
        >
          Open in Knowledge Map
        </Link>
      </div>
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function MyRoadmap() {
  const [mastery, setMastery] = useState(INITIAL_MASTERY);
  const [filter, setFilter] = useState('all');
  const [detail, setDetail] = useState(null);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(''), 2500);
    return () => clearTimeout(id);
  }, [note]);

  const study = (t, amount, message) => {
    setMastery((m) => ({ ...m, [t.id]: Math.min(100, m[t.id] + amount) }));
    setNote(message);
  };

  const list = TOPICS.filter((t) => filter === 'all' || statusOf(t, mastery) === filter);
  const done = TOPICS.filter((t) => statusOf(t, mastery) === 'mastered').length;

  return (
    <div className="mx-auto w-full max-w-4xl pb-10">
      {/* header */}
      <div className="mb-6">
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1E3A8A] dark:text-white sm:text-4xl">My Roadmap</h1>
        <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">
          Mathematics. {done} of {TOPICS.length} topics mastered.
        </p>
      </div>

      {/* filters */}
      <div className="mb-6 flex flex-wrap gap-2">
        {FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
            className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
              filter === f
                ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] dark:text-white'
                : 'border-[#BFDBFE] text-[#1E3A8A]/60 hover:text-[#2563EB] dark:border-white/10 dark:text-[#BFDBFE]/60 dark:hover:text-white'
            }`}
          >
            {f === 'all' ? 'All topics' : STATUS[f].label}
          </button>
        ))}
      </div>

      {/* timeline */}
      <ol className="relative space-y-4 before:absolute before:bottom-2 before:left-[19px] before:top-2 before:w-px before:bg-[#BFDBFE] dark:before:bg-white/10">
        {list.length === 0 && (
          <p className="rounded-2xl border border-dashed border-[#BFDBFE] p-10 text-center text-sm font-medium text-[#1E3A8A]/60 dark:border-white/10 dark:text-[#BFDBFE]/60">
            No topics in this state yet.
          </p>
        )}

        {list.map((t) => {
          const st = statusOf(t, mastery);
          const meta = STATUS[st];
          const Icon = meta.icon;
          return (
            <li key={t.id} className="animate-fade-in relative flex gap-4">
              <span className={`relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 bg-[#F0F7FF] dark:bg-[#0F172A] ${meta.ring}`}>
                <Icon className={`h-4 w-4 ${meta.text}`} />
              </span>

              <div
                className={`flex-1 rounded-[1.5rem] border border-[#BFDBFE]/60 bg-white p-5 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] dark:border-white/10 dark:bg-[#1E293B]/60 ${
                  st === 'locked' ? 'opacity-60' : ''
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-base font-bold text-[#1E3A8A] dark:text-white">{t.title}</h3>
                      <span className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${meta.text} ${meta.chip}`}>{meta.label}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">{t.description}</p>
                  </div>
                  <div className="flex gap-4 text-xs font-semibold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                    <span className="flex items-center gap-1"><Signal className="h-3.5 w-3.5" />{t.difficulty}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3.5 w-3.5" />{t.minutes} min</span>
                  </div>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1"><Bar value={mastery[t.id]} tone={meta.bar} /></div>
                  <span className="w-10 text-right text-xs font-bold text-[#1E3A8A] dark:text-white">{mastery[t.id]}%</span>
                </div>

                <p className="mt-3 text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  Prerequisites: {t.prereqs.length ? t.prereqs.map((p) => BY_ID[p].title).join(', ') : 'None'}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {st === 'mastered' ? (
                    <button
                      type="button"
                      onClick={() => study(t, 2, `Reviewed ${t.title}`)}
                      className="rounded-lg border border-[#BFDBFE] px-3.5 py-2 text-xs font-bold text-[#1E3A8A] transition-colors hover:bg-[#2563EB]/10 dark:border-white/10 dark:text-[#BFDBFE] dark:hover:bg-white/10"
                    >
                      Review topic
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled={st === 'locked'}
                      onClick={() => study(t, 8, `Started ${t.title}. Lesson completed, mastery +8% (simulated)`)}
                      className="rounded-lg bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-3.5 py-2 text-xs font-bold text-white transition-all hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 dark:from-[#60A5FA] dark:to-[#2563EB]"
                    >
                      {st === 'locked' ? 'Locked' : 'Start learning'}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setDetail(t)}
                    className="rounded-lg px-3.5 py-2 text-xs font-bold text-[#1E3A8A]/60 transition-colors hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white"
                  >
                    View details
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      {detail && (
        <DetailModal
          topic={detail}
          mastery={mastery}
          status={statusOf(detail, mastery)}
          onClose={() => setDetail(null)}
        />
      )}

      {note && (
        <p
          role="status"
          className="animate-fade-in fixed bottom-6 right-6 z-[60] max-w-xs rounded-xl bg-[#1E3A8A] px-4 py-3 text-sm font-semibold text-white shadow-2xl dark:bg-white dark:text-[#0F172A]"
        >
          {note}
        </p>
      )}
    </div>
  );
}