import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  Rocket, Mail, Lock, User, GraduationCap, Users, 
  Sparkles, ShieldCheck, ArrowLeft, Loader2, BookOpen, Sun, Moon, Hash
} from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useTheme } from '../lib/theme.jsx';

export default function Auth() {
  const { pathname } = useLocation();
  const isRegister = pathname.startsWith('/register');
  const nav = useNavigate();
  const { login, register } = useAuth();
  const { theme, toggle } = useTheme();

  const [role, setRole] = useState('student');
  const [form, setForm] = useState({ 
    name: '', 
    email: '', 
    studentId: '', 
    password: '', 
    department: 'CSE' 
  });
  const [err, setErr] = useState(null);
  const [loading, setLoading] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const onChange = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setErr(null);
    setLoading(true);
    try {
      const user = isRegister
        ? await register({ ...form, role })
        : await login({ 
            identifier: role === 'student' ? form.studentId : form.email, 
            password: form.password, 
            role 
          });
      nav(user.role === 'teacher' ? '/teacher' : '/student');
    } catch (e) {
      setErr(e.message || 'Something went wrong');
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F0F7FF] dark:bg-[#0F172A] transition-colors duration-500 overflow-hidden selection:bg-[#2563EB] selection:text-white">
      
      {/* ================= NAVBAR ================= */}
      <header className="w-full border-b border-[#BFDBFE]/50 dark:border-white/10 bg-white/70 dark:bg-[#0F172A]/70 backdrop-blur-xl z-50 absolute top-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] grid place-items-center text-white shadow-md group-hover:scale-105 transition-transform">
              <Rocket className="h-4 w-4" />
            </div>
            <span className="font-display font-extrabold text-lg tracking-tight text-[#1E3A8A] dark:text-white">
              PathPilot
            </span>
          </Link>
          <div className="flex items-center gap-4">
            <button onClick={toggle} className="p-2 rounded-full text-[#1E3A8A] dark:text-[#BFDBFE] hover:bg-[#2563EB]/10 dark:hover:bg-white/10 transition-colors">
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <Link to="/" className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#1E3A8A] dark:text-[#BFDBFE] hover:text-[#2563EB] dark:hover:text-white transition-colors">
              <ArrowLeft className="h-4 w-4" /> Back to Home
            </Link>
          </div>
        </div>
      </header>

      {/* ================= MAIN CONTENT ================= */}
      <div className="flex-1 flex mt-16">
        
        {/* Left Side (Visual) */}
        <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden bg-[#0F172A]">
          <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_#2563EB_0%,_transparent_50%)] opacity-60 animate-[spin_20s_linear_infinite]" />
          <div className="absolute bottom-[-20%] right-[-20%] w-[120%] h-[120%] bg-[radial-gradient(ellipse_at_center,_#1E3A8A_0%,_transparent_50%)] opacity-80 animate-[spin_25s_linear_infinite_reverse]" />
          
          <div className="relative z-10 flex flex-col justify-between p-14 w-full h-full">
            <div className={`transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100' : '-translate-y-10 opacity-0'}`}></div>
            <div className="space-y-8">
              <div className={`inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-5 py-2 text-xs font-bold uppercase tracking-widest text-white shadow-xl transition-all duration-1000 delay-100 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                <Sparkles className="h-4 w-4 text-[#60A5FA]" /> AI-Powered Learning
              </div>
              <h1 className={`font-display text-4xl lg:text-5xl xl:text-6xl font-extrabold text-white leading-[1.1] tracking-tight drop-shadow-2xl transition-all duration-1000 delay-200 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {isRegister ? 'Start your journey today.' : 'Welcome back to your path.'}
              </h1>
              <p className={`text-lg text-white/70 max-w-md leading-relaxed font-medium transition-all duration-1000 delay-300 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
                {isRegister 
                  ? 'Join thousands of students and teachers who learn and grow with PathPilot every day.'
                  : 'Sign in to continue your personalized learning journey.'}
              </p>
            </div>
            <div className={`flex items-center gap-3 text-white/50 text-sm font-medium border-t border-white/10 pt-6 transition-all duration-1000 delay-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
              <ShieldCheck className="h-5 w-5 text-[#60A5FA]" />
              <span>Secure, private, and tailored for you.</span>
            </div>
          </div>
        </div>

        {/* Right Side (Form) */}
        <div className="flex-1 flex flex-col justify-center items-center p-6 sm:p-12 relative z-10">
          <div className={`w-full max-w-[420px] bg-white/70 dark:bg-[#1E293B]/70 backdrop-blur-2xl rounded-[2.5rem] border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_20px_80px_-20px_rgba(37,99,235,0.3)] p-8 sm:p-10 transition-all duration-1000 ${mounted ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-20 opacity-0 scale-95'}`}>
            
            <div className="text-center mb-8">
              <h2 className="font-display text-3xl font-extrabold text-[#1E3A8A] dark:text-white mb-2">
                {isRegister ? 'Create an account' : 'Sign In'}
              </h2>
              <p className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 text-sm font-medium">
                {isRegister ? 'Enter your details to get started.' : 'Enter your credentials to access your account.'}
              </p>
            </div>

            {/* Role Selection */}
            <div className="grid grid-cols-2 gap-3 mb-6">
              {[
                { id: 'student', label: 'Student', Icon: GraduationCap },
                { id: 'teacher', label: 'Teacher', Icon: Users }
              ].map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRole(r.id)}
                  className={`relative flex items-center justify-center gap-2 rounded-xl border-2 py-3.5 text-sm font-bold transition-all duration-300 overflow-hidden ${
                    role === r.id
                      ? 'border-[#2563EB] bg-[#2563EB]/10 text-[#1E3A8A] dark:text-[#60A5FA] shadow-[0_0_20px_-5px_rgba(37,99,235,0.4)]'
                      : 'border-[#BFDBFE]/50 dark:border-white/10 text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 hover:border-[#2563EB]/30 hover:bg-[#2563EB]/5'
                  }`}
                >
                  <r.Icon className="h-5 w-5" /> {r.label}
                </button>
              ))}
            </div>

            <form onSubmit={submit} className="space-y-4">
              
              {/* Name (Register Only) */}
              {isRegister && (
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]/50 group-focus-within:text-[#2563EB] transition-colors z-10">
                    <User className="h-5 w-5" />
                  </div>
                  <input type="text" required value={form.name} onChange={onChange('name')} placeholder="Full Name"
                    className="peer w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/50 pl-12 pr-4 py-4 text-[#1E3A8A] dark:text-white placeholder-transparent focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all" />
                  <label className="absolute left-12 top-4 text-sm font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 pointer-events-none transition-all duration-300 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#2563EB] peer-focus:bg-white dark:peer-focus:bg-[#1E293B] peer-focus:px-2 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#1E293B] peer-valid:px-2 peer-valid:text-[#2563EB]">Full Name</label>
                </div>
              )}

              {/* Student ID (Student Only) */}
              {role === 'student' && (
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]/50 group-focus-within:text-[#2563EB] transition-colors z-10">
                    <Hash className="h-5 w-5" />
                  </div>
                  <input type="text" required value={form.studentId} onChange={onChange('studentId')} placeholder="Student ID"
                    className="peer w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/50 pl-12 pr-4 py-4 text-[#1E3A8A] dark:text-white placeholder-transparent focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all uppercase" />
                  <label className="absolute left-12 top-4 text-sm font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 pointer-events-none transition-all duration-300 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#2563EB] peer-focus:bg-white dark:peer-focus:bg-[#1E293B] peer-focus:px-2 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#1E293B] peer-valid:px-2 peer-valid:text-[#2563EB]">
                    {isRegister ? 'Student ID (e.g. CSE-24-001)' : 'Student ID'}
                  </label>
                </div>
              )}

              {/* Email (Teacher Only) */}
              {role === 'teacher' && (
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]/50 group-focus-within:text-[#2563EB] transition-colors z-10">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input type="email" required value={form.email} onChange={onChange('email')} placeholder="Email"
                    className="peer w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/50 pl-12 pr-4 py-4 text-[#1E3A8A] dark:text-white placeholder-transparent focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all" />
                  <label className="absolute left-12 top-4 text-sm font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 pointer-events-none transition-all duration-300 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#2563EB] peer-focus:bg-white dark:peer-focus:bg-[#1E293B] peer-focus:px-2 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#1E293B] peer-valid:px-2 peer-valid:text-[#2563EB]">
                    Email Address
                  </label>
                </div>
              )}

              {/* Password */}
              <div className="relative group">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]/50 group-focus-within:text-[#2563EB] transition-colors z-10">
                  <Lock className="h-5 w-5" />
                </div>
                <input type="password" required minLength={6} value={form.password} onChange={onChange('password')} placeholder="Password"
                  className="peer w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/50 pl-12 pr-4 py-4 text-[#1E3A8A] dark:text-white placeholder-transparent focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all" />
                <label className="absolute left-12 top-4 text-sm font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 pointer-events-none transition-all duration-300 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:text-[#2563EB] peer-focus:bg-white dark:peer-focus:bg-[#1E293B] peer-focus:px-2 peer-valid:-top-2.5 peer-valid:text-xs peer-valid:bg-white dark:peer-valid:bg-[#1E293B] peer-valid:px-2 peer-valid:text-[#2563EB]">Password</label>
              </div>

              {/* Department (Register Only) */}
              {isRegister && (
                <div className="relative group">
                  <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]/50 z-10">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <select value={form.department} onChange={onChange('department')}
                    className="w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/50 pl-12 pr-10 py-4 text-[#1E3A8A] dark:text-white focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all appearance-none cursor-pointer">
                    <option value="CSE">Computer Science (CSE)</option>
                    <option value="EEE">Electrical Engineering (EEE)</option>
                    <option value="BBA">Business Administration (BBA)</option>
                    <option value="CIVIL">Civil Engineering</option>
                    <option value="ME">Mechanical Engineering</option>
                  </select>
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                  </div>
                </div>
              )}

              {err && (
                <div className="rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 p-3 text-sm font-bold text-rose-600 dark:text-rose-400 text-center animate-[shake_0.5s_ease-in-out]">
                  {err}
                </div>
              )}

              <button type="submit" disabled={loading}
                className="relative w-full h-14 mt-2 rounded-xl bg-gradient-to-r from-[#2563EB] to-[#1E3A8A] text-white font-extrabold text-base shadow-[0_10px_30px_-8px_rgba(37,99,235,0.6)] hover:shadow-[0_15px_40px_-8px_rgba(37,99,235,0.8)] hover:-translate-y-1 transition-all duration-300 overflow-hidden group disabled:opacity-70 disabled:hover:translate-y-0">
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
                <span className="relative flex items-center justify-center gap-2">
                  {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : null}
                  {loading ? 'Please wait...' : isRegister ? 'Create Account' : 'Sign In'}
                </span>
              </button>
            </form>

            <div className="mt-8 text-center">
              <p className="text-sm font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                {isRegister ? 'Already have an account?' : "Don't have an account?"}{' '}
                <Link to={isRegister ? '/login' : '/register'} className="font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline transition-all relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-0.5 after:bg-[#2563EB] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform">
                  {isRegister ? 'Sign In' : 'Sign Up'}
                </Link>
              </p>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}