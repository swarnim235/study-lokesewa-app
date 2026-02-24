import React from 'react';
import { motion } from 'motion/react';
import { materials } from '../../data/mockData';
import { Download, FileText, Video, FileBadge } from 'lucide-react';

export const MaterialsScreen: React.FC = () => {
  const getIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'pdf': return <FileBadge size={20} className="text-red-500" />;
      case 'video': return <Video size={20} className="text-blue-500" />;
      default: return <FileText size={20} className="text-green-500" />;
    }
  };

  const handleDownload = (title: string) => {
    alert(`Mock downloading: ${title}`);
  };

  return (
    <div className="p-4 pb-24 flex flex-col gap-3">
      <div className="bg-blue-50 p-4 rounded-xl mb-2">
        <h3 className="text-blue-800 font-bold text-sm uppercase tracking-wider mb-1">New Uploads</h3>
        <p className="text-blue-600 text-xs">Access the latest prep materials curated by our experts.</p>
      </div>

      {materials.map((item, index) => (
        <motion.div
          key={item.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.1 }}
          className="bg-white p-4 rounded-xl border border-gray-100 shadow-sm flex items-center justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-50 rounded-lg flex items-center justify-center">
              {getIcon(item.type)}
            </div>
            <div>
              <h4 className="font-semibold text-gray-800 text-sm">{item.title}</h4>
              <p className="text-xs text-gray-500 mt-1 uppercase">{item.type} • {item.size}</p>
            </div>
          </div>
          <button 
            onClick={() => handleDownload(item.title)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-blue-50 text-blue-600 active:scale-90 transition-transform"
          >
            <Download size={20} />
          </button>
        </motion.div>
      ))}
    </div>
  );
};
