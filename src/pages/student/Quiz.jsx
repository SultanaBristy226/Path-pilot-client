import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Brain, Sparkles, CheckCircle2, XCircle, ArrowRight, 
  RotateCcw, Trophy, Target, ChevronRight, Loader2
} from 'lucide-react';
import { api } from '../../lib/api.js';
import { TOPIC_KNOWLEDGE } from '../../lib/content.js';
import { Button, Card, ErrorBox, Spinner } from '../../components/ui.jsx';

export default function Quiz() {
  const [topic, setTopic] = useState('loops');
  const [quiz, setQuiz] = useState(null);
  const [answers, setAnswers] = useState({});
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(null);

  const start = async () => {
    setErr(null); 
    setLoading(true); 
    setResult(null);
    try { 
      const q = await api.generateQuiz({ courseId: 'demo', topic }); 
      setQuiz(q); 
      setAnswers({}); 
    } catch (e) { 
      setErr(e); 
    } finally { 
      setLoading(false); 
    }
  };

  const submit = async () => {
    setLoading(true);
    try { 
      const r = await api.submitQuiz({ 
        courseId: 'demo', 
        topic, 
        answers: quiz.questions.map((_, i) => answers[i]), 
        questions: quiz.questions 
      }); 
      setResult(r); 
    } catch (e) { 
      setErr(e); 
    } finally { 
      setLoading(false); 
    }
  };

  const progress = quiz ? (Object.keys(answers).length / quiz.questions.length) * 100 : 0;

  return (
    <div className="space-y-8 animate-fade-in pb-10">
      
      {/* ====== HERO BANNER ====== */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 sm:p-10 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)]">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl animate-float" />
        <div className="absolute -bottom-32 -left-32 h-64 w-64 rounded-full bg-[#BFDBFE]/10 blur-3xl animate-float-slow" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#DCEAF7]">
              <Sparkles className="h-3.5 w-3.5" /> Adaptive Learning
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Practice Quiz
            </h1>
            <p className="text-white/70 text-sm font-medium max-w-xl">
              Test your knowledge and let the AI adapt to your learning pace.
            </p>
          </div>
        </div>
      </div>

      {err && <ErrorBox error={err} />}

      {/* ====== QUIZ SETUP (If no quiz started) ====== */}
      {!quiz && !loading && (
        <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_10px_40px_-15px_rgba(37,99,235,0.15)] rounded-[2rem] p-8 max-w-2xl mx-auto text-center">
          <div className="h-16 w-16 mx-auto bg-[#2563EB]/10 dark:bg-[#2563EB]/20 rounded-full grid place-items-center mb-6">
            <Target className="h-8 w-8 text-[#2563EB] dark:text-[#60A5FA]" />
          </div>
          <h2 className="font-display text-2xl font-extrabold text-[#1E3A8A] dark:text-white mb-2">Select a Topic</h2>
          <p className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 text-sm font-medium mb-8">
            Choose a topic to generate a personalized quiz.
          </p>
          
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {Object.keys(TOPIC_KNOWLEDGE).map((t) => (
              <button
                key={t}
                onClick={() => setTopic(t)}
                className={`px-4 py-2 rounded-xl text-sm font-bold capitalize transition-all duration-300 ${
                  topic === t
                    ? 'bg-[#2563EB] text-white shadow-md'
                    : 'bg-[#BFDBFE]/20 dark:bg-[#0F172A]/50 text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70 hover:bg-[#BFDBFE]/40 dark:hover:bg-white/10'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <Button onClick={start} className="!bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] !text-white !font-bold !border-0 rounded-xl px-8 py-3 text-sm shadow-lg hover:-translate-y-0.5 transition-transform">
            Generate Quiz <Sparkles className="h-4 w-4 ml-2" />
          </Button>
        </Card>
      )}

      {/* ====== LOADING ====== */}
      {loading && (
        <div className="py-20 flex flex-col items-center justify-center space-y-4">
          <Loader2 className="h-10 w-10 text-[#2563EB] animate-spin" />
          <p className="text-sm font-bold text-[#1E3A8A] dark:text-white">AI is generating your quiz...</p>
        </div>
      )}

      {/* ====== QUIZ QUESTIONS ====== */}
      {quiz && !result && (
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Progress Bar */}
          <div className="sticky top-20 z-20 bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 rounded-2xl p-4 shadow-sm flex items-center gap-4">
            <span className="text-sm font-bold text-[#1E3A8A] dark:text-white shrink-0">
              {Object.keys(answers).length} / {quiz.questions.length}
            </span>
            <div className="h-2 flex-1 rounded-full bg-[#BFDBFE]/30 dark:bg-[#0F172A] overflow-hidden">
              <div 
                className="h-full rounded-full bg-gradient-to-r from-[#2563EB] to-[#60A5FA] transition-all duration-500" 
                style={{ width: `${progress}%` }} 
              />
            </div>
          </div>

          {quiz.questions.map((q, i) => (
            <Card key={q.id} className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm rounded-[1.5rem] p-6 sm:p-8">
              <div className="flex gap-3 mb-6">
                <span className="flex items-center justify-center h-8 w-8 rounded-full bg-[#2563EB]/10 dark:bg-[#2563EB]/20 text-[#2563EB] dark:text-[#60A5FA] font-bold text-sm shrink-0">
                  {i + 1}
                </span>
                <p className="text-base font-bold text-[#1E3A8A] dark:text-white leading-relaxed">{q.q}</p>
              </div>
              
              <div className="grid gap-3">
                {q.opts.map((o, j) => {
                  const picked = answers[i] === j;
                  return (
                    <button 
                      key={j} 
                      onClick={() => setAnswers((a) => ({ ...a, [i]: j }))}
                      className={`text-left text-sm rounded-xl border px-5 py-4 font-medium transition-all duration-300 flex items-center justify-between group ${
                        picked 
                          ? 'border-[#2563EB] bg-[#2563EB]/5 dark:bg-[#2563EB]/10 text-[#1E3A8A] dark:text-[#60A5FA] shadow-[0_0_20px_-5px_rgba(37,99,235,0.3)]'
                          : 'border-[#BFDBFE]/60 dark:border-white/10 hover:border-[#2563EB]/40 hover:bg-[#2563EB]/5 text-[#1E3A8A]/70 dark:text-[#BFDBFE]/70'
                      }`}
                    >
                      <span>{o}</span>
                      <div className={`h-5 w-5 rounded-full border-2 grid place-items-center transition-colors ${
                        picked ? 'border-[#2563EB] bg-[#2563EB]' : 'border-[#BFDBFE] dark:border-white/20 group-hover:border-[#2563EB]'
                      }`}>
                        {picked && <CheckCircle2 className="h-3.5 w-3.5 text-white" />}
                      </div>
                    </button>
                  );
                })}
              </div>
            </Card>
          ))}

          <Button 
            onClick={submit} 
            disabled={loading || Object.keys(answers).length < quiz.questions.length}
            className="w-full !bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] !text-white !font-extrabold !border-0 rounded-xl py-4 text-base shadow-lg hover:-translate-y-0.5 transition-transform"
          >
            Submit Quiz <ArrowRight className="h-5 w-5 ml-2" />
          </Button>
        </div>
      )}

      {/* ====== RESULT CARD ====== */}
      {result && (
        <div className="max-w-2xl mx-auto">
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_20px_60px_-15px_rgba(37,99,235,0.2)] rounded-[2rem] p-8 sm:p-12 text-center relative overflow-hidden">
            
            {/* Confetti Effect (Dummy) */}
            <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20">
              <div className="absolute top-10 left-10 w-2 h-2 rounded-full bg-[#60A5FA] animate-ping" />
              <div className="absolute top-20 right-20 w-3 h-3 rounded-full bg-[#2563EB] animate-ping" style={{ animationDelay: '0.2s' }} />
              <div className="absolute bottom-20 left-1/3 w-2 h-2 rounded-full bg-emerald-400 animate-ping" style={{ animationDelay: '0.4s' }} />
            </div>

            <div className="relative z-10">
              <div className="h-20 w-20 mx-auto bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] rounded-full grid place-items-center mb-6 shadow-xl shadow-blue-500/30">
                <Trophy className="h-10 w-10 text-white" />
              </div>
              
              <h2 className="font-display text-3xl font-extrabold text-[#1E3A8A] dark:text-white mb-2">Quiz Completed!</h2>
              <p className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 text-sm font-medium mb-8">
                Your Learning DNA has been updated based on this performance.
              </p>

              <div className="flex justify-center items-center gap-8 mb-10">
                <div className="text-center">
                  <p className="text-4xl font-extrabold text-[#2563EB] dark:text-[#60A5FA]">{result.score}%</p>
                  <p className="text-xs font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 uppercase tracking-wider mt-1">Score</p>
                </div>
                <div className="w-px h-12 bg-[#BFDBFE] dark:bg-white/10" />
                <div className="text-center">
                  <p className="text-4xl font-extrabold text-emerald-500 dark:text-emerald-400">{result.correct}</p>
                  <p className="text-xs font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 uppercase tracking-wider mt-1">Correct</p>
                </div>
                <div className="w-px h-12 bg-[#BFDBFE] dark:bg-white/10" />
                <div className="text-center">
                  <p className="text-4xl font-extrabold text-rose-500 dark:text-rose-400">{result.total - result.correct}</p>
                  <p className="text-xs font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 uppercase tracking-wider mt-1">Wrong</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Button onClick={() => { setQuiz(null); setResult(null); }} className="!bg-[#2563EB]/10 dark:!bg-[#2563EB]/20 !text-[#2563EB] dark:!text-[#60A5FA] hover:!bg-[#2563EB] hover:!text-white !border-0 rounded-xl py-3 px-6">
                  <RotateCcw className="h-4 w-4 mr-2" /> Try Again
                </Button>
                <Link to="/student/analytics">
                  <Button className="!bg-gradient-to-r !from-[#2563EB] !to-[#1E3A8A] !text-white !border-0 rounded-xl py-3 px-6 w-full sm:w-auto">
                    View Analytics <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      )}

    </div>
  );
}