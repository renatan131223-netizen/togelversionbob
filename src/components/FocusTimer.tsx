import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Flame } from 'lucide-react';

export default function FocusTimer() {
  const [timeRemaining, setTimeRemaining] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [preset, setPreset] = useState(25); // 25, 15, 5
  const audioContextRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0 && isRunning) {
      setIsRunning(false);
      triggerAlarm();
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeRemaining]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  const resetTimer = (newPreset = preset) => {
    setIsRunning(false);
    setPreset(newPreset);
    setTimeRemaining(newPreset * 60);
  };

  const triggerAlarm = () => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      }
      const ctx = audioContextRef.current;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(880, ctx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.1, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.8);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.8);
    } catch (e) {
      console.error('Audio failed to play', e);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = ((preset * 60 - timeRemaining) / (preset * 60)) * 100;

  return (
    <div id="focus-timer-card" className="bg-white p-6 rounded-2xl border border-neutral-100 shadow-xs flex flex-col md:flex-row gap-8 items-center justify-between">
      <div className="flex-1 space-y-4">
        <div className="flex items-center gap-2 text-rose-500 font-medium text-sm">
          <Flame className="w-4 h-4" />
          <span className="font-display tracking-wider uppercase text-xs">Aesthetic Focus Mode</span>
        </div>
        <h3 className="text-xl font-display font-semibold text-neutral-900">Focus Timer</h3>
        <p className="text-sm text-neutral-500">
          Supercharge your workflow using this minimalist Pomodoro timer. Tap play and let's cultivate deep focus.
        </p>

        {/* Presets */}
        <div className="flex gap-2 pt-2">
          {[25, 15, 5].map((m) => (
            <button
              id={`preset-${m}-btn`}
              key={m}
              onClick={() => resetTimer(m)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium font-mono transition-colors ${
                preset === m
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-50 text-neutral-600 hover:bg-neutral-100'
              }`}
            >
              {m} Min
            </button>
          ))}
        </div>
      </div>

      <div className="flex flex-col items-center justify-center p-4 bg-neutral-50 rounded-xl border border-neutral-100 w-full md:w-64">
        <div className="text-5xl font-mono font-bold text-neutral-800 tracking-tighter mb-4" id="timer-display">
          {formatTime(timeRemaining)}
        </div>

        {/* Progress Bar */}
        <div className="w-full h-1.5 bg-neutral-200 rounded-full mb-6 overflow-hidden">
          <div
            className="h-full bg-rose-500 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex gap-4">
          <button
            id="play-pause-btn"
            onClick={toggleTimer}
            className={`w-12 h-12 rounded-full flex items-center justify-center text-white transition-all ${
              isRunning ? 'bg-amber-500 hover:bg-amber-600' : 'bg-emerald-500 hover:bg-emerald-600'
            }`}
          >
            {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
          </button>
          <button
            id="reset-timer-btn"
            onClick={() => resetTimer()}
            className="w-12 h-12 rounded-full bg-neutral-200 hover:bg-neutral-300 flex items-center justify-center text-neutral-700 transition-all"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
