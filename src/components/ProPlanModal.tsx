import React, { useState } from 'react';
import { Sparkles, X, Check, Crown, Zap, ShieldCheck, Flame, Star } from 'lucide-react';
import { UserProfile } from '../types';

interface ProPlanModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpgrade: () => void;
}

export const ProPlanModal: React.FC<ProPlanModalProps> = ({
  isOpen,
  onClose,
  user,
  onUpgrade,
}) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('yearly');

  if (!isOpen) return null;

  const proFeatures = [
    'Unlimited script generations (No daily limits)',
    'Full access to all 12 viral video templates',
    'Midjourney v6.1 & Flux Pro visual prompt formatting',
    'Runway Gen-3, Kling & Veo video motion prompts',
    'AI Script Director interactive refinement chat',
    'Clean Voiceover TTS audio playback preview',
    'Full production export: PDF, CSV, TXT & Master JSON',
    'Priority generation queue (3x faster)',
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-xl bg-[#0e0e12] border border-white/10 rounded-2xl shadow-2xl overflow-hidden animate-slide-up relative">
        {/* Glow Header */}
        <div className="p-6 sm:p-8 bg-[#141419] border-b border-white/5 text-center relative">
          <button
            id="close-pro-modal-btn"
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center mx-auto mb-4 shadow-lg shadow-amber-500/20 text-black">
            <Crown className="w-7 h-7 text-black stroke-[2.5]" />
          </div>

          <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
            SCRIPTSPARK PRO PASS
          </span>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-white tracking-tight mt-1">
            Unlock Full Creator Studio
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-sm mx-auto mt-2">
            Generate unlimited viral scripts, camera directions, and AI image prompts without restrictions.
          </p>

          {/* Billing Switch */}
          <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#0a0a0c] border border-white/10 mt-6 text-xs">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all ${
                billingCycle === 'monthly' ? 'bg-amber-500 text-black shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              Monthly ($19/mo)
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-3.5 py-1.5 rounded-lg font-semibold transition-all flex items-center gap-1.5 ${
                billingCycle === 'yearly' ? 'bg-amber-500 text-black shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              <span>Yearly ($12/mo)</span>
              <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-black/30 text-black font-bold">
                Save 37%
              </span>
            </button>
          </div>
        </div>

        {/* Feature Checklist */}
        <div className="p-6 sm:p-8 space-y-4 bg-[#0e0e12]">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-mono">
            Included in Pro Plan:
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {proFeatures.map((feat, idx) => (
              <div key={idx} className="flex items-start gap-2 text-xs text-slate-200">
                <Check className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                <span>{feat}</span>
              </div>
            ))}
          </div>

          <div className="pt-4">
            <button
              id="confirm-upgrade-pro-btn"
              onClick={onUpgrade}
              className="w-full py-3.5 rounded-xl bg-amber-500 text-black font-display font-extrabold text-sm sm:text-base shadow-lg shadow-amber-500/20 hover:bg-amber-400 active:scale-[0.99] transition-all flex items-center justify-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-black stroke-[2.5]" />
              <span>{user.plan === 'pro' ? 'You Are on Pro Plan' : 'Upgrade to ScriptSpark Pro ✨'}</span>
            </button>
            <p className="text-[11px] text-slate-500 text-center mt-2.5">
              30-day money-back guarantee • Cancel anytime with one click
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
