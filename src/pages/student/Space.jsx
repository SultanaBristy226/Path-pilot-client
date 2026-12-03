import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import ModuleRenderer from '../../components/ModuleRenderer.jsx';
import { Card, Button, Spinner, ErrorBox, Field, Empty } from '../../components/ui.jsx';

export default function Space() {
  const courses = useAsync(() => api.listCourses(), []);
  const dna = useAsync(() => api.getLearningDna(), []);
  const [prompt, setPrompt] = useState('');
  const [adding, setAdding] = useState(false);
  const course = courses.data?.[0];

  const addModule = async (e) => {
    e.preventDefault(); if (!prompt || !course) return;
    setAdding(true);
    try { await api.addModule(course.id, { prompt }); await courses.refetch(); setPrompt(''); }
    finally { setAdding(false); }
  };

  if (courses.loading) return <Spinner />;
  if (courses.error) return <ErrorBox error={courses.error} onRetry={courses.refetch} />;
  if (!course) return <Empty title="No course yet" hint="Ask a teacher to create one." />;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">{course.title}</h1>
        <span className="text-sm text-ink-500 dark:text-ink-400">{course.modules.length} modules</span>
      </div>

      <Card>
        <form onSubmit={addModule} className="flex flex-col sm:flex-row gap-2 sm:items-end">
          <div className="flex-1"><Field label="Add a module with a prompt" hint='e.g. "Add a flashcards section on loops"'><input className="input" value={prompt} onChange={(e) => setPrompt(e.target.value)} /></Field></div>
          <Button type="submit" disabled={adding || !prompt}><Sparkles className="h-4 w-4" /> {adding ? 'Generating…' : 'Generate'}</Button>
        </form>
      </Card>

      <div className="space-y-4">
        {course.modules.map((m) => <ModuleRenderer key={m.id} module={m} dna={dna.data} />)}
      </div>
    </div>
  );
}