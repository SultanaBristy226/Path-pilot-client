import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Sparkles, BookOpen, FileText, Megaphone, Bot, PlayCircle, 
  ChevronRight, ArrowLeft, CheckCircle2, Download
} from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import ModuleRenderer from '../../components/ModuleRenderer.jsx';
import { Button, Card, Spinner, ErrorBox, Badge } from '../../components/ui.jsx';
import { useAuth } from '../../lib/auth.jsx';

export default function Space() {
  const { user } = useAuth();
  const courses = useAsync(() => api.listCourses(), []);
  const dna = useAsync(() => api.getLearningDna(), []);
  
  const [activeTab, setActiveTab] = useState('modules');
  const [prompt, setPrompt] = useState('');
  const [adding, setAdding] = useState(false);
  const [selectedCourseId, setSelectedCourseId] = useState(null);

  // Default e prothom course ta select koro
  const course = courses.data?.find(c => c.id === selectedCourseId) || courses.data?.[0];

  const addModule = async (e) => {
    e.preventDefault();
    if (!prompt || !course) return;
    setAdding(true);
    try {
      await api.addModule(course.id, { prompt });
      await courses.refetch();
      setPrompt('');
    } finally {
      setAdding(false);
    }
  };

  if (courses.loading) return <div className="py-20 flex justify-center"><Spinner /></div>;
  if (courses.error) return <ErrorBox error={courses.error} onRetry={courses.refetch} />;
  if (!course) return <div className="text-center py-20 text-[#1E3A8A] dark:text-white">No course enrolled yet.</div>;

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ====== COURSE HERO HEADER ====== */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 sm:p-10 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)]">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl animate-float" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#DCEAF7]">
                <BookOpen className="h-3 w-3" /> {course.code || 'COURSE'}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#DCEAF7]">
                <CheckCircle2 className="h-3 w-3" /> Active
              </span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold text-white leading-tight">
              {course.title}
            </h1>
            <p className="text-white/70 text-sm leading-relaxed max-w-xl">
              {course.description}
            </p>
          </div>
          
          <div className="shrink-0">
            <Button className="!bg-white !text-[#1E3A8A] !font-bold !border-0 shadow-lg rounded-xl px-6 py-3 h-auto text-sm hover:!bg-[#F0F7FF] hover:-translate-y-0.5 transition-all duration-300">
              <PlayCircle className="h-4 w-4 mr-2" /> Start Learning
            </Button>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6 items-start">
        
        {/* ====== LEFT SIDEBAR (Tabs & Prompt) ====== */}
        <div className="lg:col-span-1 space-y-6 sticky top-24">
          
          {/* Tabs Menu */}
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm rounded-[1.5rem] p-3 flex flex-col gap-1">
            {[
              { id: 'modules', label: 'Course Modules', icon: Sparkles },
              { id: 'materials', label: 'Study Materials', icon: FileText },
              { id: 'announcements', label: 'Announcements', icon: Megaphone },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-bold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-[#2563EB]/10 dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#60A5FA]'
                    : 'text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 hover:bg-[#2563EB]/5 dark:hover:bg-white/5'
                }`}
              >
                <tab.icon className="h-4 w-4" /> {tab.label}
              </button>
            ))}
          </Card>

          {/* AI Prompt Box (Prompt-Based Feature Builder) */}
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm rounded-[1.5rem] p-5">
            <div className="flex items-center gap-2 mb-3">
              <Bot className="h-5 w-5 text-[#2563EB]" />
              <h3 className="font-bold text-sm text-[#1E3A8A] dark:text-white">AI Builder</h3>
            </div>
            <p className="text-xs text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 mb-4">Add a new module using a prompt.</p>
            <form onSubmit={addModule} className="space-y-3">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder='e.g. "Add a flashcards section on loops"'
                className="w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white/50 dark:bg-[#0F172A]/50 p-3 text-xs text-[#1E3A8A] dark:text-white outline-none focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20 min-h-[80px] resize-none"
              />
              <Button type="submit" disabled={adding || !prompt} className="w-full !bg-[#2563EB] !text-white !border-0 rounded-lg py-2 text-xs">
                {adding ? 'Generating...' : 'Generate Module'}
              </Button>
            </form>
          </Card>
        </div>

        {/* ====== RIGHT CONTENT AREA ====== */}
        <div className="lg:col-span-3">
          
          {activeTab === 'modules' && (
            <div className="space-y-4">
              {course.modules.map((m) => (
                <div key={m.id} className="relative">
                  <ModuleRenderer module={m} dna={dna.data} />
                </div>
              ))}
            </div>
          )}

          {activeTab === 'materials' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-bold text-[#1E3A8A] dark:text-white">Course Materials</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                {course.materials?.map((mat) => (
                  <Card key={mat.id} className="group !bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 hover:border-[#2563EB]/50 shadow-sm transition-all duration-300 rounded-[1.5rem] p-5 flex items-center gap-4 cursor-pointer">
                    <div className="h-10 w-10 rounded-xl bg-[#2563EB]/10 text-[#2563EB] grid place-items-center shrink-0">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-bold text-[#1E3A8A] dark:text-white truncate">{mat.name}</p>
                      <p className="text-[10px] text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50">PDF Document</p>
                    </div>
                    <div className="h-8 w-8 rounded-full bg-[#F0F7FF] dark:bg-[#0F172A] grid place-items-center text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                      <Download className="h-4 w-4" />
                    </div>
                  </Card>
                ))}
                {(!course.materials || course.materials.length === 0) && (
                  <p className="text-sm text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 col-span-2">No materials uploaded yet.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'announcements' && (
            <div className="space-y-4">
              {course.announcements?.map((a) => (
                <Card key={a.id} className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm rounded-[1.5rem] p-6">
                  <div className="flex items-start gap-4">
                    <div className="h-10 w-10 rounded-full bg-[#2563EB]/10 text-[#2563EB] grid place-items-center shrink-0">
                      <Megaphone className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#1E3A8A] dark:text-white">{a.title}</h3>
                      <p className="text-xs text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 mt-1">{a.date}</p>
                      <p className="text-sm text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70 mt-3 leading-relaxed">{a.body}</p>
                    </div>
                  </div>
                </Card>
              ))}
              {(!course.announcements || course.announcements.length === 0) && (
                <p className="text-sm text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">No announcements yet.</p>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}