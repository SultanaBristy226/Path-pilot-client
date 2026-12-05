import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { MousePointerClick, ArrowRight, Check } from 'lucide-react';

/* =====================================================================
   SAMPLE DATA  (replace with your real API data later)
   mastery: 0-100 per topic. Later you can fill it from api.getLearningDna()
   ===================================================================== */

const TOPICS = {
  arith: { title: 'Arithmetic',       prereqs: [],                 description: 'Operations on whole numbers, percentages and order of operations.', action: 'Practice percentage and mental-math drills.' },
  frac:  { title: 'Fractions',        prereqs: ['arith'],          description: 'Adding, multiplying and converting fractions and decimals.',       action: 'Work through fraction addition with unlike denominators.' },
  ratio: { title: 'Ratios',           prereqs: ['arith'],          description: 'Comparing quantities with ratios, rates and proportions.',         action: 'Solve 5 ratio word problems.' },
  alg:   { title: 'Algebra Basics',   prereqs: ['frac', 'ratio'],  description: 'Variables, expressions and simplifying with the distributive law.', action: 'Simplify 10 expressions, then check each step.' },
  lin:   { title: 'Linear Equations', prereqs: ['alg'],            description: 'Solving one-variable equations and reading slope and intercept.',  action: 'Solve equations that need two or more steps.' },
  ineq:  { title: 'Inequalities',     prereqs: ['lin'],            description: 'Solving and graphing linear inequalities on a number line.',       action: 'Practice flipping the sign when dividing by a negative.' },
  quad:  { title: 'Quadratics',       prereqs: ['alg', 'lin'],     description: 'Factoring, roots and the quadratic formula.',                      action: 'Factor 6 quadratics, then verify with the formula.' },
  func:  { title: 'Functions',        prereqs: ['lin', 'quad'],    description: 'Function notation, evaluating f(x) and reading graphs.',           action: 'Evaluate f(x) for several inputs and sketch the graph.' },
};

const INITIAL_MASTERY = { arith: 90, frac: 72, ratio: 85, alg: 55, lin: 30, ineq: 0, quad: 0, func: 0 };

/* ---------- status ---------- */

const STATUS = {
  mastered: { label: 'Mastered',       text: 'text-emerald-600 dark:text-emerald-300', bar: 'from-emerald-500 to-emerald-400', dot: 'bg-emerald-500', node: 'fill-emerald-500/15 stroke-emerald-500' },
  learning: { label: 'In progress',    text: 'text-[#2563EB] dark:text-[#60A5FA]',     bar: 'from-[#2563EB] to-[#60A5FA]',     dot: 'bg-[#2563EB]',   node: 'fill-[#2563EB]/15 stroke-[#2563EB]' },
  ready:    { label: 'Ready to start', text: 'text-amber-600 dark:text-amber-300',     bar: 'from-amber-500 to-amber-400',     dot: 'bg-amber-500',   node: 'fill-amber-500/15 stroke-amber-500' },
  locked:   { label: 'Locked',         text: 'text-slate-500 dark:text-slate-400',     bar: 'from-slate-400 to-slate-300',     dot: 'bg-slate-400',   node: 'fill-slate-400/10 stroke-slate-400/60' },
};

function statusOf(id, mastery) {
  const m = mastery[id];
  if (m >= 80) return 'mastered';
  if (m >= 40) return 'learning';
  return TOPICS[id].prereqs.every((p) => mastery[p] >= 40) ? 'ready' : 'locked';
}

/* ---------- graph layout (computed once) ---------- */

const NODE_W = 150;
const NODE_H = 54;
const COL = 200;
const ROW = 88;
const PAD = 28;

const levelCache = {};
function levelOf(id) {
  if (levelCache[id] !== undefined) return levelCache[id];
  const p = TOPICS[id].prereqs;
  levelCache[id] = p.length ? 1 + Math.max(...p.map(levelOf)) : 0;
  return levelCache[id];
}

const IDS = Object.keys(TOPICS);
const byLevel = {};
IDS.forEach((id) => { (byLevel[levelOf(id)] ||= []).push(id); });
const MAX_LEVEL = Math.max(...Object.keys(byLevel).map(Number));
const MAX_ROWS = Math.max(...Object.values(byLevel).map((a) => a.length));
const GRAPH_W = PAD * 2 + MAX_LEVEL * COL + NODE_W;
const GRAPH_H = PAD * 2 + (MAX_ROWS - 1) * ROW + NODE_H;

