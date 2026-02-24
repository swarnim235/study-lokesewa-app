import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { courses } from '../../data/mockData';
import { X, Clock, ChevronRight, BookOpen, GraduationCap, Award } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

export const CoursesScreen: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<typeof courses[0] | null>(null);

  const getCourseIcon = (name: string) => {
    if (name.includes('Kharidar')) return <BookOpen size={40} className="text-blue-300" />;
    if (name.includes('Subba')) return <Award size={40} className="text-blue-300" />;
    return <GraduationCap size={40} className="text-blue-300" />;
  };

  return (
    <div className="p-4 pb-24 flex flex-col gap-4">
      {courses.map((course) => (
        <motion.div
          key={course.id}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100"
        >
          <div className="flex h-32">
            <div className="w-1/3 h-full bg-blue-50 flex items-center justify-center border-r border-gray-50">
              {getCourseIcon(course.name)}
            </div>
            <div className="flex-1 p-4 flex flex-col justify-between">
              <div>
                <h3 className="font-bold text-gray-800">{course.name}</h3>
                <div className="flex items-center gap-1 text-gray-500 mt-1">
                  <Clock size={14} />
                  <span className="text-xs">{course.duration}</span>
                </div>
              </div>
              <button 
                onClick={() => setSelectedCourse(course)}
                className="text-blue-600 text-sm font-semibold flex items-center gap-1 mt-2"
              >
                View Details <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </motion.div>
      ))}

      <AnimatePresence>
        {selectedCourse && (
          <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 50 }}
              className="bg-white w-full max-w-md rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="relative h-48">
                <ImageWithFallback 
                  src={selectedCourse.image} 
                  alt={selectedCourse.name}
                  className="w-full h-full object-cover"
                />
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="absolute top-4 right-4 bg-white/20 backdrop-blur-md rounded-full p-2 text-white hover:bg-white/40"
                >
                  <X size={20} />
                </button>
              </div>
              <div className="p-6">
                <h2 className="text-xl font-bold text-gray-800">{selectedCourse.name}</h2>
                <div className="flex items-center gap-2 text-blue-600 mt-2 font-medium">
                  <Clock size={18} />
                  <span>Duration: {selectedCourse.duration}</span>
                </div>
                <p className="text-gray-600 mt-4 leading-relaxed">
                  {selectedCourse.description}
                </p>
                <button 
                  onClick={() => setSelectedCourse(null)}
                  className="w-full mt-8 bg-blue-600 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200"
                >
                  Enroll Now
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
