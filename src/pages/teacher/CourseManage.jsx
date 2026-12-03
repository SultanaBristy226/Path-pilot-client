import { useParams } from 'react-router-dom';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import ModuleRenderer from '../../components/ModuleRenderer.jsx';
import { Spinner, ErrorBox, Empty } from '../../components/ui.jsx';

export default function CourseManage() {
  const { id } = useParams();
  const { data: course, loading, error, refetch } = useAsync(() => api.getCourse(id), [id]);

  if (loading) return <Spinner />;
  if (error) return <ErrorBox error={error} onRetry={refetch} />;
  if (!course) return <Empty title="Course not found" />;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">{course.title}</h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{course.description}</p>
      </div>
      <div className="space-y-4">
        {course.modules.map((m) => <ModuleRenderer key={m.id} module={m} />)}
      </div>
    </div>
  );
}