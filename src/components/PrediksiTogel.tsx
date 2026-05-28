import React, { useState, useEffect } from 'react';
import { 
  Sparkles, Calendar, Clock, Eye, RefreshCw, Layers, Copy, Check, Info, 
  BookOpen, HelpCircle, Flame, MessageSquare, Shield, HelpCircle as HelpIcon, ArrowRight,
  ChevronRight, Wand2, Loader2, Sliders, Upload, ChevronDown, Search, CheckCircle, Award, AlertCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { shioList, localDreamDict } from './dreamDictionary';

// Import all local assets to ensure they are fully inlined as base64 in Google Apps Script (GAS) single-file compilation
// (Market logos are now rendered as high-performance dynamic CSS vector gradients and flag badges)

// Seeding engine for deterministic and realistic daily predictions
function seededRandom(seedStr: string) {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = seedStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  return () => {
    // Simple linear congruential generator (LCG)
    hash = (hash * 9301 + 49297) % 233280;
    return hash / 233280;
  };
}

function getMarketIcon(marketName: string, customClass: string = "w-full h-full object-cover rounded-inherit"): React.ReactNode {
  const name = marketName.toUpperCase();
  
  if (name.includes("BANGKOK")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative font-serif">
        <div className="absolute inset-0 bg-[#0d1b2a] opacity-90" />
        <div className="relative flex flex-col items-center justify-center scale-[0.85] z-10">
          <div className="relative w-5 h-5 flex items-center justify-center mb-0.5">
            <div className="absolute w-4 h-4 bg-rose-600 rotate-45 border border-amber-400 shadow-sm" />
            <div className="absolute w-4 h-4 bg-rose-600 rotate-90 border border-amber-400 shadow-lg" />
            <div className="absolute w-2.5 h-2.5 bg-gradient-to-tr from-amber-500 to-yellow-300 rounded-full border border-yellow-200 flex items-center justify-center">
              <div className="w-1 h-1 bg-white rounded-full" />
            </div>
          </div>
          <span className="text-[7px] font-black text-amber-550 tracking-wider">BANGKOK</span>
          <span className="text-[4px] text-zinc-300 tracking-widest uppercase -mt-0.5 font-sans font-semibold">POOLS</span>
        </div>
      </div>
    );
  }

  if (name.includes("BRUNEI")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#14213d] opacity-90" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10 -mt-0.5">
          <span className="text-[10px] leading-none mb-[-3px] filter drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">👑</span>
          <div className="w-4 h-4 rounded-full border border-yellow-500 overflow-hidden relative bg-yellow-400 rotate-[-15deg] shadow-md flex items-center justify-center">
            <div className="absolute top-0 left-0 w-full h-[33%] bg-white" />
            <div className="absolute bottom-0 left-0 w-full h-[33%] bg-black" />
          </div>
          <span className="text-[7.5px] font-black font-sans text-amber-400 tracking-wider uppercase mt-0.5 leading-none">BRUNEI</span>
          <span className="text-[4px] text-yellow-300 uppercase font-serif tracking-widest -mt-0.5">pools</span>
        </div>
      </div>
    );
  }

  if (name.includes("BULLSEYE")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#1b1c20] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5.5 h-5.5 rounded-full border border-slate-700 bg-white flex items-center justify-center relative shadow-md">
            <div className="w-full h-full rounded-full bg-[#ef233c] p-[2px] flex items-center justify-center">
              <div className="w-full h-full rounded-full bg-white p-[2px] flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-emerald-500 flex items-center justify-center">
                  <div className="w-1 h-1 rounded-full bg-white" />
                </div>
              </div>
            </div>
            <div className="absolute right-[-1.5px] top-1/2 -translate-y-1/2 w-0 h-0 border-t-[2.5px] border-t-transparent border-b-[2.5px] border-b-transparent border-l-[3.5px] border-l-yellow-400" />
          </div>
          <span className="text-[7.5px] font-black text-[#ef233c] tracking-wide uppercase italic mt-0.5">BULLSEYE</span>
        </div>
      </div>
    );
  }

  if (name.includes("CALIFORNIA")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0d1b2a] opacity-90" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="relative w-5.5 h-5.5 flex items-center justify-center">
            <div className="absolute inset-0 bg-amber-400 rotate-12 rounded-sm" />
            <div className="absolute inset-0 bg-yellow-400 rotate-45 rounded-sm" />
            <div className="absolute inset-0 bg-orange-500 rotate-75 rounded-sm" />
            <div className="absolute w-[80%] h-[80%] bg-gradient-to-br from-yellow-300 to-amber-500 rounded-full flex items-center justify-center shadow-inner">
              <span className="text-sky-500 font-black text-[12px] leading-none select-none drop-shadow-md pb-[1px]">L</span>
            </div>
          </div>
          <span className="text-[7px] font-black text-sky-400 tracking-widest uppercase mt-0.5 leading-none">CALIFORNIA</span>
          <span className="text-[4px] text-amber-400 uppercase tracking-widest leading-none mt-[1px]">lottery</span>
        </div>
      </div>
    );
  }

  if (name.includes("CAROLINA")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0a1128] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5.5 h-5.5 rounded-full overflow-hidden border border-slate-700 relative flex flex-col shadow-inner">
            <div className="w-full h-[55%] bg-amber-400 flex items-center justify-center relative">
              <span className="text-[7px] leading-none text-white absolute top-0.5">⭐</span>
            </div>
            <div className="w-full h-[45%] bg-sky-500 relative">
              <div className="absolute inset-0 bg-gradient-to-t from-teal-500 to-sky-400" />
            </div>
          </div>
          <span className="text-[7px] font-black text-amber-400 uppercase tracking-normal mt-0.5 leading-none">CAROLINA</span>
          <span className="text-[5px] text-sky-450 tracking-widest font-mono uppercase mt-[1px] leading-none">DAY</span>
        </div>
      </div>
    );
  }

  if (name.includes("CHELSEA")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#161a1d] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5.5 h-5.5 rounded-full border border-slate-700 flex items-center justify-center relative shadow-md">
            <div className="w-4 h-4 rounded-full border border-sky-400/40 flex items-center justify-center">
              <div className="w-2.5 h-2.5 rounded-full border border-pink-400/30" />
            </div>
            <span className="absolute w-1.2 h-1.2 bg-red-500 rounded-full border border-white top-[1.5px] left-[1.5px]" />
            <span className="absolute w-1.2 h-1.2 bg-amber-400 rounded-full border border-white bottom-[1.5px] right-[1.5px]" />
          </div>
          <span className="text-[7.5px] font-black text-orange-550 tracking-wide uppercase mt-0.5">CHELSEA</span>
          <span className="text-[4px] text-zinc-355 font-sans tracking-widest uppercase">pools</span>
        </div>
      </div>
    );
  }

  if (name.includes("FLORIDA")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#1e1e24] opacity-90" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5.5 h-5.5 rounded-full bg-gradient-to-tr from-amber-500 via-orange-400 to-yellow-300 flex items-center justify-center relative shadow-md">
            <span className="text-[11px] leading-none z-10 filter drop-shadow-md">🦩</span>
          </div>
          <span className="text-[7px] font-black text-emerald-400 tracking-wider uppercase mt-0.5">FLORIDA</span>
          <span className="text-[4.5px] text-amber-400 font-serif uppercase tracking-widest">LOTTERY</span>
        </div>
      </div>
    );
  }

  if (name.includes("HOKI")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#4a0e17] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.85] z-10">
          <div className="w-5.5 h-5.5 rounded-full border-1.5 border-amber-400 bg-slate-900 shadow-md relative flex items-center justify-center">
            <div className="absolute top-0 w-[1px] h-[2px] bg-amber-400/80" />
            <div className="absolute bottom-0 w-[1px] h-[2px] bg-amber-400/80" />
            <div className="absolute left-0 h-[1px] w-[2px] bg-amber-400/80" />
            <div className="absolute right-0 h-[1px] w-[2px] bg-amber-400/80" />
            <div className="w-[1.2px] h-[12px] bg-gradient-to-b from-rose-500 to-sky-400 rotate-45 transform origin-center" />
          </div>
          <span className="text-[7px] font-black text-amber-400 tracking-wider uppercase mt-0.5">HOKI DRAW</span>
          <span className="text-[4px] text-zinc-100 uppercase tracking-widest -mt-0.5 font-mono">ELITE 5D</span>
        </div>
      </div>
    );
  }

  if (name.includes("HONGKONG") || name.includes("HONG KONG")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#5c0d12] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.85] z-10">
          <div className="w-5 h-5 rounded-full bg-rose-600 border border-amber-400 flex items-center justify-center relative shadow-lg">
            <div className="w-3.5 h-3.5 rounded-full border border-amber-400/60 flex items-center justify-center bg-rose-700">
              <div className="w-1.5 h-1.5 border border-amber-400 flex items-center justify-center rotate-45">
                <div className="w-0.5 h-0.5 bg-amber-300 rounded-full" />
              </div>
            </div>
          </div>
          <span className="text-[7.5px] font-black text-amber-400 tracking-wider uppercase mt-0.5">HONGKONG</span>
          <span className="text-[4px] text-zinc-200 uppercase tracking-widest font-mono">LOTTO</span>
        </div>
      </div>
    );
  }

  if (name.includes("HUAHIN")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0d1f2d] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="relative w-5 h-5 flex items-center justify-center">
            <div className="absolute w-3.5 h-3.5 bg-amber-400 rounded-full left-0 top-0.5 opacity-90 shadow-xs" />
            <div className="absolute bottom-0 right-0 w-4 h-[10px] bg-sky-500 border border-teal-300 rounded-tl-full rounded-br-2xl flex items-center justify-center">
              <span className="text-[5.5px] text-white">🌊</span>
            </div>
          </div>
          <span className="text-[7px] font-black text-teal-400 tracking-wide uppercase mt-0.5">HUAHIN</span>
          <span className="text-[4px] text-amber-400 uppercase tracking-widest mt-[1px]">LOTTERY</span>
        </div>
      </div>
    );
  }

  if (name.includes("KENTUCKY")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0e1726] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5 h-4 relative flex items-center justify-center overflow-visible">
            <span className="text-[11px] filter drop-shadow-md z-10 scale-x-[-1] animate-pulse">🐎</span>
            <div className="absolute right-0 top-1 w-2.5 h-[1.2px] bg-red-500 rounded-full" />
            <div className="absolute right-1 top-2 w-3.5 h-[1.2px] bg-amber-400 rounded-full" />
            <div className="absolute right-1.5 top-3 w-2.5 h-[1.2px] bg-sky-400 rounded-full" />
          </div>
          <span className="text-[7.5px] font-black text-rose-500 tracking-wider uppercase mt-0.5">KENTUCKY</span>
          <span className="text-[4px] text-sky-400 tracking-widest font-mono uppercase">LOTTERY</span>
        </div>
      </div>
    );
  }

  if (name.includes("KING KONG") || name.includes("KINGKONG")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#16161a] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.75] z-10">
          <div className="font-extrabold font-sans leading-none flex flex-col text-yellow-500 uppercase tracking-tight text-[8px] drop-shadow-[0_1px_1px_rgba(0,0,0,0.8)]">
            <span>KING</span>
            <span className="text-amber-400 flex items-center justify-center gap-[0.5px]">
              K<span className="inline-block w-2.5 h-2.5 bg-gradient-to-tr from-yellow-600 via-amber-300 to-yellow-550 rounded-full border border-yellow-200 text-[6px] text-neutral-950 font-black relative flex items-center justify-center pt-[0.5px]">0</span>NG
            </span>
            <span className="text-amber-500 text-[6.5px] tracking-widest font-bold">POOLS</span>
          </div>
        </div>
      </div>
    );
  }

  if (name.includes("MAGNUM")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0d0d0f] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5 h-4.5 bg-neutral-900 skew-x-[-10deg] border border-amber-500 rounded-sm relative flex items-center justify-center shadow-lg">
            <span className="text-amber-400 font-black font-sans text-[11px] italic tracking-wide select-none transform rotate-[-2deg] drop-shadow-[0_1px_1px_rgba(0,0,0,0.5)]">M</span>
          </div>
          <span className="text-[6.5px] font-black text-amber-550 tracking-wider uppercase mt-0.5 leading-none">MAGNUM</span>
          <span className="text-[4px] text-zinc-300 font-mono uppercase leading-none mt-[1px]">4D POOLS</span>
        </div>
      </div>
    );
  }

  if (name.includes("OREGON")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#250902] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5 h-4.5 bg-red-600 border border-red-500/80 rounded-md relative flex items-center justify-center shadow-md">
            <span className="text-[9.5px] leading-none select-none filter drop-shadow-md pb-[0.5px]">🤞</span>
          </div>
          <span className="text-[7.5px] font-black text-neutral-100 tracking-wider uppercase mt-0.5">OREGON</span>
          <span className="text-[4px] text-red-500 tracking-widest font-bold uppercase leading-none mt-[1px]">LOTTERY</span>
        </div>
      </div>
    );
  }

  if (name.includes("PCSO")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-100 text-center select-none overflow-hidden relative border border-slate-300/35">
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="relative w-5 h-5 rounded-full bg-white shadow-xs overflow-hidden flex items-center justify-center border border-slate-200">
            <div className="absolute inset-0" style={{
              background: 'conic-gradient(#ef4444 0deg 60deg, #f59e0b 60deg 120deg, #3b82f6 120deg 240deg, #fff 240deg 360deg)'
            }} />
            <div className="absolute w-[60%] h-[60%] bg-white rounded-full flex items-center justify-center">
              <span className="text-sky-950 font-extrabold text-[7px] tracking-tighter leading-none select-none">PC</span>
            </div>
          </div>
          <span className="text-[8px] font-black text-sky-950 tracking-wider mt-0.5">PCSO</span>
        </div>
      </div>
    );
  }

  if (name.includes("POIPET")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#160002] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.85] z-10">
          <div className="w-4.5 h-4.5 bg-rose-950/80 border border-rose-500/60 rounded-md relative flex items-center justify-center shadow-inner">
            <div className="w-3.5 h-4 bg-gradient-to-tr from-[#9f1239] to-[#be123c] border border-white/60 flex items-center justify-center" style={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}>
              <span className="text-[4.5px] text-white font-serif leading-none font-bold">P</span>
            </div>
          </div>
          <span className="text-[7px] font-black text-rose-500 tracking-wider uppercase mt-0.5">POIPET</span>
          <span className="text-[4px] text-zinc-100 font-sans tracking-widest uppercase mt-[1px]">LOTTERY</span>
        </div>
      </div>
    );
  }

  if (name.includes("SINGAPORE")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0f172a] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.85] z-10">
          <div className="w-5 h-5 rounded-full border border-slate-600 bg-slate-900 flex items-center justify-center relative shadow-md">
            <div className="absolute w-4 h-4 rounded-full border border-slate-800 flex items-center justify-center">
              <div className="w-[1px] h-2.5 bg-gradient-to-b from-rose-500 to-sky-400 rotate-45 transform origin-center" />
            </div>
          </div>
          <span className="text-[7.5px] font-black text-rose-500 tracking-wider uppercase mt-0.5">SINGAPORE</span>
          <span className="text-[4px] text-zinc-400 uppercase font-sans tracking-widest leading-none mt-[1px]">POOLS</span>
        </div>
      </div>
    );
  }

  if (name.includes("SYDNEY")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#000814] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5 h-5 rounded-full border border-white bg-sky-500 flex items-center justify-center relative shadow-md">
            <span className="text-[6.5px] text-white absolute top-0.5 right-0.5 leading-none select-none">✨</span>
            <span className="text-[5px] text-white absolute bottom-0.5 left-1 leading-none select-none">✨</span>
            <span className="text-[4px] text-white absolute bottom-1.5 right-1 leading-none select-none">✨</span>
          </div>
          <span className="text-[7px] font-black text-sky-200 tracking-wider uppercase mt-0.5 leading-none">SYDNEY</span>
          <span className="text-[4px] text-amber-350 font-sans tracking-widest uppercase">LOTTO</span>
        </div>
      </div>
    );
  }

  if (name.includes("TOTO CAMBODIA") || name.includes("CAMBODIA")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#0a1128] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.8] z-10">
          <div className="w-5 h-4.5 rounded-full bg-blue-900 border border-blue-400 flex items-center justify-center shadow-md relative overflow-hidden">
            <span className="text-[9px] filter saturate-150 drop-shadow-md pb-[0.5px]">🏯</span>
          </div>
          <span className="text-[7px] font-black text-neutral-100 tracking-normal mt-0.5 leading-none">TOTO</span>
          <span className="text-[4px] text-rose-450 tracking-widest font-sans uppercase leading-none mt-[1px]">CAMBODIA</span>
        </div>
      </div>
    );
  }

  if (name.includes("MACAU") || name.includes("TOTOMACAU")) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center bg-zinc-950 text-center select-none overflow-hidden relative">
        <div className="absolute inset-0 bg-[#590d22] opacity-95" />
        <div className="relative flex flex-col items-center justify-center scale-[0.85] z-10">
          <div className="w-7.5 h-5 bg-white border border-slate-300 shadow-md relative flex items-center justify-center py-0.5 px-1" style={{ borderRadius: '4px 1px 4px 1px' }}>
            <div className="w-3.5 h-3.5 bg-amber-400 border border-yellow-250 rounded-full flex items-center justify-center relative shadow-xs">
              <div className="w-1.2 h-1.2 bg-rose-600 border border-yellow-200 rounded-2xs" />
              <div className="absolute top-[0.5px] w-[1.5px] h-[1.5px] bg-white rounded-full" />
              <div className="absolute bottom-[0.5px] w-[1.5px] h-[1.5px] bg-white rounded-full" />
            </div>
          </div>
          <span className="text-[5.5px] font-extrabold text-white uppercase tracking-wider mt-[1px]">TOTO MACAU</span>
        </div>
      </div>
    );
  }

  // DEFAULT FLAG FALLBACK
  let flag = "🌐";
  let code = "TL"; // Togel / Togel Lotto
  let gradient = "from-slate-800 to-slate-950";
  let textCol = "text-slate-300";

  if (name.includes("MACAU")) {
    flag = "🇲🇨";
    code = "MC";
    gradient = "from-red-600 via-rose-500 to-indigo-950";
    textCol = "text-white";
  } else if (name.includes("KENTUCKY")) {
    flag = "🇺🇸";
    code = "KY";
    gradient = "from-blue-600 via-blue-700 to-red-600";
    textCol = "text-white";
  } else if (name.includes("FLORIDA")) {
    flag = "🇺🇸";
    code = "FL";
    gradient = "from-rose-500 via-orange-400 to-amber-500";
    textCol = "text-white";
  } else if (name.includes("KING KONG") || name.includes("KINGIKONG") || name.includes("KINGKONG")) {
    flag = "🦍";
    code = "KK";
    gradient = "from-slate-800 to-zinc-950";
    textCol = "text-amber-400";
  } else if (name.includes("HONGKONG") || name.includes("HONG KONG")) {
    flag = "🇭🇰";
    code = "HK";
    gradient = "from-rose-700 via-red-600 to-amber-600";
    textCol = "text-white";
  } else if (name.includes("HUAHIN")) {
    flag = "🇹🇭";
    code = "HH";
    gradient = "from-indigo-600 via-teal-650 to-indigo-850";
    textCol = "text-white";
  } else if (name.includes("PCSO")) {
    flag = "🇵🇭";
    code = "PC";
    gradient = "from-sky-500 to-blue-800";
    textCol = "text-white";
  } else if (name.includes("POIPET")) {
    flag = "🇰🇭";
    code = "PP";
    gradient = "from-amber-600 via-rose-650 to-indigo-950";
    textCol = "text-white";
  } else if (name.includes("BRUNEI")) {
    flag = "🇧🇳";
    code = "BN";
    gradient = "from-yellow-450 via-yellow-500 to-zinc-900";
    textCol = "text-white";
  } else if (name.includes("CHELSEA")) {
    flag = "🇬🇧";
    code = "CF";
    gradient = "from-blue-700 via-sky-600 to-indigo-900";
    textCol = "text-white";
  } else if (name.includes("MAGNUM")) {
    flag = "🇲🇾";
    code = "MG";
    gradient = "from-amber-500 via-red-600 to-slate-900";
    textCol = "text-white";
  } else if (name.includes("SYDNEY")) {
    flag = "🇦🇺";
    code = "SD";
    gradient = "from-indigo-900 via-blue-800 to-indigo-950";
    textCol = "text-white";
  } else if (name.includes("CALIFORNIA")) {
    flag = "🇺🇸";
    code = "CA";
    gradient = "from-orange-500 via-amber-500 to-blue-700";
    textCol = "text-white";
  } else if (name.includes("OREGON")) {
    flag = "🇺🇸";
    code = "OR";
    gradient = "from-amber-500 to-blue-800";
    textCol = "text-white";
  } else if (name.includes("BANGKOK")) {
    flag = "🇹🇭";
    code = "BK";
    gradient = "from-red-600 via-rose-500 to-blue-800";
    textCol = "text-white";
  } else if (name.includes("NEW YORK") || name.includes("NEWYORK")) {
    flag = "🇺🇸";
    code = "NY";
    gradient = "from-slate-800 via-slate-900 to-zinc-950";
    textCol = "text-amber-400";
  } else if (name.includes("CAROLINA")) {
    flag = "🇺🇸";
    code = "NC";
    gradient = "from-indigo-600 to-rose-600";
    textCol = "text-white";
  } else if (name.includes("CAMBODIA")) {
    flag = "🇰🇭";
    code = "CB";
    gradient = "from-blue-700 via-red-600 to-blue-900";
    textCol = "text-white";
  } else if (name.includes("SINGAPORE")) {
    flag = "🇸🇬";
    code = "SG";
    gradient = "from-red-600 via-red-500 to-rose-700";
    textCol = "text-white";
  } else if (name.includes("NEVADA")) {
    flag = "🇺🇸";
    code = "NV";
    gradient = "from-emerald-650 via-teal-700 to-sky-800";
    textCol = "text-white";
  } else if (name.includes("BULLSEYE")) {
    flag = "🎯";
    code = "BE";
    gradient = "from-rose-600 to-amber-550";
    textCol = "text-white";
  } else if (name.includes("MALI") || name.includes("TOTOMALI")) {
    flag = "🇲🇱";
    code = "ML";
    gradient = "from-emerald-600 via-yellow-500 to-red-600";
    textCol = "text-white";
  } else if (name.includes("HOKI")) {
    flag = "🧧";
    code = "HK";
    gradient = "from-red-650 via-orange-500 to-amber-550";
    textCol = "text-white";
  } else {
    const words = name.trim().split(/\s+/);
    if (words.length >= 2) {
      code = (words[0].substring(0, 1) + words[1].substring(0, 1)).toUpperCase();
    } else if (name.length >= 2) {
      code = name.substring(0, 2).toUpperCase();
    }
  }

  return (
    <div className="w-full h-full flex flex-col items-center justify-center text-center bg-gradient-to-br from-slate-900 to-slate-950 relative leading-none select-none overflow-hidden rounded-inherit">
      {/* Absolute gradient shine underlay */}
      <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-85`} />
      
      {/* Content layering */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-[1px]">
        <span className="text-[10px] sm:text-xs md:text-sm drop-shadow-md select-none leading-none pt-0.5">{flag}</span>
        <span className={`text-[7px] sm:text-[8px] md:text-[9.5px] font-black font-sans uppercase tracking-[0.05em] ${textCol} drop-shadow-sm`}>
          {code}
        </span>
      </div>
    </div>
  );
}

const listPasaranRaw = [
  "TOTOMACAU PAGI", "KENTUCKY MIDDAY", "FLORIDA MIDDAY", "HUAHIN 0100", "BANGKOK 0130",
  "NEW YORK MIDDAY", "CAROLINA DAY", "BRUNEI 02", "OREGON03", "OREGON06",
  "CALIFORNIA", "FLORIDA EVENING", "OREGON09", "BANGKOK 0930", "NEW YORK EVENING",
  "KENTUCKY EVENING", "CAROLINA EVENING", "TOTO CAMBODIA", "CHELSEA 11", "OREGON12",
  "POIPET 12", "TOTOMACAU SIANG", "BULLSEYE", "SYDNEY", "BRUNEI 14", "CHELSEA 15",
  "POIPET 15", "TOTOMACAU SORE", "HUAHIN 1630", "SINGAPORE", "TOTOMACAU MALAM 1",
  "CHELSEA 19", "MAGNUM4D", "POIPET 19", "PCSO", "HUAHIN 2100", "CHELSEA 21", "NEVADA",
  "BRUNEI 21", "TOTOMACAU MALAM 2", "POIPET 22", "HONGKONG", "TOTOMACAU MALAM 3",
  "TOTOMALI 2330", "TOTOMALI 1530", "TOTOMALI 2030", "KING KONG POOLS SORE", "KING KONG POOLS MALAM",
  "HOKI DRAW"
];

const listPasaran = listPasaranRaw.map((name, index) => {
  let closed = "22:30 WIB";
  let opened = "23:00 WIB";
  let jadwal = "Senin s/d Minggu";

  // Match the screenshot and common schedules
  if (name === "HOKI DRAW") {
    closed = "RESULT 1 JAM SEKALI";
    opened = "SETIAP JAM";
    jadwal = "Senin s/d Minggu";
  } else if (name === "TOTOMACAU PAGI") {
    closed = "00:00 WIB";
    opened = "00:15 WIB";
  } else if (name === "KENTUCKY MIDDAY") {
    closed = "00:05 WIB";
    opened = "00:20 WIB";
  } else if (name === "FLORIDA MIDDAY") {
    closed = "00:20 WIB";
    opened = "00:30 WIB";
  } else if (name === "HUAHIN 0100") {
    closed = "00:45 WIB";
    opened = "01:00 WIB";
  } else if (name === "BANGKOK 0130") {
    closed = "01:15 WIB";
    opened = "01:30 WIB";
  } else if (name === "NEW YORK MIDDAY") {
    closed = "01:15 WIB";
    opened = "01:25 WIB";
  } else if (name === "CAROLINA DAY") {
    closed = "01:45 WIB";
    opened = "02:00 WIB";
  } else if (name === "BRUNEI 02") {
    closed = "02:30 WIB";
    opened = "02:45 WIB";
  } else if (name === "OREGON03" || name === "OREGON 03") {
    closed = "02:50 WIB";
    opened = "03:00 WIB";
  } else if (name === "OREGON06" || name === "OREGON 06") {
    closed = "05:50 WIB";
    opened = "06:00 WIB";
  } else if (name === "CALIFORNIA") {
    closed = "08:25 WIB";
    opened = "08:30 WIB";
  } else if (name === "FLORIDA EVENING") {
    closed = "08:35 WIB";
    opened = "08:45 WIB";
  } else if (name === "OREGON09" || name === "OREGON 09") {
    closed = "08:50 WIB";
    opened = "09:00 WIB";
  } else if (name === "BANGKOK 0930") {
    closed = "09:15 WIB";
    opened = "09:30 WIB";
  } else if (name === "NEW YORK EVENING") {
    closed = "09:25 WIB";
    opened = "09:35 WIB";
  } else if (name === "KENTUCKY EVENING") {
    closed = "10:15 WIB"; // update close to avoid close >= open wrapping issue
    opened = "10:45 WIB";
  } else if (name === "TOTO CAMBODIA") {
    closed = "10:45 WIB";
    opened = "11:00 WIB";
  } else if (name === "CAROLINA EVENING") {
    closed = "10:17 WIB";
    opened = "10:22 WIB";
  } else if (name === "CHELSEA 11") {
    closed = "11:00 WIB";
    opened = "11:15 WIB";
  } else if (name === "OREGON12" || name === "OREGON 12") {
    closed = "11:50 WIB";
    opened = "12:00 WIB";
  } else if (name === "BULLSEYE") {
    closed = "13:00 WIB";
    opened = "13:15 WIB";
  } else if (name === "POIPET 12") {
    closed = "12:15 WIB";
    opened = "12:30 WIB";
  } else if (name === "TOTOMACAU SIANG") {
    closed = "13:00 WIB";
    opened = "13:15 WIB";
  } else if (name === "SYDNEY") {
    closed = "13:30 WIB";
    opened = "13:50 WIB";
  } else if (name === "BRUNEI 14") {
    closed = "14:30 WIB";
    opened = "14:45 WIB";
  } else if (name === "CHELSEA 15") {
    closed = "15:00 WIB";
    opened = "15:15 WIB";
  } else if (name === "POIPET 15") {
    closed = "15:15 WIB";
    opened = "15:30 WIB";
  } else if (name === "TOTOMACAU SORE") {
    closed = "16:00 WIB";
    opened = "16:15 WIB";
  } else if (name === "HUAHIN 1630") {
    closed = "16:15 WIB";
    opened = "16:30 WIB";
  } else if (name === "SINGAPORE") {
    closed = "17:30 WIB";
    opened = "17:45 WIB";
    jadwal = "Selasa & Jumat TUTUP";
  } else if (name === "TOTOMACAU MALAM 1") {
    closed = "19:00 WIB";
    opened = "19:15 WIB";
  } else if (name === "CHELSEA 19") {
    closed = "19:00 WIB";
    opened = "19:15 WIB";
  } else if (name === "MAGNUM4D" || name === "MAGNUM 4D") {
    closed = "18:10 WIB";
    opened = "18:40 WIB";
    jadwal = "Rabu, Sabtu & Minggu";
  } else if (name === "POIPET 19") {
    closed = "19:30 WIB";
    opened = "19:45 WIB";
  } else if (name === "PCSO") {
    closed = "19:50 WIB";
    opened = "20:10 WIB";
    jadwal = "Minggu TUTUP";
  } else if (name === "HUAHIN 2100") {
    closed = "20:45 WIB";
    opened = "21:00 WIB";
  } else if (name === "CHELSEA 21") {
    closed = "21:00 WIB";
    opened = "21:15 WIB";
  } else if (name === "NEVADA") {
    closed = "21:15 WIB";
    opened = "21:30 WIB";
  } else if (name === "BRUNEI 21") {
    closed = "21:30 WIB";
    opened = "21:45 WIB";
  } else if (name === "TOTOMACAU MALAM 2") {
    closed = "22:00 WIB";
    opened = "22:15 WIB";
  } else if (name === "POIPET 22") {
    closed = "22:30 WIB";
    opened = "22:45 WIB";
  } else if (name === "HONGKONG") {
    closed = "22:45 WIB";
    opened = "23:00 WIB";
  } else if (name === "TOTOMACAU MALAM 3") {
    closed = "23:00 WIB";
    opened = "23:15 WIB";
  } else if (name === "TOTOMALI 2330") {
    closed = "23:15 WIB";
    opened = "23:30 WIB";
  } else if (name === "TOTOMALI 1530") {
    closed = "15:15 WIB";
    opened = "15:30 WIB";
  } else if (name === "TOTOMALI 2030") {
    closed = "20:15 WIB";
    opened = "20:30 WIB";
  } else if (name === "KING KONG POOLS SORE") {
    closed = "17:00 WIB";
    opened = "17:15 WIB";
  } else if (name === "KING KONG POOLS MALAM") {
    closed = "23:30 WIB";
    opened = "23:45 WIB";
  } else {
    // defaults or fuzzy names
    if (name.includes("PAGI")) { closed = "08:30 WIB"; opened = "09:00 WIB"; }
    else if (name.includes("MIDDAY")) { closed = "12:45 WIB"; opened = "13:15 WIB"; }
    else if (name.includes("SIANG")) { closed = "13:00 WIB"; opened = "13:20 WIB"; }
    else if (name.includes("SORE")) { closed = "16:00 WIB"; opened = "16:15 WIB"; }
    else if (name.includes("EVENING")) { closed = "18:00 WIB"; opened = "18:30 WIB"; }
    else if (name.includes("0130")) { closed = "01:15 WIB"; opened = "01:30 WIB"; }
    else if (name.includes("0930")) { closed = "09:15 WIB"; opened = "09:30 WIB"; }
    else if (name.includes("1630")) { closed = "16:15 WIB"; opened = "16:30 WIB"; }
    else if (name.includes("2100")) { closed = "20:45 WIB"; opened = "21:00 WIB"; }
    else if (name.includes("2330")) { closed = "23:15 WIB"; opened = "23:30 WIB"; }
    else if (name.includes("1530")) { closed = "15:15 WIB"; opened = "15:30 WIB"; }
    else if (name.includes("2030")) { closed = "20:15 WIB"; opened = "20:30 WIB"; }
    else if (name.includes("11")) { closed = "10:45 WIB"; opened = "11:00 WIB"; }
    else if (name.includes("12")) { closed = "11:45 WIB"; opened = "12:00 WIB"; }
    else if (name.includes("14")) { closed = "13:45 WIB"; opened = "14:00 WIB"; }
    else if (name.includes("15")) { closed = "14:45 WIB"; opened = "15:00 WIB"; }
    else if (name.includes("19")) { closed = "18:45 WIB"; opened = "19:00 WIB"; }
    else if (name.includes("21")) { closed = "20:45 WIB"; opened = "21:00 WIB"; }
    else if (name.includes("22")) { closed = "21:45 WIB"; opened = "22:00 WIB"; }
    else if (name.includes("02")) { closed = "01:45 WIB"; opened = "02:00 WIB"; }
    else if (name.includes("03")) { closed = "02:45 WIB"; opened = "03:00 WIB"; }
    else if (name.includes("06")) { closed = "05:45 WIB"; opened = "06:00 WIB"; }
    else if (name.includes("09")) { closed = "08:45 WIB"; opened = "09:00 WIB"; }
    else if (name.includes("HONGKONG")) { closed = "22:30 WIB"; opened = "23:00 WIB"; }
    else if (name.includes("SINGAPORE")) { closed = "17:30 WIB"; opened = "17:45 WIB"; jadwal = "Selasa & Jumat TUTUP"; }
    else if (name.includes("SYDNEY")) { closed = "13:30 WIB"; opened = "13:50 WIB"; }
    else if (name.includes("BULLSEYE")) { closed = "12:15 WIB"; opened = "12:45 WIB"; }
    else if (name.includes("PCSO")) { closed = "19:45 WIB"; opened = "20:15 WIB"; jadwal = "Minggu TUTUP"; }
  }

  return {
    id: `mkt-${index}`,
    name,
    closeTime: closed,
    openTime: opened,
    jadwal,
    flagColor: index % 3 === 0 ? 'bg-rose-500' : index % 3 === 1 ? 'bg-indigo-500' : 'bg-emerald-500'
  };
});

// Generate dynamic predictions deterministically from seed string (Market ID + Date + Shuffle Offset)
function generatePredictionData(marketId: string, marketName: string, shuffleMod: number = 0) {
  const todayStr = new Date().toISOString().substring(0, 10);
  const seedString = `${marketId}-${marketName}-${todayStr}${shuffleMod > 0 ? `-shuffle-${shuffleMod}` : ''}`;
  const rand = seededRandom(seedString);

  // Generate 4 primary unique digits
  const allDigits = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
  const selectUnique = (count: number) => {
    const list = [...allDigits];
    const res: number[] = [];
    for (let i = 0; i < count; i++) {
      const idx = Math.floor(rand() * list.length);
      res.push(list.splice(idx, 1)[0]);
    }
    return res;
  };

  const am = selectUnique(4); // Angka Main
  // remaining digits for Angka Ikut
  const remainingDigits = allDigits.filter(d => !am.includes(d));
  const ai = [];
  const listForAi = [...remainingDigits];
  for (let i = 0; i < 3; i++) {
    const idx = Math.floor(rand() * listForAi.length);
    ai.push(listForAi.splice(idx, 1)[0]);
  }

  const cb = [am[0], am[1]]; // Colok Bebas
  const colokMacau = [`${am[0]}${ai[0]}`, `${am[1]}${ai[1]}`]; // Colok Macau
  const colokNaga = [`${am[0]}${am[1]}${ai[0]}`, `${am[2]}${am[3]}${ai[1]}`];

  // As, Kop, Kepala, Ekor
  const asVal = am[0];
  const kopVal = am[1];
  const kepalaVal = ai[0];
  const ekorVal = ai[1];

  // BBFS (6 Digit)
  const bbfs = [...am, ai[0], ai[1]].sort((x, y) => x - y).join('');

  // Top 2D (Combined combinations of AM & AI)
  const top2DLists = [
    `${am[0]}${am[1]}`, `${am[0]}${ai[0]}`, `${am[1]}${ai[0]}`,
    `${am[2]}${ai[1]}`, `${am[3]}${ai[2]}`, `${am[0]}${ai[1]}`
  ];

  const top2DCadangan = [
    `${ai[0]}${ai[1]}`, `${am[1]}${am[2]}`, `${am[2]}${am[3]}`,
    `${ai[1]}${ai[2]}`, `${am[3]}${ai[0]}`, `${am[1]}${ai[2]}`
  ];

  // Top 3D (Triples)
  const top3D = [
    `${am[0]}${am[1]}${ai[0]}`, `${kopVal}${kepalaVal}${ekorVal}`,
    `${am[2]}${am[3]}${ai[1]}`, `${asVal}${kopVal}${ekorVal}`
  ];

  // Top 4D (Quadruples)
  const top4D = [
    `${asVal}${kopVal}${kepalaVal}${ekorVal}`,
    `${am[0]}${am[1]}${ai[0]}${ai[1]}`,
    `${am[2]}${am[3]}${ai[1]}${ai[0]}`
  ];

  // Top 5D (Quintuples) - Only for HOKI DRAW
  const top5D: string[] = [];
  if (marketName.toUpperCase().includes("HOKI")) {
    const listLocal = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let j = 0; j < 3; j++) {
      const fiveDigits: number[] = [];
      const tempDigits = [...listLocal];
      const randLocal = seededRandom(seedString + "-top5d-" + j);
      for (let k = 0; k < 5; k++) {
        const idx = Math.floor(randLocal() * tempDigits.length);
        fiveDigits.push(tempDigits.splice(idx, 1)[0]);
      }
      top5D.push(fiveDigits.sort(() => randLocal() - 0.5).join(''));
    }
  }

  // Selected Shio
  const shioIndex = Math.floor(rand() * shioList.length);
  const shioObj = shioList[shioIndex];

  return {
    am: am.join(' - '),
    ai: ai.join(' - '),
    cb: cb.join(' atau '),
    colokMacau: colokMacau.join(' / '),
    colokNaga: colokNaga.join(' / '),
    as: asVal,
    kop: kopVal,
    kepala: kepalaVal,
    ekor: ekorVal,
    bbfs,
    shio: shioObj,
    top2D: top2DLists,
    top2DCadangan,
    top3D,
    top4D,
    top5D: top5D.length > 0 ? top5D : undefined,
  };
}

// Indonesian date list generator
function getIndonesianDateStr(date: Date) {
  const days = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const months = [
    "Januari", "Februari", "Maret", "April", "Mei", "Juni", 
    "Juli", "Agustus", "September", "Oktober", "November", "Desember"
  ];
  return `${days[date.getDay()]}, ${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
}

// Extract initials for market badge emblem
function getMarketInitials(name: string) {
  const clean = name.replace("TOTO", "").replace("LOTTO", "").replace(/\d+/g, "").trim();
  const words = clean.split(" ");
  if (words.length >= 2) {
    return (words[0][0] + words[1][0]).toUpperCase();
  }
  return clean.substring(0, 2).toUpperCase();
}

// Epic dynamic syair/proverb list
const listSyairOptions = [
  "Hari yang penuh harapan, semoga angka ini membawa kita sukses.",
  "Tarikan spiritual malam ini menghasilkan angka murni jitu siap meledak.",
  "Mimpi indah menuntun pintu rezeki hoki besar, pasang dengan bijak.",
  "Selaraskan batin dengan ramalan sakti, raih jp paus hari ini.",
  "Naga perkasa melintasi laut merah membawa keberuntungan tak terduga.",
  "Pintu gerbang emas terbuka lebar, dewi fortuna datang menyapa pilihan anda.",
  "Tarikan paito dewa jitu membuahkan hasil rujukan paling murni.",
  "Kuncinya adalah ketenangan dan keyakinan hati sejati."
];

function getDeterministicSyair(seedStr: string): string {
  let hash = 0;
  for (let i = 0; i < seedStr.length; i++) {
    hash = seedStr.charCodeAt(i) + ((hash << 5) - hash);
  }
  const index = Math.abs(hash) % listSyairOptions.length;
  return listSyairOptions[index];
}

// Helper to generate a deterministic daily result for the win checker based on market ID and date
function getDeterministicResult(marketId: string, model: string, prizeNum: number = 1, digitsCount: number = 5): string {
  const todayStr = new Date().toISOString().substring(0, 10);
  const seedString = `${marketId}-DRAW-RESULT-P${prizeNum}-${todayStr}`;
  const rand = seededRandom(seedString);
  const digits = [];
  const count = digitsCount;
  for (let i = 0; i < count; i++) {
    digits.push(Math.floor(rand() * 10));
  }
  return digits.join('');
}

// Map each Indonesian Shio name to its corresponding 2D numbers cycle
function getShioNumbers(shioName: string): number[] {
  const name = shioName.toLowerCase();
  let base = 1;
  if (name.includes("tikus")) base = 1;
  else if (name.includes("kerbau")) base = 2;
  else if (name.includes("harimau")) base = 3;
  else if (name.includes("kelinci")) base = 4;
  else if (name.includes("naga")) base = 5;
  else if (name.includes("ular")) base = 6;
  else if (name.includes("kuda")) base = 7;
  else if (name.includes("kambing")) base = 8;
  else if (name.includes("monyet")) base = 9;
  else if (name.includes("ayam")) base = 10;
  else if (name.includes("anjing")) base = 11;
  else if (name.includes("babi")) base = 12;

  const nums: number[] = [];
  for (let val = base; val <= 100; val += 12) {
    nums.push(val === 100 ? 0 : val);
  }
  return nums;
}

// Automatically find Shio name based on its 2D numbers cycle
function findShioNameFor2D(num2D: number): string {
  const listShioNames = [
    "Tikus", "Kerbau", "Harimau", "Kelinci", "Naga", "Ular", 
    "Kuda", "Kambing", "Monyet", "Ayam", "Anjing", "Babi"
  ];
  for (const name of listShioNames) {
    const numbers = getShioNumbers(name);
    if (numbers.includes(num2D)) {
      return name;
    }
  }
  return "Naga";
}

interface BetCheckResult {
  isWin: boolean;
  statusText: string;
  explanation: string;
}

function checkTogelWinSingle(
  betStr: string,
  resultStr: string,
  betType: string,
  betMode: string,
  position2D: string,
  modelName: string,
  colokMatchCount: number,
  dasarKei: string
): BetCheckResult {
  const bet = betStr.trim().replace(/[^0-9a-zA-Z]/g, '');
  const resVal = resultStr.trim().replace(/[^0-9]/g, '');

  if (!bet) {
    return {
      isWin: false,
      statusText: 'BELUM INPUT ❌',
      explanation: 'Harap masukkan nomor / nama shio taruhan Anda pada kolom tebakan.'
    };
  }

  if (!resVal) {
    return {
      isWin: false,
      statusText: 'BELUM INPUT ❌',
      explanation: 'Harap tentukan / masukkan hasil result keluaran pasar terlebih dahulu.'
    };
  }

  const modelLabel = modelName === 'hokidraw' ? 'Hoki Draw 5D' : modelName === 'kingkong' ? 'Kingkong 4D' : modelName === 'totomali' ? 'Toto Mali' : 'Standard Pasaran';

  switch (betType) {
    case '5D': {
      if (resVal.length < 5) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Result pasaran tidak valid. Untuk model 5D, result harus merupakan minimal 5 Digit angka (Contoh: ${resVal.padStart(5, '0')}).`
        };
      }
      const last5 = resVal.slice(-5);
      if (bet.length !== 5) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Angka bet Anda (${bet}) memiliki panjang ${bet.length} digit. Untuk taruhan 5D dibutuhkan tepat 5 digit angka.`
        };
      }

      if (betMode === 'bb') {
        if (bet === last5) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉 (Tepat)',
            explanation: `Luar biasa jackpot! Angka taruhan Anda (${bet}) cocok TEPAT secara lurus dengan hasil result 5D (${last5}). Anda memenangkan kategori BB Tepat 5D!`
          };
        } else {
          const resSorted = last5.split('').sort().join('');
          const betSorted = bet.split('').sort().join('');
          if (resSorted === betSorted) {
            return {
              isWin: true,
              statusText: 'MENANG 🎉 (Terbalik)',
              explanation: `Menang bolak-balik (BB Terbalik)! Hasil result adalah ${last5}, sedangkan taruhan Anda ${bet}. Semua digit taruhan Anda terdaftar penuh secara bolak-balik (permutasi cocok). Anda menang Kategori BB Terbalik 5D!`
            };
          }
          return {
            isWin: false,
            statusText: 'LOSE ❌',
            explanation: `Tebakan Anda (${bet}) belum beruntung. Untuk memenangkan BB 5D, digit tebakan Anda harus memiliki susunan angka yang persis sama dengan result (${last5}) secara bolak-balik.`
          };
        }
      } else {
        if (bet === last5) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉',
            explanation: `Selamat, Jackpot Tembus Lurus! Angka tebakan Anda (${bet}) cocok persis tepat dengan 5 digit result keluaran hari ini (${last5}) pada model ${modelLabel}.`
          };
        }
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `tidak tepat. Angka taruhan Anda (${bet}) tidak sama secara lurus dengan hasil result 5D (${last5}).`
        };
      }
    }

    case '4D': {
      if (resVal.length < 4) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Hasil result pasar terlalu pendek. Untuk menguji taruhan 4D, diperlukan minimal 4 digit result (Contoh: 1234).`
        };
      }
      const last4 = resVal.slice(-4);
      if (bet.length !== 4) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Angka bet Anda (${bet}) memiliki panjang ${bet.length} digit. Untuk taruhan 4D dibutuhkan tepat 4 digit angka.`
        };
      }

      if (betMode === 'bb') {
        if (bet === last4) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉 (Tepat)',
            explanation: `Mantap! Angka result 4D adalah ${last4}, taruhan Anda ${bet} cocok tepat di posisi lurus (Jackpot BB Tepat 4D)!`
          };
        } else {
          const resSorted = last4.split('').sort().join('');
          const betSorted = bet.split('').sort().join('');
          if (resSorted === betSorted) {
            return {
              isWin: true,
              statusText: 'MENANG 🎉 (Terbalik)',
              explanation: `Menang BB Terbalik 4D! Angka result adalah ${last4} sedangkan pasangan Anda adalah ${bet}. Seluruh digit yang Anda pasang cocok secara acak bolak-balik!`
            };
          }
          return {
            isWin: false,
            statusText: 'LOSE ❌',
            explanation: `Belum beruntung. Kombinasi permutasi bolak-balik dari taruhan Anda (${bet}) tidak mengandung digit yang persis sama dengan result 4D (${last4}).`
          };
        }
      } else {
        if (bet === last4) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉',
            explanation: `Jackpot 4D Tembus! Angka taruhan Anda (${bet}) lurus jitu 100% cocok dengan 4 digit belakang result keluaran hari ini (${last4}) pada aturan pasaran ${modelLabel}.`
          };
        }
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan Anda ${bet} tidak tepat dengan result belakang 4D (${last4}).`
        };
      }
    }

    case '3D': {
      if (resVal.length < 3) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Hasil result terlalu pendek. Dibutuhkan minimal 3-digit keluaran.`
        };
      }
      const last3 = resVal.slice(-3);
      if (bet.length !== 3) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Angka bet Anda (${bet}) memiliki panjang ${bet.length} digit. Untuk taruhan 3D dibutuhkan tepat 3 digit angka.`
        };
      }

      if (betMode === 'bb') {
        if (bet === last3) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉 (Tepat)',
            explanation: `Jackpot 3D BB Tepat! Angka result 3D belakang adalah ${last3}, taruhan Anda ${bet} COCOK lurus!`
          };
        } else {
          const resSorted = last3.split('').sort().join('');
          const betSorted = bet.split('').sort().join('');
          if (resSorted === betSorted) {
            return {
              isWin: true,
              statusText: 'MENANG 🎉 (Terbalik)',
              explanation: `Menang BB Terbalik 3D! Result 3D belakang adalah ${last3}, taruhan Anda ${bet}. Semua digit terdaftar lengkap secara bolak-balik.`
            };
          }
          return {
            isWin: false,
            statusText: 'LOSE ❌',
            explanation: `Angka taruhan bolak-balik Anda (${bet}) tidak mengandung digit yang sama dengan result 3D belakang (${last3}).`
          };
        }
      } else {
        if (bet === last3) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉',
            explanation: `Jackpot 3D Tembus! Pasangan Anda (${bet}) cocok tepat secara lurus dengan 3 digit belakang dari hasil result resmi (${last3}).`
          };
        }
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan Anda ${bet} tidak tepat dengan result akhir 3D belakang (${last3}).`
        };
      }
    }

    case '2D': {
      if (resVal.length < 4) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Hasil result pasar minimal harus 4 digit untuk mengidentifikasi letak posisi 2D (Depan/Tengah/Belakang).`
        };
      }
      if (bet.length !== 2) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Angka bet Anda (${bet}) memiliki panjang ${bet.length} digit. Untuk taruhan 2D dibutuhkan tepat 2 digit angka.`
        };
      }

      const last4 = resVal.slice(-4);
      const posDepan = last4.slice(0, 2);  // As, Kop
      const posTengah = last4.slice(1, 3); // Kop, Kepala
      const posBelakang = last4.slice(2, 4); // Kepala, Ekor

      const activePos = position2D === 'depan' ? posDepan : position2D === 'tengah' ? posTengah : posBelakang;
      const posLabel = position2D === 'depan' ? '2D Depan (As Kop)' : position2D === 'tengah' ? '2D Tengah (Kop Kepala)' : '2D Belakang (Kepala Ekor)';

      if (betMode === 'bb') {
        if (bet === activePos) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉 (Tepat)',
            explanation: `Jackpot 2D Tepat! Result di posisi ${posLabel} adalah ${activePos}, taruhan Anda ${bet} lurus jitu!`
          };
        } else {
          const resSorted = activePos.split('').sort().join('');
          const betSorted = bet.split('').sort().join('');
          if (resSorted === betSorted) {
            return {
              isWin: true,
              statusText: 'MENANG 🎉 (Terbalik)',
              explanation: `Menang BB Terbalik 2D! Angka result pada posisi ${posLabel} adalah ${activePos}, taruhan Anda ${bet} terbalik (Angka Bolak Balik cocok).`
            };
          }
          return {
            isWin: false,
            statusText: 'LOSE ❌',
            explanation: `Belum beruntung. Digit pada letak ${posLabel} (${activePos}) tidak cocok bolak-balik dengan pasangan Anda (${bet}).`
          };
        }
      } else {
        if (bet === activePos) {
          return {
            isWin: true,
            statusText: 'MENANG 🎉',
            explanation: `Jackpot 2D Tembus! Angka pasangan Anda (${bet}) cocok dengan hasil keluaran posisi ${posLabel} (${activePos}).`
          };
        }
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan Anda ${bet} tidak cocok dengan hasil keluaran posisi ${posLabel} (${activePos}).`
        };
      }
    }

    case 'colok_bebas':
    case 'colok_angka': {
      if (bet.length !== 1) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan 'Colok Bebas' membutuhkan tepat 1 digit angka tebakan (Contoh: '5').`
        };
      }
      const last4 = resVal.slice(-4);
      const matches = last4.split('').filter(char => char === bet).length;
      if (matches > 0) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Menang Colok Bebas! Digit tebakan Anda (${bet}) muncul sebanyak ${matches} kali pada jajaran result 4D belakang (${last4}). Kemenangan lunas jemu!`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Belum beruntung. Digit tebakan Colok Bebas Anda (${bet}) tidak ada dalam Tepar ya bosku 4 digit result belakang (${last4}).`
      };
    }

    case 'colok_macau':
    case 'colok_bebas_2d': {
      if (bet.length !== 2) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan Colok Macau harus diwakili dengan memasukkan 2 digit angka tebakan (Contoh: '58').`
        };
      }
      const d1 = bet[0];
      const d2 = bet[1];
      const last4 = resVal.slice(-4);
      const rList = last4.split('');
      const countD1 = rList.filter(x => x === d1).length;
      const countD2 = rList.filter(x => x === d2).length;

      if (countD1 > 0 && countD2 > 0) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Menang Colok Macau / Bebas 2D! Kedua tebakan digit Anda (yaitu ${d1} dan ${d2}) keluar pada result 4D belakang (${last4}).`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Belum beruntung. Salah satu atau kedua tebakan digit Macau Anda (${d1} atau ${d2}) tidak tertera pada result 4D belakang (${last4}).`
      };
    }

    case 'colok_bebas_4d': {
      if (bet.length !== 4) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan Colok Macau 4D membutuhkan input 4 digit tebakan.`
        };
      }
      const last5 = resVal.slice(-5);
      const hits = bet.split('').filter(char => last5.includes(char));
      const hitCount = new Set(hits).size;
      
      if (hitCount >= 2) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Menang Colok Bebas 4D! Berhasil mencocokkan sebanyak ${hitCount} digit dari 4 digit tebakan Anda pada result ${last5}.`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Belum beruntung. Dibutuhkan minimal 2 tipe digit tebakan Anda untuk keluar pada result (${last5}), Anda hanya cocok sebanyak ${hitCount} digit.`
      };
    }

    case 'colok_naga': {
      if (bet.length !== 3) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan Colok Naga membutuhkan tepat 3 digit angka tebakan (Contoh: '583').`
        };
      }
      const d1 = bet[0];
      const d2 = bet[1];
      const d3 = bet[2];
      const last4 = resVal.slice(-4);
      const rList = last4.split('');
      const countD1 = rList.filter(x => x === d1).length;
      const countD2 = rList.filter(x => x === d2).length;
      const countD3 = rList.filter(x => x === d3).length;

      if (countD1 > 0 && countD2 > 0 && countD3 > 0) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Menang Naga Tembus! Ketiga digit tebakan naga Anda (yaitu ${d1}, ${d2}, dan ${d3}) semuanya keluar pada result 4D belakang (${last4})!`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Belum beruntung. Angka naga Anda (${d1}, ${d2}, ${d3}) tidak semuanya muncul pada barisan result 4D belakang (${last4}).`
      };
    }

    case 'colok_jitu': {
      if (bet.length !== 1) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Taruhan 'Colok Jitu' membutuhkan tepat 1 digit angka tebakan.`
        };
      }
      if (resVal.length < 4) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Hasil result pasar minimal harus 4 digit untuk mencocokkan Colok Jitu.`
        };
      }
      const last4 = resVal.slice(-4);
      const asVal = last4[0];
      const kopVal = last4[1];
      const kepalaVal = last4[2];
      const ekorVal = last4[3];

      const winPositions = [];
      if (asVal === bet) winPositions.push('As');
      if (kopVal === bet) winPositions.push('Kop');
      if (kepalaVal === bet) winPositions.push('Kepala');
      if (ekorVal === bet) winPositions.push('Ekor');

      if (winPositions.length > 0) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Menang Colok Jitu! Tebakan digit Anda (${bet}) terbukti COCOK TEPAT di posisi *${winPositions.join(' atau ')}* pada result 4D belakang (${last4}).`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Belum beruntung. Digit Colok Jitu Anda (${bet}) tidak berada di letak manapun pada result 4D belakang (${last4}).`
      };
    }

    case 'shio': {
      const last2D = resVal.slice(-2);
      if (last2D.length < 2) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Hasil result terlalu pendek. Dibutuhkan minimal 2-digit belakang.`
        };
      }
      const active2DInt = parseInt(last2D, 10);
      if (isNaN(active2DInt)) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Keluaran 2D belakang harus berupa angka.`
        };
      }

      const userType = betStr.trim().toLowerCase();
      const matchedShio = shioList.find(s => s.name.toLowerCase().includes(userType) || userType.includes(s.name.toLowerCase()));
      if (!matchedShio) {
        return {
          isWin: false,
          statusText: 'LOSE ❌',
          explanation: `Nama Shio '${betStr}' tidak dikenali. Harap masukkan nama Shio yang valid (misal: 'Naga', 'Tikus', 'Kelinci', dll).`
        };
      }

      const shioNums = getShioNumbers(matchedShio.name);
      if (shioNums.includes(active2DInt)) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Tebakan Shio Tembus! Angka 2D belakang dari result adalah ${last2D}, yang masuk dalam siklus ${matchedShio.name} (Angka: ${shioNums.join(', ')}). Sesuai taruhan Shio Anda, tebakan Anda 100% dinyatakan menang!`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Belum beruntung. Angka 2D belakang result adalah ${last2D}, yang berkorespondensi ke Shio lain. Angka siklus untuk ${matchedShio.name} adalah: ${shioNums.join(', ')}.`
      };
    }

    default: {
      if (bet === resVal.slice(-bet.length)) {
        return {
          isWin: true,
          statusText: 'MENANG 🎉',
          explanation: `Tembus Menang! Angka pasangan Anda (${bet}) cocok dengan baris digit akhir dari result (${resVal}).`
        };
      }
      return {
        isWin: false,
        statusText: 'LOSE ❌',
        explanation: `Tebakan Anda (${bet}) belum cocok dengan digit akhir result (${resVal}).`
      };
    }
  }
}

function checkTogelWin(
  betStr: string,
  resultStr: string,
  betType: string,
  betMode: string,
  position2D: string,
  modelName: string,
  colokMatchCount: number,
  dasarKei: string,
  resultStr2?: string,
  resultStr3?: string
): BetCheckResult {
  if ((resultStr2 || resultStr3) && betMode === 'prize123') {
    // Check win on all three prizes if they are provided and state is prize123 mode
    const res1 = checkTogelWinSingle(betStr, resultStr, betType, betMode, position2D, modelName, colokMatchCount, dasarKei);
    const res2 = resultStr2 ? checkTogelWinSingle(betStr, resultStr2, betType, betMode, position2D, modelName, colokMatchCount, dasarKei) : { isWin: false, statusText: 'LOSE ❌', explanation: '' };
    const res3 = resultStr3 ? checkTogelWinSingle(betStr, resultStr3, betType, betMode, position2D, modelName, colokMatchCount, dasarKei) : { isWin: false, statusText: 'LOSE ❌', explanation: '' };

    if (res1.isWin) {
      return {
        isWin: true,
        statusText: `${res1.statusText} (Prize 1)`,
        explanation: `Selamat! Tebakan Anda tembus jackpot pada PRIZE 1! \n\n• PRIZE 1 (${resultStr}): ${res1.explanation}\n• PRIZE 2 (${resultStr2 || '—'}): ${res2.isWin ? 'Cocok!' : 'tidak tepat.'}\n• PRIZE 3 (${resultStr3 || '—'}): ${res3.isWin ? 'Cocok!' : 'tidak tepat.'}`
      };
    }
    if (res2.isWin) {
      return {
        isWin: true,
        statusText: `${res2.statusText} (Prize 2)`,
        explanation: `Selamat! Tebakan Anda tembus jackpot pada PRIZE 2! \n\n• PRIZE 1 (${resultStr}): tidak tepat.\n• PRIZE 2 (${resultStr2}): ${res2.explanation}\n• PRIZE 3 (${resultStr3 || '—'}): ${res3.isWin ? 'Cocok!' : 'tidak tepat.'}`
      };
    }
    if (res3.isWin) {
      return {
        isWin: true,
        statusText: `${res3.statusText} (Prize 3)`,
        explanation: `Selamat! Tebakan Anda tembus jackpot pada PRIZE 3! \n\n• PRIZE 1 (${resultStr}): tidak tepat.\n• PRIZE 2 (${resultStr2 || '—'}): tidak tepat.\n• PRIZE 3 (${resultStr3}): ${res3.explanation}`
      };
    }

    // Default to LOSE if none of them is a win
    return {
      isWin: false,
      statusText: 'LOSE ❌',
      explanation: `Tebakan Anda (${betStr}) belum beruntung pada ketiga Prize hari ini.\n\n• PRIZE 1 (${resultStr}): ${res1.explanation}\n• PRIZE 2 (${resultStr2 || '—'}): ${res2.explanation || 'Belum cocok.'}\n• PRIZE 3 (${resultStr3 || '—'}): ${res3.explanation || 'Belum cocok.'}`
    };
  }

  // Otherwise, default to check win on resultStr
  return checkTogelWinSingle(betStr, resultStr, betType, betMode, position2D, modelName, colokMatchCount, dasarKei);
}

export default function PrediksiTogel() {
  const [bgImage, setBgImage] = useState<string>(() => {
    const saved = localStorage.getItem('selectedBackground');
    if (saved && saved.startsWith('data:image')) return saved;
    return '';
  });
  const [isBgSaved, setIsBgSaved] = useState(false);
  const [bgBrightness, setBgBrightness] = useState<number>(() => {
    const saved = localStorage.getItem('customBgBrightness');
    return saved ? parseInt(saved) : 90;
  });
  const [activeSubTab, setActiveSubTab] = useState<'pilih' | 'prediksi' | 'hadiah' | 'checker' | 'jadwal'>('pilih'); // Default to 'pilih' to show PILIH PASARAN immediately when loaded
  const [selectedMarketId, setSelectedMarketId] = useState<string | null>("mkt-4"); // Pre-select Bangkok 0130
  const [shuffleOffsets, setShuffleOffsets] = useState<Record<string, number>>({});
  const [isPredictionsLoading, setIsPredictionsLoading] = useState(false);

  // Helper inside component to get a distinct slug-based default link for each market
  const getDefaultMarketLink = (marketName: string): string => {
    const slug = marketName.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    return `https://bobtogelonline.com/${slug}`;
  };

  // Jadwal Result states & custom website URL state
  const [jadwalSearch, setJadwalSearch] = useState('');
  
  // Backwards compatibility fallback global link
  const [customWebLink, setCustomWebLink] = useState<string>(() => {
    return localStorage.getItem('customBobWebLink') || 'https://bobtogelonline.com';
  });

  // Unique link mappings per market, default to empty and fall back to getDefaultMarketLink
  const [marketWebLinks, setMarketWebLinks] = useState<Record<string, string>>(() => {
    const saved = localStorage.getItem('customMarketWebLinks');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Gagal membaca market links:", e);
      }
    }
    return {};
  });

  const getMarketLink = (marketId: string, marketName: string): string => {
    if (marketWebLinks[marketId]) {
      return marketWebLinks[marketId];
    }
    // Check if there is a global custom link override to use as a general fallback instead of default brand url
    const legacyCustom = localStorage.getItem('customBobWebLink');
    if (legacyCustom && legacyCustom !== 'https://bobtogelonline.com') {
      return legacyCustom;
    }
    return getDefaultMarketLink(marketName);
  };

  const [inputWebLink, setInputWebLink] = useState<string>('https://bobtogelonline.com');
  const [editingMarketIdForLink, setEditingMarketIdForLink] = useState<string | null>(null);

  const [wibTick, setWibTick] = useState<{ hours: number, minutes: number, seconds: number }>(() => {
    const d = new Date();
    const wib = new Date(d.getTime() + (7 * 60 * 60 * 1000));
    return {
      hours: wib.getUTCHours(),
      minutes: wib.getUTCMinutes(),
      seconds: wib.getUTCSeconds()
    };
  });

  // Load custom link from GAS Properties on mount if available
  useEffect(() => {
    const gscript = (window as any).google?.script;
    if (gscript && gscript.run) {
      gscript.run
        .withSuccessHandler((link: string) => {
          if (link) {
            setCustomWebLink(link);
            localStorage.setItem('customBobWebLink', link);
          }
        })
        .getCustomWebLink();

      if (gscript.run.getCustomMarketWebLinks) {
        gscript.run
          .withSuccessHandler((jsonStr: string) => {
            if (jsonStr) {
              try {
                const parsed = JSON.parse(jsonStr);
                if (parsed && typeof parsed === 'object') {
                  setMarketWebLinks(parsed);
                  localStorage.setItem('customMarketWebLinks', jsonStr);
                }
              } catch (e) {
                console.error("Gagal mematangkan custom market links:", e);
              }
            }
          })
          .getCustomMarketWebLinks();
      }

      if (gscript.run.getCustomBackground) {
        gscript.run
          .withSuccessHandler((bg: string) => {
            if (bg) {
              setBgImage(bg);
              localStorage.setItem('selectedBackground', bg);
            }
          })
          .getCustomBackground();
      }
    }
  }, []);

  const handleSaveWebLinkForMarket = (marketId: string, url: string) => {
    const updated = {
      ...marketWebLinks,
      [marketId]: url
    };
    setMarketWebLinks(updated);
    localStorage.setItem('customMarketWebLinks', JSON.stringify(updated));

    const gscript = (window as any).google?.script;
    if (gscript && gscript.run && gscript.run.saveCustomMarketWebLinks) {
      gscript.run
        .withSuccessHandler(() => {
          console.log("Market links disimpan ke Cloud properties.");
        })
        .saveCustomMarketWebLinks(JSON.stringify(updated));
    }
  };

  const handleResetWebLinkForMarket = (marketId: string, marketName: string) => {
    const updated = { ...marketWebLinks };
    delete updated[marketId];
    setMarketWebLinks(updated);
    localStorage.setItem('customMarketWebLinks', JSON.stringify(updated));
    setInputWebLink(getDefaultMarketLink(marketName));

    const gscript = (window as any).google?.script;
    if (gscript && gscript.run && gscript.run.saveCustomMarketWebLinks) {
      gscript.run.saveCustomMarketWebLinks(JSON.stringify(updated));
    }
  };

  const handleSaveWebLink = () => {
    // Backwards compatibility: saves as customWebLink
    localStorage.setItem('customBobWebLink', inputWebLink);
    setCustomWebLink(inputWebLink);

    const gscript = (window as any).google?.script;
    if (gscript && gscript.run) {
      gscript.run
        .withSuccessHandler(() => {
          console.log("Global link disimpan ke Google cloud properties.");
        })
        .saveCustomWebLink(inputWebLink);
    }
  };

  const handleResetWebLink = () => {
    // Backwards compatibility: resets customWebLink
    const defaultLink = 'https://bobtogelonline.com';
    localStorage.setItem('customBobWebLink', defaultLink);
    setCustomWebLink(defaultLink);
    setInputWebLink(defaultLink);

    const gscript = (window as any).google?.script;
    if (gscript && gscript.run) {
      gscript.run.saveCustomWebLink(defaultLink);
    }
  };

  const handleShufflePrediction = (marketId: string) => {
    setIsPredictionsLoading(true);
    setShuffleOffsets(prev => ({
      ...prev,
      [marketId]: (prev[marketId] || 0) + 1
    }));
    setTimeout(() => {
      setIsPredictionsLoading(false);
    }, 450);
  };
  const [timeLeft, setTimeLeft] = useState('');
  const [isDropdownCustomOpen, setIsDropdownCustomOpen] = useState(false);
  const [dropdownSearch, setDropdownSearch] = useState('');

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
      const diffMs = midnight.getTime() - now.getTime();
      
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diffMs % (1000 * 60)) / 1000);
      
      setTimeLeft(
        `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
      );

      const wib = new Date(now.getTime() + (7 * 60 * 60 * 1000));
      setWibTick({
        hours: wib.getUTCHours(),
        minutes: wib.getUTCMinutes(),
        seconds: wib.getUTCSeconds()
      });
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 1000);
    return () => clearInterval(interval);
  }, []);

  // Search filter for 49 pasaran list
  const [marketSearch, setMarketSearch] = useState('');
  
  // Custom states for interactive tools in the current focused tab
  const [bbfsInput, setBbfsInput] = useState('');
  const [bbfsResult, setBbfsResult] = useState<{ "4d": string[], "3d": string[], "2d": string[] } | null>(null);
  
  // Dream Interpreter (Tafsir Mimpi) states
  const [dreamQuery, setDreamQuery] = useState('');
  const [dreamResult, setDreamResult] = useState<any | null>(null);
  const [dreamLoading, setDreamLoading] = useState(false);
  const [dictSearch, setDictSearch] = useState('');

  // General clipboard state
  const [copiedText, setCopiedText] = useState<string | null>(null);

  // Hadiah Togel states
  const [hadiahBetType, setHadiahBetType] = useState<string>('4D');
  const [hadiahBetMode, setHadiahBetMode] = useState<string>('full');
  const [hadiahBetAmount, setHadiahBetAmount] = useState<number>(1000);
  const [hadiahColokMatchCount, setHadiahColokMatchCount] = useState<number>(1);
  const [hadiahMarketModel, setHadiahMarketModel] = useState<string>('semua');
  const [hadiahPrizeCategory, setHadiahPrizeCategory] = useState<string>('prize1');
  const [hadiahDasarKeiType, setHadiahDasarKeiType] = useState<string>('besar');
  const [hadiah2DPosition, setHadiah2DPosition] = useState<string>('belakang');
  const [hadiahMarketDropdownOpen, setHadiahMarketDropdownOpen] = useState<boolean>(false);
  const [hadiahMarketSearch, setHadiahMarketSearch] = useState<string>('');

  // Win Checker states
  const [hadiahBetNumbers, setHadiahBetNumbers] = useState<string>('');
  const [hadiahDrawResult, setHadiahDrawResult] = useState<string>('');
  const [hadiahDrawResult2, setHadiahDrawResult2] = useState<string>('');
  const [hadiahDrawResult3, setHadiahDrawResult3] = useState<string>('');
  const [hadiahResultDigits, setHadiahResultDigits] = useState<number>(5);
  const [hadiahCheckerTab, setHadiahCheckerTab] = useState<string>('all');
  const [hadiahCheckerMode, setHadiahCheckerMode] = useState<string>('diskon');

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(label);
    setTimeout(() => setCopiedText(null), 1500);
  };

  const formatRupiah = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(value);
  };

  const calculatePayout = () => {
    const amt = hadiahBetAmount || 0;
    let discPercent = 0;
    let multiplier = 0;
    let prizeName = "Hadiah Utama";
    let bbTepatMul = 0;
    let bbTerbalikMul = 0;
    let keiPercent = 0; // Negative kei means player pays more, positive means discount
    
    if (hadiahMarketModel === 'hokidraw') {
      // Hoki Draw 5D market rules
      switch (hadiahBetType) {
        case '5D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 88000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 38;
            multiplier = 50000;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 50000;
            bbTerbalikMul = 350;
          }
          break;
        case '4D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 10000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 20;
            multiplier = 7000;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 5000;
            bbTerbalikMul = 180;
          }
          break;
        case '3D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 1000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 20;
            multiplier = 750;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 500;
            bbTerbalikMul = 75;
          }
          break;
        case '2D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 100;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 20;
            multiplier = 75;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 80;
            bbTerbalikMul = 15;
          }
          break;
        case 'colok_bebas': // "Colok Angka / Bebas" in 5D
          discPercent = 0;
          multiplier = 0.9;
          prizeName = "Hadiah Colok Bebas";
          break;
        case 'colok_angka': // Colok Angka: x0.9
          discPercent = 0;
          multiplier = 0.9;
          prizeName = "Hadiah Colok Angka";
          break;
        case 'colok_bebas_2d': // Colok Bebas 2D in 5D: x4 / x6 / x20 / x200
          discPercent = 0;
          multiplier = hadiahColokMatchCount === 4 ? 200 : hadiahColokMatchCount === 3 ? 20 : hadiahColokMatchCount === 2 ? 6 : 4;
          prizeName = `Colok Bebas 2D`;
          break;
        case 'colok_bebas_4d': // Colok Bebas 4D in 5D: x50 / x200
          discPercent = 0;
          multiplier = hadiahColokMatchCount === 2 ? 200 : 50;
          prizeName = `Colok Bebas 4D`;
          break;
        case 'colok_naga': // Colok Naga in 5D: x12 / x30 / x125
          discPercent = 0;
          multiplier = hadiahColokMatchCount === 3 ? 125 : hadiahColokMatchCount === 2 ? 30 : 12;
          prizeName = `Colok Naga`;
          break;
        case 'colok_jitu':
          discPercent = 0;
          multiplier = 8;
          prizeName = "Hadiah Colok Jitu";
          break;
        case 'shio':
          discPercent = 0;
          multiplier = 9.5;
          prizeName = "Hadiah Tebak Shio";
          break;
        case 'kombinasi_5d': // 2 Kombinasi: x2.7
          discPercent = 0;
          multiplier = 2.7;
          prizeName = "Hadiah 2 Kombinasi";
          break;
        default:
          break;
      }
    } else if (hadiahMarketModel === 'kingkong') {
      // Kingkong 4D market rules
      switch (hadiahBetType) {
        case '4D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 10000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 33;
            multiplier = 6000;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 4000;
            bbTerbalikMul = 200;
          }
          break;
        case '3D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 1000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 24;
            multiplier = 700;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 400;
            bbTerbalikMul = 100;
          }
          break;
        case '2D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 100;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 15;
            multiplier = 80;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 70;
            bbTerbalikMul = 20;
          }
          break;
        default:
          applyStandardRules();
          break;
      }
    } else if (hadiahMarketModel === 'totomali') {
      // Toto Mali market rules
      switch (hadiahBetType) {
        case '4D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 10000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 66.5;
            multiplier = 3000;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 4000;
            bbTerbalikMul = 200;
          } else if (hadiahBetMode === 'prize123') {
            discPercent = 0;
            if (hadiahPrizeCategory === 'prize1') multiplier = 6500;
            else if (hadiahPrizeCategory === 'prize2') multiplier = 2100;
            else if (hadiahPrizeCategory === 'prize3') multiplier = 1100;
          }
          break;
        case '3D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 1000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 59.5;
            multiplier = 400;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 400;
            bbTerbalikMul = 100;
          } else if (hadiahBetMode === 'prize123') {
            discPercent = 0;
            if (hadiahPrizeCategory === 'prize1') multiplier = 650;
            else if (hadiahPrizeCategory === 'prize2') multiplier = 210;
            else if (hadiahPrizeCategory === 'prize3') multiplier = 110;
          }
          break;
        case '2D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 100;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 29.5;
            if (hadiah2DPosition === 'depan' || hadiah2DPosition === 'tengah') {
              multiplier = 65;
            } else {
              multiplier = 70;
            }
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 70;
            bbTerbalikMul = 20;
          } else if (hadiahBetMode === 'prize123') {
            discPercent = 0;
            if (hadiahPrizeCategory === 'prize1') multiplier = 70;
            else if (hadiahPrizeCategory === 'prize2') multiplier = 20;
            else if (hadiahPrizeCategory === 'prize3') multiplier = 8;
          }
          break;
        default:
          applyStandardRules();
          break;
      }
    } else {
      // Semua Pasaran (Standard rules)
      applyStandardRules();
    }

    function applyStandardRules() {
      switch (hadiahBetType) {
        case '5D':
          if (hadiahBetMode === 'full') multiplier = 88000;
          else if (hadiahBetMode === 'diskon') { discPercent = 38; multiplier = 50000; }
          else if (hadiahBetMode === 'bb') { bbTepatMul = 50000; bbTerbalikMul = 350; }
          break;
        case '4D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 10000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 66.5;
            multiplier = 3000;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 4000;
            bbTerbalikMul = 200;
          } else if (hadiahBetMode === 'prize123') {
            discPercent = 0;
            if (hadiahPrizeCategory === 'prize1') multiplier = 6500;
            else if (hadiahPrizeCategory === 'prize2') multiplier = 2100;
            else if (hadiahPrizeCategory === 'prize3') multiplier = 1100;
          }
          break;
        case '3D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 1000;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 59.5;
            multiplier = 400;
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 400;
            bbTerbalikMul = 100;
          } else if (hadiahBetMode === 'prize123') {
            discPercent = 0;
            if (hadiahPrizeCategory === 'prize1') multiplier = 650;
            else if (hadiahPrizeCategory === 'prize2') multiplier = 210;
            else if (hadiahPrizeCategory === 'prize3') multiplier = 110;
          }
          break;
        case '2D':
          if (hadiahBetMode === 'full') {
            discPercent = 0;
            multiplier = 100;
          } else if (hadiahBetMode === 'diskon') {
            discPercent = 29.5;
            if (hadiah2DPosition === 'depan' || hadiah2DPosition === 'tengah') {
              multiplier = 65;
            } else {
              multiplier = 70;
            }
          } else if (hadiahBetMode === 'bb') {
            discPercent = 0;
            bbTepatMul = 70;
            bbTerbalikMul = 20;
          } else if (hadiahBetMode === 'prize123') {
            discPercent = 0;
            if (hadiahPrizeCategory === 'prize1') multiplier = 70;
            else if (hadiahPrizeCategory === 'prize2') multiplier = 20;
            else if (hadiahPrizeCategory === 'prize3') multiplier = 8;
          }
          break;
        case 'colok_bebas':
          discPercent = 6;
          multiplier = 1.5 * hadiahColokMatchCount;
          prizeName = `Colok Bebas`;
          break;
        case 'colok_macau':
          discPercent = 10;
          multiplier = hadiahColokMatchCount === 4 ? 18 : hadiahColokMatchCount === 3 ? 11 : 7;
          prizeName = `Colok Macau`;
          break;
        case 'colok_naga':
          discPercent = 10;
          multiplier = hadiahColokMatchCount === 4 ? 35 : 23;
          prizeName = `Colok Naga`;
          break;
        case 'colok_jitu':
          discPercent = 6;
          multiplier = 8;
          prizeName = "Colok Jitu";
          break;
        case 'shio':
          discPercent = 5;
          multiplier = 9.5;
          prizeName = "Tebak Shio";
          break;
        case 'kombinasi':
          discPercent = 8;
          multiplier = 2.6;
          prizeName = "Kombinasi";
          break;
        case 'tengah_tepi':
          discPercent = 2;
          keiPercent = -3;
          multiplier = 1;
          prizeName = "Tengah Tepi";
          break;
        case 'dasar':
          discPercent = 2;
          if (hadiahDasarKeiType === 'besar' || hadiahDasarKeiType === 'ganjil') {
            keiPercent = -25;
          } else {
            keiPercent = 10;
          }
          multiplier = 1;
          prizeName = `Dasar (${hadiahDasarKeiType.toUpperCase()})`;
          break;
        case '50_50':
          discPercent = 2;
          keiPercent = -3;
          multiplier = 1;
          prizeName = "Game 50-50";
          break;
        case 'silang_homo':
          discPercent = 2;
          keiPercent = -3;
          multiplier = 1;
          prizeName = "Silang Homo";
          break;
        case 'kembang_kempis':
          discPercent = 2;
          keiPercent = -3;
          multiplier = 1;
          prizeName = "Kembang Kempis";
          break;
      }
    }

    let netBetPayPercent = 100 - discPercent;
    if (keiPercent !== 0) {
      netBetPayPercent = netBetPayPercent - keiPercent;
    }
    const payAmt = amt * (netBetPayPercent / 100);
    const mainPrize = amt * multiplier;
    const bbTepatPrize = amt * bbTepatMul;
    const bbTerbalikPrize = amt * bbTerbalikMul;

    return {
      payAmt,
      discPercent,
      keiPercent,
      multiplier,
      mainPrize,
      bbTepatPrize,
      bbTerbalikPrize,
      prizeName,
      originalAmt: amt,
      netBetPayPercent
    };
  };

  // Open a market (set selected market) with loading effect
  const handleOpenMarket = (marketId: string) => {
    setIsPredictionsLoading(true);
    setSelectedMarketId(marketId);
    
    // Reset specific tool states on switching
    setBbfsInput('');
    setBbfsResult(null);
    setDreamQuery('');
    setDreamResult(null);

    setTimeout(() => {
      setIsPredictionsLoading(false);
      setActiveSubTab('prediksi');
    }, 750);
  };

  // Run Local BBFS combination generator
  const handleGenerateBBFS = () => {
    const digits = [...bbfsInput.trim().replace(/[^0-9]/g, '')];
    if (digits.length < 3) {
      alert("Masukkan minimal 3 digit angka!");
      return;
    }

    // Generate unique permutations
    const d2: string[] = [];
    const d3: string[] = [];
    const d4: string[] = [];

    // Simple combination generator
    for (let i = 0; i < digits.length; i++) {
      for (let j = 0; j < digits.length; j++) {
        if (i !== j) {
          const v2 = `${digits[i]}${digits[j]}`;
          if (!d2.includes(v2)) d2.push(v2);

          for (let k = 0; k < digits.length; k++) {
            if (i !== k && j !== k) {
              const v3 = `${digits[i]}${digits[j]}${digits[k]}`;
              if (!d3.includes(v3)) d3.push(v3);

              for (let l = 0; l < digits.length; l++) {
                if (i !== l && j !== l && k !== l) {
                  const v4 = `${digits[i]}${digits[j]}${digits[k]}${digits[l]}`;
                  if (!d4.includes(v4)) d4.push(v4);
                }
              }
            }
          }
        }
      }
    }

    // Pick top 15 each to prevent rendering overflow
    setBbfsResult({
      "4d": d4.slice(0, 15),
      "3d": d3.slice(0, 15),
      "2d": d2.slice(0, 15)
    });
  };

  // Run AI Dream Interpreter (Tafsir Mimpi AI) using Express endpoint & Gemini, or Google Apps Script bridge if in GAS context
  const handleTafsirDreamAI = async (marketName: string) => {
    if (!dreamQuery.trim()) return;

    setDreamLoading(true);
    setDreamResult(null);

    const gscript = (window as any).google?.script;

    try {
      let data: any;

      if (gscript && gscript.run) {
        // Run natively in Google Apps Script!
        data = await new Promise((resolve, reject) => {
          gscript.run
            .withSuccessHandler((res: any) => {
              if (res && (res.error || res.isConfigError)) {
                reject(new Error(res.message || res.error));
              } else {
                resolve(res);
              }
            })
            .withFailureHandler((err: any) => {
              reject(err);
            })
            .getGeminiTafsir(dreamQuery, marketName);
        });
      } else {
        // Run standard REST API call when running locally or on Cloud Run
        const response = await fetch("/api/gemini/tafsir", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ dream: dreamQuery, pasaran: marketName }),
        });

        if (!response.ok) {
          throw new Error("Gagal mengambil data dari server");
        }

        data = await response.json();
      }

      setDreamResult({
        source: 'ai',
        ...data
      });
    } catch (err: any) {
      console.error(err);
      
      // Check for config/API key error in GAS environment
      if (err.message && (err.message.includes("GEMINI_API_KEY") || err.message.includes("Konfigurasi"))) {
        setDreamResult({
          source: 'error',
          meaning: "Error Konfigurasi Google Apps Script!",
          luckySymbol: "Project Settings (Script Properties)",
          shio: "Atur API Key",
          numbers: { "2d": ["00", "00", "00"], "3d": ["000", "000"], "4d": ["0000"] },
          errorMsg: err.message
        });
        return;
      }

      // Fallback to local dictionary if offline or server fails
      const fallback = localDreamDict.find(item => 
        dreamQuery.toLowerCase().split(' ').some(word => item.keywords.includes(word))
      );

      if (fallback) {
        setDreamResult({
          source: 'local_fallback',
          meaning: `Tafsir mimpi untuk "${dreamQuery}". Sesuai primbon nusantara, mimpi ini memancarkan aura kemenangan besar.`,
          shio: fallback.shio,
          luckySymbol: fallback.desc,
          numbers: fallback.numbers
        });
      } else {
        // Random structured fallback
        const randShio = shioList[Math.floor(Math.random() * shioList.length)];
        const generatedNumbers = {
          "2d": ["14", "56", "79"],
          "3d": ["314", "856"],
          "4d": ["9314"]
        };
        setDreamResult({
          source: 'local_random',
          meaning: `Tafsir mimpi bagi "${dreamQuery}". Mimpi ini melambangkan keberuntungan tak terduga dalam waktu dekat. Prediksi angka dirakit mandiri oleh algoritma lokal jitu.`,
          shio: randShio.name.replace("Shio ", ""),
          luckySymbol: "Pintu Rezeki",
          numbers: generatedNumbers
        });
      }
    } finally {
      setDreamLoading(false);
    }
  };

  // Filter pasaran list for search selector
  const filteredMarkets = listPasaran.filter(m => 
    m.name.toLowerCase().includes(marketSearch.toLowerCase())
  );

  // Filter Indonesian Dream Book (Buku Mimpi) entries
  const filteredDict = localDreamDict.filter(item =>
    item.keywords.toLowerCase().includes(dictSearch.toLowerCase()) ||
    item.desc.toLowerCase().includes(dictSearch.toLowerCase())
  );

  const activeMarket = listPasaran.find(t => t.id === selectedMarketId);
  const currentShuffle = activeMarket ? (shuffleOffsets[activeMarket.id] || 0) : 0;
  const activePreds = activeMarket ? generatePredictionData(activeMarket.id, activeMarket.name, currentShuffle) : null;

  // Automatically sync calculator market model when user switches active pool
  useEffect(() => {
    if (activeMarket) {
      const name = activeMarket.name.toUpperCase();
      let model = 'semua';
      if (name.includes('KING KONG') || name.includes('KINGKONG')) {
        model = 'kingkong';
      } else if (name.includes('MALI') || name.includes('TOTOMALI')) {
        model = 'totomali';
      } else if (name.includes('HOKI')) {
        model = 'hokidraw';
      }
      setHadiahMarketModel(model);

      // Adjust defaults to prevent incompatibilities
      let defaultType = '4D';
      if (model === 'hokidraw') {
        defaultType = '5D';
        setHadiahBetType('5D');
        setHadiahBetMode('full');
      } else {
        setHadiahBetType('4D');
        setHadiahBetMode('full');
      }

      // Clear results initially based on user request to remove automatic loading
      setHadiahDrawResult('');
      setHadiahDrawResult2('');
      setHadiahDrawResult3('');

      // Clear/start target bet numbers empty based on user request
      setHadiahBetNumbers('');
    }
  }, [selectedMarketId, hadiahResultDigits]);

  // No longer dynamically clearing result inputs to allow users to type them before entering bet numbers


  return (
    <div id="prediksi-togel-canvas" className="bg-slate-950 text-slate-100 p-4 sm:p-8 relative overflow-hidden flex flex-col gap-6 w-full min-h-screen">
      {/* Background Graphic Accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-60 h-60 bg-yellow-500/5 rounded-full blur-3xl pointer-events-none" />

      {/* Background Image Layer */}
      {bgImage && (
        <div 
          className="absolute inset-0 pointer-events-none transition-all duration-300 z-0 overflow-hidden" 
          style={{ 
            opacity: 0.65,
            filter: `brightness(${bgBrightness}%)`
          }}
        >
          <motion.img 
            src={bgImage} 
            alt="Foto Latar Belakang" 
            className="w-full h-full object-cover origin-center" 
            referrerPolicy="no-referrer"
            key={bgImage}
            animate={{
              scale: [1.05, 1.15, 1.08, 1.18, 1.05],
              x: [-12, 12, -8, 8, -12],
              y: [-6, 6, -10, 8, -6],
              rotate: [0, 0.5, -0.5, 0.3, 0]
            }}
            transition={{
              duration: 45,
              ease: "easeInOut",
              repeat: Infinity,
              repeatType: "mirror"
            }}
          />
          <div className="absolute inset-0 bg-slate-950/40" />
        </div>
      )}

      {/* Header Panel */}
      <div className="flex flex-col xl:flex-row items-start xl:items-center justify-between gap-4 border-b border-slate-800 pb-5 z-10">
        <div className="space-y-1.5">
          <h2 className="text-2xl md:text-3xl font-black tracking-widest bg-gradient-to-r from-blue-400 via-indigo-200 to-purple-400 bg-clip-text text-transparent font-display uppercase drop-shadow-[0_4px_12px_rgba(124,58,237,0.25)]">
            TOGEL VERSION BOB
          </h2>
        </div>

        {/* Latar Belakang Controls Widget */}
        <div className="flex flex-col lg:flex-row flex-wrap items-start lg:items-center gap-4 bg-slate-900/90 backdrop-blur-md border border-slate-800/80 rounded-2xl p-4 transition-all text-xs text-slate-300 shadow-2xl w-full xl:w-auto z-10">
          <div className="flex items-center gap-2 border-b lg:border-b-0 lg:border-r border-slate-800 pb-2 lg:pb-0 lg:pr-4 shrink-0">
            <Sparkles className="w-4 h-4 text-yellow-400 shrink-0 animate-pulse" />
            <span className="font-bold text-slate-200 text-[11px] uppercase tracking-wider">Latar Belakang</span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5 w-full sm:w-auto">
            {/* OPSI UNGGAH FOTO KUSTOM */}
            <label className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-dashed font-black text-[11px] uppercase tracking-wider cursor-pointer transition-all ${
              bgImage
                ? 'bg-slate-950/40 border-slate-700 text-slate-300 hover:text-white hover:border-slate-500'
                : 'bg-indigo-950/20 border-indigo-500 text-indigo-400 hover:text-white hover:border-indigo-400 hover:bg-slate-850/30'
            }`}>
              <Upload className="w-3.5 h-3.5" />
              <span>{bgImage ? 'GANTI FOTO' : 'UNGGAH FOTO'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const base64 = event.target?.result as string;
                      if (base64) {
                        setBgImage(base64);
                        setIsBgSaved(false);
                      }
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                className="hidden"
              />
            </label>

            {/* OPSI SIMPAN FOTO KE PENYIMPANAN */}
            {bgImage && (
              <button
                onClick={() => {
                  localStorage.setItem('selectedBackground', bgImage);
                  setIsBgSaved(true);
                  
                  // Also save to Google Apps Script Properties service synchronously when running inside GAS
                  const gscript = (window as any).google?.script;
                  if (gscript && gscript.run && gscript.run.saveCustomBackground) {
                    gscript.run
                      .withSuccessHandler((res: any) => {
                        if (res && !res.success) {
                          alert(res.error || "Gagal menyimpan ke Google Cloud");
                        } else {
                          console.log("Latar belakang berhasil dicadangkan ke Google Cloud storage.");
                        }
                      })
                      .saveCustomBackground(bgImage);
                  }
                  
                  setTimeout(() => setIsBgSaved(false), 3000);
                }}
                className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border font-black text-[11px] uppercase tracking-wider transition-all cursor-pointer ${
                  isBgSaved 
                    ? 'bg-emerald-950/50 border-emerald-500 text-emerald-400 shadow-[0_0_12px_rgba(16,185,129,0.25)]'
                    : 'bg-blue-950/50 border-blue-500 text-blue-400 hover:bg-blue-900/40 shadow-[0_0_12px_rgba(59,130,246,0.15)]'
                }`}
              >
                {isBgSaved ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400 animate-bounce" />
                    <span>TERSIMPAN!</span>
                  </>
                ) : (
                  <>
                    <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                    <span>SIMPAN LATAR</span>
                  </>
                )}
              </button>
            )}

            {/* OPSI RESET LATAR BELAKANG */}
            {bgImage && (
              <button
                onClick={() => {
                  setBgImage('');
                  localStorage.removeItem('selectedBackground');
                  setIsBgSaved(false);
                  
                  // Also remove from Google Apps Script side
                  const gscript = (window as any).google?.script;
                  if (gscript && gscript.run && gscript.run.saveCustomBackground) {
                    gscript.run.saveCustomBackground('');
                  }
                }}
                className="flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl border border-red-500/40 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-950/50 hover:border-red-500 font-black text-[11px] uppercase tracking-wider transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>RESET / HAPUS</span>
              </button>
            )}
          </div>

          {/* Section: Image Filter Sliders */}
          {bgImage && (
            <div className="flex flex-col gap-1.5 min-w-[130px] w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-4">
              <div className="flex justify-between items-center text-[10px]">
                <span className="text-slate-400">Kecerahan</span>
                <span className="font-mono text-yellow-500 font-bold">{bgBrightness}%</span>
              </div>
              <input
                type="range"
                min="20"
                max="150"
                value={bgBrightness}
                onChange={(e) => {
                  const val = parseInt(e.target.value, 10);
                  setBgBrightness(val);
                  localStorage.setItem('customBgBrightness', val.toString());
                }}
                className="w-full h-1 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-yellow-500"
              />
            </div>
          )}
        </div>
      </div>

      {/* Premium Top Marketplace Selector Card - Styled EXACTLY like screenshot 1 */}
      <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-850 shadow-xl z-20 flex flex-col gap-3 relative">
        <label className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
          <span>Pilih Pasaran Togel (49 Pasaran Tersedia)</span>
          {activeMarket && (
            <span className="flex items-center gap-1.5 text-blue-400 font-bold ml-1.5 normal-case">
              • <span className="text-sm w-5 h-5 flex items-center justify-center rounded-full overflow-hidden shrink-0">{getMarketIcon(activeMarket.name, "w-full h-full object-cover")}</span> {activeMarket.name}
            </span>
          )}
        </label>
        <div className="flex flex-col sm:flex-row gap-3 relative">
          <div className="relative flex-1 select-none">
            {/* Custom Interactive Dropdown Button */}
            <button
              id="custom-market-dropdown-trigger"
              onClick={() => setIsDropdownCustomOpen(!isDropdownCustomOpen)}
              className="w-full bg-slate-900 border border-slate-800 hover:border-slate-750 focus:border-blue-500 rounded-xl px-4 py-3.5 text-left text-sm transition-all text-slate-100 font-semibold cursor-pointer flex items-center justify-between shadow-inner"
            >
              <div className="flex items-center gap-3">
                {activeMarket ? (
                  <>
                    <span className="text-lg w-7 h-7 flex items-center justify-center bg-slate-950 border border-slate-800 rounded-lg shadow-sm overflow-hidden shrink-0">
                      {getMarketIcon(activeMarket.name, "w-full h-full object-cover")}
                    </span>
                    <span className="tracking-wide text-white font-bold">{activeMarket.name}</span>
                  </>
                ) : (
                  <span className="text-slate-500">Pilih Pasaran...</span>
                )}
              </div>
              <svg className={`w-4 h-4 text-slate-400 transition-transform duration-250 ${isDropdownCustomOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
              </svg>
            </button>

            {/* Floating Custom Dropdown List */}
            {isDropdownCustomOpen && (
              <>
                {/* Overlay backdrop to close dropdown on tap */}
                <div 
                  className="fixed inset-0 z-40 cursor-default" 
                  onClick={() => {
                    setIsDropdownCustomOpen(false);
                    setDropdownSearch('');
                  }} 
                />
                
                <div 
                  id="custom-market-dropdown-menu"
                  className="absolute left-0 right-0 mt-2 bg-slate-950 border border-slate-800/90 rounded-2xl shadow-2xl z-50 overflow-hidden max-h-[350px] flex flex-col focus-within:border-blue-500/50 transition-all"
                >
                  {/* Search inside custom dropdown */}
                  <div className="p-3 border-b border-slate-800/80 bg-slate-925/90 backdrop-blur-md flex items-center gap-2">
                    <svg className="w-4 h-4 text-slate-500 ml-1 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                      type="text"
                      placeholder="Cari pasaran cepat..."
                      value={dropdownSearch}
                      onChange={(e) => setDropdownSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full bg-transparent border-none text-xs outline-hidden text-slate-100 py-1 font-medium placeholder:text-slate-500"
                      autoFocus
                    />
                    {dropdownSearch && (
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          setDropdownSearch('');
                        }}
                        className="text-[10px] text-slate-400 hover:text-white px-2 py-0.5 rounded bg-slate-800"
                      >
                        Reset
                      </button>
                    )}
                  </div>

                  {/* Options List */}
                  <div className="overflow-y-auto divide-y divide-slate-800/40 max-h-[280px] scrollbar-thin bg-slate-950/95 backdrop-blur-md">
                    {listPasaran
                      .filter(m => m.name.toLowerCase().includes(dropdownSearch.toLowerCase()))
                      .map((m) => {
                        const isSelected = selectedMarketId === m.id;
                        return (
                          <button
                            key={m.id}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleOpenMarket(m.id);
                              setIsDropdownCustomOpen(false);
                              setDropdownSearch('');
                            }}
                            className={`w-full text-left px-4 py-3 text-xs font-semibold flex items-center justify-between group transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-gradient-to-r from-blue-950/70 to-indigo-950/40 text-blue-400 border-l-2 border-l-blue-500'
                                : 'text-slate-300 hover:text-white hover:bg-slate-900/50'
                            }`}
                          >
                            <span className="flex items-center gap-3">
                              <span className="text-base w-7 h-7 flex items-center justify-center shrink-0 bg-slate-900 border border-slate-800 rounded-lg group-hover:scale-110 transition-transform overflow-hidden">
                                {getMarketIcon(m.name, "w-full h-full object-cover")}
                              </span>
                              <div>
                                <div className="text-white group-hover:text-blue-400 transition-colors font-semibold text-sm">{m.name}</div>
                                <div className="text-[11px] text-slate-400 mt-0.5 flex items-center gap-1.5 font-medium">
                                  <span className="text-rose-400/90">Tutup: <strong className="font-mono text-white/95">{m.closeTime}</strong></span>
                                  <span className="text-slate-600 font-bold">•</span>
                                  <span className="text-emerald-400/90">Buka: <strong className="font-mono text-white/95">{m.openTime}</strong></span>
                                </div>
                              </div>
                            </span>
                            {isSelected && (
                              <span className="text-blue-500 text-[9px] font-bold leading-none bg-blue-500/10 px-2 py-1 rounded-md border border-blue-500/20">
                                TERPILIH
                              </span>
                            )}
                          </button>
                        );
                      })}
                    {listPasaran.filter(m => m.name.toLowerCase().includes(dropdownSearch.toLowerCase())).length === 0 && (
                      <div className="p-6 text-center text-xs text-slate-500">Pasaran tidak ditemukan</div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
          <button
            id="premium-trigger-loading-btn"
            onClick={() => {
              if (selectedMarketId) {
                handleOpenMarket(selectedMarketId);
              }
            }}
            className="px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 font-bold text-xs uppercase tracking-wider rounded-xl text-white transition-all shadow-md active:scale-95 flex items-center justify-center gap-2 cursor-pointer font-display shrink-0"
          >
            🔮 Lihat Prediksi
          </button>
        </div>
        
        {/* Automatic Countdown Timer Info */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[10px] text-slate-500 mt-1 font-mono">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Terupdate otomatis setiap hari: <strong className="text-slate-300">{getIndonesianDateStr(new Date())}</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span>Update berikutnya dalam pukul 00:00 WIB:</span>
            <strong className="text-yellow-500 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">{timeLeft}</strong>
          </span>
        </div>
      </div>

      {isPredictionsLoading ? (
        <div className="flex flex-col items-center justify-center py-24 text-slate-400 gap-4 z-10 bg-slate-950/20 rounded-2xl border border-slate-800/80">
          <div className="w-12 h-12 border-4 border-blue-600/20 border-t-blue-500 rounded-full animate-spin" />
          <span className="text-xs font-bold tracking-wide animate-pulse text-slate-300">Memuat prediksi...</span>
        </div>
      ) : (
        <>
          {/* Simple Sub-Tab Navigation Bar */}
          <div className="flex flex-wrap lg:flex-nowrap gap-1.5 sm:gap-2 bg-slate-950/90 backdrop-blur-md p-1.5 sm:p-2 rounded-xl border border-slate-800/90 w-full z-10 shadow-2xl justify-center sm:justify-start">
            <button
              id="subtab-pilih"
              onClick={() => setActiveSubTab('pilih')}
              className={`flex-1 min-w-[110px] sm:min-w-[150px] py-2.5 sm:py-3.5 text-[10px] sm:text-xs md:text-sm lg:text-base font-black rounded-lg transition-all duration-300 cursor-pointer text-center font-display uppercase tracking-widest flex items-center justify-center gap-1.5 hover:scale-[1.01] active:scale-95 ${
                activeSubTab === 'pilih'
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] border border-indigo-400/30 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60 font-semibold'
              }`}
            >
              <span className="text-sm sm:text-base">📋</span>
              <span className={activeSubTab === 'pilih' ? "text-shadow-md font-black" : ""}>PILIH PASARAN</span>
            </button>
            <button
              id="subtab-prediksi"
              onClick={() => {
                if (activeMarket) {
                  setActiveSubTab('prediksi');
                } else {
                  alert("Silakan pilih pasaran di daftar terlebih dahulu!");
                }
              }}
              disabled={!activeMarket}
              className={`flex-1 min-w-[110px] sm:min-w-[150px] py-2.5 sm:py-3.5 text-[10px] sm:text-xs md:text-sm lg:text-base font-black rounded-lg transition-all duration-300 text-center flex items-center justify-center gap-1.5 cursor-pointer disabled:cursor-not-allowed disabled:opacity-40 font-display uppercase tracking-widest hover:scale-[1.01] active:scale-95 ${
                activeSubTab === 'prediksi'
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] border border-indigo-400/30 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60 font-semibold'
              }`}
            >
              <span className="text-sm sm:text-base">🔮</span>
              <span className={activeSubTab === 'prediksi' ? "text-shadow-md font-black" : ""}>LIHAT PREDIKSI JITU</span>
            </button>
            <button
              id="subtab-hadiah"
              onClick={() => setActiveSubTab('hadiah')}
              className={`flex-1 min-w-[110px] sm:min-w-[150px] py-2.5 sm:py-3.5 text-[10px] sm:text-xs md:text-sm lg:text-base font-black rounded-lg transition-all duration-300 text-center flex items-center justify-center gap-1.5 cursor-pointer font-display uppercase tracking-widest hover:scale-[1.01] active:scale-95 ${
                activeSubTab === 'hadiah'
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] border border-indigo-400/30 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60 font-semibold'
              }`}
            >
              <span className="text-sm sm:text-base">🏆</span>
              <span className={activeSubTab === 'hadiah' ? "text-shadow-md font-black" : ""}>HADIAH TOGEL</span>
            </button>
            <button
              id="subtab-checker"
              onClick={() => setActiveSubTab('checker')}
              className={`flex-1 min-w-[110px] sm:min-w-[150px] py-2.5 sm:py-3.5 text-[10px] sm:text-xs md:text-sm lg:text-base font-black rounded-lg transition-all duration-300 text-center flex items-center justify-center gap-1.5 cursor-pointer font-display uppercase tracking-widest hover:scale-[1.01] active:scale-95 ${
                activeSubTab === 'checker'
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] border border-indigo-400/30 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60 font-semibold'
              }`}
            >
              <span className="text-sm sm:text-base">⚡</span>
              <span className={activeSubTab === 'checker' ? "text-shadow-md font-black" : ""}>CEK KEMENANGAN</span>
            </button>
            <button
              id="subtab-jadwal"
              onClick={() => setActiveSubTab('jadwal')}
              className={`flex-1 min-w-[110px] sm:min-w-[150px] py-2.5 sm:py-3.5 text-[10px] sm:text-xs md:text-sm lg:text-base font-black rounded-lg transition-all duration-300 text-center flex items-center justify-center gap-1.5 cursor-pointer font-display uppercase tracking-widest hover:scale-[1.01] active:scale-95 ${
                activeSubTab === 'jadwal'
                  ? 'bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 text-white shadow-[0_0_20px_rgba(124,58,237,0.35)] border border-indigo-400/30 font-extrabold'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60 font-semibold'
              }`}
            >
              <span className="text-sm sm:text-base">📅</span>
              <span className={activeSubTab === 'jadwal' ? "text-shadow-md font-black" : ""}>JADWAL RESULT</span>
            </button>
          </div>

      <AnimatePresence mode="wait">
        {activeSubTab === 'pilih' ? (
          <motion.div
            key="pilih-tab"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="space-y-6 z-10 w-full flex flex-col"
          >
            {/* Main Selector Dropdown & Market Grid Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 bg-slate-950/45 p-6 sm:p-8 rounded-2xl border border-slate-800/95 shadow-2xl">
              <div className="md:col-span-1 space-y-4">
                <label className="block text-sm font-display font-black uppercase tracking-wider text-slate-300">
                  Cari & Pilih Pasaran ({listPasaran.length} Tersedia)
                </label>
                <div className="relative">
                  <input
                    id="market-search-input"
                    type="text"
                    placeholder="Cari pasaran (misal: Macau)..."
                    value={marketSearch}
                    onChange={(e) => setMarketSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 hover:border-slate-700/80 focus:border-blue-500 placeholder:text-slate-500 rounded-xl px-4 py-3.5 outline-hidden text-sm sm:text-base transition-all focus:ring-2 focus:ring-blue-500/30 text-slate-100"
                  />
                </div>
                <div className="bg-slate-900 max-h-72 overflow-y-auto rounded-xl border border-slate-800 divide-y divide-slate-800/60 scrollbar-thin">
                  {filteredMarkets.length > 0 ? (
                    filteredMarkets.map((m) => {
                      const isSelected = selectedMarketId === m.id;
                      return (
                        <button
                          id={`select-market-${m.id}`}
                          key={m.id}
                          onClick={() => handleOpenMarket(m.id)}
                          className={`w-full text-left px-5 py-3 text-xs sm:text-sm font-semibold transition-all flex items-center justify-between group cursor-pointer rounded-lg ${
                            isSelected
                              ? 'bg-blue-950/60 border-l-4 border-l-blue-500 text-white font-black shadow-inner shadow-blue-500/5'
                              : 'text-slate-300 hover:text-white hover:bg-slate-800/75'
                          }`}
                        >
                          <span className="flex items-center gap-3">
                            <span className="text-sm w-5 h-5 flex items-center justify-center shrink-0 bg-slate-950 border border-slate-800 rounded-md shadow-xs overflow-hidden">{getMarketIcon(m.name, "w-full h-full object-cover")}</span>
                            {m.name}
                          </span>
                          <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-all text-xs text-blue-400">
                            Pilih <ArrowRight className="w-3.5 h-3.5" />
                          </div>
                        </button>
                      );
                    })
                  ) : (
                    <div className="p-5 text-center text-xs text-slate-500">Pasaran tidak ditemukan</div>
                  )}
                </div>
              </div>

              {/* Selected Market Quick Links */}
              <div className="md:col-span-2 space-y-5">
                <div className="flex justify-between items-center pb-1">
                  <span className="block text-base font-display font-black uppercase tracking-wider text-slate-200">
                    Akses Cepat Pasaran Populer
                  </span>
                  <span className="text-xs font-mono font-bold text-amber-400">Klik untuk Pilih</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-h-[550px] overflow-y-auto pr-1">
                  {[
                    "TOTO MACAU PAGI", "SINGAPORE", "HONGKONG LOTTO", "SYDNEY LOTTO",
                    "BULLSEYE", "TOTO MACAU SORE", "TOTO MACAU MALAM 1", "TOTO MACAU MALAM 2",
                    "MAGNUM4D", "CALIFORNIA", "NEVADA", "POIPET22"
                  ].map(name => {
                    const m = listPasaran.find(p => p.name === name);
                    if (!m) return null;
                    const isSelected = selectedMarketId === m.id;
                    return (
                       <button
                        id={`quick-market-${m.id}`}
                        key={m.id}
                        onClick={() => handleOpenMarket(m.id)}
                        className={`p-6 sm:p-7 border-2 rounded-3xl text-left transition-all hover:shadow-2xl group cursor-pointer flex flex-col justify-between min-h-[160px] sm:min-h-[170px] hover:scale-[1.03] active:scale-97 ${
                          isSelected
                            ? 'bg-blue-950/80 border-blue-500 shadow-2xl shadow-blue-950/100 font-extrabold pointer-events-none'
                            : 'bg-slate-900/95 hover:bg-blue-950/35 border-slate-800/90 hover:border-blue-800/80'
                        }`}
                      >
                        <div className="w-full text-xs text-slate-300 flex items-center justify-between font-bold">
                          <span className="tracking-wide">Draw Hari Ini {isSelected && '🔥'}</span>
                          <Clock className="w-5 h-5 text-slate-400 group-hover:text-blue-400 transition-colors shrink-0" />
                        </div>
                        <div className={`w-full text-xl sm:text-2xl font-black mt-4 sm:mt-5 flex items-center gap-3.5 ${isSelected ? 'text-blue-400' : 'text-white'}`}>
                          <span className="text-2xl w-11 h-11 flex items-center justify-center shrink-0 bg-slate-950 border border-slate-800 rounded-2xl shadow-md overflow-hidden">{getMarketIcon(m.name, "w-full h-full object-cover")}</span>
                          <span className="leading-tight break-words uppercase">{m.name}</span>
                        </div>
                        <div className="w-full text-xs sm:text-sm font-mono font-bold mt-3 sm:mt-4 text-slate-400 flex items-center justify-between border-t border-slate-800/80 pt-3">
                          <span className="text-[11px] uppercase text-slate-500">Jam Buka:</span>
                          <span className="text-emerald-400 font-black">{m.openTime}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Glowing Prominent Transition Option Banner when market selected */}
            {activeMarket && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-gradient-to-r from-blue-950/50 via-blue-900/30 to-slate-900 border border-blue-500/40 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xl shadow-blue-950/50 mt-4"
              >
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-blue-500/10 rounded-xl border border-blue-500/20">
                    <Layers className="w-6 h-6 text-blue-400 animate-pulse" />
                  </div>
                  <div className="space-y-0.5">
                    <div className="text-[10px] text-blue-400 font-mono tracking-wider font-bold uppercase">PASARAN TERPILIH</div>
                    <h4 className="text-lg font-bold text-white font-display flex items-center gap-2.5">
                      <span className="text-xl w-7 h-7 flex items-center justify-center shrink-0 bg-slate-900 border border-slate-800/80 rounded-lg shadow-md overflow-hidden">{getMarketIcon(activeMarket.name, "w-full h-full object-cover")}</span>
                      {activeMarket.name}
                    </h4>
                    <div className="text-sm text-slate-300 font-medium tracking-wide flex flex-wrap items-center gap-x-2 gap-y-0.5 mt-1">
                      <span>Tutup: <strong className="text-rose-400 font-mono font-bold ml-1 bg-slate-950/50 px-2 py-0.5 rounded border border-slate-800/60 shadow-inner">{activeMarket.closeTime}</strong></span>
                      <span className="text-slate-600 font-bold">•</span>
                      <span>Buka: <strong className="text-emerald-400 font-mono font-bold ml-1 bg-slate-950/50 px-2 py-0.5 rounded border border-slate-800/60 shadow-inner">{activeMarket.openTime}</strong></span>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => setActiveSubTab('prediksi')}
                  className="w-full sm:w-auto px-5 py-3 bg-blue-600 hover:bg-blue-500 text-xs font-extrabold rounded-xl text-white transition-all flex items-center justify-center gap-2 hover:shadow-lg hover:shadow-blue-600/25 cursor-pointer font-display animate-pulse"
                >
                  Lihat Prediksi Jitu {activeMarket.name}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}
          </motion.div>
        ) : activeSubTab === 'prediksi' && activeMarket && activePreds ? (
          <motion.div
            key={activeMarket.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6 w-full"
          >
              {/* Premium Prediction Board - Styled strictly like Screenshot 2 */}
              <div className="bg-slate-950/70 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6 z-10 relative">
                {/* Decorative badge in corner */}
                <div className="absolute top-4 right-4 text-[9px] font-mono select-none px-2 py-0.5 bg-blue-500/10 text-blue-400 rounded-md border border-blue-500/10 uppercase tracking-widest hidden sm:block">
                  PRO FORMULA JITU v1.0
                </div>

                {/* Circular Emblem & Market Title */}
                <div className="flex flex-col items-center text-center space-y-3 pb-6 border-b border-slate-800/80">
                  <div className="w-16 h-16 bg-slate-900 border border-slate-800/80 rounded-2xl flex items-center justify-center text-3xl shadow-[0_0_25px_rgba(59,130,246,0.15)] filter drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)] overflow-hidden shrink-0">
                    {getMarketIcon(activeMarket.name, "w-full h-full object-cover rounded-2xl")}
                  </div>
                  <h3 className="text-xl md:text-2xl font-display font-black tracking-wider text-white uppercase flex items-center gap-2.5">
                    <span className="text-xl w-6 h-6 flex items-center justify-center overflow-hidden shrink-0 filter drop-shadow-sm select-none">{getMarketIcon(activeMarket.name, "w-full h-full object-cover")}</span>
                    {activeMarket.name}
                    <button
                      onClick={() => handleShufflePrediction(activeMarket.id)}
                      title="Kocok / Acak Ulang Rumus Prediksi"
                      className="p-1.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-blue-500/40 rounded-lg text-blue-400 hover:text-blue-300 transition-all hover:scale-105 active:scale-95 group shadow-md cursor-pointer flex items-center justify-center"
                    >
                      <RefreshCw className="w-3.5 h-3.5 transition-transform duration-700 group-hover:rotate-180" />
                    </button>
                  </h3>
                  <div className="text-xs sm:text-sm text-slate-300 flex flex-wrap justify-center items-center gap-x-4 gap-y-2 md:gap-x-6 font-display font-semibold tracking-wide">
                    <span className="bg-slate-900/60 px-3 py-1 rounded-xl border border-slate-800/80 shadow-inner flex items-center">
                      Tutup: <strong className="text-rose-400 font-mono font-bold ml-1.5">{activeMarket.closeTime}</strong>
                    </span>
                    <span className="bg-slate-900/60 px-3 py-1 rounded-xl border border-slate-800/80 shadow-inner flex items-center">
                      Buka: <strong className="text-emerald-400 font-mono font-bold ml-1.5">{activeMarket.openTime}</strong>
                    </span>
                    <span className="bg-gradient-to-r from-blue-950/40 to-indigo-950/40 px-3.5 py-1 rounded-xl border border-blue-500/15 shadow-inner flex items-center">
                      Metode: <strong className="text-blue-300 font-bold ml-1.5 font-sans">Statistical Rumus Mistik{currentShuffle > 0 ? ` (Alt #${currentShuffle})` : ''}</strong>
                    </span>
                  </div>
                </div>

                {/* Active Date Chip */}
                <div className="flex justify-center">
                  <span className="px-3.5 py-1.5 bg-blue-500/10 text-blue-400 rounded-full text-xs font-semibold flex items-center gap-1.5 border border-blue-500/20 font-sans">
                    📅 {getIndonesianDateStr(new Date())}
                  </span>
                </div>

                {/* Stat Cards Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {/* Card 1: Tanggal */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">TANGGAL</div>
                    <div className="text-sm font-bold text-white font-sans">{getIndonesianDateStr(new Date())}</div>
                  </div>

                  {/* Card 2: BBFS KUAT */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-blue-500/30 shadow-xs shadow-blue-500/5 space-y-1 relative group hover:border-blue-500/60 transition-all">
                    <div className="text-[10px] text-blue-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>BBFS KUAT</span>
                      <button
                        onClick={() => handleCopy(activePreds.bbfs, 'BBFS Kuat')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === 'BBFS Kuat' ? <Check className="w-3" /> : <Copy className="w-3" />}
                      </button>
                    </div>
                    <div className="text-xl font-mono font-black text-amber-400 tracking-widest">{activePreds.bbfs}</div>
                  </div>

                  {/* Card 3: Angka Ikut */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>ANGKA IKUT</span>
                      <button
                        onClick={() => handleCopy(activePreds.bbfs.slice(0, 5), 'Angka Ikut')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === 'Angka Ikut' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-xl font-mono font-black text-amber-400 tracking-widest">{activePreds.bbfs.slice(0, 5)}</div>
                  </div>

                  {/* Card for 5D (BB) if activePreds.top5D exists */}
                  {activePreds.top5D && (
                    <div className="bg-slate-900/60 p-4 rounded-xl border border-indigo-500/30 shadow-xs shadow-indigo-500/5 space-y-1 relative group hover:border-indigo-500/60 transition-all">
                      <div className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider flex items-center justify-between">
                        <span>5D (BB)</span>
                        <button
                          onClick={() => handleCopy(activePreds.top5D!.join(' / '), '5D BB')}
                          className="text-slate-500 hover:text-white transition cursor-pointer"
                        >
                          {copiedText === '5D BB' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        </button>
                      </div>
                      <div className="text-sm font-mono font-bold text-white tracking-wider leading-relaxed">
                        {activePreds.top5D.join(' / ')}
                      </div>
                    </div>
                  )}

                  {/* Card 4: 4D (BB) */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>4D (BB)</span>
                      <button
                        onClick={() => handleCopy(activePreds.top4D.join(' / '), '4D BB')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === '4D BB' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-sm font-mono font-bold text-white tracking-wider leading-relaxed">
                      {activePreds.top4D.join(' / ')}
                    </div>
                  </div>

                  {/* Card 5: 3D (BB) */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>3D (BB)</span>
                      <button
                        onClick={() => handleCopy(activePreds.top3D.join(' / '), '3D BB')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === '3D BB' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-sm font-mono font-bold text-white tracking-wider leading-relaxed">{activePreds.top3D.join(' / ')}</div>
                  </div>

                  {/* Card 6: 2D (BB) */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>2D (BB)</span>
                      <button
                        onClick={() => handleCopy([...activePreds.top2D, ...activePreds.top2DCadangan].join(' / '), '2D BB')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === '2D BB' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-xs font-mono font-bold text-slate-200 tracking-wider leading-relaxed">
                      {activePreds.top2D.join(' / ')}
                    </div>
                  </div>

                  {/* Card 7: Colok Bebas */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>COLOK BEBAS</span>
                      <button
                        onClick={() => handleCopy(activePreds.cb.replace(/ atau /g, ' / '), 'Colok Bebas')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === 'Colok Bebas' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-sm font-mono font-bold text-white tracking-wider">{activePreds.cb.replace(/ atau /g, ' / ')}</div>
                  </div>

                  {/* Card 8: Colok Macau */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>COLOK MACAU</span>
                      <button
                        onClick={() => handleCopy(activePreds.colokMacau, 'Colok Macau')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === 'Colok Macau' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-sm font-mono font-bold text-white tracking-wider">{activePreds.colokMacau}</div>
                  </div>

                  {/* Card 9: Twin */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800/80 space-y-1 relative group hover:border-slate-700 transition-all">
                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center justify-between">
                      <span>TWIN</span>
                      <button
                        onClick={() => handleCopy(`${activePreds.as}${activePreds.as} / ${activePreds.kop}${activePreds.kop}`, 'Twin')}
                        className="text-slate-500 hover:text-white transition cursor-pointer"
                      >
                        {copiedText === 'Twin' ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      </button>
                    </div>
                    <div className="text-sm font-mono font-bold text-white tracking-wider">{`${activePreds.as}${activePreds.as} / ${activePreds.kop}${activePreds.kop}`}</div>
                  </div>

                  {/* Card 10: Syair */}
                  <div className="md:col-span-2 lg:col-span-3 bg-slate-900/60 p-4 rounded-xl border border-emerald-500/30 shadow-xs shadow-emerald-500/5 space-y-1">
                    <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider">SYAIR</div>
                    <div className="text-xs italic text-slate-300 font-serif font-medium leading-relaxed">
                      "{getDeterministicSyair(`${activeMarket.id}-${activeMarket.name}-${new Date().toISOString().substring(0, 10)}`)}"
                    </div>
                  </div>
                </div>

                {/* Copy all prediction button */}
                <div className="flex justify-end pt-2">
                  <button
                    id="copy-all-preds-btn"
                    onClick={() => handleCopy(
                      `PREDIKSI ${activeMarket.name}\n${getIndonesianDateStr(new Date())}\nBBFS: ${activePreds.bbfs}\nAngka Ikut: ${activePreds.bbfs.slice(0, 5)}\n${activePreds.top5D ? `5D (BB): ${activePreds.top5D.join(' / ')}\n` : ''}4D (BB): ${activePreds.top4D.join(' / ')}\n3D (BB): ${activePreds.top3D.join(' / ')}\n2D (BB): ${activePreds.top2D.join(' / ')}\nColok Bebas: ${activePreds.cb}\nColok Macau: ${activePreds.colokMacau}`,
                      'Prediksi Lengkap'
                    )}
                    className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 font-semibold text-xs rounded-xl flex items-center gap-2 border border-slate-750 transition cursor-pointer text-white"
                  >
                    {copiedText === 'Prediksi Lengkap' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 font-bold">Prediksi Berhasil Disalin!</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Seluruh Prediksi {activeMarket.name}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Informative Grid Chart on Mistik conversions */}
              <div className="bg-slate-950/40 border border-slate-800 rounded-2xl p-6 text-sm max-w-full space-y-4 shadow-xl select-none">
                <span className="font-black text-slate-200 block flex items-center gap-2.5 font-display text-sm sm:text-base uppercase tracking-wider">
                  <Info className="w-5 h-5 text-blue-400" />
                  Rujukan Formula Index & Tabel Mistik Togel
                </span>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-slate-300">
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 transition-all hover:border-indigo-500/30">
                    <div className="font-black text-indigo-400 font-display tracking-wide text-xs sm:text-sm uppercase">Mistik Lama (ML)</div>
                    <div className="text-xs sm:text-sm font-mono mt-2 py-1.5 px-2 bg-slate-950/80 rounded-lg border border-slate-900 text-center font-bold text-slate-200 tracking-wide">1⇌5 | 2⇌9 | 3⇌8 | 4⇌7 | 6⇌0</div>
                  </div>
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 transition-all hover:border-rose-500/30">
                    <div className="font-black text-rose-400 font-display tracking-wide text-xs sm:text-sm uppercase">Mistik Baru (MB)</div>
                    <div className="text-xs sm:text-sm font-mono mt-2 py-1.5 px-2 bg-slate-950/80 rounded-lg border border-slate-900 text-center font-bold text-slate-200 tracking-wide">1⇌7 | 2⇌6 | 3⇌9 | 4⇌5 | 5⇌2 | 8⇌0</div>
                  </div>
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 transition-all hover:border-emerald-500/30">
                    <div className="font-black text-emerald-400 font-display tracking-wide text-xs sm:text-sm uppercase">Angka Index (INDX)</div>
                    <div className="text-xs sm:text-sm font-mono mt-2 py-1.5 px-2 bg-slate-950/80 rounded-lg border border-slate-900 text-center font-bold text-slate-200 tracking-wide">0⇌5 | 1⇌6 | 2⇌7 | 3⇌8 | 4⇌9</div>
                  </div>
                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 transition-all hover:border-yellow-500/30">
                    <div className="font-black text-yellow-500 font-display tracking-wide text-xs sm:text-sm uppercase">Tesson (Tsn)</div>
                    <div className="text-xs sm:text-sm font-title mt-2 py-1.5 px-2 bg-slate-950/80 rounded-lg border border-slate-900 text-center font-bold text-slate-200 tracking-wide">Rumus Deret Ekor Jitu</div>
                  </div>
                </div>
              </div>
            </motion.div>
        ) : activeSubTab === 'hadiah' ? (
          <motion.div
            key="hadiah-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6 w-full z-10"
          >
            {/* Bento Grid layout for Calculator and Reference Payout list */}
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
              {/* Left Side: Interactive Calculator (xl:col-span-7) */}
              <div className="xl:col-span-7 bg-slate-950/70 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl space-y-6">
                <div>
                  <h3 className="text-xl font-display font-black tracking-wider text-white uppercase flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-yellow-400 shrink-0" />
                    <span>🧮 KALKULATOR HADIAH TOGEL</span>
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">
                    Hitung biaya pasang (net), persentase diskon, kei, dan estimasi kemenangan total secara instan berdasarkan pasar pilihan Anda.
                  </p>
                </div>

                {/* 0. Model Pasaran Selection */}
                <div className="space-y-3 relative z-30">
                  <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                    <span>🌟</span> 1. Pilih Pasaran Togel (49 Pasaran Aktif)
                  </label>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Aturan hitung, diskon, kei, dan prize kelipatan jackpot akan otomatis berpindah menyesuaikan pasaran pilihan Anda di bawah ini.
                  </p>

                  <div className="relative">
                    {/* Trigger Button */}
                    <button
                      type="button"
                      onClick={() => setHadiahMarketDropdownOpen(!hadiahMarketDropdownOpen)}
                      className={`w-full p-3.5 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-blue-500/50 rounded-2xl transition-all duration-200 flex items-center justify-between text-left cursor-pointer focus:outline-none focus:border-blue-500/80 shadow-lg ${
                        hadiahMarketDropdownOpen ? 'border-blue-500/80 ring-2 ring-blue-500/15' : ''
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="w-9 h-9 rounded-xl border border-slate-800/80 bg-slate-950/80 flex items-center justify-center overflow-hidden shrink-0 shadow-inner">
                          {activeMarket ? (
                            getMarketIcon(activeMarket.name, "w-full h-full object-cover")
                          ) : (
                            <span className="text-sm">🌎</span>
                          )}
                        </span>
                        <div>
                          <div className="text-xs font-mono font-bold text-slate-450 tracking-wider">Pasaran Terpilih:</div>
                          <span className="text-sm font-black text-white tracking-wide block uppercase mt-0.5">
                            {activeMarket ? activeMarket.name : "Pilih dari 49 Pasaran"}
                          </span>
                          <span className="inline-flex mt-1.5 items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-mono font-extrabold tracking-wider bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                            {hadiahMarketModel === 'hokidraw' ? '🍀 ATURAN HOKI 5D ELITE' :
                             hadiahMarketModel === 'kingkong' ? '🦍 ATURAN KINGKONG 4D' :
                             hadiahMarketModel === 'totomali' ? '🇲🇱 ATURAN TOTO MALALI' :
                             '🌎 ATURAN STANDAR PASARAN'}
                          </span>
                        </div>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${hadiahMarketDropdownOpen ? 'rotate-180 text-blue-400' : ''}`} />
                    </button>

                    {/* Dropdown Options Drawer/Slip */}
                    <AnimatePresence>
                      {hadiahMarketDropdownOpen && (
                        <motion.div
                          initial={{ opacity: 0, y: 10, scale: 0.98 }}
                          animate={{ opacity: 1, y: 4, scale: 1 }}
                          exit={{ opacity: 0, y: 10, scale: 0.98 }}
                          transition={{ duration: 0.15 }}
                          className="absolute z-50 left-0 right-0 max-h-[350px] bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden backdrop-blur-xl"
                        >
                          {/* Search Input Box */}
                          <div className="p-3 border-b border-slate-800/80 bg-slate-950/40 relative flex items-center">
                            <Search className="absolute left-6 w-4 h-4 text-slate-400" />
                            <input
                              type="text"
                              value={hadiahMarketSearch}
                              onChange={(e) => setHadiahMarketSearch(e.target.value)}
                              placeholder="Cari dari 49 Pasaran aktif..."
                              className="w-full bg-slate-900 border border-slate-800 hover:border-slate-700/80 focus:border-blue-500/80 rounded-xl pl-9 pr-8 py-2 text-xs font-semibold tracking-wide text-white outline-none transition-all placeholder:text-slate-500"
                              autoFocus
                            />
                            {hadiahMarketSearch && (
                              <button
                                type="button"
                                onClick={() => setHadiahMarketSearch("")}
                                className="absolute right-6 text-slate-400 hover:text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full bg-slate-850 transition"
                              >
                                ×
                              </button>
                            )}
                          </div>

                          {/* Pasaran Scrollable Options List */}
                          <div className="overflow-y-auto max-h-[280px] p-2 flex flex-col gap-1 custom-scrollbar">
                            {listPasaran.filter(m => m.name.toLowerCase().includes(hadiahMarketSearch.toLowerCase())).length > 0 ? (
                              listPasaran
                                .filter(m => m.name.toLowerCase().includes(hadiahMarketSearch.toLowerCase()))
                                .map((m) => {
                                  const isSelected = selectedMarketId === m.id;
                                  let modelPill = (
                                    <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-slate-950 text-slate-400 border border-slate-850 uppercase">
                                      🌎 Standar
                                    </span>
                                  );
                                  const uName = m.name.toUpperCase();
                                  if (uName.includes('KING KONG') || uName.includes('KINGKONG')) {
                                    modelPill = (
                                      <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase">
                                        🦍 Kingkong
                                      </span>
                                    );
                                  } else if (uName.includes('MALI') || uName.includes('TOTOMALI')) {
                                    modelPill = (
                                      <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20 uppercase">
                                        🇲🇱 Malali
                                      </span>
                                    );
                                  } else if (uName.includes('HOKI')) {
                                    modelPill = (
                                      <span className="px-1.5 py-0.5 rounded text-[8px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 uppercase">
                                        🍀 Hoki 5D
                                      </span>
                                    );
                                  }

                                  return (
                                    <button
                                      key={m.id}
                                      type="button"
                                      onClick={() => {
                                        setSelectedMarketId(m.id);
                                        setHadiahMarketDropdownOpen(false);
                                        setHadiahMarketSearch("");
                                      }}
                                      className={`w-full p-2.5 rounded-xl transition-all flex items-center justify-between text-left cursor-pointer ${
                                        isSelected
                                          ? 'bg-blue-600/10 border border-blue-500 text-blue-400 font-extrabold shadow-sm'
                                          : 'bg-slate-900/40 hover:bg-slate-800 border border-transparent hover:border-slate-800 text-slate-300 hover:text-white'
                                      }`}
                                    >
                                      <div className="flex items-center gap-2.5">
                                        <span className="w-6 h-6 rounded-md border border-slate-800 bg-slate-950/80 flex items-center justify-center overflow-hidden shrink-0">
                                          {getMarketIcon(m.name, "w-full h-full object-cover")}
                                        </span>
                                        <div>
                                          <div className="text-xs font-bold uppercase tracking-wide flex items-center gap-1.5">
                                            {m.name}
                                            {modelPill}
                                          </div>
                                          <div className="text-[9px] text-slate-500 font-mono mt-0.5">
                                            Tutup: {m.closeTime} | Buka: {m.openTime}
                                          </div>
                                        </div>
                                      </div>
                                      {isSelected && (
                                        <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                                      )}
                                    </button>
                                  );
                                })
                            ) : (
                              <div className="py-8 text-center text-xs text-slate-500 font-medium">
                                Tidak ada pasaran cocok dengan kata kunci "{hadiahMarketSearch}"
                              </div>
                            )}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* 1. Bet Type Selection (Filtered by compatibility with chosen model) */}
                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold tracking-wider text-slate-450 uppercase flex items-center gap-1">
                    <span>🎰</span> 2. Tipe Permainan / Taruhan
                  </label>
                  
                  {/* Category A: Klasik */}
                  <div className="space-y-1.5">
                    <span className="text-[11px] text-slate-400 font-bold uppercase font-mono block">Game Klasik</span>
                    <div className="grid grid-cols-4 gap-2.5">
                      {['5D', '4D', '3D', '2D'].map((type) => {
                        // 5D is only compatible with Hoki Draw or standard mockup
                        const is5DCompatible = hadiahMarketModel === 'hokidraw';
                        if (type === '5D' && !is5DCompatible) return null;

                        const isSelected = hadiahBetType === type;
                        return (
                          <button
                            key={type}
                            onClick={() => {
                              setHadiahBetType(type);
                              setHadiahBetMode('full');
                            }}
                            className={`py-3 px-4 rounded-lg border text-sm sm:text-base font-black transition-all text-center cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-650/15 border-indigo-500 text-indigo-400 shadow-sm'
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                            }`}
                          >
                            {type}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category B: Colok Games */}
                  <div className="space-y-1.5 pt-1.5">
                    <span className="text-[11px] text-slate-400 font-bold uppercase font-mono block">Pilihan Game Colok</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(hadiahMarketModel === 'hokidraw'
                        ? [
                            { key: 'colok_bebas', label: 'Colok Bebas (Angka)' },
                            { key: 'colok_bebas_2d', label: 'Colok Macau 2D' },
                            { key: 'colok_bebas_4d', label: 'Colok Macau 4D' },
                            { key: 'colok_naga', label: 'Colok Naga' },
                            { key: 'colok_jitu', label: 'Colok Jitu' },
                          ]
                        : [
                            { key: 'colok_bebas', label: 'Colok Bebas' },
                            { key: 'colok_macau', label: 'Colok Macau (2D)' },
                            { key: 'colok_naga', label: 'Colok Naga (3D)' },
                            { key: 'colok_jitu', label: 'Colok Jitu' },
                          ]
                      ).map((item) => {
                        const isSelected = hadiahBetType === item.key;
                        return (
                          <button
                            key={item.key}
                            onClick={() => {
                              setHadiahBetType(item.key);
                              setHadiahBetMode('diskon'); // Colok games are diskon / flat based on rules
                              // set default matches to keep logic sound
                              if (item.key === 'colok_bebas_4d') setHadiahColokMatchCount(2);
                              else if (item.key === 'colok_naga') setHadiahColokMatchCount(3);
                              else if (item.key === 'colok_macau' || item.key === 'colok_bebas_2d') setHadiahColokMatchCount(2);
                              else setHadiahColokMatchCount(1);
                            }}
                            className={`py-2.5 px-3 rounded-lg border text-xs sm:text-sm font-bold transition-all text-center cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-650/15 border-indigo-500 text-indigo-400 shadow-sm'
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                            }`}
                          >
                            🎯 {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Category C: Exotic Games (Only if not Hoki Draw, which doesn't list them, otherwise show correct list) */}
                  <div className="space-y-1.5 pt-1.5">
                    <span className="text-[11px] text-slate-400 font-bold uppercase font-mono block">Eksotis & Lainnya</span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {(hadiahMarketModel === 'hokidraw'
                        ? [
                            { key: 'shio', label: 'Tebak Shio' },
                            { key: 'kombinasi_5d', label: '2 Kombinasi 5D' },
                          ]
                        : [
                            { key: 'shio', label: 'Tebak Shio' },
                            { key: 'kombinasi', label: 'Kombinasi' },
                            { key: 'tengah_tepi', label: 'Tengah Tepi' },
                            { key: 'dasar', label: 'Permainan Dasar' },
                            { key: '50_50', label: 'Game 50-50' },
                            { key: 'silang_homo', label: 'Silang Homo' },
                            { key: 'kembang_kempis', label: 'Kembang Kempis' },
                          ]
                      ).map((item) => {
                        const isSelected = hadiahBetType === item.key;
                        return (
                          <button
                            key={item.key}
                            onClick={() => {
                              setHadiahBetType(item.key);
                              setHadiahBetMode('diskon');
                            }}
                            className={`py-2.5 px-3 rounded-lg border text-xs sm:text-sm font-bold transition-all text-center cursor-pointer ${
                              isSelected
                                ? 'bg-indigo-650/15 border-indigo-500 text-indigo-400 shadow-sm'
                                : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-850'
                            }`}
                          >
                            🔮 {item.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* 2. Bet Mode Selection (Depends on chosen bet type) */}
                {(() => {
                  const isClassic = ['5D', '4D', '3D', '2D'].includes(hadiahBetType);
                  if (!isClassic) return null; // Non-classic games don't have multiple betting modes

                  return (
                    <div className="space-y-2">
                      <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase font-bold">
                        ⚡ 3. Pilih Mode Betting
                      </label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                        {[
                          { key: 'full', label: 'Bet FULL (Tepat)', desc: 'Hadiah maksimal tanpa potongan diskon' },
                          { key: 'diskon', label: 'Bet Diskon', desc: 'Nikmati potongan diskon taruhan tinggi' },
                          { key: 'bb', label: 'Bolak Balik (BB)', desc: 'Menang tepat / terbalik dapat bayar' },
                          { key: 'prize123', label: 'Prize 123', desc: 'Menang di Prize 1, 2, atau 3' },
                        ].map((mode) => {
                          // Filter mode compatibility
                          const isTotoMaliOrSemua = ['totomali', 'semua'].includes(hadiahMarketModel);
                          if (mode.key === 'prize123' && !isTotoMaliOrSemua) return null; // Only Toto Mali and Semua have Prize 123
                          if (hadiahBetType === '5D' && mode.key === 'prize123') return null; // 5D has no Prize 123

                          const isSelected = hadiahBetMode === mode.key;
                          return (
                            <button
                              key={mode.key}
                              onClick={() => setHadiahBetMode(mode.key)}
                              className={`p-4 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all ${
                                isSelected
                                  ? 'bg-gradient-to-br from-blue-950/40 to-slate-900 border-blue-500 text-blue-300 shadow-sm'
                                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850'
                              }`}
                            >
                              <span className="text-sm font-black block text-white">{mode.label}</span>
                              <span className="text-xs text-slate-500 mt-1.5 block leading-tight">{mode.desc}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  );
                })()}

                {/* Extra dynamic selectors based on choices (2D Position, Prize Category, Kei Dasar, Colok matches) */}
                <div className="space-y-3">
                  {/* Category Section: 2D Position Selector inside Diskon bet */}
                  {hadiahBetType === '2D' && hadiahBetMode === 'diskon' && (
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                      <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase font-bold block">
                        📍 Pilih Posisi Pasang 2D Diskon
                      </label>
                      <div className="flex gap-2.5">
                        {[
                          { key: 'belakang', label: '2D Belakang (Utama - 70x)', desc: 'Standard belakang' },
                          { key: 'depan', label: '2D Depan (65x)', desc: '2 digit angka pertama' },
                          { key: 'tengah', label: '2D Tengah (65x)', desc: '2 digit angka jajaran tengah' },
                        ].map((pos) => {
                          const isSelected = hadiah2DPosition === pos.key;
                          return (
                            <button
                              key={pos.key}
                              onClick={() => setHadiah2DPosition(pos.key)}
                              className={`flex-1 p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-blue-600/10 border-blue-500 text-blue-400 font-bold'
                                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'
                              }`}
                            >
                              <div className="text-sm font-bold">{pos.label}</div>
                              <div className="text-xs text-slate-500 mt-1">{pos.desc}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Category Section: Prize Category Selector inside Prize 123 mode */}
                  {hadiahBetMode === 'prize123' && (
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                      <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase font-bold block">
                        🏅 Pilih Tarikan Kemenangan Prize
                      </label>
                      <div className="flex gap-2">
                        {[
                          { key: 'prize1', label: 'Prize 1 (Juara Utama)', desc: 'Hadiah tertinggi dari draw resmi' },
                          { key: 'prize2', label: 'Prize 2 (Juara Kedua)', desc: 'Tarikan angka kocokan kedua' },
                          { key: 'prize3', label: 'Prize 3 (Juara Ketiga)', desc: 'Tarikan angka kocokan ketiga' },
                        ].map((prz) => {
                          const isSelected = hadiahPrizeCategory === prz.key;
                          return (
                            <button
                              key={prz.key}
                              onClick={() => setHadiahPrizeCategory(prz.key)}
                              className={`flex-1 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-amber-500/10 border-amber-500/70 text-amber-400 font-bold'
                                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'
                              }`}
                            >
                              <div className="text-xs font-bold">{prz.label}</div>
                              <div className="text-[9px] text-slate-500 mt-0.5">{prz.desc}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Category Section: Dasar Kei select */}
                  {hadiahBetType === 'dasar' && (
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
                      <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase font-bold block">
                        ⚖️ Pilih Sisi Tebakan Dasar (Set Kei)
                      </label>
                      <div className="flex gap-2">
                        {[
                          { key: 'besar', label: 'Besar (-25% Kei)', desc: 'Menebak angka besar' },
                          { key: 'kecil', label: 'Kecil (10% Kei)', desc: 'Menebak angka kecil' },
                          { key: 'ganjil', label: 'Ganjil (-25% Kei)', desc: 'Menebak angka ganjil' },
                          { key: 'genap', label: 'Genap (10% Kei)', desc: 'Menebak angka genap' },
                        ].map((tei) => {
                          const isSelected = hadiahDasarKeiType === tei.key;
                          return (
                            <button
                              key={tei.key}
                              onClick={() => setHadiahDasarKeiType(tei.key)}
                              className={`flex-1 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                                isSelected
                                  ? 'bg-rose-500/10 border-rose-500/60 text-rose-400 font-bold'
                                  : 'bg-slate-950 border-slate-900 text-slate-400 hover:bg-slate-900'
                              }`}
                            >
                              <div className="text-xs font-bold uppercase">{tei.label}</div>
                              <div className="text-[9px] text-slate-500 mt-0.5">{tei.desc}</div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Category Section: Colok Match Multipliers */}
                  {['colok_bebas', 'colok_macau', 'colok_naga', 'colok_bebas_2d', 'colok_bebas_4d'].includes(hadiahBetType) && (
                    <div className="space-y-2 bg-slate-900/60 p-4 rounded-2xl border border-slate-850">
                      <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase font-bold block">
                        🎯 Jumlah Angka Keluar / Cocok Jitu dalam Tarikan
                      </label>
                      <p className="text-[10px] text-slate-400">
                        Jika angka tebakan Anda ditarik joss berkali-kali pada hasil draw, perkalian jackpot naik!
                      </p>
                      <div className="flex gap-2.5">
                        {hadiahBetType === 'colok_bebas' && [1, 2, 3, 4].map((ct) => (
                          <button
                            key={ct}
                            onClick={() => setHadiahColokMatchCount(ct)}
                            className={`flex-1 py-2 rounded-xl border text-xs font-mono font-black transition cursor-pointer ${
                              hadiahColokMatchCount === ct
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'bg-slate-950 border-slate-905 text-slate-500 hover:text-white'
                            }`}
                          >
                            {ct}x Cocok
                          </button>
                        ))}
                        {(hadiahBetType === 'colok_macau' || hadiahBetType === 'colok_bebas_2d') && [2, 3, 4].map((ct) => (
                          <button
                            key={ct}
                            onClick={() => setHadiahColokMatchCount(ct)}
                            className={`flex-1 py-2 rounded-xl border text-xs font-mono font-black transition cursor-pointer ${
                              hadiahColokMatchCount === ct
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'bg-slate-950 border-slate-905 text-slate-500 hover:text-white'
                            }`}
                          >
                            Cocok {ct} Angka
                          </button>
                        ))}
                        {hadiahBetType === 'colok_bebas_4d' && [2, 3].map((ct) => (
                          <button
                            key={ct}
                            onClick={() => setHadiahColokMatchCount(ct)}
                            className={`flex-1 py-2 rounded-xl border text-xs font-mono font-black transition cursor-pointer ${
                              hadiahColokMatchCount === ct
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'bg-slate-950 border-slate-905 text-slate-500 hover:text-white'
                            }`}
                          >
                            Cocok {ct} Angka
                          </button>
                        ))}
                        {hadiahBetType === 'colok_naga' && [3, 4].map((ct) => (
                          <button
                            key={ct}
                            onClick={() => setHadiahColokMatchCount(ct)}
                            className={`flex-1 py-2 rounded-xl border text-xs font-mono font-black transition cursor-pointer ${
                              hadiahColokMatchCount === ct
                                ? 'bg-blue-600 border-blue-500 text-white'
                                : 'bg-slate-950 border-slate-905 text-slate-500 hover:text-white'
                            }`}
                          >
                            Cocok {ct} Angka
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Bet Amount Input */}
                <div className="space-y-2">
                  <label className="text-[11px] font-mono font-bold tracking-wider text-slate-400 uppercase font-bold block">
                    💵 Masukkan Jumlah Taruhan Pasang (Rupiah)
                  </label>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm text-slate-500 font-black">Rp</span>
                    <input
                      type="text"
                      value={hadiahBetAmount.toLocaleString('id-ID')}
                      onChange={(e) => {
                        const val = parseInt(e.target.value.replace(/[^0-9]/g, ''), 10);
                        setHadiahBetAmount(isNaN(val) ? 0 : val);
                      }}
                      className="w-full bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-blue-500 placeholder:text-slate-600 rounded-xl pl-11 pr-4 py-3 text-sm sm:text-base font-mono font-black tracking-wider text-white outline-hidden transition-all"
                    />
                  </div>
                  {/* Quick Increment Keys */}
                  <div className="grid grid-cols-4 gap-2">
                    {[
                      { label: '+1.000', value: 1000 },
                      { label: '+5.000', value: 5000 },
                      { label: '+10.000', value: 10000 },
                      { label: '+50.000', value: 50000 },
                    ].map((btn) => (
                      <button
                        key={btn.label}
                        onClick={() => setHadiahBetAmount(prev => prev + btn.value)}
                        className="py-1 px-2.5 bg-slate-900/80 hover:bg-slate-800 rounded-lg text-[10px] font-black text-slate-450 hover:text-white transition cursor-pointer border border-slate-800"
                      >
                        {btn.label}
                      </button>
                    ))}
                    <button
                      onClick={() => setHadiahBetAmount(1000)}
                      className="col-span-4 py-1.5 bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-lg text-[10px] uppercase font-black tracking-wide text-slate-500 hover:text-white transition cursor-pointer"
                    >
                      Reset Taruhan ke 1.000
                    </button>
                  </div>
                </div>

                {/* Live Real-time Calculated Output Cards */}
                {(() => {
                  const calc = calculatePayout();
                  return (
                    <div className="bg-slate-900/90 border-2 border-dashed border-indigo-500/40 p-5 md:p-6 rounded-2xl space-y-4 relative overflow-hidden shadow-2xl font-sans">
                      <div className="absolute top-0 right-0 py-1.5 px-3 bg-indigo-500/10 rounded-bl-xl border-l border-b border-indigo-500/20 text-[9px] font-mono text-indigo-400 font-extrabold uppercase tracking-widest select-none">
                        Rincian Tiket Kalkulasi
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 divide-y md:divide-y-0 md:divide-x divide-slate-800/80">
                        {/* Biaya Bayar Section (Cost) */}
                        <div className="space-y-1.5 pt-2 md:pt-0">
                          <span className="text-[10px] font-mono text-slate-400 font-bold uppercase tracking-wider block">Total Bayar Pasang (Net)</span>
                          <div className="text-2xl font-mono font-black text-emerald-400 mt-0.5">
                            {formatRupiah(calc.payAmt)}
                          </div>
                          
                          {/* Discount details or Kei */}
                          {calc.discPercent > 0 || calc.keiPercent !== 0 ? (
                            <div className="space-y-1 block mt-1.5">
                              {calc.discPercent > 0 && (
                                <div className="text-[10px] flex items-center gap-1.5">
                                  <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded font-mono font-black text-[9px]">
                                    Diskon {calc.discPercent}%
                                  </span>
                                  <span className="text-slate-500 line-through font-mono">
                                    {formatRupiah(calc.originalAmt)}
                                  </span>
                                </div>
                              )}
                              {calc.keiPercent !== 0 && (
                                <div className="text-[10px] flex items-center gap-1.5">
                                  <span className={`${calc.keiPercent < 0 ? 'bg-red-500/10 text-red-400 border-red-500/20' : 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'} border px-1.5 py-0.5 rounded font-mono font-black text-[9px]`}>
                                    Kei {calc.keiPercent}% ({calc.keiPercent < 0 ? 'Bayar Tambahan ' + formatRupiah(calc.originalAmt * Math.abs(calc.keiPercent)/100) : 'Potongan Spesial'})
                                  </span>
                                </div>
                              )}
                            </div>
                          ) : (
                            <span className="text-[10px] text-slate-500 font-medium block">Bayaran penuh 100% (Tanpa Diskon / Kei)</span>
                          )}
                        </div>

                        {/* Estimasi Kemenangan Section (Payout) */}
                        <div className="pl-0 md:pl-4 pt-3 md:pt-0 space-y-1.5">
                          {hadiahBetMode === 'bb' ? (
                            <div className="space-y-3.5">
                              <div>
                                <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider block">1. Menang Tepat (Tembus Lurus)</span>
                                <div className="text-xl font-mono font-black text-amber-400 shrink-0 mt-0.5">
                                  {formatRupiah(calc.bbTepatPrize)}
                                </div>
                                <span className="text-[9px] text-slate-500 font-bold font-mono">Kelipatan Jackpot: {calc.bbTepatPrize / calc.originalAmt}x</span>
                              </div>
                              <div className="border-t border-slate-850 pt-2">
                                <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider block">2. Menang Terbalik (Angka Bolak-Balik)</span>
                                <div className="text-lg font-mono font-black text-blue-400 shrink-0 mt-0.5">
                                  {formatRupiah(calc.bbTerbalikPrize)}
                                </div>
                                <span className="text-[9px] text-slate-500 font-bold font-mono">Kelipatan Jackpot: {calc.bbTerbalikPrize / calc.originalAmt}x</span>
                              </div>
                            </div>
                          ) : (
                            <>
                              <span className="text-[10px] font-mono text-yellow-500 font-bold uppercase tracking-wider block">
                                Estimasi Menang ({calc.prizeName})
                              </span>
                              <div className="text-3xl font-mono font-black text-yellow-500 shrink-0 mt-0.5 tracking-tight">
                                {formatRupiah(calc.mainPrize)}
                              </div>
                              <span className="text-[10px] text-slate-400 font-medium block mt-1.5 font-mono">
                                Kelipatan Jackpot Utama: <span className="text-white font-extrabold font-mono text-xs">x{calc.multiplier.toLocaleString('id-ID')}</span>
                              </span>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Brief details footer of invoice */}
                      <div className="bg-slate-950/70 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 leading-relaxed font-sans flex items-start gap-2">
                        <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                        <div>
                          Setiap hitungan disesuaikan dengan aturan pasar resmi. Naikkan nominal betting tiket lunas di bandar terpercaya Anda untuk mendapatkan multiplikasi hasil jackpot joss tertinggi.
                        </div>
                      </div>
                    </div>
                  );
                })()}

              </div>

              {/* Right Side: Tabular Comparison & Reference Rates (xl:col-span-5) */}
              <div className="xl:col-span-5 space-y-6">
                
                {/* Reference Table Table Card */}
                <div className="bg-slate-950/70 border border-slate-800 rounded-3xl p-6 shadow-2xl relative font-sans">
                  <div className="flex items-center gap-2 pb-4 border-b border-slate-850">
                    <span className="text-base">📋</span>
                    <h3 className="text-base font-display font-black tracking-wider text-white uppercase">
                      Tabel Acuan Model: {hadiahMarketModel === 'hokidraw' ? '🍀 HOKI DRAW 5D' : hadiahMarketModel === 'kingkong' ? '🦍 KINGKONG 4D' : hadiahMarketModel === 'totomali' ? '🇲🇱 TOTO MALI' : '🌎 SEMUA PASARAN'}
                    </h3>
                  </div>

                  {/* Table Tabular details - Rendered dynamically based on the selected market model! */}
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm sm:text-base font-semibold border-collapse">
                      <thead>
                        <tr className="border-b-2 border-slate-800 text-slate-300 text-xs sm:text-sm uppercase tracking-widest font-black">
                          <th className="py-3.5 sm:py-4">Game</th>
                          <th className="py-3.5 sm:py-4">Mode</th>
                          <th className="py-3.5 sm:py-4 text-center">Diskon</th>
                          <th className="py-3.5 sm:py-4 text-right">Hadiah</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-900 text-slate-200">
                        {hadiahMarketModel === 'hokidraw' ? (
                          // Hoki draw table specs
                          <>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">5D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">38%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x88.000<br/>x50.000<br/>x50.000<br/>x350</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">4D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">20%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x10.000<br/>x7.000<br/>x5.000<br/>x180</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">3D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">20%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x1.000<br/>x750<br/>x500<br/>x75</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">2D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-455 font-black text-sm sm:text-base md:text-lg">20%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x100<br/>x75<br/>x80<br/>x15</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">Colok Bebas</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">Bebas (Angka)</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-550 text-xs sm:text-sm md:text-base">0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-blue-300 font-extrabold text-sm sm:text-base md:text-lg">x0.9 per digit</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">Colok 2D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">Sesuai Cocok Jitu</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-550 text-xs sm:text-sm md:text-base">0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-blue-300 font-extrabold text-sm sm:text-base md:text-lg">x4 s/d x200</td>
                            </tr>
                          </>
                        ) : hadiahMarketModel === 'kingkong' ? (
                          // King kong table specs
                          <>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">4D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">33%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x10.000<br/>x6.000<br/>x4.000<br/>x200</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">3D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">24%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x1.000<br/>x700<br/>x400<br/>x100</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">2D</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-455 font-black text-sm sm:text-base md:text-lg">15%</span><br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x100<br/>x80<br/>x70<br/>x20</td>
                            </tr>
                          </>
                        ) : hadiahMarketModel === 'totomali' ? (
                          // Toto mali table specs
                          <>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">4D Mali</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>Prize 1<br/>Prize 2<br/>Prize 3</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">66.5%</span><br/>0%<br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x10.000<br/>x3.000<br/>x6.500<br/>x2.100<br/>x1.100</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">3D Mali</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON<br/>Prize 1<br/>Prize 2<br/>Prize 3</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-455 font-black text-sm sm:text-base md:text-lg">59.5%</span><br/>0%<br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x1.000<br/>x400<br/>x650<br/>x210<br/>x110</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all">
                              <td className="py-3.5 sm:py-4.5 font-black text-white text-base sm:text-lg">2D Mali</td>
                              <td className="py-3.5 sm:py-4.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base font-medium leading-relaxed">FULL<br/>DISKON (Blk)<br/>DISKON (Dpn/Tgh)<br/>Prize 1 (2Ddtb)<br/>Prize 2 (Tepat)<br/>Prize 3 (2Db)</td>
                              <td className="py-3.5 sm:py-4.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">29.5%</span><br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">29.5%</span><br/>0%<br/>0%<br/>0%</td>
                              <td className="py-3.5 sm:py-4.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x100<br/>x70<br/>x65<br/>x70<br/>x20<br/>x8</td>
                            </tr>
                          </>
                        ) : (
                          // Semua Pasaran Table specs (Standard)
                          <>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-transform duration-200">
                              <td className="py-4.5 sm:py-5.5 font-black text-white text-base sm:text-lg">4D</td>
                              <td className="py-4.5 sm:py-5.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">Full Bet<br/>Diskon Bet<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-4.5 sm:py-5.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">66.5%</span><br/>0%<br/>0%</td>
                              <td className="py-4.5 sm:py-5.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x10.000<br/>x3.000<br/>x4.000<br/>x200</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-transform duration-200">
                              <td className="py-4.5 sm:py-5.5 font-black text-white text-base sm:text-lg">3D</td>
                              <td className="py-4.5 sm:py-5.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">Full Bet<br/>Diskon Bet<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-4.5 sm:py-5.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-455 font-black text-sm sm:text-base md:text-lg">59.5%</span><br/>0%<br/>0%</td>
                              <td className="py-4.5 sm:py-5.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x1.000<br/>x400<br/>x400<br/>x100</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-transform duration-200">
                              <td className="py-4.5 sm:py-5.5 font-black text-white text-base sm:text-lg">2D</td>
                              <td className="py-4.5 sm:py-5.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">Full Bet<br/>Diskon Bet (Blk)<br/>Diskon (Dpn/Tgh)<br/>BB Tepat<br/>BB Terbalik</td>
                              <td className="py-4.5 sm:py-5.5 text-center font-mono text-slate-400 text-xs sm:text-sm md:text-base leading-relaxed">0%<br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">29.5%</span><br/><span className="text-emerald-450 font-black text-sm sm:text-base md:text-lg">29.5%</span><br/>0%<br/>0%</td>
                              <td className="py-4.5 sm:py-5.5 text-right font-mono text-amber-400 font-black text-sm sm:text-base md:text-lg leading-relaxed">x100<br/>x70<br/>x65<br/>x70<br/>x20</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-transform duration-200">
                              <td className="py-4.5 sm:py-5.5 font-black text-white text-base sm:text-lg">Colok Bebas</td>
                              <td className="py-4.5 sm:py-5.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">Standard Match (1x)<br/>Match (2x)<br/>Match (3x)</td>
                              <td className="py-4.5 sm:py-5.5 text-center font-mono text-emerald-400 font-extrabold text-sm sm:text-base md:text-lg">6%</td>
                              <td className="py-4.5 sm:py-5.5 text-right font-mono text-blue-300 font-black text-sm sm:text-base md:text-lg leading-relaxed">x1.5<br/>x3.0<br/>x4.5</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all duration-200">
                              <td className="py-4.5 sm:py-5.5 font-black text-white text-base sm:text-lg">Colok Macau</td>
                              <td className="py-4.5 sm:py-5.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">Cocok 2 Digit<br/>Cocok 3 Digit<br/>Cocok 4 Digit</td>
                              <td className="py-4.5 sm:py-5.5 text-center font-mono text-emerald-400 font-extrabold text-sm sm:text-base md:text-lg">10%</td>
                              <td className="py-4.5 sm:py-5.5 text-right font-mono text-blue-300 font-black text-sm sm:text-base md:text-lg leading-relaxed">x7<br/>x11<br/>x18</td>
                            </tr>
                            <tr className="hover:bg-slate-900/40 border-b border-slate-900/50 transition-all duration-200">
                              <td className="py-4.5 sm:py-5.5 font-black text-white text-base sm:text-lg">Colok Naga</td>
                              <td className="py-4.5 sm:py-5.5 font-mono text-slate-300 text-xs sm:text-sm md:text-base leading-relaxed">Cocok 3 Digit<br/>Cocok 4 Digit</td>
                              <td className="py-4.5 sm:py-5.5 text-center font-mono text-emerald-400 font-extrabold text-sm sm:text-base md:text-lg">10%</td>
                              <td className="py-4.5 sm:py-5.5 text-right font-mono text-blue-300 font-black text-sm sm:text-base md:text-lg leading-relaxed">x23<br/>x35</td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>

                  <p className="text-[10px] text-slate-500 leading-normal mt-4 border-t border-slate-900 pt-3 font-sans">
                    *Tabel acuan di atas disesuaikan dinamis berdasarkan model pasar yang Anda pilih di samping kiri kalkulator.
                  </p>
                </div>

                {/* Brief Guide Cards */}
                <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-3xl space-y-4 font-sans">
                  <h4 className="text-xs font-mono font-bold tracking-wider text-slate-400 uppercase flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-blue-500 shrink-0" />
                    Panduan Singkat Taruhan Colok
                  </h4>
                  <ul className="space-y-3.5 text-xs text-slate-300 leading-relaxed">
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                      <div>
                        <strong className="text-white block font-medium">Colok Bebas:</strong>
                        Menebak 1 digit jitu di as, kop, kepala, atau ekor secara acak jitu.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                      <div>
                        <strong className="text-white block font-medium">Colok Macau / Bebas 2D:</strong>
                        Menebak 2 digit angka bebas yang akan ditarik keluar joss di sembarang barisan.
                      </div>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full mt-1.5 shrink-0" />
                      <div>
                        <strong className="text-white block font-medium">Colok Naga / Bebas 3D:</strong>
                        Menebak jitu 3 digit angka bebas yang akan terbit lurus joss di jajaran draw.
                      </div>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

          </motion.div>
        ) : activeSubTab === 'checker' ? (
          <motion.div
            key="checker-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-6 w-full z-10"
          >
            {activeMarket ? (
              <div className="bg-slate-950/70 border border-slate-800 rounded-3xl p-6 md:p-8 shadow-2xl mt-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-850">
                  <div className="space-y-1">
                    <h3 className="text-lg font-display font-black tracking-wider text-white uppercase flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                      <span>⚡ CEK KEMENANGAN OTOMATIS (WIN CHECKER)</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      Masukkan hasil result dan angka pasangan Anda, atau klik cepat angka prediksi dari daftar di samping untuk menguji status menang/kalah seketika.
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping shrink-0" />
                    <span className="text-[10px] sm:text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest bg-emerald-500/10 px-2.5 py-1 rounded-md border border-emerald-500/15">
                      Live Engine Active
                    </span>
                  </div>
                </div>

                {/* Input grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  
                  {/* Section A: Draw Result Input / Generator */}
                  <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <label className="text-xs font-mono font-bold tracking-wide text-slate-300 uppercase flex items-center gap-1.5">
                        <span>🎯</span> Hasil Result Pasar (Keluaran)
                      </label>
                      <button
                        type="button"
                        onClick={() => {
                          const count = hadiahResultDigits;
                          const r1 = count === 4
                            ? Math.floor(1000 + Math.random() * 9000).toString()
                            : Math.floor(10000 + Math.random() * 90000).toString();
                          const r2 = count === 4
                            ? Math.floor(1000 + Math.random() * 9000).toString()
                            : Math.floor(10000 + Math.random() * 90000).toString();
                          const r3 = count === 4
                            ? Math.floor(1000 + Math.random() * 9000).toString()
                            : Math.floor(10000 + Math.random() * 90000).toString();
                          setHadiahDrawResult(r1);
                          setHadiahDrawResult2(r2);
                          setHadiahDrawResult3(r3);
                        }}
                        className="text-[10px] font-mono font-bold px-2 py-1 rounded border transition-all bg-slate-950 hover:bg-slate-850 text-blue-400 hover:text-blue-300 border-slate-800 cursor-pointer"
                      >
                        🎲 Acak Result 3 Prize ({hadiahResultDigits} Digit)
                      </button>
                    </div>

                    {/* Digits Mode Toggle / Selector */}
                    <div className="flex items-center gap-2 p-1.5 bg-slate-950/80 rounded-xl border border-slate-850">
                      <span className="text-[10px] font-mono font-bold text-slate-400 pl-2 uppercase tracking-wide">Tipe Digit Result:</span>
                      <div className="flex gap-1 ml-auto">
                        <button
                          type="button"
                          onClick={() => setHadiahResultDigits(4)}
                          className={`px-3 py-1 text-[10.5px] font-black font-mono rounded-lg transition-all cursor-pointer ${
                            hadiahResultDigits === 4
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                          }`}
                        >
                          4 DIGIT
                        </button>
                        <button
                          type="button"
                          onClick={() => setHadiahResultDigits(5)}
                          className={`px-3 py-1 text-[10.5px] font-black font-mono rounded-lg transition-all cursor-pointer ${
                            hadiahResultDigits === 5
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'text-slate-400 hover:text-white hover:bg-slate-900/40'
                          }`}
                        >
                          5 DIGIT
                        </button>
                      </div>
                    </div>
                    
                    <div className="space-y-3.5" id="hoki-draw-3prizes-container">
                      {/* Prize 1 */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-black text-amber-500 uppercase flex items-center gap-1">
                          <span>🥇</span> PRIZE 1 RESULT ({hadiahResultDigits} DIGIT)
                        </span>
                        <div className="relative">
                          <input
                            type="text"
                            maxLength={hadiahResultDigits}
                            placeholder={hadiahResultDigits === 4 ? "Misal: 5832" : "Misal: 15832"}
                            value={hadiahDrawResult}
                            onChange={(e) => setHadiahDrawResult(e.target.value.replace(/[^0-9]/g, ''))}
                            className="w-full text-center text-xl font-mono font-black tracking-[0.25em] border-2 rounded-2xl py-2.5 px-4 outline-hidden transition-all uppercase bg-slate-950/90 text-white border-slate-800 focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/15"
                          />
                        </div>
                      </div>

                      {/* Prize 2 */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-black text-slate-400 uppercase flex items-center gap-1">
                          <span>🥈</span> PRIZE 2 RESULT ({hadiahResultDigits} DIGIT)
                        </span>
                        <div className="relative">
                          <input
                            type="text"
                            maxLength={hadiahResultDigits}
                            placeholder={hadiahResultDigits === 4 ? "Misal: 2947" : "Misal: 29471"}
                            value={hadiahDrawResult2}
                            onChange={(e) => setHadiahDrawResult2(e.target.value.replace(/[^0-9]/g, ''))}
                            className="w-full text-center text-xl font-mono font-black tracking-[0.25em] border-2 rounded-2xl py-2.5 px-4 outline-hidden transition-all uppercase bg-slate-950/90 text-white border-slate-800 focus:border-slate-500 focus:ring-4 focus:ring-slate-500/15"
                          />
                        </div>
                      </div>

                      {/* Prize 3 */}
                      <div className="space-y-1">
                        <span className="text-[10px] font-mono font-black text-amber-700 uppercase flex items-center gap-1">
                          <span>🥉</span> PRIZE 3 RESULT ({hadiahResultDigits} DIGIT)
                        </span>
                        <div className="relative">
                          <input
                            type="text"
                            maxLength={hadiahResultDigits}
                            placeholder={hadiahResultDigits === 4 ? "Misal: 3749" : "Misal: 83749"}
                            value={hadiahDrawResult3}
                            onChange={(e) => setHadiahDrawResult3(e.target.value.replace(/[^0-9]/g, ''))}
                            className="w-full text-center text-xl font-mono font-black tracking-[0.25em] border-2 rounded-2xl py-2.5 px-4 outline-hidden transition-all uppercase bg-slate-950/90 text-white border-slate-800 focus:border-amber-700 focus:ring-4 focus:ring-amber-700/15"
                          />
                        </div>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-normal">
                      *Ini adalah hasil draw harian untuk pasaran <strong className="text-blue-400">{activeMarket.name}</strong>. Anda dapat menginput manual setelah mengisi angka bet.
                    </p>
                  </div>

                  {/* Section B: Betting Number Input & Predicted Quick Clicker */}
                  <div className="bg-slate-900/40 p-5 rounded-2xl border border-slate-800/80 space-y-4">
                    <label className="block text-xs font-mono font-bold tracking-wide text-slate-300 uppercase">
                      <span>💵</span> Angka Bettingan (Tebakan Anda)
                    </label>
                    
                    <div className="relative">
                      <input
                        type="text"
                        maxLength={5}
                        placeholder="Masukkan Pasangan Tebakan (Maksimal 5 Digit)..."
                        value={hadiahBetNumbers}
                        onChange={(e) => setHadiahBetNumbers(e.target.value.replace(/[^0-9]/g, ''))}
                        className="w-full text-center bg-slate-950/90 text-2xl font-mono font-black tracking-[0.2em] text-white border-2 border-slate-800 focus:border-blue-500 rounded-2xl py-4 px-4 outline-hidden transition-all focus:ring-4 focus:ring-blue-500/15"
                      />
                      <div className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[10px] font-mono font-extrabold text-slate-500 bg-slate-900/80 px-2 py-0.5 rounded border border-slate-800">
                        {hadiahBetType} LIVE
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 leading-normal flex flex-wrap items-center justify-between gap-2">
                      <span>*Tipe permainan aktif adalah <strong className="text-blue-400">{hadiahBetType}</strong>. Masukkan nomor tebakan untuk menguji kemenangan (Bebas, Max 5 Digit).</span>
                      {hadiahBetNumbers.length > 0 && (
                        hadiahBetNumbers.length <= 5 ? (
                          <span className="text-emerald-400 font-bold font-mono">✅ {hadiahBetNumbers.length} Digit OK (Max 5)</span>
                        ) : null
                      )}
                    </p>
                  </div>

                </div>

                {(() => {
                  const betStr = hadiahBetNumbers.trim();
                  const resultStr = hadiahDrawResult.trim();
                  const digitsOnly = betStr.replace(/[^0-9]/g, '');

                  if (digitsOnly.length < 1 || digitsOnly.length > 5) {
                    return null;
                  }

                  // Auto-resolve specific sub-wagers from digits
                  const default5DBet = digitsOnly.slice(-5);
                  const default4DBet = digitsOnly.slice(-4);
                  const default3DBet = digitsOnly.slice(-3);
                  const default2DBelakangBet = digitsOnly.slice(-2);
                  const default2DTengahBet = digitsOnly.length >= 3 ? (digitsOnly.length >= 4 ? digitsOnly.slice(1, 3) : digitsOnly.slice(0, 2)) : digitsOnly.slice(-2);
                  const default2DDepanBet = digitsOnly.length >= 4 ? digitsOnly.slice(0, 2) : digitsOnly.slice(-2);
                  const defaultColokBebasBet = digitsOnly.length > 0 ? digitsOnly[digitsOnly.length - 1] : '8';
                  const defaultColokMacauBet = digitsOnly.length >= 2 ? digitsOnly.slice(-2) : (digitsOnly + '8').slice(-2);
                  const defaultColokNagaBet = digitsOnly.length >= 3 ? digitsOnly.slice(-3) : (digitsOnly + '83').slice(-3);
                  const defaultColokJituBet = digitsOnly.length > 0 ? digitsOnly[digitsOnly.length - 1] : '8';

                  let defaultShioBet = "Naga";
                  if (digitsOnly.length >= 2) {
                    const last2DVal = parseInt(digitsOnly.slice(-2), 10);
                    if (!isNaN(last2DVal)) {
                      defaultShioBet = findShioNameFor2D(last2DVal);
                    }
                  } else if (betStr && isNaN(parseInt(betStr, 10))) {
                    defaultShioBet = betStr;
                  }

                  // Precise Payout Resolver for Win Checker
                  const getEstimatedCheckerWinnings = (gameKey: string, statusText: string, isWin: boolean, isTerbalik: boolean) => {
                    if (!isWin) return 0;
                    const amt = hadiahBetAmount || 1000;
                    
                    // 5D Special
                    if (gameKey === '5D') {
                      if (hadiahMarketModel === 'hokidraw') {
                        if (isTerbalik) return amt * 350;
                        return hadiahCheckerMode === 'diskon' ? amt * 50000 : amt * 88000;
                      } else {
                        if (isTerbalik) return amt * 355;
                        return hadiahCheckerMode === 'diskon' ? amt * 50000 : amt * 88000;
                      }
                    }
                    
                    // 4D
                    if (gameKey === '4D') {
                      if (hadiahCheckerMode === 'prize123') {
                        if (statusText.includes('Prize 1')) return amt * (hadiahMarketModel === 'hokidraw' ? 7000 : 6500);
                        if (statusText.includes('Prize 2')) return amt * (hadiahMarketModel === 'hokidraw' ? 2200 : 2100);
                        if (statusText.includes('Prize 3')) return amt * (hadiahMarketModel === 'hokidraw' ? 1200 : 1100);
                        return amt * 1100;
                      }
                      if (isTerbalik) return amt * (hadiahMarketModel === 'hokidraw' ? 180 : 200);
                      if (hadiahCheckerMode === 'diskon') return amt * (hadiahMarketModel === 'hokidraw' ? 7000 : 3000);
                      return amt * (hadiahMarketModel === 'hokidraw' ? 10000 : 9300);
                    }
                    
                    // 3D
                    if (gameKey === '3D') {
                      if (hadiahCheckerMode === 'prize123') {
                        if (statusText.includes('Prize 1')) return amt * (hadiahMarketModel === 'hokidraw' ? 750 : 650);
                        if (statusText.includes('Prize 2')) return amt * (hadiahMarketModel === 'hokidraw' ? 220 : 210);
                        if (statusText.includes('Prize 3')) return amt * (hadiahMarketModel === 'hokidraw' ? 120 : 110);
                        return amt * 110;
                      }
                      if (isTerbalik) return amt * (hadiahMarketModel === 'hokidraw' ? 75 : 100);
                      if (hadiahCheckerMode === 'diskon') return amt * (hadiahMarketModel === 'hokidraw' ? 750 : 400);
                      return amt * (hadiahMarketModel === 'hokidraw' ? 1000 : 970);
                    }
                    
                    // 2D Positions
                    if (gameKey === '2D_B' || gameKey === '2D_T' || gameKey === '2D_D') {
                      if (hadiahCheckerMode === 'prize123') {
                        if (statusText.includes('Prize 1')) return amt * 70;
                        if (statusText.includes('Prize 2')) return amt * 20;
                        if (statusText.includes('Prize 3')) return amt * 8;
                        return amt * 8;
                      }
                      if (isTerbalik) return amt * (hadiahMarketModel === 'hokidraw' ? 15 : 20);
                      if (hadiahCheckerMode === 'diskon') {
                        if (gameKey === '2D_T' || gameKey === '2D_D') return amt * 65;
                        return amt * (hadiahMarketModel === 'hokidraw' ? 75 : 70);
                      }
                      return amt * (hadiahMarketModel === 'hokidraw' ? 100 : 97);
                    }
                    
                    // Side/colok games
                    if (gameKey === 'colok_bebas') return amt * 1.5;
                    if (gameKey === 'colok_macau') return amt * 6;
                    if (gameKey === 'colok_naga') return amt * 20;
                    if (gameKey === 'colok_jitu') return amt * 8;
                    if (gameKey === 'shio') return amt * 9.5;
                    
                    return 0;
                  };

                  const checkList = [
                    { key: '5D', name: 'Taruhan 5D (Spesial 5D)', bet: default5DBet || '15832', betType: '5D', position: 'belakang' },
                    { key: '4D', name: 'Taruhan 4D', bet: default4DBet || '5832', betType: '4D', position: 'belakang' },
                    { key: '3D', name: 'Taruhan 3D', bet: default3DBet || '832', betType: '3D', position: 'belakang' },
                    { key: '2D_B', name: '2D Belakang (Kepala Ekor)', bet: default2DBelakangBet || '32', betType: '2D', position: 'belakang' },
                    { key: '2D_T', name: '2D Tengah (Kop Kepala)', bet: default2DTengahBet || '83', betType: '2D', position: 'tengah' },
                    { key: '2D_D', name: '2D Depan (As Kop)', bet: default2DDepanBet || '58', betType: '2D', position: 'depan' },
                    { key: 'colok_bebas', name: 'Colok Bebas', bet: defaultColokBebasBet, betType: 'colok_bebas', position: 'belakang' },
                    { key: 'colok_macau', name: 'Colok Macau / Bebas 2D', bet: defaultColokMacauBet, betType: 'colok_macau', position: 'belakang' },
                    { key: 'colok_naga', name: 'Colok Naga / Bebas 3D', bet: defaultColokNagaBet, betType: 'colok_naga', position: 'belakang' },
                    { key: 'colok_jitu', name: 'Colok Jitu', bet: defaultColokJituBet, betType: 'colok_jitu', position: 'belakang' },
                    { key: 'shio', name: 'Taruhan Shio', bet: defaultShioBet, betType: 'shio', position: 'belakang' }
                  ];

                  // Dynamically suffix the game name badges depending on checking mode
                  const modeSuffix = 
                    hadiahCheckerMode === 'diskon' ? ' Diskon' : 
                    hadiahCheckerMode === 'full' ? ' (Full)' : 
                    hadiahCheckerMode === 'bb' ? ' (BB)' : ' (Prize 1-2-3)';

                  const checkTabsConfig = [
                    { id: 'all', label: '📋 MATRIX SEMUA GAME', desc: 'Comparative Multi-Check' },
                    { id: '5D', label: `⭐ Taruhan 5D${modeSuffix}`, desc: 'Uji Spesial 5D' },
                    { id: '4D', label: `🎯 Taruhan 4D${modeSuffix}`, desc: 'Uji Format 4 Digit' },
                    { id: '3D', label: `🎰 Taruhan 3D${modeSuffix}`, desc: 'Uji Format 3 Digit' },
                    { id: '2D_B', label: `🌟 2D Belakang${modeSuffix}`, desc: 'Kepala Ekor' },
                    { id: '2D_T', label: `💫 2D Tengah${modeSuffix}`, desc: 'Kop Kepala' },
                    { id: '2D_D', label: `✨ 2D Depan${modeSuffix}`, desc: 'As Kop' },
                    { id: 'colok_bebas', label: '🔮 Colok Bebas', desc: 'Bebas Angka' },
                    { id: 'colok_macau', label: '⚡ Colok Macau', desc: 'Macau 2D' },
                    { id: 'colok_naga', label: '🐉 Colok Naga', desc: 'Naga 3D' },
                    { id: 'colok_jitu', label: '🎯 Colok Jitu', desc: 'Presisi Posisi' },
                    { id: 'shio', label: '🐾 Taruhan Shio', desc: 'Siklus Shio' }
                  ];

                  return (
                    <div className="space-y-6 w-full">
                      {/* Interactive Bet Mode Selector for Win Checker - Added based on user request */}
                      <div className="space-y-3 pt-4 border-t border-slate-900 pb-3">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] uppercase font-mono tracking-widest font-extrabold text-slate-400 flex items-center gap-1.5">
                            <span className="text-emerald-400">⚡</span> PILIH TIPE/MODE PERMAINAN YANG AKAN DIUJI:
                          </span>
                          <span className="text-[10px] text-blue-400 font-mono font-bold bg-blue-500/5 px-2.5 py-1 rounded-md border border-blue-500/10">
                            Bet Default: <strong className="text-blue-400">Rp {(hadiahBetAmount || 1000).toLocaleString('id-ID')}</strong>
                          </span>
                        </div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5">
                          {[
                            { key: 'diskon', label: '🧧 Taruhan DISKON', desc: 'Potongan potongan diskon ekstra besar' },
                            { key: 'full', label: '💎 Taruhan FULL (Tepat)', desc: 'Hasil jackpot maksimal lurus penuh' },
                            { key: 'bb', label: '🔄 Bolak Balik (BB)', desc: 'Menang bolak balik lurus/terbalik' },
                            { key: 'prize123', label: '🏆 Prize 1, 2, 3', desc: 'Peluang menang di ketiga Prize draw' },
                          ].map((mode) => {
                            const isSelected = hadiahCheckerMode === mode.key;
                            return (
                              <button
                                key={mode.key}
                                type="button"
                                onClick={() => setHadiahCheckerMode(mode.key)}
                                className={`p-3 rounded-xl border text-left flex flex-col justify-between cursor-pointer transition-all duration-200 ${
                                  isSelected
                                    ? 'bg-gradient-to-br from-blue-600/20 to-indigo-900/30 border-blue-500 text-blue-300 shadow-lg scale-[1.01]'
                                    : 'bg-slate-900 border-slate-800 text-slate-400 hover:bg-slate-850 hover:text-slate-300'
                                }`}
                              >
                                <span className={`text-xs font-black block ${isSelected ? 'text-white' : 'text-slate-300'}`}>{mode.label}</span>
                                <span className={`text-[10px] mt-1 block leading-tight ${isSelected ? 'text-blue-200/70' : 'text-slate-500'}`}>{mode.desc}</span>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* Tab Selectors for Checking Game Type */}
                      <div className="space-y-3 pt-2">
                        <div className="grid grid-cols-1 lg:grid-cols-4 gap-3">
                          {/* Primary Button for Matrix */}
                          <button
                            type="button"
                            onClick={() => setHadiahCheckerTab('all')}
                            className={`lg:col-span-1 p-4 rounded-2xl border text-left transition-all duration-300 relative overflow-hidden group cursor-pointer flex flex-col justify-between h-full ${
                              hadiahCheckerTab === 'all'
                                ? 'bg-gradient-to-br from-blue-600 to-indigo-700 border-indigo-500 text-white shadow-xl shadow-indigo-950/20 font-bold'
                                : 'bg-slate-900/50 hover:bg-slate-850 border-slate-800 text-slate-400 hover:text-slate-200'
                            }`}
                          >
                            <div>
                              <span className="block text-sm sm:text-base font-display font-black tracking-wide">📋 MULTI-CHECK MATRIX</span>
                              <span className="block text-xs opacity-80 mt-1 leading-snug">
                                Pemetaan hasil semua permainan sekaligus secara instan
                              </span>
                            </div>
                            <span className={`text-[11px] font-mono mt-4 self-end px-3 py-1 rounded-full ${
                              hadiahCheckerTab === 'all' ? 'bg-blue-700/80 text-white' : 'bg-slate-950 text-slate-500'
                            }`}>
                              Satu Matrix ⭐
                            </span>
                          </button>

                          {/* Secondary grid of individual game buttons */}
                          <div className="lg:col-span-3 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 p-2 bg-slate-900 border border-slate-800 rounded-2xl">
                            {checkTabsConfig.filter(t => t.id !== 'all').map(tab => {
                              const isActive = hadiahCheckerTab === tab.id;
                              return (
                                <button
                                  key={tab.id}
                                  type="button"
                                  onClick={() => setHadiahCheckerTab(tab.id)}
                                  className={`p-2.5 rounded-xl text-left transition-all duration-200 cursor-pointer flex flex-col justify-center border ${
                                    isActive
                                      ? 'bg-blue-600 border-indigo-400 text-white shadow-md font-bold scale-[1.01]'
                                      : 'bg-transparent border-transparent hover:bg-slate-850 hover:text-slate-200 text-slate-400'
                                  }`}
                                >
                                  <span className="text-xs sm:text-sm font-display font-black leading-tight block truncate">
                                    {tab.label}
                                  </span>
                                  <span className={`text-[10px] sm:text-xs block mt-0.5 truncate ${isActive ? 'text-blue-100' : 'text-slate-500'}`}>
                                    {tab.desc}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>

                      {/* Section C: Win/Loss Calculation Result Banner & Detailed Explanation */}
                      {hadiahCheckerTab !== 'all' ? (
                        (() => {
                          const selectedItem = checkList.find(x => x.key === hadiahCheckerTab) || checkList[1];
                          const evalSummary = checkTogelWin(
                            selectedItem.bet,
                            resultStr,
                            selectedItem.betType,
                            hadiahCheckerMode,
                            selectedItem.position,
                            hadiahMarketModel,
                            hadiahColokMatchCount,
                            hadiahDasarKeiType,
                            hadiahDrawResult2.trim(),
                            hadiahDrawResult3.trim()
                          );

                          // Determine payout estimation based on rules and whether they won
                          let estimatedWinAmt = getEstimatedCheckerWinnings(
                            selectedItem.key,
                            evalSummary.statusText,
                            evalSummary.isWin,
                            evalSummary.statusText.includes('Terbalik')
                          );

                          return (
                            <motion.div
                              key={`single-${selectedItem.key}-${selectedItem.bet}-${resultStr}-${hadiahCheckerMode}`}
                              initial={{ opacity: 0, scale: 0.98 }}
                              animate={{ opacity: 1, scale: 1 }}
                              className={`p-6 rounded-3xl border-2 transition-all duration-300 flex flex-col md:flex-row items-center gap-6 ${
                                evalSummary.isWin 
                                  ? 'bg-emerald-950/20 border-emerald-500/40 shadow-xl shadow-emerald-500/5' 
                                  : 'bg-slate-900/60 border-slate-800'
                              }`}
                            >
                              {/* Visual Status Indicator */}
                              <div className={`p-4 rounded-xl flex items-center justify-center shrink-0 border ${
                                evalSummary.isWin 
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                  : 'bg-slate-950 border-slate-800 text-slate-500'
                              }`}>
                                {evalSummary.isWin ? (
                                  <Award className="w-10 h-10 animate-bounce text-emerald-400" />
                                ) : (
                                  <AlertCircle className="w-10 h-10 text-slate-400" />
                                )}
                              </div>

                              {/* Text content explanation statement */}
                              <div className="space-y-2 flex-1 text-center md:text-left">
                                <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-2">
                                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500">
                                    STATUS KEPUTUSAN ({selectedItem.name}):
                                  </span>
                                  <span className={`text-xs font-black uppercase px-2.5 py-0.5 rounded-full border ${
                                    evalSummary.isWin 
                                      ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' 
                                      : 'bg-slate-950 border-slate-850 text-slate-400'
                                  }`}>
                                    {evalSummary.statusText}
                                  </span>
                                </div>
                                <h4 className={`text-base font-bold font-display ${evalSummary.isWin ? 'text-emerald-400' : 'text-slate-200'}`}>
                                  {evalSummary.isWin ? '🎉 Selamat Kemenangan Anda Terdeteksi Lunas!' : 'ℹ️ Status: tidak tepat'}
                                </h4>

                                {/* Short specs helper */}
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-6 gap-y-2.5 text-sm font-mono py-2.5 px-4 bg-slate-950/60 rounded-2xl border border-slate-900 w-fit max-w-full">
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400 font-bold uppercase">Nomor Uji:</span>
                                    <strong className="text-blue-300 font-black bg-blue-500/10 px-3 py-1 rounded-lg border border-blue-500/20 text-base tracking-wider">{selectedItem.bet}</strong>
                                  </div>
                                  <div className="w-1.5 h-1.5 bg-slate-800 rounded-full hidden sm:inline animate-pulse" />
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400 font-bold uppercase">Keluaran Draw:</span>
                                    <strong className="text-slate-200 font-black px-2 py-1 rounded-lg bg-slate-900 text-sm sm:text-base">{resultStr || "—"}</strong>
                                  </div>
                                  <div className="w-1.5 h-1.5 bg-slate-800 rounded-full hidden sm:inline animate-pulse" />
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400 font-bold uppercase">Diskon/Full/Prize:</span>
                                    <strong className="text-indigo-300 font-black px-2.5 py-1 rounded-lg bg-indigo-550/10 border border-indigo-500/20 text-xs sm:text-sm uppercase tracking-wide">{hadiahCheckerMode}</strong>
                                  </div>
                                </div>

                                <p className="text-xs text-slate-300 leading-relaxed font-sans max-w-3xl">
                                  {evalSummary.explanation}
                                </p>
                              </div>

                              {/* Payout Summary shortcut if win */}
                              {evalSummary.isWin && (
                                <div className="bg-emerald-500/5 p-4 rounded-xl border border-emerald-500/20 shrink-0 text-center space-y-1.5 w-full md:w-auto min-w-[180px]">
                                  <span className="block text-[9px] font-mono tracking-wider font-extrabold text-emerald-400/80 uppercase">ESTIMASI MENANG</span>
                                  <span className="block text-xl font-mono font-black text-amber-400">
                                    Rp {estimatedWinAmt.toLocaleString('id-ID')}
                                  </span>
                                  <span className="block text-[9px] font-sans text-slate-400">
                                    Betting: Rp {(hadiahBetAmount || 1000).toLocaleString('id-ID')}
                                  </span>
                                </div>
                              )}
                            </motion.div>
                          );
                        })()
                      ) : (
                        (() => {
                          const evalResults = checkList.map(item => {
                            const res = checkTogelWin(
                                item.bet,
                                resultStr,
                                item.betType,
                                hadiahCheckerMode,
                                item.position,
                                hadiahMarketModel,
                                hadiahColokMatchCount,
                                hadiahDasarKeiType,
                                hadiahDrawResult2.trim(),
                                hadiahDrawResult3.trim()
                            );

                            // Determine payout estimation based on rules and whether they won
                            let estimatedWinAmt = getEstimatedCheckerWinnings(
                              item.key,
                              res.statusText,
                              res.isWin,
                              res.statusText.includes('Terbalik')
                            );

                            return {
                              ...item,
                              res,
                              estimatedWinAmt
                            };
                          });

                          const winsOnly = evalResults.filter(x => x.res.isWin);
                          const totalWinnings = winsOnly.reduce((sum, current) => sum + current.estimatedWinAmt, 0);

                          return (
                            <div className="space-y-6">
                              
                              {/* Summary Header Card */}
                              <div className={`p-6 sm:p-7 rounded-2xl border flex flex-col lg:flex-row lg:items-center justify-between gap-6 transition-all ${
                                winsOnly.length > 0 
                                  ? 'bg-gradient-to-r from-emerald-950/40 via-slate-900/50 to-slate-900/40 border-emerald-500/40 shadow-xl' 
                                  : 'bg-slate-900/50 border-slate-800'
                              }`}>
                                <div className="space-y-2.5 text-center lg:text-left border-0">
                                  <span className="text-xs sm:text-sm font-mono font-black tracking-widest text-slate-300 uppercase block">
                                    📊 REKAPITULASI PEMETAAN HASIL (ALL GAMES)
                                  </span>
                                  <h4 className="text-base sm:text-lg md:text-xl font-black text-white leading-snug">
                                    {winsOnly.length > 0 
                                      ? `🔥 JACKPOT TERDETEKSI! Menang ${winsOnly.length} dari ${evalResults.length} jenis taruhan!` 
                                      : `ℹ️ Belum hoki. Hasil uji dari ${evalResults.length} jenis taruhan dinyatakan kalah.`
                                    }
                                  </h4>
                                  <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-4xl">
                                    Sistem otomatis mengurai tebakan utama Anda (<strong className="text-blue-300 font-extrabold font-mono text-sm sm:text-base bg-blue-500/10 px-2.5 py-1 rounded-lg border border-blue-500/15">{betStr || "Kosong"}</strong>) ke dalam masing-masing format panjang digit togel yang sesuai secara presisi.
                                  </p>
                                </div>

                                {winsOnly.length > 0 && (
                                  <div className="bg-emerald-500/10 px-6 py-4 rounded-2xl border border-emerald-500/35 text-center shrink-0 w-full lg:w-auto self-stretch lg:self-center flex flex-col justify-center">
                                    <span className="text-[11px] sm:text-xs font-mono font-black text-emerald-400 block uppercase tracking-wider">TOTAL POTENSI MENANG</span>
                                    <span className="text-2xl sm:text-3xl font-mono font-black text-amber-405 tracking-wide block mt-1.5">
                                      Rp {totalWinnings.toLocaleString('id-ID')}
                                    </span>
                                    <span className="text-[11px] sm:text-xs text-slate-400 block mt-1 font-semibold">Semua Kategori yang Tembus</span>
                                  </div>
                                )}
                              </div>

                              {/* Comparative Cards Matrix */}
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                                {evalResults.map((item, index) => (
                                  <div 
                                    key={item.key}
                                    className={`rounded-2xl p-5 border flex flex-col justify-between gap-4 transition-all duration-200 ${
                                      item.res.isWin 
                                        ? 'bg-emerald-950/15 border-emerald-500/30 shadow-md shadow-emerald-950/5 hover:border-emerald-500/50' 
                                        : 'bg-slate-900/20 border-slate-850 hover:border-slate-800'
                                    }`}
                                  >
                                    <div className="space-y-3">
                                      <div className="flex items-center justify-between gap-3 border-b border-slate-900 pb-3">
                                        <span className="text-base sm:text-lg md:text-xl font-display font-black text-white truncate">
                                          {item.name}
                                        </span>
                                        <span className={`text-xs sm:text-sm md:text-base font-mono font-black uppercase px-3 py-1.5 rounded-full border shrink-0 ${
                                          item.res.isWin 
                                            ? 'bg-emerald-500/15 border-emerald-500/20 text-emerald-400' 
                                            : 'bg-slate-950 border-slate-850 text-slate-500'
                                        }`}>
                                          {item.res.isWin ? 'TEMBUS 🎉' : 'KALAH ❌'}
                                        </span>
                                      </div>

                                      <div className="flex items-center justify-between font-mono py-2.5 border-y border-slate-950/40">
                                        <span className="text-slate-300 font-extrabold text-base sm:text-lg">Nomor Uji:</span>
                                        <span className="text-blue-300 font-black bg-blue-500/10 px-4 py-2 rounded-xl border border-blue-500/20 text-lg sm:text-xl md:text-2xl tracking-wider select-all cursor-pointer shadow-inner shadow-blue-900/5" title="Klik untuk menyalin">
                                          {item.bet}
                                        </span>
                                      </div>

                                      <p className="text-sm sm:text-base text-slate-200 leading-relaxed font-medium font-sans">
                                        {item.res.explanation}
                                      </p>
                                    </div>

                                    {/* Footer section inside card showing estimated winnings */}
                                    {item.res.isWin && (
                                      <div className="pt-2.5 border-t border-emerald-950/40 mt-1.5 flex items-center justify-between gap-2 text-xs sm:text-sm">
                                        <span className="text-[11px] sm:text-xs text-emerald-400 font-bold uppercase font-mono">MULTIPLICATION:</span>
                                        <span className="font-mono font-black text-amber-400 text-sm sm:text-base">
                                          +Rp {item.estimatedWinAmt.toLocaleString('id-ID')}
                                        </span>
                                      </div>
                                    )}
                                  </div>
                                ))}
                              </div>

                            </div>
                          );
                        })()
                      )}
                    </div>
                  );
                })()}

              </div>
            ) : (
              <div className="text-center py-16 bg-slate-950/20 rounded-2xl border border-dashed border-slate-800 text-slate-400 flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 bg-blue-900/10 text-blue-500 border border-blue-900/25 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 animate-pulse text-blue-400" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <p className="font-display font-medium text-white text-lg">Pasaran Belum Dipilih</p>
                  <p className="text-xs text-slate-400">
                    Silakan pilih salah satu pasaran pada tab utama terlebih dahulu untuk memuat data pengujian kemenangan.
                  </p>
                  <button
                    onClick={() => setActiveSubTab('pilih')}
                    className="mt-4 px-4 py-1.5 text-xs font-bold font-display bg-blue-600 hover:bg-blue-500 text-white rounded-xl transition cursor-pointer"
                  >
                    PILIH PASARAN SEKARANG
                  </button>
                </div>
              </div>
            )}

          </motion.div>
        ) : activeSubTab === 'jadwal' ? (
          <motion.div
            key="jadwal-tab"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="space-y-4 w-full z-10 -mt-2"
          >
            {/* Pasaran Live Schedules and Statuses Checker Module */}
            <div className="bg-slate-950/70 border border-slate-800 rounded-3xl p-6 md:p-7 shadow-2xl space-y-6">
              {/* Consolidated Header Row containing Title, Compact Live Clock, and Search Input */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center pb-5 border-b border-slate-900">
                {/* Left side: Header, Title & dynamic details */}
                <div className="lg:col-span-5 space-y-1 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-2.5">
                    <span className="relative flex h-3.5 w-3.5">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
                    </span>
                    <h3 className="text-base sm:text-lg font-display font-black tracking-wider text-white uppercase flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-emerald-400 shrink-0" />
                      JADWAL & STATUS OTOMATIS 49 PASARAN
                    </h3>
                  </div>
                  <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                    Pantau jam tutup pasang & rujukan draw langsung dari bandar server resmi.
                  </p>
                </div>

                {/* Center: High-Contrast Dynamic UTC+7 WIB Live Clock (observability focused) */}
                <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-2xl py-2.5 px-4 flex items-center justify-between gap-3 shadow-inner">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-indigo-400 animate-pulse shrink-0" />
                    <span className="text-[10px] font-mono font-black text-indigo-300 uppercase tracking-wider leading-none">
                      WAKTU INDONESIA BARAT (WIB)
                    </span>
                  </div>
                  <span className="text-lg sm:text-xl font-mono font-black text-white tracking-widest text-right">
                    {wibTick.hours.toString().padStart(2, '0')}:{wibTick.minutes.toString().padStart(2, '0')}:{wibTick.seconds.toString().padStart(2, '0')}
                  </span>
                </div>

                {/* Right side: Modern Quick Search Input */}
                <div className="lg:col-span-3 relative w-full">
                  <input
                    type="text"
                    placeholder="Cari pasaran (misal: Sgp, Hk, Macau)..."
                    value={jadwalSearch}
                    onChange={(e) => setJadwalSearch(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-indigo-500 placeholder:text-slate-500 rounded-xl pl-4 pr-10 py-2.5 outline-hidden text-xs transition-all focus:ring-2 focus:ring-indigo-500/30 text-white font-semibold"
                  />
                  <Search className="w-4 h-4 text-slate-500 absolute right-4 top-3" />
                </div>
              </div>

              {/* Schedules Grid of 49 Pasarans */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-h-[700px] overflow-y-auto pr-2 scrollbar-thin">
                {(() => {
                  const parseJadwalWIBTimeString = (timeStr: string) => {
                    if (!timeStr || !timeStr.includes(" WIB")) {
                      return { hours: 0, minutes: 0 };
                    }
                    const cleaned = timeStr.replace(" WIB", "").trim();
                    const [hStr, mStr] = cleaned.split(":");
                    return {
                      hours: parseInt(hStr, 10) || 0,
                      minutes: parseInt(mStr, 10) || 0
                    };
                  };

                  const getSecondsUntilResult = (item: typeof listPasaran[0]) => {
                    if (item.closeTime === "RESULT 1 JAM SEKALI" || item.openTime === "SETIAP JAM") {
                      const m = 59 - wibTick.minutes;
                      const s = 59 - wibTick.seconds;
                      return m * 60 + s;
                    }
                    const openVal = parseJadwalWIBTimeString(item.openTime);
                    const openMin = openVal.hours * 60 + openVal.minutes;
                    const nowMin = wibTick.hours * 60 + wibTick.minutes;

                    let diffMin = openMin - nowMin;
                    let totalSeconds = diffMin * 60 - wibTick.seconds;
                    if (totalSeconds < 0) {
                      totalSeconds += 24 * 3600;
                    }
                    return totalSeconds;
                  };

                  const getJadwalMarketRealtimeStatus = (closeTimeStr: string, openTimeStr: string, currentWIB: { hours: number, minutes: number, seconds: number }) => {
                    if (closeTimeStr === "RESULT 1 JAM SEKALI") {
                      const remainingMin = 59 - currentWIB.minutes;
                      const remainingSec = 59 - currentWIB.seconds;
                      const countdownStr = `00:${remainingMin.toString().padStart(2, '0')}:${remainingSec.toString().padStart(2, '0')}`;
                      return {
                        isBetOpen: true,
                        countdownStr,
                        statusLabel: "ACTIVE ✅ (BET OPEN)"
                      };
                    }

                    const nowMin = currentWIB.hours * 60 + currentWIB.minutes;

                    const closeVal = parseJadwalWIBTimeString(closeTimeStr);
                    const openVal = parseJadwalWIBTimeString(openTimeStr);

                    const closeMin = closeVal.hours * 60 + closeVal.minutes;
                    const openMin = openVal.hours * 60 + openVal.minutes;

                    let isBetOpen = false;
                    let remainingSeconds = 0;
                    let statusLabel = "";

                    if (closeMin < openMin) {
                      if (nowMin < closeMin) {
                        isBetOpen = true;
                        remainingSeconds = (closeMin - nowMin) * 60 - currentWIB.seconds;
                        statusLabel = "ACTIVE ✅ (BET OPEN)";
                      } else if (nowMin >= openMin) {
                        isBetOpen = true;
                        remainingSeconds = ((1440 - nowMin) + closeMin) * 60 - currentWIB.seconds;
                        statusLabel = "ACTIVE ✅ (BET OPEN)";
                      } else {
                        isBetOpen = false;
                        remainingSeconds = (openMin - nowMin) * 60 - currentWIB.seconds;
                        statusLabel = "CLOSED ❌ (WAIT RESULT)";
                      }
                    } else {
                      // wraps around midnight
                      if (nowMin >= openMin && nowMin < closeMin) {
                        isBetOpen = true;
                        remainingSeconds = (closeMin - nowMin) * 60 - currentWIB.seconds;
                        statusLabel = "ACTIVE ✅ (BET OPEN)";
                      } else {
                        isBetOpen = false;
                        if (nowMin >= closeMin) {
                          remainingSeconds = ((1440 - nowMin) + openMin) * 60 - currentWIB.seconds;
                        } else {
                          remainingSeconds = (openMin - nowMin) * 60 - currentWIB.seconds;
                        }
                        statusLabel = "CLOSED ❌ (WAIT RESULT)";
                      }
                    }

                    let countdownStr = "00:00:00";
                    if (remainingSeconds > 0) {
                      const h = Math.floor(remainingSeconds / 3600);
                      const m = Math.floor((remainingSeconds % 3600) / 60);
                      const s = remainingSeconds % 60;
                      countdownStr = [
                        h.toString().padStart(2, '0'),
                        m.toString().padStart(2, '0'),
                        s.toString().padStart(2, '0')
                      ].join(':');
                    }

                    return {
                      isBetOpen,
                      countdownStr,
                      statusLabel
                    };
                  };

                  const sortedJadwal = listPasaran.map(item => {
                    const secondsLeft = getSecondsUntilResult(item);
                    return {
                      ...item,
                      secondsLeft
                    };
                  }).sort((a, b) => a.secondsLeft - b.secondsLeft);

                  const filteredJadwal = sortedJadwal.filter(item =>
                    item.name.toLowerCase().includes(jadwalSearch.toLowerCase())
                  );

                  if (filteredJadwal.length === 0) {
                    return (
                      <div className="col-span-1 md:col-span-2 lg:col-span-3 text-center py-12 text-slate-500 font-medium text-sm">
                        ⚠️ Pasaran "{jadwalSearch}" tidak ditemukan. Silakan hubungi kami untuk mendata pasaran baru Anda.
                      </div>
                    );
                  }

                  return filteredJadwal.map((item) => {
                    const status = getJadwalMarketRealtimeStatus(item.closeTime, item.openTime, wibTick);
                    const isSelected = selectedMarketId === item.id;
                    const isSoon = item.secondsLeft <= 600; // Under 10 minutes = 600 seconds until result draw

                    return (
                      <div
                        key={item.id}
                        className={`rounded-2xl p-4 sm:p-5 border transition-all duration-300 flex flex-col justify-between gap-4 ${
                          isSoon
                            ? 'bg-red-950/20 border-red-500/50 shadow-[0_0_20px_rgba(239,68,68,0.25)] hover:bg-red-950/30'
                            : status.isBetOpen
                              ? 'bg-slate-900/40 border-slate-800/80 hover:border-emerald-500/30 hover:bg-slate-900/60'
                              : 'bg-slate-950/40 border-slate-900 hover:border-amber-500/30 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <div className="space-y-3.5">
                          {/* Top: Name and Logo */}
                          <div className={`flex items-center justify-between gap-3 pb-2.5 border-b ${isSoon ? 'border-red-500/20' : 'border-slate-900'}`}>
                            <div className="flex items-center gap-2.5">
                              <span className="w-5 h-5 rounded-md overflow-hidden bg-slate-950 flex items-center justify-center shrink-0 border border-slate-800 bg-slate-950">
                                {getMarketIcon(item.name, "w-full h-full object-cover")}
                              </span>
                              <span className={`text-sm font-display font-black tracking-wider uppercase truncate ${isSoon ? 'text-red-400 animate-pulse' : 'text-white'}`}>
                                {item.name}
                              </span>
                            </div>

                            {/* Live Badge */}
                            {isSoon ? (
                              <span className="text-[10px] font-mono font-black px-2 py-0.5 rounded-full border flex items-center gap-1.5 shrink-0 uppercase tracking-widest bg-red-500/15 border-red-500/30 text-red-400 animate-pulse">
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
                                ⚠️ SEBENTAR LAGI DRAW
                              </span>
                            ) : (
                              <span className={`text-[10px] font-mono font-black px-2 py-0.5 rounded-full border flex items-center gap-1.5 shrink-0 uppercase tracking-widest ${
                                status.isBetOpen
                                  ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400'
                                  : 'bg-rose-500/10 border-rose-500/20 text-rose-400'
                              }`}>
                                <span className={`w-1.5 h-1.5 rounded-full ${
                                  status.isBetOpen ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'
                                }`} />
                                {status.isBetOpen ? 'BET BUKA' : 'BET TUTUP'}
                              </span>
                            )}
                          </div>

                          {/* Data schedule details */}
                          <div className="space-y-2 text-xs font-semibold">
                            <div className="flex items-center justify-between text-slate-400">
                              <span>📅 JADWAL:</span>
                              <span className="text-slate-200 text-right">{item.jadwal}</span>
                            </div>
                            <div className="flex items-center justify-between text-slate-400">
                              <span>⏰ JAM TUTUP:</span>
                              <span className="text-slate-200 text-right font-mono font-black">{item.closeTime}</span>
                            </div>
                            <div className="flex items-center justify-between text-slate-400">
                              <span>🎯 JAM RESULT:</span>
                              <span className={`text-right font-mono font-black ${isSoon ? 'text-red-400' : 'text-slate-200'}`}>{item.openTime}</span>
                            </div>
                          </div>

                          {/* Live Dynamic Countdown */}
                          <div className={`p-2.5 rounded-xl border font-mono text-center text-xs flex flex-col items-center justify-center gap-0.5 ${
                            isSoon
                              ? 'bg-red-500/10 border-red-500/30 text-red-300 animate-pulse'
                              : status.isBetOpen
                                ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-300'
                                : 'bg-amber-500/5 border-amber-500/10 text-amber-300'
                          }`}>
                            <span className="text-[10px] uppercase font-bold tracking-wider text-slate-400">
                              {isSoon ? '🚨 MEMASUKI WAKTU RESULT DRAW:' : status.isBetOpen ? 'Sisa Waktu Pasang Taruhan:' : 'Target Jam Draw Result:'}
                            </span>
                            <span className={`text-sm sm:text-base font-black tracking-widest ${isSoon ? 'text-shadow-md text-red-400 animate-pulse' : ''}`}>
                              {status.countdownStr}
                            </span>
                          </div>

                          {/* Kunjungi Website button inside every card, customized & saveable/resettable */}
                          <div className="space-y-2 mt-1">
                            {(() => {
                              const currentLink = getMarketLink(item.id, item.name);
                              return (
                                <a
                                  href={currentLink.startsWith('http') ? currentLink : `https://${currentLink}`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className={`w-full text-center py-2.5 rounded-xl block transition-all uppercase text-xs font-display flex items-center justify-center gap-2 border shadow-md font-black tracking-widest ${
                                    isSoon
                                      ? 'bg-gradient-to-r from-red-650 via-rose-600 to-red-650 text-white border-red-500/30 font-black tracking-wider'
                                      : 'bg-gradient-to-r from-blue-600 via-indigo-600 to-indigo-700 hover:from-blue-500 hover:to-indigo-505 text-white border-indigo-500/25 shadow-indigo-950/20'
                                  }`}
                                >
                                  🌐 KUNJUNGI WEBSITE RESMI
                                </a>
                              );
                            })()}

                            {editingMarketIdForLink === item.id ? (
                              <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="bg-slate-950/80 border border-slate-800 p-2.5 rounded-xl space-y-2"
                              >
                                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Atur Link Kunjungan:</span>
                                <input
                                  type="text"
                                  value={inputWebLink}
                                  onChange={(e) => setInputWebLink(e.target.value)}
                                  className="w-full bg-slate-900 border border-slate-750 focus:border-indigo-500 placeholder:text-slate-600 rounded-lg px-2.5 py-1.5 outline-hidden text-xs text-white"
                                  placeholder="https://..."
                                />
                                <div className="flex gap-1.5 justify-end">
                                  <button
                                    onClick={() => {
                                      handleSaveWebLinkForMarket(item.id, inputWebLink);
                                      setEditingMarketIdForLink(null);
                                    }}
                                    className="bg-emerald-600 hover:bg-emerald-500 text-white text-[10px] font-black font-display py-1 px-2.5 rounded-lg cursor-pointer transition uppercase"
                                  >
                                    Simpan
                                  </button>
                                  <button
                                    onClick={() => {
                                      handleResetWebLinkForMarket(item.id, item.name);
                                      setEditingMarketIdForLink(null);
                                    }}
                                    className="bg-slate-800 hover:bg-slate-705 text-slate-300 text-[10px] font-black font-display py-1 px-2.5 rounded-lg cursor-pointer transition uppercase"
                                  >
                                    Reset
                                  </button>
                                  <button
                                    onClick={() => setEditingMarketIdForLink(null)}
                                    className="bg-rose-950/40 hover:bg-rose-900/40 text-rose-300 text-[10px] font-black font-display py-1 px-2 rounded-lg cursor-pointer transition uppercase"
                                  >
                                    Batal
                                  </button>
                                </div>
                              </motion.div>
                            ) : (
                              <div className="flex justify-center">
                                <button
                                  onClick={() => {
                                    setEditingMarketIdForLink(item.id);
                                    setInputWebLink(getMarketLink(item.id, item.name));
                                  }}
                                  className="text-[10px] font-semibold text-slate-400 hover:text-white transition flex items-center gap-1 uppercase tracking-wider cursor-pointer"
                                >
                                  ⚙️ Atur Hubungan Link
                                </button>
                              </div>
                            )}
                          </div>
                        </div>

                        {/* LiHAT PREDIKSI BUTTON */}
                        <button
                          onClick={() => handleOpenMarket(item.id)}
                          className={`w-full py-2.5 rounded-xl font-display font-black text-xs uppercase transition-all duration-300 tracking-wider flex items-center justify-center gap-1.5 cursor-pointer ${
                            isSelected
                              ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white border border-indigo-400/25 shadow-lg shadow-indigo-950/20 font-black'
                              : 'bg-slate-900 border border-slate-800 hover:border-slate-705 text-slate-300 hover:text-white'
                          }`}
                        >
                          🔮 LIHAT PREDIKSI JITU
                        </button>
                      </div>
                    );
                  });
                })()}
              </div>
            </div>

          </motion.div>
        ) : (
            <motion.div
              key="empty-state"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center py-16 bg-slate-950/20 rounded-2xl border border-dashed border-slate-800 text-slate-400 flex flex-col items-center justify-center gap-4"
            >
              <div className="w-16 h-16 bg-blue-900/10 text-blue-500 border border-blue-900/25 rounded-full flex items-center justify-center">
                <Layers className="w-7 h-7 animate-bounce" />
              </div>
              <div className="space-y-1 max-w-md">
                <p className="font-display font-medium text-white text-lg">Belum Ada Pasaran Terpilih</p>
                <p className="text-xs text-slate-400">
                  Untuk memulai, silakan pilih salah satu dari 49 pasaran (seperti 🇲🇴 <strong>TOTO MACAU PAGI</strong>, 🇭🇰 <strong>HONGKONG LOTTO</strong>, dll) dari daftar atau grup cepat di atas.
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
        </>
      )}
    </div>
  );
}
