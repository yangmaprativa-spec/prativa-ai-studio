import React from 'react';
import {
  Sparkles,
  Play,
  Film,
  Flame,
  Clapperboard,
  Image as ImageIcon,
  Mic,
  Share2,
  ArrowRight,
  Zap,
  CheckCircle2,
  TrendingUp,
  Clock,
  Layers,
  ChevronRight,
  Eye,
  Bot
} from 'lucide-react';
import { QUICK_TEMPLATES } from '../data/templates';

interface LandingPageProps {
  onStartCreating: () => void;
  onTryDemo: () => void;
  onSelectTemplate: (templateId: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onStartCreating,
  onTryDemo,
  onSelectTemplate,
}) => {
  const featureCards = [
    {
      icon: Film,
      title: 'Script Generator',
      tag: 'Full Screenplay',
      color: 'from-blue-500 to-indigo-600',
      description: 'Turn a single rough sentence into a full short-video script complete with actor cues, timing marks, and narrative arcs.'
    },
    {
      icon: Flame,
      title: 'Viral Hook Generator',
      tag: '0–3s Retention',
      color: 'from-amber-500 to-orange-600',
      description: 'Engineered opening hooks crafted to stop the infinite scroll and maximize 3-second retention on TikTok & Shorts.'
    },
    {
      icon: Clapperboard,
      title: 'Scene Generator',
      tag: 'Timeline & Camera',
      color: 'from-emerald-500 to-teal-600',
      description: 'Automatically breakdown stories into timestamped scenes with camera angles, character movements, and sound cues.'
    },
    {
      icon: ImageIcon,
      title: 'AI Visual Prompts',
      tag: 'Midjourney / Flux / Veo',
      color: 'from-purple-500 to-pink-600',
      description: 'Generate high-definition cinematic visual prompts calibrated for Midjourney v6, Flux, Stable Diffusion, and Veo.'
    },
    {
      icon: Mic,
      title: 'Voiceover Generator',
      tag: 'Narration & Audio',
      color: 'from-rose-500 to-red-600',
      description: 'Produce clean voiceover scripts with emotion annotations, pacing tips, audio duration metrics, and sound effects.'
    },
    {
      icon: Share2,
      title: 'Social Media Ready',
      tag: 'TikTok • Reels • Shorts',
      color: 'from-amber-400 to-yellow-600',
      description: 'Instant platform-specific captions, trending hashtag clouds, emojis, and high-converting call-to-actions.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-slate-100 overflow-x-hidden selection:bg-amber-500/30 selection:text-amber-200">
      {/* Background Subtle Amber Glow */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-b from-amber-500/10 via-amber-600/5 to-transparent blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-24">
        {/* Top Navbar Brand */}
        <header className="flex items-center justify-between py-4 mb-12 sm:mb-20 border-b border-white/5 pb-5">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center shadow-md shadow-amber-500/20">
              <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-white tracking-tight flex items-center gap-1.5">
                Prativa AI <span className="text-amber-400 font-extrabold text-xs px-2 py-0.5 rounded bg-amber-400/10 border border-amber-400/20">STUDIO</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <button
              id="landing-try-demo-nav-btn"
              onClick={onTryDemo}
              className="px-4 py-2 rounded-xl text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition-colors"
            >
              Try Live Demo
            </button>
            <button
              id="landing-start-creating-nav-btn"
              onClick={onStartCreating}
              className="px-4 sm:px-5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm shadow-md shadow-amber-500/20 transition-all flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-4 h-4 text-black stroke-[2.5]" />
            </button>
          </div>
        </header>

        {/* HERO SECTION */}
        <section className="text-center max-w-4xl mx-auto pt-6 pb-16 sm:pb-24">
          {/* Eyebrow Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#121216] border border-amber-500/30 mb-8">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-semibold text-amber-200">The #1 AI Short Video Pre-Production Suite</span>
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
            <span className="text-xs text-slate-400 font-mono">Gemini 2.5 Powered</span>
          </div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-extrabold text-white tracking-tight leading-[1.1] mb-6">
            Turn Your Ideas Into <br className="hidden sm:inline" />
            <span className="text-amber-400">
              Viral Video Scripts ✨
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed mb-10 font-normal">
            Create hooks, scripts, scenes, voiceovers, captions, and AI video prompts in seconds. Everything you need to produce viral TikToks, YouTube Shorts, and Reels.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto mb-16">
            <button
              id="hero-start-creating-btn"
              onClick={onStartCreating}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-base shadow-lg shadow-amber-500/20 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group"
            >
              <span>Start Creating</span>
              <ArrowRight className="w-5 h-5 text-black stroke-[2.5] group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-try-demo-btn"
              onClick={onTryDemo}
              className="w-full sm:w-auto px-7 py-4 rounded-xl bg-[#121216] hover:bg-white/10 border border-white/10 text-slate-200 font-semibold text-base transition-all flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 text-amber-400 fill-amber-400" />
              <span>Try Demo</span>
            </button>
          </div>

          {/* Floating Cinematic Mockup Display */}
          <div className="relative mx-auto max-w-5xl rounded-2xl p-1 bg-gradient-to-b from-amber-500/20 via-white/5 to-white/5 shadow-2xl">
            <div className="rounded-xl bg-[#121216] border border-white/5 p-5 sm:p-8 text-left overflow-hidden">
              {/* Studio Window Bar */}
              <div className="flex items-center justify-between pb-6 border-b border-white/5 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                  <span className="text-xs font-mono text-slate-400 ml-2">prativa-ai-studio // live-preview</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">
                    98.4% RETENTION SCORE
                  </span>
                </div>
              </div>

              {/* Mockup Content Grid */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                {/* Left: Script & Hook */}
                <div className="md:col-span-7 space-y-4">
                  <div className="p-4 rounded-xl bg-[#0a0a0c] border border-amber-500/30">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <Flame className="w-4 h-4" /> 3-SECOND VIRAL HOOK
                      </span>
                      <span className="text-[10px] uppercase font-mono px-1.5 py-0.5 rounded bg-amber-400/10 text-amber-400 border border-amber-500/20">
                        High Contrast
                      </span>
                    </div>
                    <p className="text-sm font-medium text-slate-100 italic">
                      "Everyone thought Leo was completely alone in the forest... until a shadow 10 times his size stepped out from behind the trees."
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="font-semibold text-slate-200">Scene 1 • 0:00–0:05s</span>
                      <span className="text-amber-400 font-mono">Slow Tracking Shot</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-slate-100">Visual:</strong> Young boy in vintage jacket enters misty autumn woods under glowing twilight sunset.
                    </p>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      <strong className="text-slate-100">Voiceover:</strong> "Every single evening, Leo walked through the Whispering Woods alone..."
                    </p>
                  </div>

                  <div className="flex items-center gap-2 pt-1">
                    <span className="text-xs text-slate-400">Output Formats:</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">TikTok</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">Reels</span>
                    <span className="text-xs px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">Shorts</span>
                  </div>
                </div>

                {/* Right: AI Visual Prompts & Thumbnail */}
                <div className="md:col-span-5 space-y-4">
                  <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                        <ImageIcon className="w-3.5 h-3.5" /> Midjourney / Flux Prompt
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">9:16 vertical</span>
                    </div>
                    <p className="text-[11px] text-slate-300 font-mono bg-[#121216] p-2.5 rounded-lg border border-white/5 leading-relaxed">
                      A cinematic shot of a lonely young boy walking through a magical forest at sunset, golden light, mysterious atmosphere, photorealistic 8K --ar 9:16
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2">
                    <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                      <Mic className="w-3.5 h-3.5" /> AI Voiceover Master
                    </span>
                    <div className="flex items-center justify-between text-xs text-slate-400 pt-1">
                      <span>Style: <strong className="text-slate-200">Deep Cinematic</strong></span>
                      <span>Speed: <strong className="text-slate-200">1.0x (48s)</strong></span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEATURES GRID SECTION */}
        <section className="py-16 sm:py-24 border-t border-white/5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-400 font-mono">
              ALL-IN-ONE VIRAL WORKFLOW
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight mt-3 mb-4">
              Everything Needed for 10M+ Views
            </h2>
            <p className="text-slate-400 text-base sm:text-lg">
              From the instant scroll-stopping hook to exact video prompts for Runway & Midjourney.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureCards.map((feat, index) => {
              const Icon = feat.icon;
              return (
                <div
                  key={index}
                  id={`feature-card-${index}`}
                  className="bg-[#121216] border border-white/5 hover:border-amber-500/30 rounded-2xl p-6 relative group transition-all"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center border border-amber-500/20 group-hover:bg-amber-500 group-hover:text-black transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="text-[11px] font-mono uppercase tracking-wider px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                      {feat.tag}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-amber-400 transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-sm text-slate-400 leading-relaxed">
                    {feat.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 12 QUICK TEMPLATES SHOWCASE */}
        <section className="py-16 sm:py-20 border-t border-white/5">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 font-mono">
                INSTANT LAUNCHPAD
              </span>
              <h2 className="text-2xl sm:text-4xl font-display font-bold text-white tracking-tight mt-2">
                12 Viral Video Archetypes
              </h2>
            </div>
            <button
              id="landing-see-all-templates-btn"
              onClick={onStartCreating}
              className="text-sm font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1 self-start md:self-auto"
            >
              <span>Explore all presets</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {QUICK_TEMPLATES.map((tmpl) => (
              <button
                key={tmpl.id}
                id={`landing-template-${tmpl.id}`}
                onClick={() => onSelectTemplate(tmpl.id)}
                className="bg-[#121216] border border-white/5 hover:border-amber-500/40 p-4 rounded-xl text-left group transition-all"
              >
                <div className="text-2xl mb-2">{tmpl.emoji}</div>
                <h4 className="font-bold text-sm text-white group-hover:text-amber-400 transition-colors truncate">
                  {tmpl.title}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-2 mt-1">
                  {tmpl.description}
                </p>
              </button>
            ))}
          </div>
        </section>

        {/* BOTTOM CTA */}
        <section className="py-16 sm:py-20 text-center rounded-2xl bg-[#121216] border border-amber-500/20 p-8 sm:p-12 relative overflow-hidden">
          <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight mb-4">
            Ready to Supercharge Your Content?
          </h2>
          <p className="text-slate-300 max-w-xl mx-auto text-base sm:text-lg mb-8">
            Join thousands of creators generating viral scripts, scene breakdowns, and AI visual prompts in seconds.
          </p>
          <button
            id="landing-bottom-cta-btn"
            onClick={onStartCreating}
            className="px-8 py-4 rounded-xl bg-amber-500 hover:bg-amber-400 text-black font-bold text-base shadow-lg shadow-amber-500/20 transition-all inline-flex items-center gap-2"
          >
            <Sparkles className="w-5 h-5 text-black stroke-[2.5]" />
            <span>Create Your Script Now</span>
          </button>
        </section>
      </div>
    </div>
  );
};
