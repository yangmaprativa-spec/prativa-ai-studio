import React, { useEffect, useState } from 'react';
import { Sparkles, Film, Flame, Clapperboard, Mic, Image as ImageIcon, Check } from 'lucide-react';

const GENERATING_STEPS = [
  { text: '✨ Creating your story premise and pacing...', icon: Sparkles, color: 'text-amber-400' },
  { text: '🧠 Developing characters and tension arcs...', icon: Film, color: 'text-blue-400' },
  { text: '🔥 Writing a powerful 3-second hook...', icon: Flame, color: 'text-orange-400' },
  { text: '🎬 Building timestamped scenes & camera directions...', icon: Clapperboard, color: 'text-emerald-400' },
  { text: '🎙️ Preparing voiceover narration & audio cues...', icon: Mic, color: 'text-rose-400' },
  { text: '🖼️ Creating Midjourney & Runway AI visual prompts...', icon: ImageIcon, color: 'text-purple-400' },
];

export const GeneratingScreen: React.FC = () => {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [progress, setProgress] = useState(12);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setCurrentStepIndex((prev) => {
        if (prev < GENERATING_STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, 1400);

    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 92) return prev;
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 400);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center p-6 text-center max-w-xl mx-auto">
      {/* Central Glowing Orb & Orbiting Rings */}
      <div className="relative w-28 h-28 mb-8 flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-amber-500/10 blur-xl animate-pulse" />
        <div className="absolute inset-1 rounded-full border border-dashed border-amber-400/30 animate-[spin_10s_linear_infinite]" />
        
        <div className="relative z-10 w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center shadow-lg shadow-amber-500/20 text-black">
          <Sparkles className="w-7 h-7 text-black stroke-[2.5] animate-pulse" />
        </div>
      </div>

      <div className="space-y-2 mb-8">
        <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
          GEMINI REASONING ENGINE
        </span>
        <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight">
          Crafting Your Production Package
        </h2>
        <p className="text-sm text-slate-400 max-w-md mx-auto">
          Analyzing viral patterns, scene kinetics, and prompt composition.
        </p>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-[#121216] rounded-full h-2 mb-8 border border-white/5 p-0.5 overflow-hidden">
        <div
          className="bg-amber-500 h-full rounded-full transition-all duration-300 shadow-sm"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Animated Step List */}
      <div className="w-full bg-[#121216] border border-white/5 p-5 rounded-2xl space-y-3 text-left">
        {GENERATING_STEPS.map((step, idx) => {
          const isDone = idx < currentStepIndex;
          const isCurrent = idx === currentStepIndex;
          const isPending = idx > currentStepIndex;
          const Icon = step.icon;

          return (
            <div
              key={idx}
              className={`flex items-center gap-3 text-xs sm:text-sm font-medium transition-all ${
                isCurrent
                  ? 'text-amber-300 scale-[1.01] pl-1'
                  : isDone
                  ? 'text-slate-400'
                  : 'text-slate-600 opacity-40'
              }`}
            >
              <div
                className={`w-6 h-6 rounded-lg flex items-center justify-center text-xs font-mono shrink-0 transition-colors ${
                  isDone
                    ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    : isCurrent
                    ? 'bg-amber-500 text-black font-bold animate-pulse'
                    : 'bg-[#18181f] text-slate-600 border border-white/5'
                }`}
              >
                {isDone ? <Check className="w-3.5 h-3.5" /> : idx + 1}
              </div>

              <span className="flex-1 truncate">{step.text}</span>

              {isCurrent && (
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-400/20 text-amber-300 shrink-0">
                  Processing...
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
