import { useState, useEffect, useRef } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, BookOpen, Brain, MessageSquare, Users, BarChart3, PlusCircle,
  ChevronRight, ChevronDown, Sun, Moon, LogOut, Menu, X, ClipboardCheck, Network, Milestone, Code2,
  Video, Sparkles
} from 'lucide-react';
import { useAuth } from '../lib/auth.jsx';
import { useTheme } from '../lib/theme.jsx';
import Logo from './Logo.jsx';

const NAV = {
  student: [
    { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/student/diagnostic', label: 'Diagnostic', icon: ClipboardCheck },
    { to: '/student/space', label: 'Learning Space', icon: BookOpen },
    { to: '/student/map', label: 'Knowledge Map', icon: Network },
    { to: '/student/roadmap', label: 'My Roadmap', icon: Milestone },
    { to: '/student/mentor', label: 'Code Mentor', icon: Code2 },
    { to: '/student/quiz', label: 'Practice Quiz', icon: Brain },
    { to: '/student/tutor', label: 'AI Tutor', icon: MessageSquare },
    { to: '/student/groups', label: 'Group Study', icon: Users },
    { to: '/student/analytics', label: 'Progress', icon: BarChart3 },
  ],
  teacher: [
    { to: '/teacher', label: 'Dashboard', icon: LayoutDashboard, end: true },
    { to: '/teacher/new', label: 'New Course', icon: PlusCircle },
    { to: '/teacher/live-requests', label: 'Live Requests', icon: Video },
  ],
};

function UserMenu({ variant, name, roleLabel, portal, initial, onLogout }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('mousedown', onDown);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDown);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const avatar = (cls) => (
    <span className={`grid shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] font-extrabold text-white shadow-md ${cls}`}>
      {initial}
    </span>
  );

  const panel = (
    <div
      className={`absolute z-50 rounded-2xl border border-[#BFDBFE]/70 bg-white p-2 shadow-[0_24px_60px_-15px_rgba(37,99,235,.35)] dark:border-white/10 dark:bg-[#1E293B] ${
        variant === 'side' ? 'bottom-full left-0 right-0 mb-2' : 'right-0 top-full mt-3 w-60'
      }`}
    >
      <div className="flex items-center gap-3 px-3 py-3">
        {avatar('h-10 w-10 text-base')}
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#1E3A8A] dark:text-white">{name}</p>
          <p className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">{roleLabel}</p>
        </div>
      </div>
      <div className="my-1 h-px bg-[#BFDBFE]/60 dark:bg-white/10" />
      <button
        type="button"
        onClick={onLogout}
        className="group flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold text-rose-600 transition-colors hover:bg-rose-500 hover:text-white dark:text-rose-300 dark:hover:text-white"
      >
        <LogOut className="h-4 w-4 transition-transform group-hover:-translate-x-0.5" /> Logout
      </button>
    </div>
  );

  return (
    <div ref={ref} className="relative">
      {variant === 'top' ? (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={open}
          className="group flex items-center gap-3 rounded-full py-1 pl-3 pr-1 transition-colors hover:bg-[#2563EB]/10 dark:hover:bg-white/10"
        >
          <span className="hidden text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] sm:block">{portal}</span>
          {avatar('h-11 w-11 text-lg ring-2 ring-white/60 dark:ring-white/10')}
          <ChevronDown className={`h-4 w-4 text-[#1E3A8A]/60 transition-transform dark:text-[#BFDBFE]/60 ${open ? 'rotate-180' : ''}`} />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-haspopup="menu"
          aria-expanded={open}
          className="flex w-full items-center gap-3 rounded-2xl bg-[#2563EB]/10 p-3 text-left transition-colors hover:bg-[#2563EB]/15 dark:bg-[#0F172A]/70 dark:hover:bg-[#0F172A]"
        >
          {avatar('h-11 w-11 text-lg')}
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-bold text-[#1E3A8A] dark:text-white">{name}</span>
            <span className="block text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">{roleLabel}</span>
          </span>
          <ChevronDown className={`h-4 w-4 text-[#1E3A8A]/50 transition-transform dark:text-[#BFDBFE]/50 ${open ? '' : 'rotate-180'}`} />
        </button>
      )}
      {open && panel}
    </div>
  );
}

export default function Layout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggle } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();
  const [drawer, setDrawer] = useState(false);

  const role = user?.role || 'student';
  const links = NAV[role] || [];
  const name = user?.name || 'User';
  const firstName = name.split(' ')[0];
  const initial = name.trim().charAt(0).toUpperCase();
  const roleLabel = role.charAt(0).toUpperCase() + role.slice(1);
  const portal = `${roleLabel} Portal`;

  useEffect(() => { setDrawer(false); }, [location.pathname]);

  const handleLogout = () => {
    logout();                                   
    navigate('/login', { replace: true });
  };

  const linkClass = ({ isActive }) =>
    `group flex items-center gap-4 rounded-2xl px-4 py-3.5 text-[15px] font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-gradient-to-r from-[#2563EB] to-[#1D4ED8] text-white shadow-[0_10px_25px_-10px_rgba(37,99,235,.8)]'
        : 'text-[#1E3A8A]/70 hover:bg-[#2563EB]/10 hover:text-[#2563EB] dark:text-[#BFDBFE]/70 dark:hover:bg-white/10 dark:hover:text-white'
    }`;

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-[#BFDBFE]/60 px-6 py-6 dark:border-white/10">
        <Logo size="lg" subtitle />
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-6">
        <p className="mb-4 px-3 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#2563EB] dark:text-[#60A5FA]">
          Main Navigation
        </p>
        <nav className="space-y-2">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} className={linkClass}>
              <Icon className="h-5 w-5 shrink-0" />
              <span className="flex-1">{label}</span>
              <ChevronRight className="h-4 w-4 opacity-70 transition-transform group-hover:translate-x-0.5" />
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="border-t border-[#BFDBFE]/60 p-4 dark:border-white/10">
        <UserMenu variant="side" name={name} roleLabel={roleLabel} portal={portal} initial={initial} onLogout={handleLogout} />
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F0F7FF] transition-colors duration-500 dark:bg-[#0F172A] lg:flex">
      <aside className="sticky top-0 hidden h-screen w-72 shrink-0 border-r border-[#BFDBFE]/60 bg-white/80 backdrop-blur-xl dark:border-white/10 dark:bg-[#1E293B]/60 lg:block">
        {sidebar}
      </aside>

      {drawer && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setDrawer(false)} />
          <div className="absolute left-0 top-0 h-full w-72 bg-white shadow-2xl dark:bg-[#111A2E]">
            <button
              type="button"
              onClick={() => setDrawer(false)}
              aria-label="Close menu"
              className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-lg text-[#1E3A8A] hover:bg-[#2563EB]/10 dark:text-[#BFDBFE] dark:hover:bg-white/10"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebar}
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-20 items-center justify-between gap-4 border-b border-[#BFDBFE]/60 bg-white/70 px-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#0F172A]/70 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              className="grid h-10 w-10 place-items-center rounded-xl text-[#1E3A8A] hover:bg-[#2563EB]/10 dark:text-[#BFDBFE] dark:hover:bg-white/10 lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-bold text-[#1E3A8A] dark:text-white sm:text-lg flex items-center gap-2">
                Welcome back, {firstName}! 
                {role === 'teacher' && (
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[#2563EB]/10 px-2 py-0.5 text-[10px] font-extrabold text-[#2563EB] dark:bg-[#60A5FA]/10 dark:text-[#60A5FA]">
                    <Sparkles className="h-3 w-3" /> Pro Educator
                  </span>
                )}
              </p>
              <p className="hidden truncate text-sm font-medium text-[#2563EB] dark:text-[#60A5FA] sm:block">
                {role === 'teacher' 
                  ? 'Manage your classes, track progress, and inspire students.' 
                  : 'Continue your learning journey'}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggle}
              aria-label="Toggle light / dark mode"
              title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="group grid h-11 w-11 place-items-center rounded-full border border-[#BFDBFE]/70 bg-white/60 text-[#1E3A8A] transition-all hover:bg-[#2563EB]/10 dark:border-white/10 dark:bg-white/5 dark:text-[#BFDBFE] dark:hover:bg-white/10"
            >
              {theme === 'dark'
                ? <Sun className="h-5 w-5 transition-transform group-hover:rotate-45" />
                : <Moon className="h-5 w-5 transition-transform group-hover:-rotate-12" />}
            </button>

            <UserMenu variant="top" name={name} roleLabel={roleLabel} portal={portal} initial={initial} onLogout={handleLogout} />
          </div>
        </header>

        <main className="mx-auto w-full max-w-[1400px] flex-1 px-4 py-6 sm:px-8 lg:py-8">{children}</main>
      </div>
    </div>
  );
}