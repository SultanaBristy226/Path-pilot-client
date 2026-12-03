import { Link } from 'react-router-dom';
import { Plus, BookOpen, Sparkles, BarChart3 } from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import { Card, Button, Spinner, ErrorBox, Empty, Stat, Badge } from '../../components/ui.jsx';

export default function TeacherDashboard() {
  const { data: courses, loading, error, refetch } = useAsync(() => api.listCourses(), []);
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">Teacher Dashboard</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Manage your AI-generated courses.</p>
        </div>
        <Link to="/teacher/new"><Button><Plus className="h-4 w-4" /> New Course</Button></Link>
      </div>
      <div className="grid sm:grid-cols-3 gap-4">
        <Stat label="Courses" value={courses?.length ?? '—'} icon={<BookOpen className="h-5 w-5" />} />
        <Stat label="Modules" value={courses?.reduce((n, c) => n + c.modules.length, 0) ?? '—'} icon={<Sparkles className="h-5 w-5" />} tone="green" />
        <Stat label="Materials" value={courses?.reduce((n, c) => n + c.materials.length, 0) ?? '—'} icon={<BarChart3 className="h-5 w-5" />} tone="amber" />
      </div>
      {loading && <Spinner />}
      {error && <ErrorBox error={error} onRetry={refetch} />}
      {!loading && courses?.length === 0 && (
        <Empty title="No courses yet" hint="Generate your first AI course in seconds." action={<Link to="/teacher/new"><Button>Create course</Button></Link>} />
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        {courses?.map((c) => (
          <Card key={c.id} hover>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-display font-bold text-ink-900 dark:text-white">{c.title}</p>
                <p className="text-sm text-ink-500 dark:text-ink-400 mt-1 line-clamp-2">{c.description}</p>
              </div>
              <Badge tone="brand">{c.modules.length} mods</Badge>
            </div>
            <div className="mt-4"><Link to={`/teacher/course/${c.id}`}><Button size="sm" variant="secondary">Manage</Button></Link></div>
          </Card>
        ))}
      </div>
    </div>
  );
}