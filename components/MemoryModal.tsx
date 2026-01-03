
import React from 'react';
import { MemoryEvent } from '../types';

interface MemoryModalProps {
  memory: MemoryEvent | null;
  onClose: () => void;
}

const MemoryModal: React.FC<MemoryModalProps> = ({ memory, onClose }) => {
  if (!memory) return null;

  const isPortrait = memory.aspectRatio === 'portrait';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-orange-950/20 backdrop-blur-sm animate-in fade-in duration-300">
      <div 
        className="bg-white w-full max-w-4xl rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300 relative flex flex-col md:flex-row max-h-[90vh]"
        onClick={(e) => e.stopPropagation()}
      >
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-white/80 hover:bg-white p-2 rounded-full shadow-md transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-orange-800" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* 圖片區域：如果是直向，給予更合適的寬度佔比 */}
        <div className={`bg-gray-100 flex items-center justify-center overflow-hidden ${isPortrait ? 'md:w-[40%]' : 'md:w-1/2'}`}>
          <img 
            src={memory.imageUrl} 
            alt={memory.title} 
            className="w-full h-full object-cover"
          />
        </div>

        {/* 文字區域 */}
        <div className={`p-8 md:p-12 flex flex-col justify-center bg-orange-50/30 overflow-y-auto ${isPortrait ? 'md:w-[60%]' : 'md:w-1/2'}`}>
          <span className="text-orange-500 font-bold mb-2 tracking-widest text-sm uppercase">{memory.date}</span>
          <h2 className="text-3xl md:text-4xl font-bold text-orange-900 mb-6">{memory.title}</h2>
          
          <div className="w-16 h-1.5 bg-orange-200 mb-8 rounded-full"></div>
          
          <p className="text-gray-700 text-lg leading-relaxed mb-8 italic">
            " {memory.description} "
          </p>
          
          {memory.location && (
            <div className="flex items-center text-orange-400 font-semibold text-base">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
              </svg>
              {memory.location}
            </div>
          )}
        </div>
      </div>
      <div className="fixed inset-0 -z-10" onClick={onClose}></div>
    </div>
  );
};

export default MemoryModal;
