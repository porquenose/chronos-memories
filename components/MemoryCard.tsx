
import React from 'react';
import { MemoryEvent } from '../types';
import { MapPin, Calendar, Share2, ZoomIn } from 'lucide-react';

interface MemoryCardProps {
  memory: MemoryEvent;
  yearsAgo: number;
  onImageClick: (url: string) => void;
}

const MemoryCard: React.FC<MemoryCardProps> = ({ memory, yearsAgo, onImageClick }) => {
  const dateObj = new Date(memory.date);
  const formattedDate = dateObj.toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden transition-all hover:shadow-md mb-6 group">
      {memory.imageUrl && (
        <div 
          className="relative h-64 w-full cursor-zoom-in overflow-hidden"
          onClick={() => onImageClick(memory.imageUrl!)}
        >
          <img 
            src={memory.imageUrl} 
            alt={memory.title}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
            <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" size={32} />
          </div>
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-black text-slate-800 shadow-sm border border-white/20 uppercase tracking-tighter">
            {yearsAgo === 0 ? 'Recently' : `${yearsAgo} ${yearsAgo === 1 ? 'YEAR' : 'YEARS'} AGO`}
          </div>
        </div>
      )}
      
      <div className="p-6">
        <div className="flex items-center gap-2 text-indigo-600 mb-3">
          <Calendar size={14} />
          <span className="text-[10px] font-bold tracking-widest uppercase">{formattedDate}</span>
          {memory.isUserGenerated && (
            <span className="ml-auto bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded-md text-[9px] font-bold">YOUR MOMENT</span>
          )}
        </div>
        
        <h3 className="text-2xl font-bold text-slate-800 mb-3 leading-tight tracking-tight">
          {memory.title}
        </h3>
        
        <p className="text-slate-600 text-sm leading-relaxed mb-6">
          {memory.description}
        </p>
        
        <div className="flex items-center justify-between pt-5 border-t border-slate-50">
          <div className="flex items-center gap-1.5 text-slate-400">
            <MapPin size={14} />
            <span className="text-xs font-medium">{memory.location || 'Local Memory'}</span>
          </div>
          <div className="flex gap-2">
            <button 
              className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-full transition-all active:scale-90"
              title="Share Memory"
            >
              <Share2 size={18} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemoryCard;
