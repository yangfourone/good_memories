
import React from 'react';
import { MemoryEvent } from '../types';

interface TimelineItemProps {
  memory: MemoryEvent;
  isEven: boolean;
  isFirst: boolean;
  isLast: boolean;
  onClick: (memory: MemoryEvent) => void;
}

const TimelineItem: React.FC<TimelineItemProps> = ({ memory, isEven, isFirst, isLast, onClick }) => {
  // 根據數據中的比例設定對應的 Tailwind class
  const getAspectClass = () => {
    switch (memory.aspectRatio) {
      case 'portrait': return 'aspect-[3/4]';
      case 'square': return 'aspect-square';
      case 'landscape': 
      default: return 'aspect-video';
    }
  };

  return (
    <div className={`flex flex-col md:flex-row items-stretch w-full relative ${isEven ? 'md:flex-row-reverse' : ''}`}>
      
      {/* 垂直線段容器 (Desktop) */}
      <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-px h-full z-0">
        {!isFirst && <div className="absolute top-0 bottom-1/2 w-full bg-orange-200"></div>}
        <div className="absolute top-1/2 bottom-0 w-full bg-orange-200"></div>
      </div>

      {/* 垂直線段容器 (Mobile) */}
      <div className="md:hidden absolute left-4 w-px h-full z-0">
        {!isFirst && <div className="absolute top-0 bottom-[calc(100%-2.5rem)] w-full bg-orange-200"></div>}
        <div className="absolute top-10 bottom-0 w-full bg-orange-200"></div>
      </div>
      
      {/* 內容卡片 */}
      <div className="w-full md:w-[45%] z-10 py-8">
        <div 
          onClick={() => onClick(memory)}
          className="bg-white p-4 rounded-3xl shadow-lg shadow-orange-100/50 hover:shadow-xl transition-all duration-300 cursor-pointer border border-orange-50 group overflow-hidden"
        >
          {/* 動態比例圖片容器 */}
          <div className={`relative overflow-hidden rounded-2xl mb-4 w-full ${getAspectClass()}`}>
            <img 
              src={memory.imageUrl} 
              alt={memory.title} 
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-sm">
              <span className="text-xs font-bold text-orange-500">{memory.date}</span>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-orange-800 mb-2">{memory.title}</h3>
          <p className="text-gray-600 line-clamp-2 text-sm leading-relaxed">
            {memory.description}
          </p>
          
          {memory.location && (
            <div className="mt-3 flex items-center text-xs text-orange-400">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 mr-1" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {memory.location}
            </div>
          )}
        </div>
      </div>

      {/* 中心圓點 */}
      <div className="absolute left-4 md:left-1/2 top-10 md:top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full border-4 border-[#fffaf0] bg-orange-300 shadow-md z-20 flex items-center justify-center">
        <div className="w-2 h-2 bg-white rounded-full"></div>
      </div>
      
      <div className="hidden md:block w-[45%]"></div>
    </div>
  );
};

export default TimelineItem;
