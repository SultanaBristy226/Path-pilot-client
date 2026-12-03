import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles } from 'lucide-react';
import { api } from '../../lib/api.js';
import { Card, Button, Field, ErrorBox } from '../../components/ui.jsx';

export default function NewCourse() {
  const nav = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const submit = async (e) => {
    e.preventDefault(); setErr(null); setLoading(true);
    try {
      const c = await api.generateCourse({ prompt, title });
      nav(`/teacher/course/${c.id}`);
    } catch (e) { setErr(e); } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Generate a course</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Describe the course in natural language.</p>
      </div>
      <Card>
        <form onSubmit={submit} className="space-y-4">
          <Field label="Course title (optional)"><input className="input" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Python Foundations" /></Field>
          <Field label="Prompt" hint='Example: "Create a Python learning website with coding exercises."'>
            <textarea className="input min-h-[120px]" required value={prompt} onChange={(e) => setPrompt(e.target.value)} />
          </Field>
          {err && <ErrorBox error={err} />}
          <Button type="submit" disabled={loading}><Sparkles className="h-4 w-4" /> {loading ? 'Generating…' : 'Generate course'}</Button>
        </form>
      </Card>
    </div>
  );
}