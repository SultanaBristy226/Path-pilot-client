import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ChevronLeft, ChevronRight, Check, X, RotateCcw, ClipboardCheck, Trophy, Sparkles, AlertTriangle,
} from 'lucide-react';

/* =====================================================================
   SAMPLE DATA  (replace with your real API data later)
   ===================================================================== */

const TOPICS = {
  arith: 'Arithmetic',
  frac: 'Fractions & Decimals',
  alg: 'Algebra Basics',
  lin: 'Linear Equations',
  quad: 'Quadratic Equations',
  func: 'Functions',
};

const QUIZ = [
  { topic: 'arith', q: 'What is 15% of 240?', options: ['24', '36', '42', '30'], answer: 1 },
  { topic: 'frac', q: 'What is 3/4 + 5/8?', options: ['1 3/8', '1 1/8', '8/12', '7/8'], answer: 0 },
  { topic: 'alg', q: 'Simplify: 3(x + 4) − 2x', options: ['x + 12', '5x + 12', 'x + 4', '5x + 4'], answer: 0 },
  { topic: 'lin', q: 'Solve for x:  2x + 7 = 19', options: ['5', '6', '7', '13'], answer: 1 },
  { topic: 'quad', q: 'What are the roots of x² − 5x + 6 = 0?', options: ['1 and 6', '2 and 3', '−2 and −3', '5 and 1'], answer: 1 },
  { topic: 'func', q: 'If f(x) = 2x² − 3, what is f(3)?', options: ['9', '12', '15', '18'], answer: 2 },
];

const topicTitle = (id) => TOPICS[id] || id;

function scoreQuiz(answers) {
  let score = 0;
  const perTopic = {};
  QUIZ.forEach((q, k) => {
    const ok = answers[k] === q.answer;
    if (ok) score += 1;
    const r = perTopic[q.topic] || { c: 0, t: 0 };
    r.t += 1;
    if (ok) r.c += 1;
    perTopic[q.topic] = r;
  });
  return { score, perTopic };
}

/* =====================================================================
   UI PIECES
   ===================================================================== */

const STYLES = `
@keyframes as-rise { from{opacity:0;transform:translateY(22px)} to{opacity:1;transform:translateY(0)} }
@keyframes as-shimmer { 0%{background-position:200% 0} 100%{background-position:-200% 0} }
@keyframes as-aurora { 0%,100%{transform:translate3d(0,0,0) scale(1)} 50%{transform:translate3d(5%,-4%,0) scale(1.12)} }
@keyframes as-pop { 0%{transform:scale(.6);opacity:0} 60%{transform:scale(1.12)} 100%{transform:scale(1);opacity:1} }

.as-rise { opacity:0; animation: as-rise .7s cubic-bezier(.2,.7,.2,1) forwards; }
.as-pop { animation: as-pop .6s cubic-bezier(.2,.7,.2,1) both; }
.as-aurora { animation: as-aurora 18s ease-in-out infinite; }
.as-grad-text {
  background: linear-gradient(100deg,#1E3A8A 0%,#2563EB 40%,#1E3A8A 70%,#2563EB 100%);
  background-size: 200% auto; -webkit-background-clip:text; background-clip:text; color:transparent;
  animation: as-shimmer 8s linear infinite;
}
.dark .as-grad-text { background-image: linear-gradient(100deg,#BFDBFE 0%,#60A5FA 40%,#BFDBFE 70%,#60A5FA 100%); }

@media (prefers-reduced-motion: reduce) {
  .as-rise,.as-pop,.as-aurora,.as-grad-text { animation:none !important; opacity:1; }
}
`;

function Card({ children, className = '', delay = 0 }) {
  return (
    <div
      style={{ animationDelay: `${delay}ms` }}
      className={`as-rise rounded-[1.75rem] border border-[#BFDBFE]/60 bg-white p-6 shadow-[0_10px_40px_-20px_rgba(37,99,235,.25)] backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/60 ${className}`}
    >
      {children}
    </div>
  );
}

