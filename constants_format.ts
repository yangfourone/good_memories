
import { MemoryEvent } from './types';

/**
 * 這是你的回憶數據庫！
 * 
 * 提示：你可以隨意在 category 填寫任何字串，
 * 網頁會自動幫你生成對應的篩選按鈕。
 */
export const INITIAL_MEMORIES: MemoryEvent[] = [
  {
    id: '1',
    date: '2025-11-09',
    title: '韓國展覽',
    description: '一個讓時間慢下來的地方。在光與影之間，重新感受城市、空間與自己。',
    imageUrl: 'img/1.jpg',
    aspectRatio: 'landscape',
    location: '韓國 首爾 Ground Seesaw Seochon 그라운드시소 서촌',
    category: 'Korea'
  }
];
