import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Instagram, Youtube, Facebook, Music2, LogOut } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { toast } from 'sonner@2.0.3';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_PROJECT_ID 
    ? `https://${import.meta.env.VITE_SUPABASE_PROJECT_ID}.supabase.co` 
    : '',
  import.meta.env.VITE_SUPABASE_ANON_KEY || ''
);

export const AboutScreen: React.FC = () => {
  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();
    if (error) {
      toast.error('Failed to log out');
    } else {
      toast.success('Logged out successfully');
    }
  };
  const contactInfo = [
    { icon: MapPin, text: "College Road, Traffic Chowk, Biratnagar, Nepal, 56613" },
    { icon: Phone, text: "981-9302784" },
    { icon: Mail, text: "slin.biratnagar@gmail.com" },
  ];

  const socialIcons = [
    { icon: Instagram, color: 'bg-pink-100 text-pink-600' },
    { icon: Music2, color: 'bg-gray-800 text-white' }, // Represents TikTok
    { icon: Youtube, color: 'bg-red-100 text-red-600' },
    { icon: Facebook, color: 'bg-blue-100 text-blue-600' },
  ];

  return (
    <div className="p-4 pb-24 flex flex-col gap-6">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-[#1a1f2c] rounded-2xl p-6 shadow-sm border border-gray-100 text-white"
      >
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center text-gray-900">
            <Music2 size={24} /> {/* Placeholder for the logo in image */}
          </div>
          <div>
            <h3 className="text-xl font-bold text-yellow-400">Success Loksewa Institute</h3>
            <p className="text-gray-400 text-xs">Biratnagar, Nepal</p>
          </div>
        </div>
        <p className="text-gray-300 leading-relaxed text-sm">
          Premier civil service preparation institute in Eastern Nepal. Empowering aspirants for government sector careers with expert guidance and proven methodologies since 2015.
        </p>
        <div className="flex gap-3 mt-6">
          {socialIcons.map((social, idx) => (
            <div key={idx} className={`w-8 h-8 rounded-full flex items-center justify-center ${social.color} cursor-pointer`}>
              <social.icon size={16} />
            </div>
          ))}
        </div>
      </motion.div>

      <div className="grid grid-cols-1 gap-3">
        {contactInfo.map((info, idx) => (
          <div key={idx} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center text-blue-600 shrink-0">
              <info.icon size={20} />
            </div>
            <span className="text-sm text-gray-700 font-medium">{info.text}</span>
          </div>
        ))}
      </div>

      <div className="bg-gray-50 rounded-xl p-5 border border-gray-100">
        <h4 className="font-bold text-gray-800 flex items-center gap-2 mb-3">
          <Clock size={18} className="text-blue-600" /> Office Hours
        </h4>
        <div className="space-y-2 text-sm text-gray-600">
          <div className="flex justify-between">
            <span>Sun - Fri</span>
            <span className="font-semibold text-gray-800">6:00 AM - 8:00 PM</span>
          </div>
          <div className="flex justify-between">
            <span>Saturday</span>
            <span className="font-semibold text-gray-800">6:00 AM - 1:00 PM</span>
          </div>
        </div>
      </div>

      <a 
        href="tel:9819302784"
        className="bg-yellow-400 text-gray-900 py-4 rounded-xl font-bold shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
      >
        <Phone size={20} /> Call Now: 981-9302784
      </a>

      <button 
        onClick={handleLogout}
        className="mt-4 flex items-center justify-center gap-2 text-red-600 font-semibold py-4 border-2 border-red-50 rounded-xl active:scale-95 transition-all bg-red-50/30"
      >
        <LogOut size={20} /> Sign Out
      </button>

      <div className="text-center mt-4">
        <p className="text-xs text-gray-400 italic">Version 1.0.0 (Demo)</p>
      </div>
    </div>
  );
};
