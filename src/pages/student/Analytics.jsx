import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { BarChart3 } from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import Heatmap from '../../components/Heatmap.jsx';
import { PYTHON_COURSE } from '../../lib/content.js';
import { Card, Spinner, ErrorBox } from '../../components/ui.jsx';

export default function Analytics() {
  const { data, loading, error, refetch } = useAsync(() => api.getAnalytics(), []);
  const dna = data?.dna;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-brand-600 dark:text-brand-400" /> Progress Analytics
        </h1>
        <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">Your knowledge at a glance.</p>
      </div>

      {loading && <Spinner />}
      {error && <ErrorBox error={error} onRetry={refetch} />}

      {dna && <Heatmap topics={PYTHON_COURSE.topics} scores={dna.topicScores} />}

      {data?.history?.length > 0 && (
        <Card>
          <h3 className="font-display font-bold text-lg text-ink-900 dark:text-white mb-4">Score Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data.history}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.2)" />
                <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} />
                <Tooltip contentStyle={{ background: '#0b1220', border: '1px solid rgba(255,255,255,.1)', borderRadius: 12, color: '#fff' }} />
                <Line type="monotone" dataKey="score" stroke="#3563ff" strokeWidth={3} dot={{ r: 4, fill: '#3563ff' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>
      )}
    </div>
  );
}