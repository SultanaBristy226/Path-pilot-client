import { useState } from 'react';
import { Check, X, Play, RotateCcw, Lightbulb, Code2, ListChecks } from 'lucide-react';
import { Card, Badge, Button } from './ui.jsx';

function Hero({ title, subtitle }) {
  return (
    <div className="rounded-2xl bg-gradient-to-br from-brand-600 via-brand-700 to-indigo-800 p-8 text-white shadow-glow relative overflow-hidden">
      <div className="absolute -top-16 -right-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
      <Badge tone="brand" className="!bg-white/20 !text-white !ring-white/20 mb-3">Personalized</Badge>
      <h1 className="text-2xl lg:text-3xl font-display font-extrabold">{title}</h1>
      <p className="mt-2 text-brand-100 max-w-2xl">{subtitle}</p>
    </div>
  );
}

function Roadmap({ topics = [], dna }) {
  const scores = dna?.topicScores || {};
  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-lg text-ink-900 dark:text-white">Adaptive Roadmap</h3>
        <Badge tone="brand">{topics.length} topics</Badge>
      </div>
      <div className="grid gap-2 sm:grid-cols-2">
        {topics.map((t, i) => {
          const s = scores[t.id];
          const state = s == null ? 'locked' : s >= 80 ? 'mastered' : s >= 60 ? 'progress' : 'gap';
          return (
            <div key={t.id} className="flex items-center gap-3 rounded-xl border border-ink-100 dark:border-white/5 p-3 bg-white dark:bg-white/5">
              <div className={`h-8 w-8 rounded-lg grid place-items-center font-bold text-xs ${
                state === 'mastered' ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                : state === 'progress' ? 'bg-brand-100 dark:bg-brand-500/20 text-brand-700 dark:text-brand-300'
                : state === 'gap' ? 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300'
                : 'bg-ink-100 dark:bg-white/5 text-ink-500 dark:text-ink-400'
              }`}>{i + 1}</div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-semibold text-ink-800 dark:text-ink-100 truncate">{t.title}</p>
                <p className="text-xs text-ink-400 dark:text-ink-500 capitalize">{t.level} · {state}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}

function Note({ title, content }) {
  return (
    <Card>
      <div className="flex items-center gap-2 mb-2"><Lightbulb className="h-4 w-4 text-amber-500" /><h3 className="font-semibold text-ink-800 dark:text-ink-100">{title}</h3></div>
      <p className="text-sm text-ink-600 dark:text-ink-300 leading-relaxed whitespace-pre-wrap">{content}</p>
    </Card>
  );
}

function Flashcards({ title, cards = [] }) {
  const [flipped, setFlipped] = useState({});
  return (
    <Card>
      <h3 className="font-semibold text-ink-800 dark:text-ink-100 mb-3">{title}</h3>
      <div className="grid gap-3 sm:grid-cols-2">
        {cards.map((c, i) => (
          <button key={i} onClick={() => setFlipped((f) => ({ ...f, [i]: !f[i] }))}
            className="text-left rounded-xl border border-ink-100 dark:border-white/5 p-4 min-h-[110px] hover:border-brand-300 dark:hover:border-brand-500/40 transition bg-gradient-to-br from-white to-ink-50 dark:from-white/5 dark:to-white/[.02]">
            <p className="text-xs font-semibold uppercase text-ink-400 dark:text-ink-500 mb-1">{flipped[i] ? 'Answer' : 'Question'}</p>
            <p className="text-sm text-ink-700 dark:text-ink-200">{flipped[i] ? c.back : c.front}</p>
          </button>
        ))}
      </div>
    </Card>
  );
}

function CodePlayground({ title, starter }) {
  const [code, setCode] = useState(starter || '');
  const [out, setOut] = useState('');
  const run = () => {
    const logs = [];
    const fakePrint = (...a) => logs.push(a.join(' '));
    try { new Function('print', code)(fakePrint); }
    catch (e) { logs.push('Error: ' + e.message); }
    setOut(logs.join('\n') || '(no output)');
  };
  return (
    <Card>
      <div className="flex items-center gap-2 mb-3"><Code2 className="h-4 w-4 text-brand-600 dark:text-brand-400" /><h3 className="font-semibold text-ink-800 dark:text-ink-100">{title}</h3></div>
      <textarea value={code} onChange={(e) => setCode(e.target.value)} rows={6}
        className="w-full font-mono text-xs rounded-xl border border-ink-800 p-3 bg-ink-950 text-emerald-300 outline-none focus:ring-4 focus:ring-brand-900/50" />
      <div className="mt-3 flex gap-2">
        <Button size="sm" onClick={run}><Play className="h-3.5 w-3.5" /> Run</Button>
        <Button size="sm" variant="secondary" onClick={() => setCode(starter || '')}><RotateCcw className="h-3.5 w-3.5" /> Reset</Button>
      </div>
      {out && <pre className="mt-3 text-xs bg-ink-50 dark:bg-white/5 rounded-xl p-3 text-ink-700 dark:text-ink-200 whitespace-pre-wrap">{out}</pre>}
    </Card>
  );
}

function MockTest({ title, questions = [] }) {
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const score = questions.filter((q, i) => answers[i] === q.a).length;
  return (
    <Card>
      <div className="flex items-center gap-2 mb-3"><ListChecks className="h-4 w-4 text-brand-600 dark:text-brand-400" /><h3 className="font-semibold text-ink-800 dark:text-ink-100">{title}</h3></div>
      <div className="space-y-4">
        {questions.map((q, i) => (
          <div key={i}>
            <p className="text-sm font-medium text-ink-800 dark:text-ink-100 mb-2">{i + 1}. {q.q}</p>
            <div className="grid gap-2">
              {q.opts.map((o, j) => {
                const picked = answers[i] === j;
                const correct = submitted && j === q.a;
                const wrong = submitted && picked && j !== q.a;
                return (
                  <button key={j} disabled={submitted} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={`text-left text-sm rounded-lg border px-3 py-2 transition ${
                      correct ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-500/15 dark:border-emerald-500/40'
                      : wrong ? 'border-rose-300 bg-rose-50 dark:bg-rose-500/15 dark:border-rose-500/40'
                      : picked ? 'border-brand-400 bg-brand-50 dark:bg-brand-500/15 dark:border-brand-500/40'
                      : 'border-ink-200 dark:border-white/10 hover:border-brand-300 dark:hover:border-brand-500/40'
                    }`}>
                    <div className="flex items-center gap-2 text-ink-700 dark:text-ink-200">
                      {correct && <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />}
                      {wrong && <X className="h-3.5 w-3.5 text-rose-600 dark:text-rose-400" />}
                      <span>{o}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
      {!submitted ? (
        <Button className="mt-4" onClick={() => setSubmitted(true)} disabled={Object.keys(answers).length < questions.length}>
          Submit ({Object.keys(answers).length}/{questions.length})
        </Button>
      ) : (
        <div className="mt-4 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 text-sm font-semibold">
          Score: {score}/{questions.length} — {Math.round((score / questions.length) * 100)}%
        </div>
      )}
    </Card>
  );
}

const REGISTRY = { hero: Hero, roadmap: Roadmap, note: Note, flashcards: Flashcards, code: CodePlayground, mocktest: MockTest };

export default function ModuleRenderer({ module, dna }) {
  const Comp = REGISTRY[module.type];
  if (!Comp) return <Card><p className="text-sm text-ink-400">Unknown module: <code>{String(module.type)}</code></p></Card>;
  return <Comp {...module} dna={dna} />;
}