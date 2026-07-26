
export interface MemoryEvent {
  id: string;
  title: string;
  description: string;
  date: string; // ISO format: YYYY-MM-DD
  imageUrl?: string;
  location?: string;
  tags?: string[];
  isUserGenerated?: boolean;
}

export type ViewMode = 'today' | 'archive' | 'widget';

export interface DailyInsight {
  summary: string;
  quote: string;
}
