
import React, { useState, useMemo } from 'react';
import { INITIAL_MEMORIES } from './constants';
import { MemoryEvent } from './types';
import TimelineItem from './components/TimelineItem';
import MemoryModal from './components/MemoryModal';

const App: React.FC = () => {
  const [selectedMemory, setSelectedMemory] = useState<MemoryEvent | null>(null);
  const [memories] = useState<MemoryEvent[]>(INITIAL_MEMORIES);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // 自動從數據中提取所有分類，並加上 'All'
  const categories = useMemo(() => {
    const cats = memories
      .map(m => m.category)
      .filter((cat): cat is string => !!cat);
    return ['All', ...Array.from(new Set(cats))];
  }, [memories]);

  // 先過濾分類，再根據日期排序
  const filteredAndSortedMemories = useMemo(() => {
    let result = [...memories];
    
    if (selectedCategory !== 'All') {
      result = result.filter(m => m.category === selectedCategory);
    }
    
    return result.sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  }, [memories, selectedCategory]);

  return (
    <div className="min-h-screen pb-24 relative overflow-x-hidden">
      {/* 裝飾背景元素 */}
      <div className="fixed top-0 right-0 -mr-32 -mt-32 w-96 h-96 bg-yellow-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="fixed bottom-0 left-0 -ml-32 -mb-32 w-96 h-96 bg-orange-100 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      {/* 頁首區域 */}
      <header className="pt-20 pb-4 px-6 text-center relative z-10">
        <h1 className="text-5xl md:text-7xl font-romantic text-orange-400 mb-4 animate-in slide-in-from-top duration-1000">
          Our Story
        </h1>
        <p className="text-orange-800/60 text-lg max-w-md mx-auto font-light leading-relaxed mb-8">
          記錄著我們從相識到相知，每一個閃閃發光的瞬間。
        </p>

        {/* 分類篩選 Bar */}
        <div className="flex flex-wrap justify-center gap-2 max-w-2xl mx-auto mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                selectedCategory === cat
                  ? 'bg-orange-400 text-white border-orange-400 shadow-md transform scale-105'
                  : 'bg-white text-orange-800/60 border-orange-100 hover:border-orange-200 hover:bg-orange-50'
              }`}
            >
              {cat === 'All' ? '全部回憶' : cat}
            </button>
          ))}
        </div>
      </header>

      {/* 時間軸主要區域 */}
      <main className="max-w-5xl mx-auto px-6 relative">
        <div className="relative">
          
          {/* 回憶卡片列表 */}
          <div className="relative flex flex-col items-center">
            {filteredAndSortedMemories.map((memory, index) => (
              <TimelineItem 
                key={memory.id} 
                memory={memory} 
                isEven={index % 2 === 1}
                isFirst={index === 0}
                isLast={index === filteredAndSortedMemories.length - 1}
                onClick={(m) => setSelectedMemory(m)}
              />
            ))}
            
            {/* 當篩選結果為空時的提示 */}
            {filteredAndSortedMemories.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-orange-800/30 text-lg italic">這個分類還沒有回憶喔...</p>
              </div>
            )}
          </div>

          {/* 結束標記 (Ending Marker) */}
          {filteredAndSortedMemories.length > 0 && (
            <div className="flex flex-col items-center relative z-10">
              <div className="w-px h-12 bg-orange-200"></div>
              <div className="w-12 h-12 rounded-full bg-white shadow-xl flex items-center justify-center border-2 border-orange-100 mb-4">
                <span className="text-2xl">✨</span>
              </div>
              <p className="text-orange-800/40 font-medium italic">未完待續...</p>
            </div>
          )}
        </div>
      </main>

      {/* 詳細內容彈窗 */}
      <MemoryModal 
        memory={selectedMemory} 
        onClose={() => setSelectedMemory(null)} 
      />

      {/* 底部懸浮提示 */}
      <footer className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30">
        <div className="bg-white/80 backdrop-blur-md px-6 py-3 rounded-full shadow-lg border border-orange-50 flex items-center space-x-3">
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
          <span className="text-orange-800/70 text-sm font-medium">持續編織我們的記憶</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
