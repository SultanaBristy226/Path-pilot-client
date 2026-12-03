import { Card, Badge } from './ui.jsx';

export default function Heatmap({ topics = [], scores = {} }) {
  const color = (v) => {
    if (v == null) return 'bg-ink-100 dark:bg-white/5 text-ink-400 dark:text-ink-500';
    if (v >= 80) return 'bg-emerald-500 text-white';
    if (v >= 60) return 'bg-brand-500 text-white';
    if (v >= 40) return 'bg-amber-400 text-white';
    return 'bg-rose-500 text-white';
  };

  return (
    <Card>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-bold text-lg text-ink-900 dark:text-white">
          Knowledge Gap Heatmap
        </h3>
        <Badge tone="slate">{topics.length} topics</Badge>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
        {topics.map((t) => {
          const v = scores[t.id];
          return (
            <div key={t.id} className={`rounded-xl p-3 transition ${color(v)}`}>
              <p className="text-xs font-semibold opacity-90 truncate">{t.title}</p>
              <p className="text-lg font-bold mt-1">{v == null ? '—' : `${v}%`}</p>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-ink-500 dark:text-ink-400">
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Gap</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-amber-400" /> Needs work</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-brand-500" /> Progressing</span>
        <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Mastered</span>
      </div>
    </Card>
  );
}