import { useState } from 'react';
import { Brain } from 'lucide-react';
import { api } from '../../lib/api.js';
import { TOPIC_KNOWLEDGE } from '../../lib/content.js';
import { Card, Button, Spinner, ErrorBox, Field } from '../../components/ui.jsx';

export default function Quiz() {
  const [topic, setTopic] = useState('loops');
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const start = async () => {
    setErr(null); setLoading(true); setResult(null);
    try { const q = await api.generateQuiz({ courseId: 'demo', topic }); setQuiz(q); setAnswers({}); }
    catch (e) { setErr(e); } finally { setLoading(false); }
  };

  const submit = async () => {
    setLoading(true);
    try { const r = await api.submitQuiz({ courseId: 'demo', topic, answers: quiz.questions.map((_, i) => answers[i]), questions: quiz.questions }); setResult(r); }
    catch (e) { setErr(e); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white flex items-center gap-2"><Brain className="h-6 w-6 text-brand-600 dark:text-brand-400" /> Adaptive Quiz</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Questions tuned to your level.</p>
      </div>

      <Card>
        <div className="flex flex-col sm:flex-row gap-2 sm:items-end">
          <div className="flex-1">
            <Field label="Topic"><select className="input" value={topic} onChange={(e) => setTopic(e.target.value)}>
              {Object.keys(TOPIC_KNOWLEDGE).map((t) => <option key={t} value={t}>{t}</option>)}
            </select></Field>
          </div>
          <Button onClick={start} disabled={loading}>{loading ? 'Generating…' : 'Generate quiz'}</Button>
        </div>
      </Card>

      {err && <ErrorBox error={err} />}
      {quiz && (
        <div className="space-y-4">
          {quiz.questions.map((q, i) => (
            <Card key={q.id}>
              <p className="text-sm font-semibold text-ink-800 dark:text-ink-100 mb-3">{i + 1}. {q.q}</p>
              <div className="grid gap-2">
                {q.opts.map((o, j) => {
                  const picked = answers[i] === j;
                  return (
                    <button key={j} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                      className={`text-left text-sm rounded-lg border px-3 py-2 transition
                        ${picked ? 'border-brand-400 bg-brand-50 dark:bg-brand-500/15 dark:border-brand-500/40 text-brand-800 dark:text-brand-200'
                        : 'border-ink-200 dark:border-white/10 hover:border-brand-300 dark:hover:border-brand-500/40 text-ink-700 dark:text-ink-200'}`}>
                      {o}
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}
          <Button onClick={submit} disabled={loading || Object.keys(answers).length < quiz.questions.length}>
            {loading ? 'Scoring…' : 'Submit quiz'}
          </Button>
        </div>
      )}

      {result && (
        <Card className="!bg-emerald-50 dark:!bg-emerald-500/10 !border-emerald-200 dark:!border-emerald-500/30">
          <p className="font-semibold text-emerald-800 dark:text-emerald-300">Score: {result.score}% ({result.correct}/{result.total})</p>
          <p className="text-sm text-emerald-700 dark:text-emerald-400 mt-1">Your Learning DNA has been updated.</p>
        </Card>
      )}
    </div>
  );
}