const POS = {};
Object.entries(byLevel).forEach(([lv, ids]) => {
  ids.forEach((id, i) => {
    POS[id] = {
      x: PAD + Number(lv) * COL,
      cy: GRAPH_H / 2 + (i - (ids.length - 1) / 2) * ROW,
    };
  });
});

const EDGES = IDS.flatMap((to) => TOPICS[to].prereqs.map((from) => ({ from, to })));

/* =====================================================================
   UI PIECES
   ===================================================================== */

function Card({ children, className = '' }) {
  return (
    <div className={`rounded-[1.75rem] border border-[#BFDBFE]/60 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/60 ${className}`}>
      {children}
    </div>
  );
}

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

function Legend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {Object.values(STATUS).map((s) => (
        <span key={s.label} className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70">
          <span className={`h-2.5 w-2.5 rounded-full ${s.dot}`} />
          {s.label}
        </span>
      ))}
    </div>
  );
}

function KnowledgeGraph({ mastery, selected, onSelect }) {
  return (
    <svg
      viewBox={`0 0 ${GRAPH_W} ${GRAPH_H}`}
      width={GRAPH_W}
      height={GRAPH_H}
      className="block"
      role="group"
      aria-label="Knowledge map of Mathematics concepts"
    >
      <defs>
        <marker id="km-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0 0 L10 5 L0 10 z" className="fill-[#60A5FA]" />
        </marker>
      </defs>

      {/* arrows: prerequisite -> dependent */}
      {EDGES.map(({ from, to }) => {
        const a = POS[from];
        const b = POS[to];
        const x1 = a.x + NODE_W;
        const x2 = b.x - 3;
        const dx = (x2 - x1) / 2;
        const active = selected === from || selected === to;
        return (
          <path
            key={`${from}-${to}`}
            d={`M ${x1} ${a.cy} C ${x1 + dx} ${a.cy}, ${x2 - dx} ${b.cy}, ${x2} ${b.cy}`}
            fill="none"
            strokeWidth={active ? 2.5 : 1.5}
            markerEnd="url(#km-arrow)"
            className={active ? 'stroke-[#2563EB]' : 'stroke-[#60A5FA]/50'}
          />
        );
      })}

      {/* nodes */}
      {IDS.map((id) => {
        const { x, cy } = POS[id];
        const st = statusOf(id, mastery);
        const isSel = selected === id;
        return (
          <g
            key={id}
            role="button"
            tabIndex={0}
            aria-label={`${TOPICS[id].title}, ${STATUS[st].label}, ${mastery[id]}% mastery`}
            aria-pressed={isSel}
            onClick={() => onSelect(id)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onSelect(id); }
            }}
            className="cursor-pointer outline-none [&:focus-visible>rect]:stroke-[#1E3A8A] dark:[&:focus-visible>rect]:stroke-white"
          >
            <rect
              x={x}
              y={cy - NODE_H / 2}
              width={NODE_W}
              height={NODE_H}
              rx={14}
              strokeWidth={isSel ? 3 : 1.5}
              className={`${STATUS[st].node} transition-all duration-200 hover:opacity-80`}
            />
            <text x={x + NODE_W / 2} y={cy - 4} textAnchor="middle" className="fill-[#1E3A8A] text-[13px] font-bold dark:fill-white">
              {TOPICS[id].title}
            </text>
            <text x={x + NODE_W / 2} y={cy + 14} textAnchor="middle" className="fill-[#1E3A8A]/60 text-[11px] font-semibold dark:fill-[#BFDBFE]/70">
              {mastery[id]}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function KnowledgeMap() {
  const [params, setParams] = useSearchParams();
  const selected = TOPICS[params.get('topic')] ? params.get('topic') : undefined;

  const [mastery, setMastery] = useState(INITIAL_MASTERY);
  const [note, setNote] = useState('');

  useEffect(() => {
    if (!note) return;
    const id = setTimeout(() => setNote(''), 2500);
    return () => clearTimeout(id);
  }, [note]);

  const select = (id) => setParams({ topic: id });

  const t = selected ? TOPICS[selected] : undefined;
  const st = selected ? statusOf(selected, mastery) : undefined;

  const practice = () => {
    setMastery((m) => ({ ...m, [selected]: Math.min(100, m[selected] + 8) }));
    setNote(`Practiced ${t.title}. Mastery +8% (simulated)`);
  };

  const counts = useMemo(() => {
    const c = { mastered: 0, learning: 0, ready: 0, locked: 0 };
    IDS.forEach((id) => { c[statusOf(id, mastery)] += 1; });
    return c;
  }, [mastery]);

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 pb-10">
      {/* header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#1E3A8A] dark:text-white sm:text-4xl">Knowledge Map</h1>
          <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">
            Mathematics. Arrows point from a prerequisite to the concept that depends on it.
          </p>
        </div>
        <Legend />
      </div>

      <div className="grid gap-5 xl:grid-cols-[1fr_340px]">
        {/* graph */}
        <Card className="overflow-x-auto p-4 sm:p-6">
          <KnowledgeGraph mastery={mastery} selected={selected} onSelect={select} />
          <p className="mt-4 text-xs font-medium text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">
            {counts.mastered} mastered, {counts.learning} in progress, {counts.ready} ready, {counts.locked} locked
          </p>
        </Card>

        {/* detail panel */}
        <Card className="h-fit">
          {t ? (
            <div key={selected} className="animate-fade-in">
              <span className={`text-xs font-bold ${STATUS[st].text}`}>{STATUS[st].label}</span>
              <h2 className="mt-1 font-display text-xl font-extrabold text-[#1E3A8A] dark:text-white">{t.title}</h2>
              <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">{t.description}</p>

              <div className="mb-2 mt-5 flex justify-between text-sm">
                <span className="font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">Mastery</span>
                <span className="font-bold text-[#1E3A8A] dark:text-white">{mastery[selected]}%</span>
              </div>
              <Bar value={mastery[selected]} tone={STATUS[st].bar} />

              <p className="mt-5 text-[11px] font-extrabold uppercase tracking-widest text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">Prerequisites</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {t.prereqs.length ? (
                  t.prereqs.map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => select(p)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#BFDBFE] px-2.5 py-1 text-xs font-semibold text-[#1E3A8A] transition-colors hover:border-[#2563EB] hover:bg-[#2563EB]/10 dark:border-white/10 dark:text-[#BFDBFE] dark:hover:border-[#60A5FA]"
                    >
                      {mastery[p] >= 80 && <Check className="h-3 w-3 text-emerald-500" />}
                      {TOPICS[p].title} · {mastery[p]}%
                    </button>
                  ))
                ) : (
                  <span className="text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">None. This is a foundation topic.</span>
                )}
              </div>

              <div className="mt-5 rounded-2xl border border-[#2563EB]/30 bg-[#2563EB]/10 p-3.5">
                <p className="text-xs font-bold text-[#2563EB] dark:text-[#60A5FA]">Recommended action</p>
                <p className="mt-1 text-sm font-medium text-[#1E3A8A] dark:text-white">{t.action}</p>
              </div>

              <button
                type="button"
                disabled={st === 'locked'}
                onClick={practice}
                className="mt-5 w-full rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,.6)] transition-all hover:-translate-y-0.5 disabled:opacity-40 disabled:hover:translate-y-0 dark:from-[#60A5FA] dark:to-[#2563EB]"
              >
                {st === 'locked' ? 'Locked' : st === 'mastered' ? 'Review topic' : 'Practice now'}
              </button>

              {st === 'locked' && (
                <p className="mt-2 text-xs font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  Reach 40% in every prerequisite to unlock this topic.
                </p>
              )}

              {note && (
                <p role="status" className="mt-3 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">
                  {note}
                </p>
              )}

              <Link
                to="/student/space"
                className="mt-2 flex items-center justify-center gap-1 py-2 text-xs font-bold text-[#1E3A8A]/60 transition-colors hover:text-[#2563EB] dark:text-[#BFDBFE]/60 dark:hover:text-white"
              >
                Open in Learning Space <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
          ) : (
            <div className="py-10 text-center">
              <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#2563EB]/10">
                <MousePointerClick className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" />
              </span>
              <p className="mt-4 font-bold text-[#1E3A8A] dark:text-white">Select a concept</p>
              <p className="mt-1 text-sm font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                Click any node to see mastery, prerequisites and what to do next.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}