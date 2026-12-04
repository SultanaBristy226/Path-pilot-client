import { Link } from 'react-router-dom';
import { 
  Brain, ArrowRight, BookOpen, Clock, PlayCircle, Target, Zap, 
  TrendingUp, Sparkles, GraduationCap, Award, Calendar, BellRing, 
  CheckCircle2, Video, FileText
} from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import { Button, Card, Spinner, ErrorBox } from '../../components/ui.jsx';
import { useAuth } from '../../lib/auth.jsx';

export default function StudentDashboard() {
  const { user } = useAuth();
  const dna = useAsync(() => api.getLearningDna(), []);
  const courses = useAsync(() => api.listCourses(), []);

  // Dummy Data for Premium Look
  const upcomingClasses = [
    { id: 1, title: 'Algorithms Live Doubt Session', time: 'Today, 8:00 PM', course: 'CSE 201', tutor: 'Dr. Rahman' },
    { id: 2, title: 'Python Assignment Review', time: 'Tomorrow, 10:00 AM', course: 'CSE 101', tutor: 'Ms. Sultana' },
  ];

  return (
    <div className="space-y-6 animate-fade-in pb-10 transition-colors duration-500">
      
      {/* ====== HERO BANNER ====== */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 sm:p-10 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)]">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-[#BFDBFE]/10 blur-3xl animate-float-slow" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#DCEAF7]">
                <Sparkles className="h-3 w-3" /> {user?.department || 'CSE'} Dept
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#DCEAF7]">
                <GraduationCap className="h-3 w-3" /> Sem {user?.semester || '1'}
              </span>
            </div>
            
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Hello, {user?.name?.split(' ')[0] || 'Student'}! 👋
            </h1>
            
            <p className="text-white/70 text-sm font-medium">
              ID: <span className="font-mono text-white font-bold">{user?.studentId || 'CSE-24-123'}</span>
            </p>
          </div>
          
          <div className="shrink-0">
            <Link to="/student/diagnostic">
              <Button className="group !bg-white !text-[#1E3A8A] !font-bold !border-0 shadow-lg rounded-xl px-5 py-2.5 h-auto text-sm hover:!bg-[#F0F7FF] hover:-translate-y-0.5 transition-all duration-300">
                <Brain className="h-4 w-4 mr-2 group-hover:rotate-12 transition-transform" /> Diagnostic
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* ====== STATS ROW ====== */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Courses', value: courses.data?.length || 0, icon: BookOpen },
          { label: 'Streak', value: '12 Days', icon: Zap },
          { label: 'Avg. Score', value: '84%', icon: TrendingUp },
          { label: 'Badges', value: '5', icon: Award },
        ].map((s, i) => (
          <Card key={i} className="group !bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 rounded-[1.25rem] p-4 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-[0_10px_25px_-10px_rgba(37,99,235,0.2)] transition-all duration-300 hover:-translate-y-1">
            <div className="h-9 w-9 rounded-lg bg-[#2563EB]/10 dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#60A5FA] grid place-items-center mb-2 group-hover:scale-110 transition-transform">
              <s.icon className="h-4 w-4" />
            </div>
            <p className="text-[11px] font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 uppercase tracking-wider">{s.label}</p>
            <p className="font-display text-lg font-extrabold text-[#1E3A8A] dark:text-white mt-0.5">{s.value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* ====== LEFT COLUMN (DNA + QUICK LINKS) ====== */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Learning DNA Card */}
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_10px_40px_-15px_rgba(37,99,235,0.15)] rounded-[1.5rem] p-5 transition-colors duration-500">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-base text-[#1E3A8A] dark:text-white flex items-center gap-2">
                <Target className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" /> Learning DNA
              </h2>
              {dna.data && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[#2563EB]/10 dark:bg-[#2563EB]/20 px-2 py-0.5 text-[10px] font-bold text-[#2563EB] dark:text-[#60A5FA]">
                  <TrendingUp className="h-3 w-3" /> {dna.data.overall}%
                </span>
              )}
            </div>
            
            {dna.loading && <div className="py-6 flex justify-center"><Spinner /></div>}
            {dna.error && <ErrorBox error={dna.error} onRetry={dna.refetch} />}
            
            {dna.data ? (
              <div className="space-y-4">
                <div>
                  <div className="h-2 w-full rounded-full bg-[#BFDBFE]/30 dark:bg-[#0F172A] overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] relative transition-all duration-1000" 
                      style={{ width: `${dna.data.overall}%` }} 
                    >
                      <div className="absolute top-0 right-0 bottom-0 w-8 bg-white/30 blur-sm animate-pulse" />
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1.5">
                  {Object.entries(dna.data.topicScores).slice(0, 4).map(([t, v]) => (
                    <span key={t} className={`inline-flex items-center rounded-lg px-2 py-1 text-[10px] font-bold ${
                      v >= 80 ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300'
                      : v >= 60 ? 'bg-[#2563EB]/10 text-[#1E3A8A] dark:bg-[#2563EB]/30 dark:text-[#60A5FA]'
                      : v >= 40 ? 'bg-amber-50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300'
                      : 'bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                    }`}>
                      {t}: {v}%
                    </span>
                  ))}
                </div>
                
                <div className="pt-3 border-t border-[#BFDBFE]/50 dark:border-white/10">
                  <Link to="/student/analytics" className="group text-xs font-bold text-[#2563EB] dark:text-[#60A5FA] flex items-center gap-1 hover:gap-2 transition-all">
                    View analytics <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </div>
            ) : (
              <div className="text-center py-4 space-y-3">
                <p className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 text-xs font-medium">Take a diagnostic test to unlock your path.</p>
                <Link to="/student/diagnostic" className="block">
                  <Button className="w-full !bg-[#2563EB]/10 !text-[#2563EB] hover:!bg-[#2563EB] hover:!text-white !border-0 rounded-lg text-xs py-2">Start Now</Button>
                </Link>
              </div>
            )}
          </Card>

          {/* New Feature: Upcoming Classes / Notices */}
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm rounded-[1.5rem] p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="font-display font-bold text-base text-[#1E3A8A] dark:text-white flex items-center gap-2">
                <BellRing className="h-4 w-4 text-[#2563EB] dark:text-[#60A5FA]" /> Live Classes
              </h2>
            </div>
            <div className="space-y-3">
              {upcomingClasses.map((c) => (
                <div key={c.id} className="p-3 rounded-xl bg-[#F0F7FF] dark:bg-[#0F172A]/50 border border-[#BFDBFE]/40 dark:border-white/5 hover:border-[#2563EB]/40 transition-colors group cursor-pointer">
                  <div className="flex items-start gap-3">
                    <div className="h-8 w-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] grid place-items-center shrink-0 group-hover:scale-110 transition-transform">
                      <Video className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-[#1E3A8A] dark:text-white leading-tight">{c.title}</p>
                      <p className="text-[10px] font-semibold text-[#2563EB] dark:text-[#60A5FA] mt-1">{c.time}</p>
                      <p className="text-[10px] text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 mt-0.5">{c.tutor} • {c.course}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* ====== RIGHT COLUMN (COURSES) ====== */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between px-1">
            <h2 className="font-display text-lg font-extrabold text-[#1E3A8A] dark:text-white flex items-center gap-2">
              <Clock className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" /> Continue Learning
            </h2>
            <span className="text-xs font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">{courses.data?.length || 0} Courses</span>
          </div>

          {courses.loading && <div className="py-10 flex justify-center"><Spinner /></div>}
          {courses.error && <ErrorBox error={courses.error} onRetry={courses.refetch} />}
          
          <div className="grid gap-4 sm:grid-cols-2">
            {courses.data?.map((c, i) => (
              <Card key={c.id} className="group relative overflow-hidden !bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 hover:border-[#2563EB]/50 shadow-sm hover:shadow-[0_20px_40px_-15px_rgba(37,99,235,0.3)] transition-all duration-300 rounded-[1.5rem] p-5 flex flex-col hover:-translate-y-1">
                <div className="absolute top-0 right-0 w-24 h-24 bg-[#2563EB]/5 dark:bg-[#2563EB]/10 rounded-bl-full -z-10 group-hover:scale-125 transition-transform duration-500" />
                
                <div className="flex items-start justify-between mb-4">
                  <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white grid place-items-center shadow-md group-hover:scale-110 group-hover:-rotate-3 transition-transform">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <span className="inline-flex items-center rounded-full bg-[#BFDBFE]/30 dark:bg-[#2563EB]/20 px-2.5 py-1 text-[10px] font-bold text-[#1E3A8A] dark:text-[#60A5FA]">
                    Sem {c.semester}
                  </span>
                </div>
                
                <h3 className="font-display font-bold text-base text-[#1E3A8A] dark:text-white mb-1 group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">{c.title}</h3>
                <p className="text-xs text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 mb-4 flex-1 line-clamp-2 leading-relaxed">{c.description}</p>
                
                <div className="mt-auto pt-3 border-t border-[#BFDBFE]/50 dark:border-white/10">
                  <Link to="/student/space">
                    {/* 🔴 BUTTON FIXED: PERFECT SIZE */}
                    <Button className="w-full !flex !flex-row !items-center !justify-center !gap-2 !bg-[#2563EB]/10 dark:!bg-[#2563EB]/20 !text-[#2563EB] dark:!text-[#60A5FA] hover:!bg-[#2563EB] hover:!text-white !border-0 !font-bold rounded-lg py-2 text-xs transition-all duration-300">
                      Open Course <PlayCircle className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}