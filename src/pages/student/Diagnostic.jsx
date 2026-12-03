import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Check } from 'lucide-react';
import { PYTHON_COURSE } from '../../lib/content.js';
import { api } from '../../lib/api.js';
import { Card, Button, ErrorBox, Bar } from '../../components/ui.jsx';

export default function Diagnostic() {
  const nav = useNavigate();
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);
  const qs = PYTHON_COURSE.diagnostic;

  const submit = async () => {
    setErr(null); setLoading(true);
    try {
      const arr = qs.map((_, i) => answers[i]);
      await api.saveDiagnostic({ courseId: 'demo', answers: arr });
      nav('/student');
    } catch (e) { setErr(e); } finally { setLoading(false); }
  };

  const done = Object.keys(answers).length;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white flex items-center gap-2"><Brain className="h-6 w-6 text-brand-600 dark:text-brand-400" /> Diagnostic Assessment</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Answer to unlock your personalized Learning DNA.</p>
      </div>
      <Card><Bar value={(done / qs.length) * 100} label={`${done}/${qs.length} answered`} /></Card>

      <div className="space-y-4">
        {qs.map((q, i) => (
          <Card key={q.id}>
            <p className="text-sm font-semibold text-ink-800 dark:text-ink-100 mb-3">{i + 1}. {q.q}</p>
            <div className="grid gap-2">
              {q.opts.map((o, j) => {
                const picked = answers[i] === j;
                return (
                  <button key={j} onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                    className={`text-left text-sm rounded-lg border px-3 py-2 transition flex items-center gap-2
                      ${picked ? 'border-brand-400 bg-brand-50 dark:bg-brand-500/15 dark:border-brand-500/40 text-brand-800 dark:text-brand-200'
                      : 'border-ink-200 dark:border-white/10 hover:border-brand-300 dark:hover:border-brand-500/40 text-ink-700 dark:text-ink-200'}`}>
                    {picked && <Check className="h-3.5 w-3.5" />} {o}
                  </button>
                );
              })}
            </div>
          </Card>
        ))}
      </div>

      {err && <ErrorBox error={err} />}
      <Button onClick={submit} disabled={loading || done < qs.length} className="w-full">
        {loading ? 'Analyzing…' : 'Submit & generate my Learning DNA'}
      </Button>
    </div>
  );
}