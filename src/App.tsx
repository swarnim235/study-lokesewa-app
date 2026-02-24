import React, { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { createClient, Session } from '@supabase/supabase-js';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { AuthScreen } from './components/auth/AuthScreen';
import { GraduationCap, Loader2 } from 'lucide-react';
import { Toaster } from 'sonner@2.0.3';

const supabase = createClient(
  import.meta.env.VITE_SUPABASE_PROJECT_ID 
    ? `https://${import.meta.env.VITE_SUPABASE_PROJECT_ID}.supabase.co` 
    : '',
  import.meta.env.VITE_SUPABASE_ANON_KEY || ''
);

const HomeScreen = lazy(() => import('./components/screens/HomeScreen').then(m => ({ default: m.HomeScreen })));
const CoursesScreen = lazy(() => import('./components/screens/CoursesScreen').then(m => ({ default: m.CoursesScreen })));
const MaterialsScreen = lazy(() => import('./components/screens/MaterialsScreen').then(m => ({ default: m.MaterialsScreen })));
const NoticesScreen = lazy(() => import('./components/screens/NoticesScreen').then(m => ({ default: m.NoticesScreen })));
const AboutScreen = lazy(() => import('./components/screens/AboutScreen').then(m => ({ default: m.AboutScreen })));

const LoadingFallback = () => (
  <div className="flex items-center justify-center p-8">
    <Loader2 className="animate-spin text-blue-600" size={32} />
  </div>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isSplash, setIsSplash] = useState(true);
  const [session, setSession] = useState<Session | null>(null);
  const [checkingSession, setCheckingSession] = useState(true);

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setCheckingSession(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    const timer = setTimeout(() => {
      setIsSplash(false);
    }, 2500);

    return () => {
      subscription.unsubscribe();
      clearTimeout(timer);
    };
  }, []);

  const getTitle = () => {
    switch (activeTab) {
      case 'home': return 'Success Loksewa';
      case 'courses': return 'Our Courses';
      case 'materials': return 'Study Materials';
      case 'notices': return 'Latest Notices';
      case 'about': return 'About Us';
      default: return 'Success Loksewa';
    }
  };

  const renderScreen = () => {
    const screenProps = { onNavigate: setActiveTab };
    switch (activeTab) {
      case 'home': return <Suspense fallback={<LoadingFallback />}><HomeScreen {...screenProps} /></Suspense>;
      case 'courses': return <Suspense fallback={<LoadingFallback />}><CoursesScreen /></Suspense>;
      case 'materials': return <Suspense fallback={<LoadingFallback />}><MaterialsScreen /></Suspense>;
      case 'notices': return <Suspense fallback={<LoadingFallback />}><NoticesScreen /></Suspense>;
      case 'about': return <Suspense fallback={<LoadingFallback />}><AboutScreen /></Suspense>;
      default: return <Suspense fallback={<LoadingFallback />}><HomeScreen {...screenProps} /></Suspense>;
    }
  };

  if (isSplash) {
    return (
      <div className="min-h-screen bg-blue-600 flex flex-col items-center justify-center text-white p-6">
        <motion.div
          initial={{ scale: 0.5, rotate: -20 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', damping: 10 }}
          className="bg-white/20 p-6 rounded-3xl backdrop-blur-md mb-6"
        >
          <GraduationCap size={80} />
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-bold tracking-tight"
        >
          Success Loksewa
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-2 text-blue-100 font-medium"
        >
          Your Path to Success
        </motion.p>
      </div>
    );
  }

  if (checkingSession) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="animate-spin text-blue-600" size={32} />
      </div>
    );
  }

  if (!session) {
    return (
      <>
        <Toaster position="top-center" expand={true} richColors />
        <AuthScreen onAuthSuccess={() => {}} />
      </>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 select-none touch-manipulation">
      <Toaster position="top-center" expand={true} richColors />
      <motion.div
        key="content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col min-h-screen"
      >
        <Header title={getTitle()} />
        
        <main className="flex-1 max-w-lg mx-auto w-full overflow-y-auto overflow-x-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>

        <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
      </motion.div>
    </div>
  );
};

export default App;
