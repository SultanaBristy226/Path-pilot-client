import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Rocket, Mail, Lock, User, GraduationCap, Users, 
  Sparkles, ShieldCheck, ArrowLeft 
} from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { Button } from '../components/ui.jsx';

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
    setErr(null);
    setLoading(true);
    try {
      const user = isRegister
        ? await register({ ...form, role })
        : await login({ email: form.email, password: form.password });
      nav(user.role === 'teacher' ? '/teacher' : '/student');
    } catch (e) {
      setErr(e.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500">
      
      {/* ============ NAVBAR ============ */}
      <header className="w-full border-b border-[#BFDBFE]/50 dark:border-white/10 bg-white/70 dark:bg-[#0F172A]/70 backdrop-blur-xl z-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] grid place-items-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Rocket className="h-4 w-4" />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight text-[#1E3A8A] dark:text-white">
              PathPilot
            </span>
          </Link>
          <Link to="/" className="flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] dark:text-[#BFDBFE] hover:text-[#2563EB] dark:hover:text-white transition-colors">
            <ArrowLeft className="h-4 w-4" /> Back to Home
          </Link>
        </div>
      </header>

      {/* ============ MAIN CONTENT ============ */}
      <div className="flex-1 flex">
        
        {/* Left Side (Brand & Visual) */}
        <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A]">
          <div className="absolute top-0 left-0 w-full h-full opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 30%, #60A5FA 0%, transparent 40%), radial-gradient(circle at 80% 70%, #BFDBFE 0%, transparent 40%)' }} />
          <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-[#60A5FA]/30 blur-3xl" />
          <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#BFDBFE]/20 blur-3xl" />
          
          <div className="relative z-10 flex flex-col justify-between p-12 w-full h-full">
            <div className="flex-1 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 text-sm font-semibold text-white mb-6 w-fit">
                <Sparkles className="h-4 w-4" /> AI-Powered Learning
              </div>
              <h1 className="font-display text-4xl lg:text-5xl font-extrabold text-white leading-tight mb-6">
                {isRegister ? 'Start your journey today.' : 'Welcome back to your path.'}
              </h1>
              <p className="text-lg text-white/70 max-w-md">
                {isRegister 
                  ? 'Join thousands of students and teachers who learn and grow with PathPilot every day.'
                  : 'Sign in to continue your personalized learning journey.'}
              </p>
            </div>

            <div className="flex items-center gap-4 text-white/60 text-sm border-t border-white/10 pt-6">
              <ShieldCheck className="h-5 w-5" />
              <span>Secure, private, and tailored for you.</span>
            </div>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md">
            
            {/* Mobile Logo */}
            <div className="lg:hidden flex items-center justify-center gap-3 mb-10">
              <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] grid place-items-center text-white shadow-lg">
                <Rocket className="h-6 w-6" />
              </div>
              <span className="font-display font-extrabold text-2xl tracking-tight text-[#1E3A8A] dark:text-white">PathPilot</span>
            </div>

            <div className="bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl rounded-[2rem] border border-[#BFDBFE]/50 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.2)] p-8 sm:p-10">
              
              <div className="text-center mb-8">
                <h2 className="font-display text-3xl font-extrabold text-[#1E3A8A] dark:text-white">
                  {isRegister ? 'Create an account' : 'Sign In'}
                </h2>
                <p className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 mt-2 font-medium">
                  {isRegister ? 'Enter your details to get started.' : 'Enter your credentials to access your account.'}
                </p>
              </div>

              {/* Role Selection (Only for Register) */}
              {isRegister && (
                <div className="grid grid-cols-2 gap-3 mb-6">
                  <button
                    type="button"
                    onClick={() => setRole('student')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-bold transition-all duration-300 ${
                      role === 'student'
                        ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] dark:text-[#60A5FA]'
                        : 'border-[#BFDBFE]/50 dark:border-white/10 text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 hover:border-[#2563EB]/30'
                    }`}
                  >
                    <GraduationCap className="h-5 w-5" /> Student
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('teacher')}
                    className={`flex items-center justify-center gap-2 rounded-xl border-2 py-3 text-sm font-bold transition-all duration-300 ${
                      role === 'teacher'
                        ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] dark:text-[#60A5FA]'
                        : 'border-[#BFDBFE]/50 dark:border-white/10 text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 hover:border-[#2563EB]/30'
                    }`}
                  >
                    <Users className="h-5 w-5" /> Teacher
                  </button>
                </div>
              )}

              <form onSubmit={submit} className="space-y-5">
                {isRegister && (
                  <div>
                    <label className="block text-sm font-bold text-[#1E3A8A] dark:text-[#BFDBFE] mb-1.5">Full Name</label>
                    <div className="relative">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#2563EB]/50" />
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={onChange('name')}
                        className="w-full rounded-xl border border-[#BFDBFE]/50 dark:border-white/10 bg-white dark:bg-[#0F172A]/50 pl-12 pr-4 py-3.5 text-[#1E3A8A] dark:text-white placeholder:text-[#1E3A8A]/40 dark:placeholder:text-[#BFDBFE]/30 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all"
                        placeholder="Ada Lovelace"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-bold text-[#1E3A8A] dark:text-[#BFDBFE] mb-1.5">Email</label>
                  <div className="relative">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#2563EB]/50" />
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={onChange('email')}
                      className="w-full rounded-xl border border-[#BFDBFE]/50 dark:border-white/10 bg-white dark:bg-[#0F172A]/50 pl-12 pr-4 py-3.5 text-[#1E3A8A] dark:text-white placeholder:text-[#1E3A8A]/40 dark:placeholder:text-[#BFDBFE]/30 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-[#1E3A8A] dark:text-[#BFDBFE] mb-1.5">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#2563EB]/50" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={form.password}
                      onChange={onChange('password')}
                      className="w-full rounded-xl border border-[#BFDBFE]/50 dark:border-white/10 bg-white dark:bg-[#0F172A]/50 pl-12 pr-4 py-3.5 text-[#1E3A8A] dark:text-white placeholder:text-[#1E3A8A]/40 dark:placeholder:text-[#BFDBFE]/30 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all"
                      placeholder="••••••••"
                    />
                  </div>
                </div>

                {err && (
                  <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 p-3 text-sm font-medium text-rose-600 dark:text-rose-400 text-center">
                    {err}
                  </div>
                )}

                {/* 🔴 CLEAN BUTTON (No icon inside) */}
                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full !h-12 !text-base !font-bold !bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] hover:!from-[#1D4ED8] hover:!to-[#1E3A8A] !text-white !border-0 shadow-[0_10px_30px_-8px_rgba(37,99,235,0.5)] hover:shadow-[0_15px_40px_-8px_rgba(37,99,235,0.7)] transition-all duration-300 rounded-xl"
                >
                  {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
                </Button>
              </form>

              <div className="mt-8 text-center">
                <p className="text-sm font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                  {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                  <Link
                    to={isRegister ? '/login' : '/register'}
                    className="font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline transition-all"
                  >
                    {isRegister ? 'Sign In' : 'Sign Up'}
                  </Link>
                </p>
              </div>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}