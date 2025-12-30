
import React from 'react';
import { Hymn } from '../types';

interface HymnCardProps {
  hymn: Hymn;
  onClick: (hymn: Hymn) => void;
}

const HymnCard: React.FC<HymnCardProps> = ({ hymn, onClick }) => {
  return (
    <div 
      onClick={() => onClick(hymn)}
      className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-100 dark:border-slate-800 p-4 hover:shadow-md dark:hover:bg-slate-800/80 transition-all cursor-pointer group flex items-center gap-4"
    >
      <div className="w-12 h-12 shrink-0 bg-blue-100 dark:bg-blue-900/40 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 font-bold text-lg">
        {hymn.number}
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-base font-bold text-gray-800 dark:text-gray-100 truncate group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {hymn.title}
        </h3>
        <div className="flex items-center gap-3 mt-1">
          <span className="text-gray-400 dark:text-gray-500 font-mono text-[10px] uppercase">Key: {hymn.key}</span>
          <span className="w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-700"></span>
          <span className="text-gray-400 dark:text-gray-500 text-[10px] uppercase">{hymn.category}</span>
        </div>
      </div>
      <i className="fa-solid fa-chevron-right text-gray-300 dark:text-gray-700 group-hover:text-blue-500 transition-colors"></i>
    </div>
  );
};

export default HymnCard;