function PageHeader({ title, sub }) {
  return (
    <div className="relative mb-8">
      <div className="as-aurora pointer-events-none absolute -top-16 -left-10 h-56 w-56 rounded-full bg-[#60A5FA]/25 blur-[90px] dark:bg-[#2563EB]/20" />
      <div className="as-rise relative">
        <h1 className="as-grad-text font-display text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
        {sub && <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">{sub}</p>}
      </div>
    </div>
  );
}

function Bar({ value }) {
  const [w, setW] = useState(0);
  useEffect(() => {
    const id = requestAnimationFrame(() => setW(Math.max(0, Math.min(100, value))));
    return () => cancelAnimationFrame(id);
  }, [value]);
  return (
    <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#DBEAFE] dark:bg-white/10">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-[width] duration-1000 ease-out"
        style={{ width: `${w}%` }}
      />
    </div>
  );
}

/* =====================================================================
   PAGE
   ===================================================================== */

export default function Assessments() {
  const [started, setStarted] = useState(false);
  const [i, setI] = useState(0);
  const [answers, setAnswers] = useState(() => QUIZ.map(() => null));
  const [done, setDone] = useState(false);
  const [confirming, setConfirming] = useState(false);

  const q = QUIZ[i];
  const answered = answers.filter((a) => a !== null).length;
  const unanswered = QUIZ.length - answered;

  const submit = (force = false) => {
    if (!force && unanswered > 0) { setConfirming(true); return; }
    setConfirming(false);
    setDone(true);
  };

  const reset = () => {
    setAnswers(QUIZ.map(() => null));
    setI(0);
    setDone(false);
    setConfirming(false);
    setStarted(true);
  };

  /* ---------- Intro ---------- */
  if (!started) {
    return (
      <div className="mx-auto w-full max-w-7xl">
        <style>{STYLES}</style>
        <PageHeader title="Assessments" sub="Diagnostics that trace mistakes back to their root concept" />
        <Card className="mx-auto max-w-xl p-8 text-center sm:p-10" delay={60}>
          <span className="as-pop mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-[#60A5FA] via-[#2563EB] to-[#1E3A8A] text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,.7)]">
            <ClipboardCheck className="h-7 w-7" />
          </span>
          <h2 className="mt-6 font-display text-2xl font-extrabold text-[#1E3A8A] dark:text-white">Mathematics Diagnostic</h2>
          <p className="mt-2 text-sm font-medium text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">
            {QUIZ.length} multiple-choice questions · about 5 minutes · covers Arithmetic to Functions
          </p>
          <button
            type="button"
            onClick={() => setStarted(true)}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-8 py-3 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,.6)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-8px_rgba(37,99,235,.8)] dark:from-[#60A5FA] dark:to-[#2563EB]"
          >
            <Sparkles className="h-4 w-4" /> Start assessment
          </button>
        </Card>
      </div>
    );
  }

  /* ---------- Results ---------- */
  if (done) {
    const { score, perTopic } = scoreQuiz(answers);
    const weak = Object.entries(perTopic).filter(([, r]) => r.c < r.t).map(([id]) => id);
    const pct = Math.round((score / QUIZ.length) * 100);

    return (
      <div className="mx-auto w-full max-w-7xl">
        <style>{STYLES}</style>
        <PageHeader title="Your Results" sub="Mathematics Diagnostic" />
        <div className="grid gap-5 lg:grid-cols-[340px_1fr]">
          <Card className="text-center" delay={60}>
            <span className="as-pop mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-amber-500/15 text-amber-500">
              <Trophy className="h-7 w-7" />
            </span>
            <p className="as-grad-text mt-4 font-display text-6xl font-extrabold">
              {score}<span className="text-2xl font-bold opacity-60">/{QUIZ.length}</span>
            </p>
            <p className="mt-1 text-sm font-semibold text-[#1E3A8A]/65 dark:text-[#BFDBFE]/65">{pct}% correct</p>
            <div className="mt-5"><Bar value={pct} /></div>

            <p className="mt-7 text-left text-[11px] font-extrabold uppercase tracking-widest text-[#1E3A8A]/55 dark:text-[#BFDBFE]/55">
              Suggested revision
            </p>
            <div className="mt-2 space-y-2 text-left">
              {weak.length ? (
                weak.map((id) => (
                  <Link
                    key={id}
                    to="/student/space"
                    className="block rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-2.5 text-sm font-semibold text-amber-800 transition-colors hover:border-amber-500 dark:text-amber-200"
                  >
                    {topicTitle(id)}
                  </Link>
                ))
              ) : (
                <p className="text-sm font-semibold text-emerald-600 dark:text-emerald-300">No gaps found, great work!</p>
              )}
            </div>

            <button
              type="button"
              onClick={reset}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#BFDBFE] py-2.5 text-sm font-bold text-[#1E3A8A] transition-colors hover:bg-[#2563EB]/10 dark:border-white/10 dark:text-[#BFDBFE] dark:hover:bg-white/10"
            >
              <RotateCcw className="h-4 w-4" /> Retake
            </button>
          </Card>

          <Card delay={140}>
            <h3 className="mb-4 font-display text-base font-bold text-[#1E3A8A] dark:text-white">Answer review</h3>
            <div className="space-y-3">
              {QUIZ.map((qq, k) => {
                const ok = answers[k] === qq.answer;
                return (
                  <div
                    key={k}
                    className={`rounded-2xl border p-4 ${
                      ok
                        ? 'border-emerald-500/30 bg-emerald-500/5'
                        : 'border-rose-500/30 bg-rose-500/5'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${ok ? 'bg-emerald-500' : 'bg-rose-500'}`}>
                        {ok ? <Check className="h-3 w-3 text-white" /> : <X className="h-3 w-3 text-white" />}
                      </span>
                      <div className="text-sm">
                        <p className="font-bold text-[#1E3A8A] dark:text-white">{qq.q}</p>
                        <p className="mt-1 font-medium text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70">
                          Your answer: {answers[k] !== null ? qq.options[answers[k]] : '—'}
                          {!ok && (
                            <> · Correct: <span className="font-bold text-emerald-600 dark:text-emerald-300">{qq.options[qq.answer]}</span></>
                          )}
                        </p>
                        <p className="mt-1 text-xs font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">
                          Concept: {topicTitle(qq.topic)}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  /* ---------- Question ---------- */
  return (
    <div className="mx-auto w-full max-w-7xl">
      <style>{STYLES}</style>
      <PageHeader
        title="Mathematics Diagnostic"
        sub={`Question ${i + 1} of ${QUIZ.length} · ${answered} answered`}
      />

      <Card className="mx-auto max-w-2xl p-6 sm:p-8" delay={60}>
        {/* progress segments */}
        <div className="flex gap-1.5">
          {QUIZ.map((_, k) => (
            <button
              key={k}
              type="button"
              onClick={() => setI(k)}
              aria-label={`Question ${k + 1}`}
              className={`h-1.5 flex-1 rounded-full transition-all duration-300 ${
                k === i
                  ? 'bg-[#2563EB]'
                  : answers[k] !== null
                  ? 'bg-[#60A5FA]/60'
                  : 'bg-[#DBEAFE] dark:bg-white/10'
              }`}
            />
          ))}
        </div>

        <p className="mt-6 text-xs font-bold uppercase tracking-widest text-[#2563EB] dark:text-[#60A5FA]">
          Concept: {topicTitle(q.topic)}
        </p>
        <h2 key={i} className="as-rise mt-2 font-display text-xl font-extrabold text-[#1E3A8A] dark:text-white sm:text-2xl">
          {q.q}
        </h2>

        <div className="mt-6 grid gap-3">
          {q.options.map((o, k) => {
            const selected = answers[i] === k;
            return (
              <button
                key={k}
                type="button"
                onClick={() => setAnswers((a) => a.map((x, j) => (j === i ? k : x)))}
                className={`flex items-center gap-3 rounded-2xl border p-4 text-left text-sm font-semibold transition-all duration-200 ${
                  selected
                    ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] shadow-[0_8px_24px_-12px_rgba(37,99,235,.6)] dark:text-white'
                    : 'border-[#BFDBFE]/70 text-[#1E3A8A]/80 hover:-translate-y-0.5 hover:border-[#2563EB]/50 hover:bg-[#2563EB]/5 dark:border-white/10 dark:text-[#BFDBFE]/85 dark:hover:bg-white/5'
                }`}
              >
                <span
                  className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg text-xs font-extrabold transition-colors ${
                    selected
                      ? 'bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white'
                      : 'bg-[#DBEAFE] text-[#1E3A8A] dark:bg-white/10 dark:text-[#BFDBFE]'
                  }`}
                >
                  {'ABCD'[k]}
                </span>
                {o}
              </button>
            );
          })}
        </div>

        {confirming && (
          <div className="as-rise mt-6 flex flex-col gap-3 rounded-2xl border border-amber-500/30 bg-amber-500/10 p-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-200">
              <AlertTriangle className="h-4 w-4 shrink-0" />
              You have {unanswered} unanswered question{unanswered > 1 ? 's' : ''}. Submit anyway?
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setConfirming(false)}
                className="rounded-lg px-3 py-1.5 text-xs font-bold text-[#1E3A8A] hover:bg-black/5 dark:text-[#BFDBFE] dark:hover:bg-white/10"
              >
                Keep answering
              </button>
              <button
                type="button"
                onClick={() => submit(true)}
                className="rounded-lg bg-amber-500 px-3 py-1.5 text-xs font-bold text-white hover:bg-amber-600"
              >
                Submit
              </button>
            </div>
          </div>
        )}

        <div className="mt-8 flex items-center justify-between">
          <button
            type="button"
            disabled={i === 0}
            onClick={() => setI(i - 1)}
            className="inline-flex items-center gap-1 rounded-xl px-3 py-2 text-sm font-bold text-[#1E3A8A]/70 transition-colors hover:bg-[#2563EB]/10 hover:text-[#2563EB] disabled:opacity-30 disabled:hover:bg-transparent dark:text-[#BFDBFE]/70 dark:hover:text-white"
          >
            <ChevronLeft className="h-4 w-4" /> Previous
          </button>

          {i < QUIZ.length - 1 ? (
            <button
              type="button"
              onClick={() => setI(i + 1)}
              className="inline-flex items-center gap-1 rounded-xl bg-[#1E3A8A] px-5 py-2.5 text-sm font-bold text-white transition-all hover:-translate-y-0.5 dark:bg-white dark:text-[#0F172A]"
            >
              Next <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => submit(false)}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] px-6 py-2.5 text-sm font-bold text-white shadow-[0_10px_30px_-8px_rgba(37,99,235,.6)] transition-all hover:-translate-y-0.5 dark:from-[#60A5FA] dark:to-[#2563EB]"
            >
              Submit
            </button>
          )}
        </div>
      </Card>
    </div>
  );
}