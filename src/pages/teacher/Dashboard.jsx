import { Link } from 'react-router-dom';
import { Plus, BookOpen, Users, BarChart3, Sparkles, FolderOpen, ArrowRight } from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import { Card, Button, Spinner, ErrorBox, Empty, Badge } from '../../components/ui.jsx';
import { useAuth } from '../../lib/auth.jsx';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { data: courses, loading, error, refetch } = useAsync(() => api.listCourses(), []);

  const totalModules = courses?.reduce((n, c) => n + c.modules.length, 0) || 0;
  const totalMaterials = courses?.reduce((n, c) => n + c.materials.length, 0) || 0;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-8 sm:p-10 text-white shadow-[0_20px_50px_-15px_rgba(37,99,235,0.4)]">
        <div className="absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl" />
        <div className="absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#BFDBFE]/10 blur-3xl" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#DCEAF7] mb-4">
              Teacher Workspace
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-white mb-2">
              Hello, {user?.name || 'Teacher'}! 👋
            </h1>
            <p className="text-white/70 text-lg max-w-xl">
              Manage your courses, review AI-generated content, and track student progress all in one place.
            </p>
          </div>
          <div className="shrink-0 flex gap-3">
            <Link to="/teacher/new">
              <Button className="!bg-white !text-[#1E3A8A] !font-bold hover:!bg-[#F0F7FF] shadow-lg shadow-black/20 rounded-xl px-6 py-3 h-auto transition-transform hover:-translate-y-0.5">
                <Plus className="h-5 w-5 mr-2" /> Create Course
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid sm:grid-cols-3 gap-5">
        {[
          { label: 'Active Courses', value: courses?.length || 0, icon: BookOpen, color: 'from-[#2563EB] to-[#1E3A8A]' },
          { label: 'Total Modules', value: totalModules, icon: Sparkles, color: 'from-emerald-500 to-emerald-700' },
          { label: 'Course Materials', value: totalMaterials, icon: FolderOpen, color: 'from-amber-500 to-amber-600' },
        ].map((s, i) => (
          <Card key={i} className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/50 dark:border-white/10 rounded-[1.5rem] p-6 flex items-center gap-5 shadow-sm hover:shadow-md transition-shadow">
            <div className={`h-14 w-14 rounded-2xl bg-gradient-to-br ${s.color} text-white grid place-items-center shrink-0 shadow-lg`}>
              <s.icon className="h-7 w-7" />
            </div>
            <div>
              <p className="text-sm font-bold text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 uppercase tracking-wider mb-1">{s.label}</p>
              <p className="font-display text-3xl font-extrabold text-[#1E3A8A] dark:text-white">{s.value}</p>
            </div>
          </Card>
        ))}
      </div>

      {/* Course List */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-extrabold text-[#1E3A8A] dark:text-white flex items-center gap-2">
            <BarChart3 className="h-6 w-6 text-[#2563EB]" /> Your Courses
          </h2>
          <Link to="/teacher/new" className="text-sm font-bold text-[#2563EB] dark:text-[#60A5FA] hover:underline flex items-center gap-1">
            New Course <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {loading && <div className="py-10 flex justify-center"><Spinner /></div>}
        {error && <ErrorBox error={error} onRetry={refetch} />}
        {!loading && courses?.length === 0 && (
          <Empty 
            title="No courses yet" 
            hint="Generate your first AI course in seconds." 
            action={<Link to="/teacher/new"><Button>Create Course</Button></Link>} 
          />
        )}

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {courses?.map((c) => (
            <Card key={c.id} className="group relative overflow-hidden !bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/50 dark:border-white/10 hover:border-[#2563EB]/50 shadow-sm hover:shadow-[0_15px_40px_-15px_rgba(37,99,235,0.3)] transition-all duration-300 rounded-[1.5rem] p-6 flex flex-col">
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-display font-bold text-xl text-[#1E3A8A] dark:text-white">{c.title}</h3>
                  <p className="text-sm text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 mt-1 line-clamp-2">{c.description}</p>
                </div>
                <Badge tone="brand" className="shrink-0">{c.modules.length} mods</Badge>
              </div>
              
              <div className="mt-auto pt-5 flex gap-3 border-t border-[#BFDBFE]/50 dark:border-white/10">
                <Link to={`/teacher/course/${c.id}`} className="flex-1">
                  <Button className="w-full !bg-[#2563EB]/10 !text-[#2563EB] hover:!bg-[#2563EB] hover:!text-white !border-0 !font-bold rounded-xl transition-all">Manage</Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}