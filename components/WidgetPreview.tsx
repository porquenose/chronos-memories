
import React from 'react';
import { MemoryEvent } from '../types';
import { MapPin, Clock } from 'lucide-react';

interface WidgetPreviewProps {
  memories: MemoryEvent[];
  date: Date;
}

const WidgetPreview: React.FC<WidgetPreviewProps> = ({ memories, date }) => {
  const month = date.toLocaleDateString('en-US', { month: 'short' }).toUpperCase();
  const day = date.getDate();

  return (
    <div className="max-w-sm mx-auto w-full px-4">
      <h2 className="text-xs font-bold text-slate-400 mb-4 uppercase tracking-[0.2em] text-center">Android Widget (2x2)</h2>
      
      <div className="aspect-square bg-white rounded-[2.5rem] shadow-2xl border-[6px] border-slate-100 p-6 flex flex-col overflow-hidden relative group">
        {/* Abstract Background Decoration */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl" />
        
        <div className="flex justify-between items-center mb-6 z-10">
          <div className="flex items-center gap-3">
            <div className="flex flex-col items-center bg-indigo-600 text-white px-3 py-1.5 rounded-2xl shadow-sm">
              <span className="text-[10px] font-black leading-none mb-0.5">{month}</span>
              <span className="text-xl font-black leading-none">{day}</span>
            </div>
            <div>
              <h4 className="text-sm font-black text-slate-800">Chronos</h4>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Memories</p>
            </div>
          </div>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto no-scrollbar z-10">
          {memories.length > 0 ? (
            memories.slice(0, 3).map((m, idx) => (
              <div key={m.id} className="flex gap-3 items-start animate-in fade-in slide-in-from-bottom-2 duration-300" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className="w-1 h-8 bg-indigo-200 rounded-full mt-1 flex-shrink-0" />
                <div className="min-w-0">
                  <h5 className="text-xs font-bold text-slate-800 truncate leading-tight">{m.title}</h5>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[9px] text-indigo-500 font-bold">{new Date(m.date).getFullYear()}</span>
                    <span className="text-[9px] text-slate-400 flex items-center gap-1">
                       <MapPin size={8} /> {m.location || 'Local'}
                    </span>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-40">
              <Clock size={24} className="mb-2 text-slate-400" />
              <p className="text-[10px] font-bold text-slate-500 leading-tight">No memories today</p>
            </div>
          )}
          {memories.length > 3 && (
            <p className="text-[9px] font-bold text-indigo-400 text-center pt-2">+{memories.length - 3} more moments</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default WidgetPreview;
