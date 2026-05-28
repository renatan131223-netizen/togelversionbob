import { useState } from 'react';
import { Sparkles, Languages, Check, Copy, Flame, FileText, Globe } from 'lucide-react';

interface WelcomePanelProps {
  language: 'id' | 'en';
  setLanguage: (lang: 'id' | 'en') => void;
}

export default function WelcomePanel({ language, setLanguage }: WelcomePanelProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const content = {
    id: {
      title: 'Halo, Selamat Datang!',
      subtitle: 'Workspace AI Applet Anda siap digunakan.',
      description: 'Ini adalah kanvas interaktif premium yang dikonfigurasi menggunakan TypeScript dan Tailwind CSS. Anda bisa memodifikasi atau membangun fitur apa pun langsung dari chat.',
      promptTitle: 'Inspirasi & Ide Kreatif',
      prompts: [
        {
          title: 'Buat Aplikasi To-Do List Elegan',
          desc: 'Tambahkan daftar tugas minimalis dengan kategori, prioritas, dan penyimpanan lokal.',
          prompt: 'Buat aplikasi To-Do List dengan visual premium, filtering kategori, status prioritas, dan penyimpanan lokal/localStorage.',
        },
        {
          title: 'Aplikasi Prakiraan Cuaca Real-time',
          desc: 'Tampilkan cuaca di berbagai kota dunia dengan ilustrasi dinamis.',
          prompt: 'Integrasikan API cuaca sederhana atau mock forecast dengan pencarian kota, indikator suhu, kelembaban, dan latar belakang estetis.',
        },
        {
          title: 'Pelacak Keuangan Pribadi',
          desc: 'Catat pemasukan & pengeluaran dengan bagan grafik d3/recharts visual.',
          prompt: 'Buat pelacak keuangan bento-grid, form pencatatan pengeluaran, bagan grafik recharts, dan filter kategori pengeluaran.',
        },
      ],
    },
    en: {
      title: 'Hello and Welcome!',
      subtitle: 'Your AI Applet Workspace is ready.',
      description: 'This is a premium, interactive canvas configured with TypeScript and Tailwind CSS. You can modify, extend, or build any features you want directly from the chat.',
      promptTitle: 'Inspiration & Creative Ideas',
      prompts: [
        {
          title: 'Build a Premium To-Do List',
          desc: 'Create a clean project task manager with category custom filters and priorities.',
          prompt: 'Build a gorgeous premium To-Do List with task filtering by category, urgency status, and client-side localStorage persistence.',
        },
        {
          title: 'Real-time Weather Forecast',
          desc: 'Search cities and view beautiful weather states with dynamic icons.',
          prompt: 'Build a clean weather forecasting app with city search, temperature indicator, wind states, and pleasant mood backgrounds.',
        },
        {
          title: 'Personal Finance Tracker',
          desc: 'Log expenses and view analytics visual charts powered by Recharts.',
          prompt: 'Build a gorgeous personal ledger dashboard containing expense forms, a categorical pie chart using recharts, and list filtering.',
        },
      ],
    },
  };

  const copyPromptText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const currentContent = content[language];

  return (
    <div id="welcome-panel-container" className="space-y-6">
      <div id="welcome-hero-card" className="bg-gradient-to-br from-neutral-900 via-neutral-950 to-neutral-900 text-white p-8 rounded-2xl shadow-xl relative overflow-hidden border border-neutral-800">
        {/* Subtle Background Accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-emerald-500/5 rounded-full blur-2xl" />

        <div className="relative z-10 space-y-4">
          <div className="flex items-center justify-between">
            <span id="welcome-badge" className="px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-xs font-mono font-medium tracking-wide flex items-center gap-1.5 border border-white/10 text-neutral-200">
              <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              Active Workspace
            </span>
            <button
              id="language-toggle-btn"
              onClick={() => setLanguage(language === 'id' ? 'en' : 'id')}
              className="px-3 py-1 bg-white/10 hover:bg-white/20 text-xs rounded-lg flex items-center gap-1.5 transition-all text-white border border-white/10 cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5" />
              {language === 'id' ? 'English' : 'Bahasa'}
            </button>
          </div>

          <div className="space-y-2">
            <h2 className="text-3xl font-display font-bold tracking-tight">{currentContent.title}</h2>
            <p className="text-indigo-200 text-sm font-medium">{currentContent.subtitle}</p>
          </div>

          <p className="text-neutral-300 text-sm leading-relaxed max-w-2xl">
            {currentContent.description}
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h4 className="text-sm font-display font-semibold uppercase tracking-wider text-neutral-500">
          {currentContent.promptTitle}
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {currentContent.prompts.map((p, idx) => (
            <div
              key={idx}
              className="bg-white p-5 rounded-xl border border-neutral-100 hover:border-neutral-300 hover:shadow-xs transition-all flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-1.5">
                <div className="text-xs font-mono font-semibold text-neutral-400">0{idx + 1}</div>
                <h5 className="font-display font-semibold text-neutral-900 group-hover:text-indigo-600 transition-colors">
                  {p.title}
                </h5>
                <p className="text-xs text-neutral-500 leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <button
                id={`copy-prompt-${idx}`}
                onClick={() => copyPromptText(p.prompt, idx)}
                className="w-full py-2 bg-neutral-50 hover:bg-neutral-900 hover:text-white text-xs font-medium text-neutral-600 rounded-lg flex items-center justify-center gap-1.5 transition-all border border-neutral-200/50"
              >
                {copiedIndex === idx ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-500" />
                    Copied to Chat!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy Chat Template
                  </>
                )}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
