import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/auth.jsx';
import { useTheme } from '../lib/theme.jsx';
import {
  Rocket, LayoutDashboard, Sparkles, BookOpen, Brain, MessageSquare,
  BarChart3, LogOut, Menu, Languages, Sun, Moon, X,
} from 'lucide-react';

const TEACHER_NAV = [
  { to: '/teacher', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/teacher/new', label: 'New Course', icon: Sparkles },
];
const STUDENT_NAV = [
  { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/student/space', label: 'Learning Space', icon: BookOpen },
  { to: '/student/quiz', label: 'Practice Quiz', icon: Brain },
  { to: '/student/tutor', label: 'AI Tutor', icon: MessageSquare },
  { to: '/student/analytics', label: 'Progress', icon: BarChart3 },
];

export default function Layout({ children }) {
  const { user, logout, lang, setLanguage } = useAuth();
  const { theme, toggle } = useTheme();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);
  const items = user?.role === 'teacher' ? TEACHER_NAV : STUDENT_NAV;

  const SidebarInner = (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between gap-2.5 px-5 h-16 shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="h-9 w-9 rounded-xl bg-gradient-to-br from-brand-500 to-brand-700 grid place-items-center text-white shadow-glow">
            <Rocket className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <p className="font-display font-extrabold text-ink-900 dark:text-white">PathPilot</p>
            <p className="text-[10px] text-ink-400 dark:text-ink-500 uppercase tracking-wider">{user?.role}</p>
          </div>
        </div>
        <button onClick={() => setOpen(false)} className="lg:hidden btn-ghost p-1.5"><X className="h-4 w-4" /></button>
      </div>
      <nav className="flex-1 overflow-y-auto scrollbar-thin px-3 py-2 space-y-1">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive
                  ? 'bg-brand-50 dark:bg-brand-500/15 text-brand-700 dark:text-brand-300 ring-1 ring-brand-100 dark:ring-brand-500/20'
                  : 'text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-white/5'
              }`}>
            <Icon className="h-[18px] w-[18px]" />{label}
          </NavLink>
        ))}
      </nav>
      <div className="p-3 border-t border-ink-100 dark:border-white/5 space-y-1">
        <button onClick={toggle} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-white/5">
          {theme === 'dark' ? <Sun className="h-[18px] w-[18px]" /> : <Moon className="h-[18px] w-[18px]" />}
          {theme === 'dark' ? 'Light mode' : 'Dark mode'}
        </button>
        <button onClick={() => setLanguage(lang === 'en' ? 'bn' : 'en')} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 dark:text-ink-300 hover:bg-ink-50 dark:hover:bg-white/5">
          <Languages className="h-[18px] w-[18px]" />{lang === 'en' ? 'বাংলা' : 'English'}
        </button>
        <button onClick={() => { logout(); nav('/'); }} className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-600 dark:text-ink-300 hover:bg-rose-50 dark:hover:bg-rose-500/10 hover:text-rose-700 dark:hover:text-rose-300">
          <LogOut className="h-[18px] w-[18px]" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      <aside className="hidden lg:flex w-64 shrink-0 border-r border-ink-100 dark:border-white/5 bg-white/80 dark:bg-navy-900/80 backdrop-blur-xl">{SidebarInner}</aside>
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-ink-900/50 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 bg-white dark:bg-navy-900 shadow-2xl animate-slide-up">{SidebarInner}</div>
        </div>
      )}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 border-b border-ink-100 dark:border-white/5 bg-white/70 dark:bg-navy-900/70 backdrop-blur-xl flex items-center px-4 lg:px-8 gap-3">
          <button onClick={() => setOpen(true)} className="lg:hidden btn-ghost p-2 -ml-2"><Menu className="h-5 w-5" /></button>
          <div className="flex-1" />
          <button onClick={toggle} className="btn-ghost p-2" aria-label="Toggle theme">
            {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right leading-tight">
              <p className="text-sm font-semibold text-ink-800 dark:text-ink-100">{user?.name}</p>
              <p className="text-xs text-ink-400 dark:text-ink-500">{user?.email}</p>
            </div>
            <div className="h-9 w-9 rounded-full bg-gradient-to-br from-brand-500 to-brand-700 text-white grid place-items-center font-bold text-sm">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-8 animate-fade-in"><div className="mx-auto max-w-6xl">{children}</div></main>
      </div>
    </div>
  );
}