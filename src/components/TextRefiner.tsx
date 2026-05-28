import { useState } from 'react';
import { FileText, Clipboard, Check, Volume2, Sparkles } from 'lucide-react';

export default function TextRefiner() {
  const [text, setText] = useState('');
  const [copied, setCopied] = useState(false);

  const wordCount = text.trim() === '' ? 0 : text.trim().split(/\s+/).length;
  const charCount = text.length;
  const readTime = Math.ceil(wordCount / 200);

  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const transformText = (type: 'upper' | 'lower' | 'title' | 'slug') => {
    if (!text) return;
    let newText = '';
    if (type === 'upper') {
      newText = text.toUpperCase();
    } else if (type === 'lower') {
      newText = text.toLowerCase();
    } else if (type === 'title') {
      newText = text
        .toLowerCase()
        .split(' ')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');
    } else if (type === 'slug') {
      newText = text
        .toLowerCase()
        .replace(/[^a-z0-9\s-]/g, '')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-');
    }
    setText(newText);
  };

  const handleSpeak = () => {
    if ('speechSynthesis' in window && text) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div id="text-refiner-card" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-xs flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-indigo-500 font-medium">
            <Sparkles className="w-4 h-4" />
            <span className="font-display tracking-wider uppercase text-xs">Aesthetic Text Refiner</span>
          </div>
          <h3 className="text-xl font-display font-semibold text-neutral-900">Text Processor</h3>
        </div>
        <div className="flex gap-2">
          <button
            id="speak-text-btn"
            onClick={handleSpeak}
            disabled={!text}
            className="p-2 text-neutral-500 hover:text-neutral-800 rounded-lg hover:bg-neutral-50 transition-colors disabled:opacity-50"
            title="Read text aloud"
          >
            <Volume2 className="w-4 h-4" />
          </button>
          <button
            id="copy-text-btn"
            onClick={handleCopy}
            disabled={!text}
            className="px-3 py-1.5 text-xs font-medium border border-neutral-200 rounded-lg flex items-center gap-1.5 transition-all text-neutral-600 hover:bg-neutral-50 disabled:opacity-50"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                Copied!
              </>
            ) : (
              <>
                <Clipboard className="w-3.5 h-3.5" />
                Copy
              </>
            )}
          </button>
        </div>
      </div>

      <textarea
        id="refiner-textarea"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type or paste your text here to refine..."
        className="w-full h-32 p-4 rounded-xl border border-neutral-200 focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 outline-hidden font-sans text-sm resize-none transition-all placeholder:text-neutral-400 bg-neutral-50/50"
      />

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {[
          { label: 'Words', value: wordCount },
          { label: 'Characters', value: charCount },
          { label: 'Read time', value: `${readTime}m` },
          { label: 'Paragraphs', value: text.split(/\n+/).filter(Boolean).length },
        ].map((stat, idx) => (
          <div key={idx} className="bg-neutral-50 p-3 rounded-xl border border-neutral-100 text-center">
            <div className="text-lg font-mono font-semibold text-neutral-800">{stat.value}</div>
            <div className="text-[10px] font-display uppercase tracking-wider text-neutral-400">{stat.label}</div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {[
          { label: 'UPPERCASE', type: 'upper' as const },
          { label: 'lowercase', type: 'lower' as const },
          { label: 'Title Case', type: 'title' as const },
          { label: 'slug-ify-text', type: 'slug' as const },
        ].map((btn, idx) => (
          <button
            id={`transform-${btn.type}-btn`}
            key={idx}
            onClick={() => transformText(btn.type)}
            disabled={!text}
            className="flex-1 min-w-[100px] px-3 py-2 text-xs font-medium bg-neutral-50 hover:bg-neutral-100 disabled:opacity-50 text-neutral-700 rounded-lg transition-colors border border-neutral-200/60"
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}
