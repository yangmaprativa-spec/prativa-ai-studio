import React, { useState } from 'react';
import {
  Sparkles,
  Dices,
  ChevronDown,
  ChevronUp,
  Youtube,
  Tv,
  Film,
  Video,
  Clapperboard,
  Sliders,
  Globe,
  Users,
  Target,
  Flame,
  Volume2,
  Check,
  ArrowRight,
  Lightbulb,
  Zap
} from 'lucide-react';
import {
  Platform,
  VideoCategory,
  VideoStyle,
  ScriptLength,
  Tone,
  TargetAudience,
  StoryEnding,
  HookStyle,
  Language,
  ScriptFormData
} from '../types';
import { SURPRISE_IDEAS } from '../data/templates';

interface CreateScriptWizardProps {
  initialData?: Partial<ScriptFormData>;
  onGenerate: (formData: ScriptFormData) => void;
  isGenerating: boolean;
}

export const CreateScriptWizard: React.FC<CreateScriptWizardProps> = ({
  initialData,
  onGenerate,
  isGenerating,
}) => {
  const [formData, setFormData] = useState<ScriptFormData>({
    idea: initialData?.idea || 'A lonely boy discovers a magical dinosaur in the forest.',
    platform: initialData?.platform || 'YouTube Shorts',
    category: initialData?.category || 'Story',
    style: initialData?.style || 'Cinematic',
    length: initialData?.length || '60 seconds',
    customLengthSeconds: 60,
    tone: initialData?.tone || 'Inspirational',
    audience: initialData?.audience || 'Everyone',
    ending: initialData?.ending || 'Unexpected Plot Twist 🤯',
    hookStyle: initialData?.hookStyle || 'Wait Until You See What Happens...',
    language: initialData?.language || 'English',
    customLanguage: '',
  });

  const [showAdvanced, setShowAdvanced] = useState(false);
  const [isSurprising, setIsSurprising] = useState(false);

  const platforms: { id: Platform; label: string; icon: any; desc: string }[] = [
    { id: 'YouTube Shorts', label: 'YouTube Shorts', icon: Youtube, desc: '9:16 Vertical • 60s' },
    { id: 'TikTok', label: 'TikTok', icon: Tv, desc: '9:16 High-Paced • 15-60s' },
    { id: 'Instagram Reels', label: 'Instagram Reels', icon: Film, desc: '9:16 Aesthetic • 30-90s' },
    { id: 'YouTube Video', label: 'YouTube Video', icon: Video, desc: '16:9 Landscape • Deep Dive' },
    { id: 'Facebook Video', label: 'Facebook Video', icon: Clapperboard, desc: 'Story & Viral Pacing' },
  ];

  const categories: { id: VideoCategory; label: string; emoji: string }[] = [
    { id: 'Story', label: 'Story', emoji: '📖' },
    { id: 'Horror', label: 'Horror', emoji: '👻' },
    { id: 'Romance', label: 'Romance', emoji: '❤️' },
    { id: 'Comedy', label: 'Comedy', emoji: '😂' },
    { id: 'Motivation', label: 'Motivation', emoji: '💪' },
    { id: 'Educational', label: 'Educational', emoji: '🧠' },
    { id: 'Mystery', label: 'Mystery', emoji: '🔍' },
    { id: 'Sci-Fi', label: 'Sci-Fi', emoji: '🚀' },
    { id: 'Fantasy', label: 'Fantasy', emoji: '🧙' },
    { id: 'Kids', label: 'Kids', emoji: '🦕' },
    { id: 'Adventure', label: 'Adventure', emoji: '🧭' },
    { id: 'Emotional', label: 'Emotional', emoji: '😢' },
    { id: 'Documentary', label: 'Documentary', emoji: '🎥' },
    { id: 'History', label: 'History', emoji: '🏛️' },
    { id: 'News Style', label: 'News Style', emoji: '📰' },
    { id: 'Gaming', label: 'Gaming', emoji: '🎮' },
  ];

  const styles: { id: VideoStyle; label: string; badge: string; color: string }[] = [
    { id: 'Cinematic', label: 'Cinematic', badge: 'Hollywood 8K', color: 'from-amber-600 to-orange-700' },
    { id: 'Realistic', label: 'Realistic', badge: 'Photoreal', color: 'from-blue-600 to-cyan-700' },
    { id: 'Animated', label: 'Animated', badge: '2D & 3D', color: 'from-purple-600 to-indigo-700' },
    { id: 'Pixar-style', label: 'Pixar-style', badge: 'Vibrant 3D', color: 'from-pink-600 to-rose-700' },
    { id: 'Anime', label: 'Anime', badge: 'Shonen / Ghibli', color: 'from-red-600 to-amber-700' },
    { id: 'Dark', label: 'Dark', badge: 'Moody & Noir', color: 'from-slate-700 to-slate-900' },
    { id: 'Dreamy', label: 'Dreamy', badge: 'Ethereal Pastels', color: 'from-teal-600 to-emerald-700' },
    { id: 'Magical', label: 'Magical', badge: 'Glowing Spells', color: 'from-fuchsia-600 to-purple-800' },
    { id: 'Documentary', label: 'Documentary', badge: 'Archival & Real', color: 'from-stone-600 to-stone-800' },
    { id: 'Funny', label: 'Funny', badge: 'Meme / Slapstick', color: 'from-yellow-600 to-amber-700' },
    { id: 'Dramatic', label: 'Dramatic', badge: 'High Tension', color: 'from-rose-800 to-stone-900' },
    { id: 'Emotional', label: 'Emotional', badge: 'Tearjerker', color: 'from-sky-700 to-indigo-900' },
    { id: 'Fast-paced', label: 'Fast-paced', badge: 'Quick Cuts', color: 'from-emerald-600 to-teal-800' },
  ];

  const lengths: ScriptLength[] = [
    '15 seconds',
    '30 seconds',
    '45 seconds',
    '60 seconds',
    '90 seconds',
    '3 minutes',
    'Custom',
  ];

  const tones: Tone[] = [
    'Inspirational',
    'Funny',
    'Emotional',
    'Dark',
    'Suspenseful',
    'Mysterious',
    'Happy',
    'Sad',
    'Romantic',
    'Epic',
    'Scary',
    'Professional',
  ];

  const audiences: TargetAudience[] = [
    'Kids',
    'Teenagers',
    'Young Adults',
    'Adults',
    'Everyone',
  ];

  const endings: StoryEnding[] = [
    'Happy Ending 😊',
    'Sad Ending 😢',
    'Unexpected Plot Twist 🤯',
    'Cliffhanger 😱',
    'Inspirational Ending 🌟',
    'Open Ending ❓',
    'AI Chooses 🎲',
  ];

  const hookStyles: HookStyle[] = [
    'Question',
    'Shocking Statement',
    'Mystery',
    'Emotional',
    'Funny',
    'Wait Until You See What Happens...',
    'Story Begins Immediately',
    'AI Chooses',
  ];

  const languages: Language[] = [
    'English',
    'Nepali',
    'Hindi',
    'Spanish',
    'French',
    'Custom',
  ];

  const handleSurpriseMe = async () => {
    setIsSurprising(true);
    try {
      const res = await fetch('/api/surprise-me', { method: 'POST' });
      const data = await res.json();
      if (data?.data) {
        setFormData((prev) => ({
          ...prev,
          idea: data.data.idea,
          platform: data.data.platform || prev.platform,
          category: data.data.category || prev.category,
          style: data.data.style || prev.style,
          tone: data.data.tone || prev.tone,
          ending: data.data.ending || prev.ending,
          hookStyle: data.data.hookStyle || prev.hookStyle,
        }));
      } else {
        const randomIdea = SURPRISE_IDEAS[Math.floor(Math.random() * SURPRISE_IDEAS.length)];
        setFormData((prev) => ({ ...prev, idea: randomIdea }));
      }
    } catch (e) {
      const randomIdea = SURPRISE_IDEAS[Math.floor(Math.random() * SURPRISE_IDEAS.length)];
      setFormData((prev) => ({ ...prev, idea: randomIdea }));
    } finally {
      setIsSurprising(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.idea.trim()) return;
    onGenerate(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-4xl mx-auto space-y-8 pb-20">
      {/* Header Banner */}
      <div className="text-center space-y-2 pt-2">
        <span className="text-xs font-mono font-bold tracking-widest text-amber-400 uppercase">
          5-STEP AI SCRIPT CREATOR
        </span>
        <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight">
          Turn Your Idea Into a Production Package
        </h1>
        <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto">
          Configure your creative vision and let Gemini 3.7 generate scripts, viral hooks, scenes, voiceovers, and prompts.
        </p>
      </div>

      {/* STEP 1: Enter Your Idea */}
      <div className="bg-[#121216] border border-white/5 p-6 rounded-2xl space-y-4 relative">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-amber-500 text-black font-bold font-mono text-xs flex items-center justify-center shadow-sm">
              1
            </div>
            <div>
              <h2 className="text-base font-bold text-white tracking-tight">
                Enter Your Video Idea
              </h2>
              <p className="text-xs text-slate-400">
                Write a simple concept, character, dilemma, or event.
              </p>
            </div>
          </div>

          <button
            id="surprise-me-btn"
            type="button"
            onClick={handleSurpriseMe}
            disabled={isSurprising}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/20 text-amber-400 text-xs font-semibold transition-all"
          >
            <Dices className={`w-4 h-4 text-amber-400 ${isSurprising ? 'animate-spin' : ''}`} />
            <span>{isSurprising ? 'Generating...' : 'Surprise Me'}</span>
          </button>
        </div>

        <div className="relative">
          <textarea
            id="video-idea-input"
            rows={3}
            value={formData.idea}
            onChange={(e) => setFormData({ ...formData, idea: e.target.value })}
            placeholder="Example: A lonely boy discovers a magical dinosaur in the forest."
            required
            className="w-full p-4 rounded-xl bg-[#0a0a0c] border border-white/10 text-slate-100 placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500/70 transition-all resize-y leading-relaxed"
          />
          <div className="flex items-center justify-between mt-2 text-[11px] text-slate-400">
            <span className="flex items-center gap-1">
              <Lightbulb className="w-3.5 h-3.5 text-amber-400" />
              Pro Tip: Specific emotions and unexpected twists generate higher retention hooks.
            </span>
            <span className="font-mono text-slate-500">{formData.idea.length} characters</span>
          </div>
        </div>
      </div>

      {/* STEP 2: Choose Platform */}
      <div className="bg-[#121216] border border-white/5 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-black font-bold font-mono text-xs flex items-center justify-center shadow-sm">
            2
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Choose Platform
            </h2>
            <p className="text-xs text-slate-400">
              Format, aspect ratio, and hook timing will automatically calibrate.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {platforms.map((p) => {
            const Icon = p.icon;
            const isSelected = formData.platform === p.id;
            return (
              <button
                key={p.id}
                id={`platform-btn-${p.id.replace(/\s+/g, '-').toLowerCase()}`}
                type="button"
                onClick={() => setFormData({ ...formData, platform: p.id })}
                className={`p-3.5 rounded-xl text-left border transition-all relative flex flex-col justify-between h-24 ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 text-white shadow-sm'
                    : 'bg-[#1a1a1f] border-white/5 hover:border-white/20 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <Icon className={`w-5 h-5 ${isSelected ? 'text-amber-400' : 'text-slate-400'}`} />
                  {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                </div>
                <div>
                  <p className={`font-bold text-xs ${isSelected ? 'text-amber-400' : 'text-slate-200'}`}>
                    {p.label}
                  </p>
                  <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">{p.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 3: Choose Video Category */}
      <div className="bg-[#121216] border border-white/5 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-black font-bold font-mono text-xs flex items-center justify-center shadow-sm">
            3
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Choose Category
            </h2>
            <p className="text-xs text-slate-400">
              Select the genre archetype to shape pacing, dialogue, and tone.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {categories.map((cat) => {
            const isSelected = formData.category === cat.id;
            return (
              <button
                key={cat.id}
                id={`cat-btn-${cat.id.toLowerCase()}`}
                type="button"
                onClick={() => setFormData({ ...formData, category: cat.id })}
                className={`p-2.5 rounded-xl text-center border transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-sm'
                    : 'bg-[#1a1a1f] border-white/5 hover:border-white/20 text-slate-300'
                }`}
              >
                <div className="text-xl mb-1">{cat.emoji}</div>
                <p className="text-xs font-semibold truncate">{cat.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 4: Choose Video Style */}
      <div className="bg-[#121216] border border-white/5 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-black font-bold font-mono text-xs flex items-center justify-center shadow-sm">
            4
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Choose Visual Style
            </h2>
            <p className="text-xs text-slate-400">
              Informs AI visual generation prompts and cinematic composition rules.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {styles.map((st) => {
            const isSelected = formData.style === st.id;
            return (
              <button
                key={st.id}
                id={`style-btn-${st.id.toLowerCase()}`}
                type="button"
                onClick={() => setFormData({ ...formData, style: st.id })}
                className={`p-3.5 rounded-xl text-left border transition-all relative overflow-hidden group ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 text-white shadow-sm'
                    : 'bg-[#1a1a1f] border-white/5 hover:border-white/20 text-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                    {st.badge}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-amber-400" />}
                </div>
                <p className={`font-bold text-sm ${isSelected ? 'text-amber-400' : 'text-slate-200'}`}>
                  {st.label}
                </p>
              </button>
            );
          })}
        </div>
      </div>

      {/* STEP 5: Choose Script Length */}
      <div className="bg-[#121216] border border-white/5 p-6 rounded-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded-lg bg-amber-500 text-black font-bold font-mono text-xs flex items-center justify-center shadow-sm">
            5
          </div>
          <div>
            <h2 className="text-base font-bold text-white tracking-tight">
              Choose Target Script Length
            </h2>
            <p className="text-xs text-slate-400">
              Calibrates word count, scene count, and voiceover duration.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2.5">
          {lengths.map((len) => {
            const isSelected = formData.length === len;
            return (
              <button
                key={len}
                id={`length-btn-${len.replace(/\s+/g, '-').toLowerCase()}`}
                type="button"
                onClick={() => setFormData({ ...formData, length: len })}
                className={`py-3 px-2 rounded-xl text-center border font-semibold text-xs transition-all ${
                  isSelected
                    ? 'bg-amber-500/10 border-amber-500 text-amber-400 shadow-sm'
                    : 'bg-[#1a1a1f] border-white/5 hover:border-white/20 text-slate-300'
                }`}
              >
                {len}
              </button>
            );
          })}
        </div>
      </div>

      {/* ADVANCED CREATIVE OPTIONS (Expandable Accordion) */}
      <div className="bg-[#121216] rounded-2xl overflow-hidden border border-white/5">
        <button
          id="advanced-options-toggle-btn"
          type="button"
          onClick={() => setShowAdvanced(!showAdvanced)}
          className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-bold text-sm sm:text-base text-white flex items-center gap-2">
                Advanced Creative Options
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/5">
                  Tone • Ending • Hook • Language
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Fine-tune audience psychology, language translation, and specific storytelling endings.
              </p>
            </div>
          </div>
          {showAdvanced ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </button>

        {showAdvanced && (
          <div className="p-5 sm:p-7 pt-2 border-t border-white/5 space-y-6 bg-[#0e0e12]">
            {/* Tone */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-500" /> Story Tone
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-2">
                {tones.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setFormData({ ...formData, tone: t })}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      formData.tone === t
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#1a1a1f] border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Target Audience */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-blue-400" /> Target Audience
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {audiences.map((aud) => (
                  <button
                    key={aud}
                    type="button"
                    onClick={() => setFormData({ ...formData, audience: aud })}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      formData.audience === aud
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#1a1a1f] border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {aud}
                  </button>
                ))}
              </div>
            </div>

            {/* Story Ending */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-emerald-400" /> Story Ending
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                {endings.map((end) => (
                  <button
                    key={end}
                    type="button"
                    onClick={() => setFormData({ ...formData, ending: end })}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all truncate text-left ${
                      formData.ending === end
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#1a1a1f] border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {end}
                  </button>
                ))}
              </div>
            </div>

            {/* Hook Style */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Hook Style
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {hookStyles.map((hs) => (
                  <button
                    key={hs}
                    type="button"
                    onClick={() => setFormData({ ...formData, hookStyle: hs })}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all truncate text-left ${
                      formData.hookStyle === hs
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#1a1a1f] border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {hs}
                  </button>
                ))}
              </div>
            </div>

            {/* Language */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-purple-400" /> Output Language
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    type="button"
                    onClick={() => setFormData({ ...formData, language: lang })}
                    className={`px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                      formData.language === lang
                        ? 'bg-amber-500/10 border-amber-500 text-amber-400'
                        : 'bg-[#1a1a1f] border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>

              {formData.language === 'Custom' && (
                <input
                  type="text"
                  placeholder="Specify custom language (e.g. Japanese, German, Portuguese)..."
                  value={formData.customLanguage || ''}
                  onChange={(e) => setFormData({ ...formData, customLanguage: e.target.value })}
                  className="w-full mt-2 p-3 rounded-xl bg-[#0a0a0c] border border-white/10 text-xs text-white focus:outline-none focus:border-amber-500"
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* GENERATE SUBMIT BUTTON */}
      <div className="sticky bottom-4 z-20 pt-2">
        <button
          id="generate-script-submit-btn"
          type="submit"
          disabled={isGenerating || !formData.idea.trim()}
          className="w-full py-4 px-6 rounded-xl bg-amber-500 text-black font-bold text-base shadow-lg shadow-amber-500/20 hover:bg-amber-400 hover:scale-[1.005] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 group"
        >
          <Sparkles className="w-5 h-5 text-black stroke-[2.5] group-hover:rotate-12 transition-transform" />
          <span>{isGenerating ? 'Synthesizing Production Package...' : 'Generate Video Script ✨'}</span>
          <ArrowRight className="w-5 h-5 text-black stroke-[2.5] group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </form>
  );
};
