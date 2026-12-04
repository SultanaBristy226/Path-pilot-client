import { useState } from 'react';
import { 
  Users, MessageSquare, Plus, Search, Send, 
  FileText, BookOpen
} from 'lucide-react';
import { Card, Button } from '../../components/ui.jsx';

// Dummy Data Hardcoded (Jate kono import error na hoy)
const STUDY_GROUPS = [
  { id: 'g1', name: 'CSE Python Warriors', dept: 'CSE', course: 'CSE 101', members: 24, activity: 'Active now', topics: ['loops', 'functions'] },
  { id: 'g2', name: 'Algo Study Circle', dept: 'CSE', course: 'CSE 201', members: 18, activity: '2h ago', topics: ['sorting', 'graphs'] },
  { id: 'g3', name: 'EEE Circuit Squad', dept: 'EEE', course: 'EEE 101', members: 12, activity: 'Yesterday', topics: ['KVL', 'KCL'] },
];

export default function Groups() {
  const [activeTab, setActiveTab] = useState('groups');
  const [message, setMessage] = useState('');
  const [chat, setChat] = useState([
    { id: 1, user: 'Rakib', text: 'Has anyone solved the recursion problem from today?', time: '10:30 AM', isMe: false },
    { id: 2, user: 'Ayesha', text: 'Yes, you need to define the base case first.', time: '10:32 AM', isMe: false },
    { id: 3, user: 'Me', text: 'Thanks Ayesha! I was stuck there.', time: '10:35 AM', isMe: true },
  ]);

  const sendMessage = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    setChat([...chat, { id: Date.now(), user: 'Me', text: message, time: 'Just now', isMe: true }]);
    setMessage('');
  };

  return (
    <div className="space-y-6 animate-fade-in pb-10">
      
      {/* ====== HERO BANNER ====== */}
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#2563EB] via-[#1E3A8A] to-[#0F172A] p-6 sm:p-10 text-white shadow-[0_20px_60px_-15px_rgba(37,99,235,0.4)]">
        <div className="absolute -top-32 -right-32 h-64 w-64 rounded-full bg-[#60A5FA]/20 blur-3xl animate-float" />
        
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 px-4 py-1.5 text-[10px] font-bold uppercase tracking-widest text-[#DCEAF7]">
              <Users className="h-3.5 w-3.5" /> Collaborative Learning
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              Group Study & Notes
            </h1>
            <p className="text-white/70 text-sm font-medium max-w-xl">
              Join study groups, share notes, and solve doubts together.
            </p>
          </div>
          <Button className="!bg-white !text-[#1E3A8A] !font-bold !border-0 shadow-lg rounded-xl px-5 py-2.5 h-auto text-sm hover:!bg-[#F0F7FF] transition-all">
            <Plus className="h-4 w-4 mr-2" /> Create Group
          </Button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        
        {/* ====== LEFT COLUMN (Groups List) ====== */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 rounded-[1.5rem] p-5">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#2563EB]/50" />
              <input 
                type="text" 
                placeholder="Search groups..." 
                className="w-full rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-[#F0F7FF] dark:bg-[#0F172A] pl-9 pr-4 py-2 text-sm text-[#1E3A8A] dark:text-white outline-none focus:border-[#2563EB] transition-all"
              />
            </div>

            <div className="space-y-3">
              {STUDY_GROUPS.map((g) => (
                <div key={g.id} className="p-3 rounded-xl bg-[#F0F7FF] dark:bg-[#0F172A]/50 border border-[#BFDBFE]/40 dark:border-white/5 hover:border-[#2563EB]/50 cursor-pointer transition-colors group">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-sm font-bold text-[#1E3A8A] dark:text-white group-hover:text-[#2563EB] dark:group-hover:text-[#60A5FA] transition-colors">{g.name}</h3>
                    <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 px-2 py-0.5 rounded-full">{g.activity}</span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] font-medium text-[#1E3A8A]/60 dark:text-[#BFDBFE]/60">
                    <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {g.members} members</span>
                    <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" /> {g.course}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* ====== RIGHT COLUMN (Discussion & Notes) ====== */}
        <div className="lg:col-span-2">
          <Card className="!bg-white/80 dark:!bg-[#1E293B]/80 backdrop-blur-xl border border-[#BFDBFE]/60 dark:border-white/10 shadow-[0_10px_40px_-15px_rgba(37,99,235,0.15)] rounded-[1.5rem] overflow-hidden flex flex-col h-[600px]">
            
            {/* Tabs Header */}
            <div className="flex items-center border-b border-[#BFDBFE]/50 dark:border-white/10 px-6 pt-4 gap-6 shrink-0">
              <button 
                onClick={() => setActiveTab('chat')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'chat' ? 'border-[#2563EB] text-[#2563EB] dark:text-[#60A5FA]' : 'border-transparent text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 hover:text-[#1E3A8A] dark:hover:text-white'}`}
              >
                <MessageSquare className="h-4 w-4 inline mr-2" /> Discussion
              </button>
              <button 
                onClick={() => setActiveTab('notes')}
                className={`pb-3 text-sm font-bold border-b-2 transition-all ${activeTab === 'notes' ? 'border-[#2563EB] text-[#2563EB] dark:text-[#60A5FA]' : 'border-transparent text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 hover:text-[#1E3A8A] dark:hover:text-white'}`}
              >
                <FileText className="h-4 w-4 inline mr-2" /> Shared Notes
              </button>
            </div>

            {/* Content Area */}
            {activeTab === 'chat' && (
              <>
                <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-thin">
                  {chat.map((msg) => (
                    <div key={msg.id} className={`flex gap-3 ${msg.isMe ? 'flex-row-reverse' : ''}`}>
                      <div className={`h-8 w-8 rounded-full grid place-items-center shrink-0 text-xs font-bold text-white ${msg.isMe ? 'bg-[#2563EB]' : 'bg-[#1E3A8A]'}`}>
                        {msg.user[0]}
                      </div>
                      <div className={`max-w-[75%] space-y-1 ${msg.isMe ? 'items-end' : 'items-start'} flex flex-col`}>
                        <div className="flex items-center gap-2 text-[10px] font-bold text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 px-1">
                          <span>{msg.user}</span>
                          <span>{msg.time}</span>
                        </div>
                        <div className={`p-3 rounded-2xl text-sm font-medium shadow-sm ${msg.isMe ? 'bg-[#2563EB] text-white rounded-tr-sm' : 'bg-[#F0F7FF] dark:bg-[#0F172A] text-[#1E3A8A] dark:text-white border border-[#BFDBFE]/50 dark:border-white/10 rounded-tl-sm'}`}>
                          {msg.text}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="p-4 border-t border-[#BFDBFE]/50 dark:border-white/10 bg-white/50 dark:bg-[#1E293B]/50 shrink-0">
                  <form onSubmit={sendMessage} className="flex gap-2">
                    <input 
                      type="text" 
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Type your message..." 
                      className="flex-1 rounded-xl border border-[#BFDBFE]/60 dark:border-white/10 bg-white dark:bg-[#0F172A] px-4 py-3 text-sm text-[#1E3A8A] dark:text-white outline-none focus:border-[#2563EB] transition-all"
                    />
                    <Button type="submit" className="!bg-[#2563EB] !text-white !border-0 rounded-xl px-4">
                      <Send className="h-4 w-4" />
                    </Button>
                  </form>
                </div>
              </>
            )}

            {activeTab === 'notes' && (
              <div className="flex-1 p-6 space-y-4 overflow-y-auto scrollbar-thin">
                {[
                  { title: 'Week 3 - Loops Summary.pdf', author: 'Ayesha', size: '2.4 MB', date: '2 hours ago' },
                  { title: 'Recursion Cheat Sheet.pdf', author: 'Rakib', size: '1.1 MB', date: 'Yesterday' },
                ].map((note, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white dark:bg-[#0F172A] border border-[#BFDBFE]/50 dark:border-white/10 hover:border-[#2563EB]/50 transition-colors group cursor-pointer">
                    <div className="flex items-center gap-4">
                      <div className="h-10 w-10 rounded-lg bg-[#2563EB]/10 text-[#2563EB] grid place-items-center">
                        <FileText className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#1E3A8A] dark:text-white group-hover:text-[#2563EB] transition-colors">{note.title}</p>
                        <p className="text-[10px] font-medium text-[#1E3A8A]/50 dark:text-[#BFDBFE]/50 mt-0.5">{note.author} • {note.size} • {note.date}</p>
                      </div>
                    </div>
                    <Button className="!bg-[#2563EB]/10 !text-[#2563EB] hover:!bg-[#2563EB] hover:!text-white !border-0 !px-4 !py-2 text-xs">Download</Button>
                  </div>
                ))}
              </div>
            )}

          </Card>
        </div>
      </div>
    </div>
  );
}