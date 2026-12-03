import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Rocket, GraduationCap, Users } from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { Button, Card, Field, ErrorBox } from '../components/ui.jsx';

export default function Auth() {
  const { pathname } = useLocation();
  const isRegister = pathname.startsWith('/register');
  const nav = useNavigate();
  const { login, register } = useAuth();

  const [role, setRole] = useState('student');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErr(null); setLoading(true);
    try {
      const user = isRegister
        ? await register({ ...form, role })
        : await login({ email: form.email, password: form.password });
      nav(user.role === 'teacher' ? '/teacher' : '/student');
    } catch (e) { setErr(e); }
    finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-brand-700 via-brand-800 to-indigo-900 text-white">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-white/20 grid place-items-center"><Rocket className="h-5 w-5" /></div>
          <span className="font-display font-extrabold text-lg">PathPilot</span>
        </Link>
        <div>
          <h2 className="font-display text-3xl font-extrabold leading-tight">Every student deserves their own path.</h2>
          <p className="mt-4 text-brand-100 max-w-md">Adaptive lessons, personalized websites, and an AI tutor.</p>
        </div>
      </div>
      <div className="flex items-center justify-center p-6 lg:p-12">
        <Card className="w-full max-w-md">
          <h1 className="font-display text-2xl font-extrabold text-ink-900 dark:text-white">{isRegister ? 'Create your account' : 'Welcome back'}</h1>
          <p className="text-sm text-ink-500 dark:text-ink-400 mt-1">{isRegister ? 'Join as a teacher or a student.' : 'Sign in to continue.'}</p>
          {isRegister && (
            <div className="mt-5 grid grid-cols-2 gap-2">
              {[{ v: 'student', l: 'Student', Icon: GraduationCap }, { v: 'teacher', l: 'Teacher', Icon: Users }].map(({ v, l, Icon }) => (
                <button key={v} type="button" onClick={() => setRole(v)}
                  className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-sm font-semibold transition ${
                    role === v ? 'border-brand-500 bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 ring-2 ring-brand-100 dark:ring-brand-500/30'
                    : 'border-ink-200 dark:border-white/10 text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-white/5'}`}>
                  <Icon className="h-4 w-4" /> {l}
                </button>
              ))}
            </div>
          )}
          <form onSubmit={submit} className="mt-5 space-y-4">
            {isRegister && <Field label="Full name"><input className="input" required value={form.name} onChange={onChange('name')} placeholder="Ada Lovelace" /></Field>}
            <Field label="Email"><input className="input" type="email" required value={form.email} onChange={onChange('email')} placeholder="you@example.com" /></Field>
            <Field label="Password"><input className="input" type="password" required minLength={6} value={form.password} onChange={onChange('password')} placeholder="••••••••" /></Field>
            {err && <ErrorBox error={err} />}
            <Button type="submit" className="w-full" disabled={loading}>{loading ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}</Button>
          </form>
          <p className="mt-5 text-center text-sm text-ink-500 dark:text-ink-400">
            {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
            <Link to={isRegister ? '/login' : '/register'} className="font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              {isRegister ? 'Sign in' : 'Sign up'}
            </Link>
          </p>
        </Card>
      </div>
    </div>
  );
}