
export interface MemoryEvent {
  id: string;
  date: string; // 格式: YYYY-MM-DD
  title: string;
  description: string;
  imageUrl: string;
  aspectRatio?: 'landscape' | 'portrait' | 'square'; // 照片比例類別
  location?: string;
  category?: string; // 改為 string，讓你可以自由命名，例如 '2025-Korea'
}
