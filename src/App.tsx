import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Layers } from 'lucide-react';
import PrediksiTogel from './components/PrediksiTogel';

export default function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [language, setLanguage] = useState<'id' | 'en'>('id');

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString(language === 'id' ? 'id-ID' : 'en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString(language === 'id' ? 'id-ID' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-blue-500/20 flex flex-col justify-between">
      {/* Top Header Removed */}

      {/* Main Section - completely full width and direct stretch */}
      <main className="w-full flex-1 flex flex-col justify-start">
        {/* Content Wrapper - no max-width boundaries */}
        <div className="w-full h-full flex-1">
          <PrediksiTogel />
        </div>
      </main>

      {/* Elegant Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6">
        <div className="max-w-full mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-slate-500 text-center sm:text-left">
            <span>&copy; 2026 PREDIKSI GACOR TOGEL NAM. </span>
            <span className="hidden sm:inline">Made with precision, Inter typography & Tailwind.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping-slow" />
            <span className="text-[10px] font-mono tracking-wider text-slate-500 uppercase">System Ready to Compile</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
