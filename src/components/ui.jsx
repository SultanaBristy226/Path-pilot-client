import { Loader2, AlertCircle, Inbox } from 'lucide-react';

export function Button({ children, className = '', variant = 'primary', size = 'md', type = 'button', ...rest }) {
  const variants = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    danger: 'btn bg-rose-600 text-white hover:bg-rose-500 active:scale-[.98]',
  };
  const sizes = { sm: 'px-3 py-2 text-xs', md: '', lg: 'px-5 py-3 text-base' };
  return <button type={type} className={`${variants[variant] || variants.primary} ${sizes[size]} ${className}`} {...rest}>{children}</button>;
}

export function Card({ children, className = '', hover = false }) {
  return <div className={`card p-5 ${hover ? 'transition hover:shadow-glow hover:-translate-y-0.5' : ''} ${className}`}>{children}</div>;
}

export function Spinner({ label = 'Loading…' }) {
  return (
    <div className="flex items-center gap-3 text-ink-500 dark:text-ink-300">
      <Loader2 className="h-4 w-4 animate-spin text-brand-600 dark:text-brand-400" />
      <span className="text-sm">{label}</span>
    </div>
  );
}

export function ErrorBox({ error, onRetry }) {
  if (!error) return null;
  return (
    <div className="rounded-xl border border-rose-200 dark:border-rose-500/30 bg-rose-50 dark:bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300 flex items-center justify-between gap-4">
      <div className="flex items-center gap-2"><AlertCircle className="h-4 w-4 shrink-0" /><span>{error.message || String(error)}</span></div>
      {onRetry && <button onClick={onRetry} className="font-semibold underline shrink-0">Retry</button>}
    </div>
  );
}

export function Empty({ title = 'Nothing here yet', hint, action, icon }) {
  return (
    <div className="rounded-2xl border border-dashed border-ink-200 dark:border-white/10 bg-white/50 dark:bg-white/5 p-10 text-center">
      <div className="mx-auto mb-4 h-12 w-12 rounded-2xl bg-brand-50 dark:bg-brand-500/10 text-brand-600 dark:text-brand-300 grid place-items-center">
        {icon || <Inbox className="h-6 w-6" />}
      </div>
      <p className="font-semibold text-ink-800 dark:text-ink-100">{title}</p>
      {hint && <p className="text-sm text-ink-500 dark:text-ink-400 mt-1 max-w-sm mx-auto">{hint}</p>}
      {action && <div className="mt-4 flex justify-center">{action}</div>}
    </div>
  );
}

export function Badge({ children, tone = 'brand', className = '' }) {
  const tones = {
    brand: 'bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 ring-1 ring-brand-100 dark:ring-brand-500/20',
    green: 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 ring-1 ring-emerald-100 dark:ring-emerald-500/20',
    amber: 'bg-amber-50 dark:bg-amber-500/15 text-amber-700 dark:text-amber-300 ring-1 ring-amber-100 dark:ring-amber-500/20',
    rose: 'bg-rose-50 dark:bg-rose-500/15 text-rose-700 dark:text-rose-300 ring-1 ring-rose-100 dark:ring-rose-500/20',
    slate: 'bg-ink-100 dark:bg-white/5 text-ink-600 dark:text-ink-300 ring-1 ring-ink-200 dark:ring-white/10',
  };
  return <span className={`badge ${tones[tone] || tones.brand} ${className}`}>{children}</span>;
}

export function Bar({ value = 0, tone = 'brand', label }) {
  const tones = {
    brand: 'bg-gradient-to-r from-brand-500 to-brand-400',
    green: 'bg-gradient-to-r from-emerald-500 to-emerald-400',
    amber: 'bg-gradient-to-r from-amber-500 to-amber-400',
    rose: 'bg-gradient-to-r from-rose-500 to-rose-400',
  };
  return (
    <div>
      {label && <div className="flex justify-between text-xs text-ink-500 dark:text-ink-400 mb-1"><span>{label}</span><span>{Math.round(value)}%</span></div>}
      <div className="h-2 w-full rounded-full bg-ink-100 dark:bg-white/5 overflow-hidden">
        <div className={`h-full rounded-full transition-all duration-700 ${tones[tone] || tones.brand}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  );
}

export function Field({ label, hint, error, children }) {
  return (
    <label className="block">
      {label && <span className="label">{label}</span>}
      {children}
      {hint && !error && <span className="mt-1 block text-xs text-ink-400 dark:text-ink-500">{hint}</span>}
      {error && <span className="mt-1 block text-xs text-rose-600 dark:text-rose-400">{error}</span>}
    </label>
  );
}

export function Stat({ label, value, hint, icon, tone = 'brand' }) {
  const tones = {
    brand: 'from-brand-500 to-brand-700',
    green: 'from-emerald-500 to-emerald-700',
    amber: 'from-amber-500 to-amber-600',
    rose: 'from-rose-500 to-rose-700',
  };
  return (
    <Card className="flex items-start gap-4">
      <div className={`h-11 w-11 rounded-xl bg-gradient-to-br ${tones[tone]} text-white grid place-items-center shrink-0`}>{icon}</div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-ink-500 dark:text-ink-400 uppercase tracking-wide">{label}</p>
        <p className="text-2xl font-bold text-ink-900 dark:text-white truncate">{value}</p>
        {hint && <p className="text-xs text-ink-400 dark:text-ink-500 mt-0.5">{hint}</p>}
      </div>
    </Card>
  );
}