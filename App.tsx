
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { PREDEFINED_MEMORIES } from './data/memories';
import { ViewMode, MemoryEvent, DailyInsight } from './types';
import MemoryCard from './components/MemoryCard';
import WidgetPreview from './components/WidgetPreview';
import { generateDailyInsight } from './services/geminiService';
import { 
  Calendar as CalendarIcon, 
  History, 
  LayoutGrid, 
  ChevronLeft, 
  ChevronRight,
  Info,
  Sparkles,
  Loader2,
  Plus,
  X,
  Camera,
  MapPin,
  Check
} from 'lucide-react';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('today');
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [insight, setInsight] = useState<DailyInsight | null>(null);
  const [loadingInsight, setLoadingInsight] = useState(false);
  
  // Local User Memories
  const [localMemories, setLocalMemories] = useState<MemoryEvent[]>(() => {
    const saved = localStorage.getItem('chronos_local_memories');
    return saved ? JSON.parse(saved) : [];
  });

  // Modal States
  const [fullScreenImage, setFullScreenImage] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Form State
  const [newMemory, setNewMemory] = useState<Partial<MemoryEvent>>({
    title: '',
    description: '',
    location: '',
    imageUrl: ''
  });

  // Today's date for restriction logic
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Combine predefined and local memories
  const allMemories = useMemo(() => [...PREDEFINED_MEMORIES, ...localMemories], [localMemories]);

  // Filter memories for the selected date
  const memoriesOnThisDay = useMemo(() => {
    return allMemories.filter(memory => {
      const mDate = new Date(memory.date);
      return mDate.getMonth() === selectedDate.getMonth() && 
             mDate.getDate() === selectedDate.getDate() &&
             mDate.getFullYear() <= selectedDate.getFullYear(); // Include current year if user added today
    }).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [selectedDate, allMemories]);

  // Fetch AI insight
  useEffect(() => {
    if (memoriesOnThisDay.length > 0) {
      setLoadingInsight(true);
      const dateStr = selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
      generateDailyInsight(memoriesOnThisDay, dateStr)
        .then(res => setInsight(res))
        .finally(() => setLoadingInsight(false));
    } else {
      setInsight(null);
    }
  }, [memoriesOnThisDay, selectedDate]);

  const changeDate = (days: number) => {
    const newDate = new Date(selectedDate);
    newDate.setDate(selectedDate.getDate() + days);
    if (newDate > today) return;
    setSelectedDate(newDate);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewMemory(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const saveMemory = () => {
    if (!newMemory.title || !newMemory.description) return;
    
    const memoryToAdd: MemoryEvent = {
      id: Date.now().toString(),
      title: newMemory.title!,
      description: newMemory.description!,
      location: newMemory.location || 'Your Location',
      date: selectedDate.toISOString().split('T')[0],
      imageUrl: newMemory.imageUrl,
      isUserGenerated: true
    };

    const updated = [...localMemories, memoryToAdd];
    setLocalMemories(updated);
    localStorage.setItem('chronos_local_memories', JSON.stringify(updated));
    
    setIsAddModalOpen(false);
    setNewMemory({ title: '', description: '', location: '', imageUrl: '' });
  };

  const isTodaySelected = selectedDate.getTime() === today.getTime();

  return (
    <div className="min-h-screen pb-28 md:pb-8 flex flex-col items-center max-w-2xl mx-auto px-4 relative">
      {/* Header */}
      <header className="w-full py-10 text-center">
        <h1 className="font-serif text-5xl text-slate-900 italic font-bold tracking-tight">Chronos</h1>
        <p className="text-slate-400 font-bold tracking-[0.3em] text-[10px] uppercase mt-1">Legacy Calendar</p>
      </header>

      {/* Date Navigator */}
      <div className="w-full bg-white rounded-3xl shadow-xl shadow-slate-200/50 p-6 mb-8 flex items-center justify-between border border-slate-100">
        <button 
          onClick={() => changeDate(-1)}
          className="p-3 hover:bg-slate-50 rounded-2xl transition-all text-slate-400 hover:text-indigo-600 active:scale-90"
        >
          <ChevronLeft size={24} />
        </button>
        
        <div className="text-center">
          <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em] leading-none mb-2">
            {isTodaySelected ? "TODAY" : selectedDate.getFullYear()}
          </p>
          <h2 className="text-2xl font-black text-slate-800 tracking-tight">
            {selectedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric' })}
          </h2>
        </div>

        <button 
          onClick={() => changeDate(1)}
          disabled={isTodaySelected}
          className={`p-3 rounded-2xl transition-all ${isTodaySelected ? 'text-slate-100 cursor-not-allowed' : 'hover:bg-slate-50 text-slate-400 hover:text-indigo-600 active:scale-90'}`}
        >
          <ChevronRight size={24} />
        </button>
      </div>

      {/* Main Content */}
      <main className="w-full space-y-8">
        {viewMode !== 'widget' ? (
          <>
            {/* AI Summary */}
            {memoriesOnThisDay.length > 0 && (
              <div className="bg-gradient-to-br from-indigo-600 to-indigo-800 rounded-[2rem] p-8 text-white relative overflow-hidden shadow-xl shadow-indigo-200">
                <Sparkles className="absolute -top-4 -right-4 text-white/10" size={120} />
                <h3 className="text-white/70 text-[10px] font-black uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                  <Sparkles size={14} /> AI Daily Reflection
                </h3>
                {loadingInsight ? (
                  <div className="flex items-center gap-3 py-4">
                    <Loader2 className="animate-spin text-white/50" size={24} />
                    <span className="text-white/80 font-medium italic">Gathering history...</span>
                  </div>
                ) : insight ? (
                  <div className="space-y-6">
                    <p className="text-lg font-medium leading-relaxed">
                      {insight.summary}
                    </p>
                    <div className="pt-6 border-t border-white/10">
                      <p className="italic text-indigo-100/90 font-serif text-lg">
                        "{insight.quote}"
                      </p>
                    </div>
                  </div>
                ) : null}
              </div>
            )}

            {/* Memories List */}
            {memoriesOnThisDay.length > 0 ? (
              <div className="space-y-6">
                {memoriesOnThisDay.map(memory => {
                  const yearsAgo = selectedDate.getFullYear() - new Date(memory.date).getFullYear();
                  return (
                    <MemoryCard 
                      key={memory.id} 
                      memory={memory} 
                      yearsAgo={yearsAgo}
                      onImageClick={setFullScreenImage}
                    />
                  );
                })}
              </div>
            ) : (
              <div className="bg-white rounded-[2rem] p-16 text-center border-2 border-dashed border-slate-100 flex flex-col items-center">
                <div className="bg-slate-50 p-6 rounded-full mb-6">
                  <History className="text-slate-200" size={64} />
                </div>
                <h3 className="text-slate-800 font-black text-xl mb-2 tracking-tight">Silent Archives</h3>
                <p className="text-slate-400 text-sm max-w-[280px] leading-relaxed font-medium">
                  We don't have records for this specific day. Why not add your own local moment?
                </p>
                <button 
                  onClick={() => setIsAddModalOpen(true)}
                  className="mt-8 bg-slate-900 text-white px-8 py-3 rounded-2xl font-black text-sm hover:bg-indigo-600 transition-colors"
                >
                  ADD MEMORY
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="py-8">
            <WidgetPreview 
              memories={memoriesOnThisDay} 
              date={selectedDate} 
            />
            <div className="mt-12 bg-indigo-50/50 p-8 rounded-[2rem] border border-indigo-100/50">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-indigo-600 p-2.5 rounded-2xl text-white shadow-lg shadow-indigo-200">
                  <LayoutGrid size={20} />
                </div>
                <h4 className="font-black text-slate-800 text-lg tracking-tight">Widget Setup</h4>
              </div>
              <p className="text-slate-600 text-sm leading-relaxed font-medium">
                Bring your history to your home screen. Tap and hold your home screen, choose <span className="text-indigo-600 font-bold">Chronos</span>, and pick the list widget to see your daily moments at a glance.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Floating Action Button */}
      {viewMode !== 'widget' && (
        <button 
          onClick={() => setIsAddModalOpen(true)}
          className="fixed bottom-28 right-6 w-16 h-16 bg-indigo-600 text-white rounded-3xl shadow-2xl shadow-indigo-300 flex items-center justify-center hover:bg-indigo-700 transition-all hover:scale-110 active:scale-95 z-40 md:absolute md:bottom-0 md:right-0 md:-mb-12"
        >
          <Plus size={32} />
        </button>
      )}

      {/* Bottom Navigation */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-2xl border border-slate-200/50 px-8 py-4 rounded-[2.5rem] flex items-center gap-12 shadow-2xl z-50">
        <button 
          onClick={() => setViewMode('today')}
          className={`flex flex-col items-center gap-1 transition-all ${viewMode === 'today' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-500'}`}
        >
          <History size={24} className={viewMode === 'today' ? 'fill-indigo-600/10' : ''} />
          <span className="text-[9px] font-black uppercase tracking-widest">Chronicle</span>
        </button>
        
        <button 
          onClick={() => setViewMode('archive')}
          className={`flex flex-col items-center gap-1 transition-all ${viewMode === 'archive' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-500'}`}
        >
          <CalendarIcon size={24} className={viewMode === 'archive' ? 'fill-indigo-600/10' : ''} />
          <span className="text-[9px] font-black uppercase tracking-widest">Archives</span>
        </button>

        <button 
          onClick={() => setViewMode('widget')}
          className={`flex flex-col items-center gap-1 transition-all ${viewMode === 'widget' ? 'text-indigo-600 scale-110' : 'text-slate-300 hover:text-slate-500'}`}
        >
          <LayoutGrid size={24} className={viewMode === 'widget' ? 'fill-indigo-600/10' : ''} />
          <span className="text-[9px] font-black uppercase tracking-widest">Widget</span>
        </button>
      </nav>

      {/* Full Screen Image Modal */}
      {fullScreenImage && (
        <div 
          className="fixed inset-0 bg-black/95 z-[100] flex items-center justify-center p-4 md:p-12 animate-in fade-in duration-300"
          onClick={() => setFullScreenImage(null)}
        >
          <button className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors">
            <X size={40} />
          </button>
          <img 
            src={fullScreenImage} 
            className="max-w-full max-h-full rounded-2xl shadow-2xl animate-in zoom-in-95 duration-500" 
            alt="Full size" 
          />
        </div>
      )}

      {/* Add Memory Modal (Bottom Sheet Style) */}
      {isAddModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-end justify-center animate-in fade-in duration-300">
          <div className="bg-white w-full max-w-xl rounded-t-[3rem] p-8 shadow-2xl animate-in slide-in-from-bottom duration-500 flex flex-col gap-6 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-2">
              <h3 className="text-2xl font-black text-slate-800 tracking-tight">New Local Moment</h3>
              <button onClick={() => setIsAddModalOpen(false)} className="p-2 hover:bg-slate-100 rounded-full">
                <X size={24} className="text-slate-400" />
              </button>
            </div>

            <div className="space-y-4">
              <div 
                className={`relative h-48 rounded-3xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-colors ${newMemory.imageUrl ? 'border-transparent' : 'border-slate-200 hover:border-indigo-300 hover:bg-indigo-50/30'}`}
              >
                {newMemory.imageUrl ? (
                  <>
                    <img src={newMemory.imageUrl} className="w-full h-full object-cover rounded-3xl" />
                    <button 
                      onClick={() => setNewMemory(prev => ({ ...prev, imageUrl: '' }))}
                      className="absolute top-3 right-3 bg-black/50 text-white p-1.5 rounded-full hover:bg-black/70"
                    >
                      <X size={16} />
                    </button>
                  </>
                ) : (
                  <>
                    <Camera size={32} className="text-slate-300" />
                    <span className="text-xs font-bold text-slate-400">Add a cover photo</span>
                    <input 
                      type="file" 
                      accept="image/*" 
                      onChange={handleImageUpload} 
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                  </>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Memory Title</label>
                <input 
                  type="text" 
                  value={newMemory.title}
                  onChange={e => setNewMemory(prev => ({ ...prev, title: e.target.value }))}
                  placeholder="What happened today?"
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-800 font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-shadow"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Description</label>
                <textarea 
                  rows={3}
                  value={newMemory.description}
                  onChange={e => setNewMemory(prev => ({ ...prev, description: e.target.value }))}
                  placeholder="Tell the story..."
                  className="w-full bg-slate-50 border-none rounded-2xl px-5 py-4 text-slate-800 font-medium placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-shadow resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Location</label>
                <div className="relative">
                  <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <input 
                    type="text" 
                    value={newMemory.location}
                    onChange={e => setNewMemory(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="Where was this?"
                    className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-5 py-4 text-slate-800 font-bold placeholder:text-slate-300 focus:ring-2 focus:ring-indigo-500 transition-shadow"
                  />
                </div>
              </div>
            </div>

            <button 
              onClick={saveMemory}
              disabled={!newMemory.title || !newMemory.description}
              className="w-full bg-indigo-600 text-white py-5 rounded-2xl font-black tracking-widest hover:bg-indigo-700 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4"
            >
              <Check size={20} /> SAVE MOMENT
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
