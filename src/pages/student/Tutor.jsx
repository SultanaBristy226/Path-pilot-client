import { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, Send, Sparkles, Bot, User, 
  Lightbulb, BookOpen, Loader2, ArrowRight 
} from 'lucide-react';
import { api } from '../../lib/api.js';
import { Card, Button, Spinner } from '../../components/ui.jsx';

const SUGGESTIONS = [
  'Explain loops with a real example',
  'What is the difference between list and tuple?',
  'How does recursion work?',
  'Give me a practice question on functions',
];

export default function Tutor() {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom when new message arrives
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  const send = async (text) => {
    const q = text || input;
    if (!q.trim()) return;
    
    setInput('');
    setMessages((m) => [...m, { role: 'user', text: q }]);
    setLoading(true);
    
    try {
      const r = await api.tutorAsk({ courseId: 'demo', question: q });
      setMessages((m) => [...m, { role: 'ai', text: r.answer }]);
    } catch (e) {
      setMessages((m) => [...m, { role: 'ai', text: 'Sorry, I encountered an error. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    send();
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex flex-col animate-fade-in">
      
      {/* ====== HERO HEADER ====== */}
      <div className="relative overflow-hidden rounded-t-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)] shrink-0 z-10">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl animate-float" />
        <div className="relative z-10 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="h-12 w-12 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 grid place-items-center shadow-lg">
              <Bot className="h-6 w-6 text-[#60A5FA]" />
            </div>
            <div>
              <h1 className="font-display text-xl font-extrabold text-white">AI Tutor</h1>
              <p className="text-white/60 text-xs font-medium flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> Online & Ready
              </p>
            </div>
          </div>
          <div className="hidden sm:flex items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest border border-white/10">
            <Sparkles className="h-3.5 w-3.5" /> Grounded in Materials
          </div>
        </div>
      </div>

      {/* ====== CHAT AREA ====== */}
      <div className="flex-1 overflow-y-auto scrollbar-thin p-4 sm:p-6 bg-[#F0F7FF]/50 dark:bg-[#081426]/50 backdrop-blur-xl border-x border-[#BFDBFE]/30 dark:border-white/5">
        <div className="max-w-3xl mx-auto space-y-6">
          
          {/* Empty State / Suggestions */}
          {messages.length === 0 && (
            <div className="text-center py-10">
              <div className="h-20 w-20 mx-auto rounded-full bg-[#2563EB]/10 dark:bg-[#2563EB]/20 grid place-items-center mb-6 animate-float">
                <Bot className="h-10 w-10 text-[#2563EB] dark:text-[#60A5FA]" />
              </div>
              <h2 className="font-display text-2xl font-extrabold text-[#1E3A8A] dark:text-white mb-2">
                How can I help you today?
              </h2>
              <p className="text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60 text-sm font-medium mb-8">
                Ask me anything about your course, and I'll provide an answer based on your materials.
              </p>
              
              <div className="grid sm:grid-cols-2 gap-3 max-w-xl mx-auto">
                {SUGGESTIONS.map((s, i) => (
                  <button
                    key={i}
                    onClick={() => send(s)}
                    className="group flex items-center gap-3 p-4 rounded-2xl bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-md border border-[#BFDBFE]/60 dark:border-white/10 hover:border-[#2563EB]/50 shadow-sm hover:shadow-md transition-all duration-300 text-left"
                  >
                    <div className="h-8 w-8 rounded-lg bg-[#2563EB]/10 text-[#2563EB] grid place-items-center shrink-0 group-hover:scale-110 transition-transform">
                      <Lightbulb className="h-4 w-4" />
                    </div>
                    <span className="text-xs font-bold text-[#1E3A8A] dark:text-white leading-tight">{s}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((m, i) => (
            <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                
                {/* Avatar */}
                <div className={`h-8 w-8 rounded-full grid place-items-center shrink-0 shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white' 
                    : 'bg-white dark:bg-[#1E293B] text-[#2563EB] dark:text-[#60A5FA] border border-[#BFDBFE]/50 dark:border-white/10'
                }`}>
                  {m.role === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                </div>

                {/* Bubble */}
                <div className={`p-4 rounded-2xl text-sm leading-relaxed shadow-sm backdrop-blur-xl ${
                  m.role === 'user'
                    ? 'bg-[#2563EB] text-white rounded-tr-sm'
                    : 'bg-white/90 dark:bg-[#1E293B]/90 text-[#1E3A8A] dark:text-white rounded-tl-sm border border-[#BFDBFE]/60 dark:border-white/10'
                }`}>
                  <p className="whitespace-pre-wrap font-medium">{m.text}</p>
                </div>
              </div>
            </div>
          ))}

          {/* Typing Indicator */}
          {loading && (
            <div className="flex justify-start">
              <div className="flex gap-3 max-w-[85%] flex-row">
                <div className="h-8 w-8 rounded-full grid place-items-center shrink-0 bg-white dark:bg-[#1E293B] text-[#2563EB] dark:text-[#60A5FA] border border-[#BFDBFE]/50 dark:border-white/10 shadow-sm">
                  <Bot className="h-4 w-4" />
                </div>
                <div className="p-4 rounded-2xl bg-white/90 dark:bg-[#1E293B]/90 rounded-tl-sm border border-[#BFDBFE]/60 dark:border-white/10 shadow-sm flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-bounce" style={{ animationDelay: '0ms' }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-bounce" style={{ animationDelay: '150ms' }} />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#2563EB] animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* ====== INPUT AREA ====== */}
      <div className="shrink-0 p-4 sm:p-6 bg-white/80 dark:bg-[#1E293B]/80 backdrop-blur-2xl border border-[#BFDBFE]/50 dark:border-white/10 rounded-b-[2rem] shadow-[0_-10px_40px_-15px_rgba(37,99,235,0.1)]">
        <form onSubmit={handleSubmit} className="max-w-3xl mx-auto relative flex items-center gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask your AI Tutor anything..."
            className="w-full rounded-2xl border border-[#BFDBFE]/60 dark:border-white/10 bg-[#F0F7FF] dark:bg-[#0F172A] pl-5 pr-14 py-4 text-sm text-[#1E3A8A] dark:text-white placeholder:text-[#1E3A8A]/40 dark:placeholder:text-[#BFDBFE]/40 focus:border-[#2563EB] focus:ring-4 focus:ring-[#2563EB]/20 outline-none transition-all shadow-inner"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="absolute right-2 h-10 w-10 rounded-xl bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] text-white grid place-items-center shadow-md hover:scale-105 transition-transform disabled:opacity-50 disabled:hover:scale-100"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
        <p className="text-center text-[10px] text-[#1E3A8A]/40 dark:text-[#BFDBFE]/40 mt-3 font-medium">
          AI Tutor is grounded in your course materials. Always verify important information.
        </p>
      </div>

    </div>
  );
}