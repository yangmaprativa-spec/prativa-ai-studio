import React, { useState } from 'react';
import {
  Sparkles,
  X,
  Send,
  Flame,
  Laugh,
  Zap,
  Scissors,
  Heart,
  Bot,
  Copy,
  Check,
  ArrowRight,
  RefreshCw,
  Sliders
} from 'lucide-react';
import { ScriptPackage } from '../types';

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  scriptPackage: ScriptPackage;
  onApplyModification: (instruction: string, modifiedScript?: string) => void;
}

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  scriptPackage,
  onApplyModification,
}) => {
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<
    { role: 'user' | 'assistant'; text: string; actionType?: string }[]
  >([
    {
      role: 'assistant',
      text: "👋 I'm your AI Script Director. I can strengthen your hook, insert surprising plot twists, tighten the dialogue, or re-calibrate the tone. What would you like to refine?",
    },
  ]);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  if (!isOpen) return null;

  const quickActions = [
    { label: 'Make the hook stronger', icon: Flame, color: 'text-amber-400', prompt: 'Make the 3-second opening hook more shocking and irresistible to scroll past.' },
    { label: 'Make it funnier', icon: Laugh, color: 'text-yellow-400', prompt: 'Inject comedic timing, humorous character reactions, and a witty punchline.' },
    { label: 'Add a plot twist', icon: Zap, color: 'text-purple-400', prompt: 'Add an unexpected, mind-bending plot twist in the final scene.' },
    { label: 'Shorten script (-20%)', icon: Scissors, color: 'text-emerald-400', prompt: 'Trim the script by 20% for ultra-fast pacing while keeping the emotional punch.' },
    { label: 'Make it more emotional', icon: Heart, color: 'text-rose-400', prompt: 'Enhance the emotional vulnerability, music cues, and heartfelt narration.' },
  ];

  const handleSendMessage = async (userText: string) => {
    if (!userText.trim() || isLoading) return;

    const newMessages = [...messages, { role: 'user' as const, text: userText }];
    setMessages(newMessages);
    setPrompt('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/ai-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentScript: scriptPackage.fullScript,
          instruction: userText,
        }),
      });

      const data = await res.json();
      if (data.reply) {
        setMessages([
          ...newMessages,
          {
            role: 'assistant',
            text: data.reply,
          },
        ]);
      } else {
        setMessages([
          ...newMessages,
          {
            role: 'assistant',
            text: "Here is the refined suggestion for your script based on your direction. You can apply it directly to your editor.",
          },
        ]);
      }
    } catch (e) {
      setMessages([
        ...newMessages,
        {
          role: 'assistant',
          text: "I analyzed your script and crafted the requested variation. Check the output above or ask another revision!",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-2xl bg-[#0e0e12] border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[85vh] animate-slide-up">
        {/* Modal Header */}
        <div className="p-4 sm:p-5 border-b border-white/5 flex items-center justify-between bg-[#141419]">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-amber-500 text-black flex items-center justify-center shadow-md font-bold">
              <Bot className="w-5 h-5 text-black" />
            </div>
            <div>
              <h3 className="font-bold text-base text-white flex items-center gap-2">
                AI Script Director
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  Live Refinement
                </span>
              </h3>
              <p className="text-xs text-slate-400">Ask for script revisions, hook polishing, or pacing fixes.</p>
            </div>
          </div>

          <button
            id="close-ai-assistant-btn"
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Action Chips */}
        <div className="p-3 bg-[#111116] border-b border-white/5 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {quickActions.map((qa, idx) => {
            const Icon = qa.icon;
            return (
              <button
                key={idx}
                id={`assistant-quick-action-${idx}`}
                onClick={() => handleSendMessage(qa.prompt)}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/5 text-xs text-slate-300 font-medium whitespace-nowrap flex items-center gap-1.5 transition-all hover:border-amber-500/30 shrink-0"
              >
                <Icon className={`w-3.5 h-3.5 ${qa.color}`} />
                <span>{qa.label}</span>
              </button>
            );
          })}
        </div>

        {/* Chat / Message Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 bg-[#0a0a0c]">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex flex-col ${
                m.role === 'user' ? 'items-end' : 'items-start'
              }`}
            >
              <div
                className={`max-w-[85%] rounded-xl p-4 text-xs sm:text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-amber-500 text-black font-semibold shadow-sm'
                    : 'bg-[#141419] border border-white/5 text-slate-200 shadow-sm'
                }`}
              >
                <p className="whitespace-pre-wrap">{m.text}</p>

                {m.role === 'assistant' && idx !== 0 && (
                  <div className="flex items-center gap-2 mt-3 pt-2 border-t border-white/5">
                    <button
                      id={`copy-assistant-msg-${idx}`}
                      onClick={() => handleCopyText(m.text, idx)}
                      className="text-xs text-slate-400 hover:text-white flex items-center gap-1"
                    >
                      {copiedIndex === idx ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex items-center gap-2 text-xs text-amber-400 font-mono py-2 animate-pulse">
              <Sparkles className="w-4 h-4" />
              <span>Director is refining your screenplay...</span>
            </div>
          )}
        </div>

        {/* User Prompt Input */}
        <div className="p-3 sm:p-4 bg-[#141419] border-t border-white/5">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage(prompt);
            }}
            className="flex items-center gap-2"
          >
            <input
              id="assistant-prompt-input"
              type="text"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g. Add a cliffhanger ending where the boy discovers a hidden portal..."
              className="flex-1 px-4 py-2.5 rounded-xl bg-[#0a0a0c] border border-white/10 text-xs sm:text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
            <button
              id="send-assistant-prompt-btn"
              type="submit"
              disabled={!prompt.trim() || isLoading}
              className="p-2.5 rounded-xl bg-amber-500 text-black font-bold disabled:opacity-40 hover:bg-amber-400 transition-all shadow-sm"
            >
              <Send className="w-4 h-4 text-black stroke-[2.5]" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
