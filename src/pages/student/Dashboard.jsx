import { Link } from 'react-router-dom';
import { Brain, BookOpen, ArrowRight } from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import { Card, Button, Spinner, ErrorBox, Badge, Bar } from '../../components/ui.jsx';

export default function StudentDashboard() {
  const dna = useAsync(() => api.getLearningDna(), []);
  const courses = useAsync(() => api.listCourses(), []);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Your Dashboard</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Continue your personalized path.</p>
        </div>
        <Link to="/student/diagnostic"><Button><Brain className="h-4 w-4" /> Diagnostic</Button></Link>
      </div>

      {dna.loading && <Spinner />}
      {dna.error && <ErrorBox error={dna.error} onRetry={dna.refetch} />}

      {dna.data && (
        <Card>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white">Learning DNA</h2>
            <Badge tone="brand">Overall {dna.data.overall}%</Badge>
          </div>
          <Bar value={dna.data.overall} label="Overall mastery" />
          <div className="mt-4 flex flex-wrap gap-2">
            {Object.entries(dna.data.topicScores).slice(0, 8).map(([t, v]) => (
              <Badge key={t} tone={v >= 80 ? 'green' : v >= 60 ? 'brand' : v >= 40 ? 'amber' : 'rose'}>{t}: {v}%</Badge>
            ))}
          </div>
        </Card>
      )}

      <div>
        <h2 className="font-display font-bold text-lg text-ink-900 dark:text-white mb-3">Available Courses</h2>
        {courses.loading && <Spinner />}
        {courses.error && <ErrorBox error={courses.error} onRetry={courses.refetch} />}
        <div className="grid gap-4 sm:grid-cols-2">
          {courses.data?.map((c) => (
            <Card key={c.id} hover>
              <p className="font-display font-bold text-ink-900 dark:text-white">{c.title}</p>
              <p className="text-sm text-ink-500 dark:text-ink-400 mt-1 line-clamp-2">{c.description}</p>
              <div className="mt-4">
                <Link to="/student/space"><Button size="sm">Open space <ArrowRight className="h-3.5 w-3.5" /></Button></Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}