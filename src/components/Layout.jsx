
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../lib/auth.jsx';
import {
  LayoutDashboard,
  BookOpen,
  Brain,
  MessageSquare,
  BarChart3,
  Users,
  PlusCircle,
  GraduationCap,
  Menu,
  X,
  LogOut,
  ChevronRight
} from 'lucide-react';

const STUDENT_NAV = [
  { to: '/student', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/student/space', label: 'Learning Space', icon: BookOpen },
  { to: '/student/quiz', label: 'Practice Quiz', icon: Brain },
  { to: '/student/tutor', label: 'AI Tutor', icon: MessageSquare },
  { to: '/student/groups', label: 'Group Study', icon: Users },
  { to: '/student/analytics', label: 'Progress', icon: BarChart3 },
];

const TEACHER_NAV = [
  { to: '/teacher', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/teacher/new', label: 'Create Course', icon: PlusCircle },
];

export default function Layout({ children }) {
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isTeacher = user?.role === 'teacher';
  const navigation = isTeacher ? TEACHER_NAV : STUDENT_NAV;

  return (
    <div className="min-h-screen bg-[#F0F7FF] dark:bg-[#0F172A] text-[#1E3A8A] dark:text-white">

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-50 w-72 bg-white/90 dark:bg-[#1E293B]/95 backdrop-blur-xl border-r border-[#BFDBFE]/60 dark:border-white/10 transition-transform duration-300
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>

        <div className="flex items-center justify-between px-6 py-6 border-b border-[#BFDBFE]/50 dark:border-white/10">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-800 grid place-items-center text-white">
              <GraduationCap size={23} />
            </div>
            <div>
              <h1 className="text-xl font-extrabold text-[#1E3A8A] dark:text-white">
                PathPilot
              </h1>
              <p className="text-[10px] uppercase tracking-widest text-blue-500 font-bold">
                Learning Platform
              </p>
            </div>
          </div>

          <button
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-white/10"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 py-6">
          <p className="text-[10px] font-bold uppercase tracking-widest text-blue-400 mb-4">
            Main Navigation
          </p>

          <nav className="space-y-2">
            {navigation.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg shadow-blue-500/20'
                        : 'text-[#1E3A8A]/70 dark:text-blue-100/70 hover:bg-blue-50 dark:hover:bg-white/10 hover:text-blue-600'
                    }`
                  }
                >
                  <span className="flex items-center gap-3">
                    <Icon size={19} />
                    {item.label}
                  </span>
                  <ChevronRight size={15} />
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-5 border-t border-[#BFDBFE]/50 dark:border-white/10">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 dark:bg-[#0F172A]">
            <div className="h-10 w-10 rounded-full bg-blue-600 text-white grid place-items-center font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-bold truncate">
                {user?.name || 'User'}
              </p>
              <p className="text-xs text-blue-500 capitalize">
                {user?.role || 'Student'}
              </p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="lg:ml-72 min-h-screen flex flex-col">

        {/* Top Navbar */}
        <header className="sticky top-0 z-30 h-16 px-5 sm:px-8 flex items-center justify-between bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border-b border-[#BFDBFE]/50 dark:border-white/10">

          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden p-2 rounded-lg hover:bg-blue-50 dark:hover:bg-white/10"
          >
            <Menu size={23} />
          </button>

          <div className="hidden lg:block">
            <p className="text-sm font-semibold">
              Welcome back, {user?.name || 'Student'}!
            </p>
            <p className="text-xs text-blue-400">
              Continue your learning journey
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-300 capitalize">
              {user?.role || 'Student'} Portal
            </span>
            <div className="h-9 w-9 rounded-full bg-blue-600 text-white grid place-items-center font-bold">
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          {children}
        </main>

      </div>
    </div>
  );
}
