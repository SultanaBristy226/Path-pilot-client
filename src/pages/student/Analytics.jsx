import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { 
  BarChart3, TrendingUp, Target, Award, Zap, 
  Activity, BookOpen, Clock, ChevronRight, PlayCircle
} from 'lucide-react';
import { useAsync } from '../../lib/useAsync.js';
import { api } from '../../lib/api.js';
import Heatmap from '../../components/Heatmap.jsx';
import { PYTHON_COURSE } from '../../lib/content.js';
import { Card, Spinner, ErrorBox, Button } from '../../components/ui.jsx';
import { Link } from 'react-router-dom';

export default function Analytics() {
  const { data, loading, error, refetch } = useAsync(() => api.getAnalytics(), []);
  const dna = data?.dna;

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ====== HERO BANNER ====== */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 sm:p-10 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)]">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-[#BFDBFE]/10 blur-3xl animate-float-slow" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#DCEAF7]">
              <Activity className="h-3.5 w-3.5" /> Performance Overview
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Your Progress
            </h1>
            <p className="text-white/70 text-sm font-medium max-w-xl">
              Track your knowledge gaps, monitor your improvement, and see where to focus next.
            </p>
          </div>
        </div>
      </div>

      {loading && <div className="py-20 flex justify-center"><Spinner /></div>}
      {error && <ErrorBox error={error} onRetry={refetch} />}

      {dna && (
        <>
          {/* ====== STATS ROW ====== */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {[
              { label: 'Overall Score', value: `${dna.overall}%`, icon: Target, color: 'text-[#2563EB] dark:text-[#60A5FA]' },
              { label: 'Topics Mastered', value: Object.values(dna.topicScores).filter(v => v >= 80).length, icon: Award, color: 'text-emerald-500 dark:text-emerald-400' },
              { label: 'Knowledge Gaps', value: dna.gaps.length, icon: Zap, color: 'text-amber-500 dark:text-amber-400' },
              { label: 'Study Streak', value: '12 Days', icon: TrendingUp, color: 'text-[#2563EB] dark:text-[#60A5FA]' },
            ].map((s, i) => (
              <Card key={i} className="group !bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 rounded-[1.25rem] p-5 flex flex-col items-center justify-center text-center shadow-sm hover:shadow-[0_10px_25px_-10px_rgba(37,99,235,0.2)] transition-all duration-300 hover:-translate-y-1">
                <div className={`h-10 w-10 rounded-xl bg-[#2563EB]/10 dark:bg-[#2563EB]/20 grid place-items-center mb-3 group-hover:scale-110 transition-transform ${s.color}`}>
                  <s.icon className="h-5 w-5" />
                </div>
                <p className="text-[11px] font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 uppercase tracking-wider">{s.label}</p>
                <p className="font-display text-2xl font-extrabold text-[#1E3A8A] dark:text-white mt-1">{s.value}</p>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* ====== LEFT COLUMN (Heatmap) ====== */}
            <div className="lg:col-span-2 space-y-6">
              <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_10px_40px_-15px_rgba(37,99,235,0.15)] rounded-[1.5rem] p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-display font-bold text-lg text-[#1E3A8A] dark:text-white flex items-center gap-2">
                    <BarChart3 className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" /> Knowledge Gap Heatmap
                  </h2>
                </div>
                <Heatmap topics={PYTHON_COURSE.topics} scores={dna.topicScores} />
              </Card>
            </div>

            {/* ====== RIGHT COLUMN (Recommendations) ====== */}
            <div className="lg:col-span-1 space-y-6">
              
              {/* Actionable Insights */}
              <Card className="!bg-gradient-to-br !from-[#2563EB] !to-[#1E3A8A] text-white shadow-lg rounded-[1.5rem] p-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-bl-full -z-0" />
                <div className="relative z-10">
                  <div className="h-10 w-10 rounded-xl bg-white/20 backdrop-blur-md grid place-items-center mb-4">
                    <Target className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="font-display font-bold text-lg mb-2">Focus Areas</h3>
                  <p className="text-white/70 text-xs mb-6">Based on your recent quizzes, here are the topics you should focus on.</p>
                  
                  <div className="space-y-3">
                    {dna.gaps.slice(0, 3).map((g) => (
                      <div key={g} className="flex items-center justify-between bg-white/10 rounded-xl p-3 border border-white/10">
                        <span className="text-sm font-bold capitalize">{g}</span>
                        <Link to="/student/quiz" className="h-6 w-6 rounded-full bg-white text-[#2563EB] grid place-items-center hover:scale-110 transition-transform">
                          <PlayCircle className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    ))}
                    {dna.gaps.length === 0 && (
                      <p className="text-sm font-medium text-emerald-300">You're mastering all topics! Keep it up.</p>
                    )}
                  </div>
                </div>
              </Card>

              {/* Recent Activity */}
              <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm rounded-[1.5rem] p-6">
                <h3 className="font-display font-bold text-base text-[#1E3A8A] dark:text-white mb-4 flex items-center gap-2">
                  <Clock className="h-4 w-4 text-[#2563EB]" /> Recent Activity
                </h3>
                <div className="space-y-4">
                  {[
                    { title: 'Completed Python Quiz', time: '2 hours ago', score: '80%' },
                    { title: 'Studied "Loops" module', time: 'Yesterday', score: null },
                    { title: 'Asked AI Tutor', time: '2 days ago', score: null },
                  ].map((a, i) => (
                    <div key={i} className="flex gap-3">
                      <div className="mt-0.5 relative">
                        <div className="h-2 w-2 rounded-full bg-[#2563EB]" />
                        {i !== 2 && <div className="absolute top-3 left-[3px] w-0.5 h-10 bg-[#BFDBFE] dark:bg-white/10" />}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1E3A8A] dark:text-white leading-tight">{a.title}</p>
                        <p className="text-[10px] font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 mt-1">{a.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>

            </div>
          </div>

          {/* ====== SCORE TREND CHART ====== */}
          {data?.history?.length > 0 && (
            <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_10px_40px_-15px_rgba(37,99,235,0.15)] rounded-[1.5rem] p-6">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display font-bold text-lg text-[#1E3A8A] dark:text-white flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-[#2563EB] dark:text-[#60A5FA]" /> Score Trend
                </h3>
                <span className="text-xs font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-full">
                  +12% this month
                </span>
              </div>
              <div className="h-72 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={data.history} margin={{ top: 5, right: 10, bottom: 5, left: -20 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,.2)" vertical={false} />
                    <XAxis dataKey="week" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} dy={10} />
                    <YAxis stroke="#94a3b8" fontSize={12} domain={[0, 100]} tickLine={false} axisLine={false} />
                    <Tooltip 
                      contentStyle={{ 
                        background: 'rgba(15, 23, 42, 0.9)', 
                        border: '1px solid rgba(255,255,255,0.1)', 
                        borderRadius: 12, 
                        color: '#fff',
                        backdropFilter: 'blur(10px)',
                        boxShadow: '0 10px 30px -10px rgba(0,0,0,0.5)'
                      }} 
                      itemStyle={{ color: '#60A5FA', fontWeight: 'bold' }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="score" 
                      stroke="#2563EB" 
                      strokeWidth={4} 
                      dot={{ r: 4, fill: '#2563EB', strokeWidth: 2, stroke: '#fff' }} 
                      activeDot={{ r: 8, fill: '#60A5FA', strokeWidth: 0 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>
          )}
        </>
      )}
    </div>
  );
}