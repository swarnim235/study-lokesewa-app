import React from 'react';
import { motion } from 'motion/react';
import { notices } from '../../data/mockData';
import { Calendar, Info } from 'lucide-react';

export const NoticesScreen: React.FC = () => {
  return (
    <div className="p-4 pb-24 flex flex-col gap-4">
      {notices.map((notice, index) => (
        <motion.div
          key={notice.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white rounded-xl p-5 border-l-4 border-l-blue-600 shadow-sm border border-gray-100"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="flex items-center gap-1.5 text-xs font-medium text-gray-500">
              <Calendar size={14} />
              {notice.date}
            </span>
            <span className="bg-blue-100 text-blue-600 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
              Notice
            </span>
          </div>
          <h4 className="font-bold text-gray-800 text-lg mb-2">{notice.title}</h4>
          <p className="text-sm text-gray-600 leading-relaxed mb-4">
            {notice.description}
          </p>
          <button className="flex items-center gap-2 text-blue-600 text-sm font-semibold">
            <Info size={16} /> Read more
          </button>
        </motion.div>
      ))}
    </div>
  );
};
