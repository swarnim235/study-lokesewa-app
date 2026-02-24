import React from 'react';
import { motion } from 'motion/react';
import { BookOpen, FileText, Bell, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface HomeScreenProps {
  onNavigate: (tab: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({ onNavigate }) => {
  const quickActions = [
    { id: 'courses', label: 'Courses', icon: BookOpen, color: 'bg-blue-100 text-blue-600' },
    { id: 'materials', label: 'Study Materials', icon: FileText, color: 'bg-green-100 text-green-600' },
    { id: 'notices', label: 'Notices', icon: Bell, color: 'bg-orange-100 text-orange-600' },
  ];

  return (
    <div className="flex flex-col gap-6 p-4 pb-24">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center"
      >
        <div className="w-20 h-20 bg-blue-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg mb-4">
          <GraduationCap size={48} className="text-white" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800">Success Loksewa Demo</h2>
        <p className="text-gray-500 italic mt-1">“Your Loksewa Preparation Partner”</p>
      </motion.div>

      <div className="bg-blue-600 rounded-2xl p-6 text-white shadow-md relative overflow-hidden">
        <div className="absolute top-[-20px] right-[-20px] w-32 h-32 bg-white/10 rounded-full blur-2xl" />
        <h3 className="text-lg font-bold mb-4 relative z-10">Your Learning Path</h3>
        
        <div className="space-y-4 relative z-10">
          <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/10">
            <p className="text-[10px] uppercase font-bold text-blue-100 mb-1">Currently Studying</p>
            <p className="text-sm font-semibold">Nepal Constitution & Governance</p>
            <div className="flex justify-between text-[10px] mt-2 opacity-80">
              <span>Chapter 4 of 12</span>
              <span>35% Done</span>
            </div>
            <div className="h-1 w-full bg-white/20 rounded-full mt-1">
              <div className="h-full w-[35%] bg-yellow-400 rounded-full" />
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase text-blue-200">Today's Schedule</h4>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-yellow-400 flex flex-col items-center justify-center text-gray-900 shrink-0">
                <span className="text-[10px] font-bold leading-none">06</span>
                <span className="text-[8px] uppercase font-bold leading-none">AM</span>
              </div>
              <div>
                <p className="text-sm font-bold">GK Morning Live Class</p>
                <p className="text-[10px] opacity-70">With Instructor Ramesh Bhattarai</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/50 flex flex-col items-center justify-center text-white shrink-0">
                <span className="text-[10px] font-bold leading-none">04</span>
                <span className="text-[8px] uppercase font-bold leading-none">PM</span>
              </div>
              <div>
                <p className="text-sm font-bold opacity-80">IQ Practice Session</p>
                <p className="text-[10px] opacity-70">Topic: Verbal Reasoning</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <h4 className="text-sm font-bold text-gray-800 px-1">Quick Tasks</h4>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-green-50 text-green-600 flex items-center justify-center">
              <BookOpen size={18} />
            </div>
            <div>
              <p className="text-sm font-bold">Resume Kharidar Prep</p>
              <p className="text-[10px] text-gray-500">Last accessed: 2h ago</p>
            </div>
          </div>
          <button className="text-blue-600 font-bold text-xs">Resume</button>
        </div>
        <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange-50 text-orange-600 flex items-center justify-center">
              <FileText size={18} />
            </div>
            <div>
              <p className="text-sm font-bold">Previous Year Paper</p>
              <p className="text-[10px] text-gray-500">2080 Section Officer Paper</p>
            </div>
          </div>
          <button className="text-blue-600 font-bold text-xs">Start Test</button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {quickActions.map((action) => (
          <motion.button
            key={action.id}
            whileTap={{ scale: 0.95 }}
            onClick={() => onNavigate(action.id)}
            className="flex flex-col items-center gap-2"
          >
            <div className={`w-full aspect-square rounded-2xl ${action.color} flex items-center justify-center shadow-sm`}>
              <action.icon size={28} />
            </div>
            <span className="text-xs font-semibold text-center text-gray-700 leading-tight">
              {action.label}
            </span>
          </motion.button>
        ))}
      </div>

      <div className="bg-[#1a1f2c] rounded-2xl p-6 text-white shadow-md">
        <h3 className="font-bold text-lg mb-2 text-yellow-400">Stay Updated</h3>
        <p className="text-gray-400 text-xs mb-4">Subscribe for latest updates on courses, exams, and announcements.</p>
        <div className="flex flex-col gap-3">
          <input 
            type="email" 
            placeholder="Your email address" 
            className="bg-white/10 border border-white/20 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-yellow-400 transition-colors"
          />
          <button className="bg-yellow-400 text-gray-900 py-3 rounded-xl font-bold text-sm hover:bg-yellow-300 transition-colors">
            Subscribe →
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-3">Today's Quote</h3>
        <p className="text-gray-600 italic text-sm">
          "The best way to predict your future is to create it."
        </p>
      </div>
    </div>
  );
};
