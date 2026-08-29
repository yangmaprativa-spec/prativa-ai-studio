import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Copy,
  Check,
  Download,
  Star,
  RefreshCw,
  Edit3,
  Film,
  Flame,
  Clapperboard,
  Image as ImageIcon,
  Mic,
  Share2,
  Image,
  FileText,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Printer,
  ChevronRight,
  Sliders,
  ExternalLink,
  Layers,
  Camera,
  Music,
  Eye,
  Save,
  MessageSquareQuote
} from 'lucide-react';
import {
  Project,
  ScriptPackage,
  ActiveTab,
  SceneItem,
  VoiceStyle,
  VoiceSpeed,
  CameraStyle
} from '../types';

interface ScriptStudioProps {
  project: Project;
  onUpdateProject: (updated: Project) => void;
  onOpenAssistant: () => void;
  onExportPackage: () => void;
  onRegenerateAll: () => void;
}

export const ScriptStudio: React.FC<ScriptStudioProps> = ({
  project,
  onUpdateProject,
  onOpenAssistant,
  onExportPackage,
  onRegenerateAll,
}) => {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [editableScript, setEditableScript] = useState(project.scriptPackage.fullScript);
  const [isEditingScript, setIsEditingScript] = useState(false);

  // Audio Speech synthesis state
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [selectedVoiceStyle, setSelectedVoiceStyle] = useState<VoiceStyle>(
    project.scriptPackage.voiceover.suggestedVoice || 'Deep Cinematic'
  );

  // Selected camera style for video prompts
  const [videoCameraStyle, setVideoCameraStyle] = useState<CameraStyle>('Cinematic camera');

  const pkg = project.scriptPackage;

  useEffect(() => {
    setEditableScript(project.scriptPackage.fullScript);
  }, [project.scriptPackage.fullScript]);

  // Handle Copy with toast feedback
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Toggle Favorite Title
  const handleToggleFavTitle = (title: string) => {
    const isFav = pkg.favoriteTitles.includes(title);
    const updatedFavs = isFav
      ? pkg.favoriteTitles.filter((t) => t !== title)
      : [...pkg.favoriteTitles, title];
    
    const updatedPkg = { ...pkg, favoriteTitles: updatedFavs };
    onUpdateProject({ ...project, scriptPackage: updatedPkg });
  };

  // Select Primary Title
  const handleSelectTitle = (index: number) => {
    const updatedPkg = { ...pkg, selectedTitleIndex: index };
    onUpdateProject({
      ...project,
      title: pkg.titleOptions[index],
      scriptPackage: updatedPkg,
    });
  };

  // Save full script changes
  const handleSaveScript = () => {
    const updatedPkg = { ...pkg, fullScript: editableScript };
    onUpdateProject({ ...project, scriptPackage: updatedPkg });
    setIsEditingScript(false);
  };

  // Update a specific scene
  const handleUpdateScene = (sceneId: string, updates: Partial<SceneItem>) => {
    const updatedScenes = pkg.scenes.map((sc) =>
      sc.id === sceneId ? { ...sc, ...updates } : sc
    );
    const updatedPkg = { ...pkg, scenes: updatedScenes };
    onUpdateProject({ ...project, scriptPackage: updatedPkg });
  };

  // Speech playback using Web Speech API
  const handleToggleSpeech = () => {
    if (!('speechSynthesis' in window)) {
      alert('Speech synthesis is not supported on this browser.');
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(pkg.voiceover.text);
    utterance.rate = speechRate;
    utterance.pitch = selectedVoiceStyle === 'Deep Cinematic' ? 0.8 : selectedVoiceStyle === 'Child' ? 1.3 : 1.0;

    utterance.onend = () => setIsPlayingAudio(false);
    utterance.onerror = () => setIsPlayingAudio(false);

    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  // Download raw text helper
  const handleDownloadFile = (content: string, filename: string, mimeType = 'text/plain') => {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  const tabs: { id: ActiveTab; label: string; icon: any; count?: number }[] = [
    { id: 'overview', label: 'Overview', icon: Flame },
    { id: 'fullScript', label: 'Full Script', icon: FileText },
    { id: 'scenes', label: 'Scene Breakdown', icon: Clapperboard, count: pkg.scenes.length },
    { id: 'visualPrompts', label: 'Image Prompts', icon: ImageIcon },
    { id: 'videoPrompts', label: 'Video Prompts', icon: Film },
    { id: 'voiceover', label: 'Voiceover & Audio', icon: Mic },
    { id: 'captions', label: 'Captions & Social', icon: Share2 },
    { id: 'thumbnails', label: 'Thumbnails', icon: Image, count: pkg.thumbnails.length },
    { id: 'export', label: 'Export Studio', icon: Download },
  ];

  const cameraStyles: CameraStyle[] = [
    'Cinematic camera',
    'Static camera',
    'Drone shot',
    'Close-up',
    'Slow motion',
    'Fast action',
    'Handheld camera',
  ];

  return (
    <div className="space-y-6 pb-20 max-w-6xl mx-auto">
      {/* Studio Header Bar */}
      <div className="bg-[#121216] border border-white/5 p-5 sm:p-6 rounded-2xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase px-2.5 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                {project.formData.platform}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                {project.formData.category}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                {project.formData.style}
              </span>
              <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                {project.formData.length}
              </span>
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-white tracking-tight truncate">
              {project.title || pkg.titleOptions[pkg.selectedTitleIndex] || 'Viral Short Script'}
            </h1>
            <p className="text-xs text-slate-400 truncate max-w-2xl">
              Idea: {project.formData.idea}
            </p>
          </div>

          {/* Quick Studio Action Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              id="studio-ai-refine-btn"
              onClick={onOpenAssistant}
              className="px-3.5 py-2 rounded-xl bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-all shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>AI Director</span>
            </button>

            <button
              id="studio-export-btn"
              onClick={() => setActiveTab('export')}
              className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center gap-1.5 shadow-md shadow-amber-500/20 transition-all"
            >
              <Download className="w-4 h-4 text-black stroke-[2.5]" />
              <span>Export Pack</span>
            </button>
          </div>
        </div>

        {/* Tab Navigation Scrollable Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pt-2 pb-1 border-t border-white/5 no-scrollbar">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                id={`studio-tab-${t.id}`}
                onClick={() => setActiveTab(t.id)}
                className={`px-3.5 py-2 rounded-lg text-xs font-semibold flex items-center gap-2 whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-500 text-black font-bold shadow-sm'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-black stroke-[2.5]' : 'text-slate-400'}`} />
                <span>{t.label}</span>
                {t.count !== undefined && (
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full font-mono ${
                      isActive ? 'bg-black/20 text-black' : 'bg-white/10 text-slate-400'
                    }`}
                  >
                    {t.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* VIRAL HOOK CARD */}
          <div className="bg-[#121216] border border-amber-500/30 p-6 sm:p-7 rounded-2xl relative overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 border border-amber-500/20">
                  <Flame className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                    Viral Opening Hook
                    <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                      0:00–0:03s
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400">Tested to stop the infinite scroll.</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="text-right">
                  <span className="text-xs font-mono text-amber-400 font-bold">
                    {pkg.viralHook.attentionScore}/100 SCORE
                  </span>
                  <p className="text-[10px] text-slate-400">Viral Retention Potential</p>
                </div>

                <button
                  id="copy-viral-hook-btn"
                  onClick={() => handleCopy(pkg.viralHook.hookText, 'hook')}
                  className="px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1.5 transition-colors"
                >
                  {copiedKey === 'hook' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" />
                      <span>Copy Hook</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 mb-4">
              <p className="text-base sm:text-lg font-semibold text-amber-200 italic leading-relaxed">
                "{pkg.viralHook.hookText}"
              </p>
            </div>

            <div className="flex items-start gap-2 text-xs text-slate-300">
              <span className="text-amber-400 font-semibold shrink-0">Why this hook works:</span>
              <p className="text-slate-400 leading-relaxed">{pkg.viralHook.whyItWorks}</p>
            </div>
          </div>

          {/* 5 TITLE OPTIONS */}
          <div className="bg-[#121216] border border-white/5 p-6 sm:p-7 rounded-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                  High-CTR Title Options
                </h2>
              </div>
              <span className="text-xs text-slate-400 font-mono">5 Formats Generated</span>
            </div>

            <div className="space-y-2.5">
              {pkg.titleOptions.map((title, idx) => {
                const isSelected = pkg.selectedTitleIndex === idx;
                const isFav = pkg.favoriteTitles.includes(title);
                return (
                  <div
                    key={idx}
                    id={`title-option-card-${idx}`}
                    className={`p-3.5 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500/40 text-white'
                        : 'bg-[#0a0a0c] border-white/5 text-slate-300 hover:bg-white/5'
                    }`}
                  >
                    <div
                      onClick={() => handleSelectTitle(idx)}
                      className="flex items-center gap-3 cursor-pointer flex-1 min-w-0"
                    >
                      <span className="w-6 h-6 rounded-md bg-[#1a1a1f] text-amber-400 text-xs font-mono font-bold flex items-center justify-center shrink-0">
                        {idx + 1}
                      </span>
                      <p className="text-sm font-semibold truncate">{title}</p>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        id={`fav-title-btn-${idx}`}
                        onClick={() => handleToggleFavTitle(title)}
                        className={`p-2 rounded-lg transition-colors ${
                          isFav
                            ? 'text-amber-400 bg-amber-400/10'
                            : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        <Star className={`w-4 h-4 ${isFav ? 'fill-amber-400' : ''}`} />
                      </button>

                      <button
                        id={`copy-title-btn-${idx}`}
                        onClick={() => handleCopy(title, `title-${idx}`)}
                        className="p-2 text-slate-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {copiedKey === `title-${idx}` ? (
                          <Check className="w-4 h-4 text-emerald-400" />
                        ) : (
                          <Copy className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Quick Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Voiceover Quick Glance */}
            <div className="bg-[#121216] border border-white/5 p-5 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Mic className="w-4 h-4 text-amber-400" /> Voiceover Summary
                </span>
                <span className="text-xs font-mono text-amber-400">
                  ~{pkg.voiceover.estimatedSeconds}s • {pkg.voiceover.wordCount} words
                </span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed bg-[#0a0a0c] p-3 rounded-xl border border-white/5">
                "{pkg.voiceover.text}"
              </p>
              <button
                id="jump-to-voiceover-tab-btn"
                onClick={() => setActiveTab('voiceover')}
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <span>Open Audio Studio</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Captions Quick Glance */}
            <div className="bg-[#121216] border border-white/5 p-5 rounded-2xl space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Share2 className="w-4 h-4 text-amber-400" /> Social Caption Preview
                </span>
                <span className="text-xs font-mono text-amber-400">TikTok / Shorts</span>
              </div>
              <p className="text-xs text-slate-300 line-clamp-3 leading-relaxed bg-[#0a0a0c] p-3 rounded-xl border border-white/5">
                {pkg.captions.tiktok}
              </p>
              <button
                id="jump-to-captions-tab-btn"
                onClick={() => setActiveTab('captions')}
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
              >
                <span>View All Platform Captions</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FULL SCRIPT (Editable Editor) */}
      {activeTab === 'fullScript' && (
        <div className="bg-[#121216] border border-white/5 p-6 sm:p-7 rounded-2xl space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <FileText className="w-5 h-5 text-amber-400" />
                Complete Video Screenplay
              </h2>
              <p className="text-xs text-slate-400">
                Includes visual cues, actor dialogue, camera notes, and voiceover timings.
              </p>
            </div>

            <div className="flex items-center gap-2">
              {isEditingScript ? (
                <button
                  id="save-script-btn"
                  onClick={handleSaveScript}
                  className="px-3.5 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-black font-bold text-xs flex items-center gap-1.5 transition-colors"
                >
                  <Save className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                  <span>Save Changes</span>
                </button>
              ) : (
                <button
                  id="edit-script-btn"
                  onClick={() => setIsEditingScript(true)}
                  className="px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors border border-white/10"
                >
                  <Edit3 className="w-3.5 h-3.5 text-slate-400" />
                  <span>Edit Script</span>
                </button>
              )}

              <button
                id="copy-full-script-btn"
                onClick={() => handleCopy(editableScript, 'full-script')}
                className="px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                {copiedKey === 'full-script' ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                    <span>Copy</span>
                  </>
                )}
              </button>

              <button
                id="download-full-script-btn"
                onClick={() => handleDownloadFile(editableScript, `${project.title || 'script'}.txt`)}
                className="px-3 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
              >
                <Download className="w-3.5 h-3.5 text-slate-400" />
                <span>Download .txt</span>
              </button>
            </div>
          </div>

          <div className="relative">
            {isEditingScript ? (
              <textarea
                id="script-editor-textarea"
                rows={16}
                value={editableScript}
                onChange={(e) => setEditableScript(e.target.value)}
                className="w-full p-4 rounded-xl bg-[#0a0a0c] border border-amber-500/40 text-slate-100 font-mono text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-1 focus:ring-amber-500"
              />
            ) : (
              <pre className="w-full p-5 rounded-xl bg-[#0a0a0c] border border-white/5 text-slate-200 font-mono text-xs sm:text-sm whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {editableScript}
              </pre>
            )}

            <div className="flex items-center justify-between mt-3 text-xs text-slate-400 font-mono">
              <span>Estimated Reading Time: ~{pkg.voiceover.estimatedSeconds}s</span>
              <span>{editableScript.split(/\s+/).filter(Boolean).length} words</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SCENE BREAKDOWN */}
      {activeTab === 'scenes' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Clapperboard className="w-5 h-5 text-amber-400" />
                Scene-by-Scene Timeline
              </h2>
              <p className="text-xs text-slate-400">
                Individual timestamped shots with camera directions, dialogue, and audio cues.
              </p>
            </div>

            <button
              id="copy-all-scenes-btn"
              onClick={() => {
                const text = pkg.scenes
                  .map(
                    (s) =>
                      `SCENE ${s.sceneNumber} (${s.duration})\nVisual: ${s.visual}\nCamera: ${s.cameraMovement}\nVoiceover: ${s.voiceover}\nDialogue: ${s.dialogue}\nSFX: ${s.soundEffect}\n`
                  )
                  .join('\n---\n\n');
                handleCopy(text, 'all-scenes');
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1.5"
            >
              {copiedKey === 'all-scenes' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">All Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy All Scenes</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            {pkg.scenes.map((scene, idx) => (
              <div
                key={scene.id || idx}
                id={`scene-breakdown-card-${scene.sceneNumber}`}
                className="bg-[#121216] border border-white/5 p-5 sm:p-6 rounded-2xl space-y-3 relative"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <span className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 font-mono font-bold text-xs flex items-center justify-center border border-amber-500/20">
                      {scene.sceneNumber}
                    </span>
                    <h3 className="font-bold text-sm sm:text-base text-white">
                      Scene {scene.sceneNumber}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-white/5 text-amber-300 border border-white/10 font-bold">
                      {scene.duration}
                    </span>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                      {scene.cameraMovement}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2">
                  <div className="p-3.5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-1">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
                      🎬 Visual Description
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed">{scene.visual}</p>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-1">
                    <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                      🎙️ Voiceover / Narration
                    </span>
                    <p className="text-xs text-slate-200 leading-relaxed italic">
                      "{scene.voiceover || 'No voiceover'}"
                    </p>
                  </div>

                  {scene.dialogue && (
                    <div className="p-3.5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-1">
                      <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider">
                        💬 Character Dialogue
                      </span>
                      <p className="text-xs text-slate-200 leading-relaxed">{scene.dialogue}</p>
                    </div>
                  )}

                  {scene.soundEffect && (
                    <div className="p-3.5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-1">
                      <span className="text-[11px] font-bold text-purple-400 uppercase tracking-wider">
                        🔊 Sound & FX
                      </span>
                      <p className="text-xs text-slate-200 leading-relaxed">{scene.soundEffect}</p>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: AI IMAGE PROMPTS */}
      {activeTab === 'visualPrompts' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <ImageIcon className="w-5 h-5 text-amber-400" />
                AI Image Prompts (Midjourney / Flux / Imagen)
              </h2>
              <p className="text-xs text-slate-400">
                Pre-formatted prompts for photorealistic & cinematic image generation.
              </p>
            </div>

            <button
              id="copy-all-image-prompts-btn"
              onClick={() => {
                const text = pkg.scenes
                  .map((s) => `Scene ${s.sceneNumber} Image Prompt:\n${s.imagePrompt}`)
                  .join('\n\n');
                handleCopy(text, 'all-image-prompts');
              }}
              className="px-3.5 py-1.5 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-slate-200 flex items-center gap-1.5"
            >
              {copiedKey === 'all-image-prompts' ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-400">All Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy All Prompts</span>
                </>
              )}
            </button>
          </div>

          <div className="space-y-4">
            {pkg.scenes.map((scene, idx) => (
              <div
                key={scene.id || idx}
                id={`image-prompt-card-${scene.sceneNumber}`}
                className="bg-[#121216] border border-white/5 p-5 sm:p-6 rounded-2xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 text-xs font-mono font-bold flex items-center justify-center border border-amber-500/20">
                      {scene.sceneNumber}
                    </span>
                    <span className="text-sm font-bold text-white">Scene {scene.sceneNumber} Visual</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-white/5 text-slate-300 border border-white/10">
                      --ar 9:16 --v 6.1
                    </span>

                    <button
                      id={`copy-img-prompt-${scene.sceneNumber}`}
                      onClick={() => handleCopy(scene.imagePrompt, `img-prompt-${scene.sceneNumber}`)}
                      className="px-3 py-1 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                    >
                      {copiedKey === `img-prompt-${scene.sceneNumber}` ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" />
                          <span className="text-emerald-400">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Prompt</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5">
                  <p className="text-xs sm:text-sm font-mono text-slate-200 leading-relaxed selection:bg-amber-500/30">
                    {scene.imagePrompt}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: AI VIDEO PROMPTS */}
      {activeTab === 'videoPrompts' && (
        <div className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Film className="w-5 h-5 text-amber-400" />
                AI Video Prompts (Runway Gen-3 / Kling / Luma / Veo)
              </h2>
              <p className="text-xs text-slate-400">
                Optimized for dynamic camera movements, fluid motions, and physics.
              </p>
            </div>

            {/* Camera Motion Selector */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              <span className="text-xs text-slate-400 font-mono shrink-0">Camera Angle:</span>
              <select
                id="camera-style-select"
                value={videoCameraStyle}
                onChange={(e) => setVideoCameraStyle(e.target.value as CameraStyle)}
                className="px-3 py-1.5 rounded-lg bg-[#0a0a0c] border border-white/10 text-xs text-slate-200 font-medium focus:outline-none focus:border-amber-500"
              >
                {cameraStyles.map((cs) => (
                  <option key={cs} value={cs}>
                    {cs}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {pkg.scenes.map((scene, idx) => (
              <div
                key={scene.id || idx}
                id={`video-prompt-card-${scene.sceneNumber}`}
                className="bg-[#121216] border border-white/5 p-5 sm:p-6 rounded-2xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-amber-500/10 text-amber-400 text-xs font-mono font-bold flex items-center justify-center border border-amber-500/20">
                      {scene.sceneNumber}
                    </span>
                    <span className="text-sm font-bold text-white">Scene {scene.sceneNumber} Video Motion</span>
                  </div>

                  <button
                    id={`copy-vid-prompt-${scene.sceneNumber}`}
                    onClick={() => handleCopy(`${scene.videoPrompt} Camera: ${videoCameraStyle}.`, `vid-prompt-${scene.sceneNumber}`)}
                    className="px-3 py-1 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    {copiedKey === `vid-prompt-${scene.sceneNumber}` ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy Video Prompt</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2">
                  <p className="text-xs sm:text-sm font-mono text-slate-200 leading-relaxed">
                    {scene.videoPrompt}
                  </p>
                  <p className="text-[11px] font-mono text-amber-400">
                    Camera Motion Tag: {videoCameraStyle}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: VOICEOVER & AUDIO STUDIO */}
      {activeTab === 'voiceover' && (
        <div className="space-y-6">
          <div className="bg-[#121216] border border-white/5 p-6 sm:p-7 rounded-2xl space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                  <Mic className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                    Voiceover & Narration Master
                  </h2>
                  <p className="text-xs text-slate-400">
                    Formatted text with live audio playback and voice character styling.
                  </p>
                </div>
              </div>

              {/* Play Audio Button */}
              <button
                id="play-voiceover-btn"
                onClick={handleToggleSpeech}
                className={`px-5 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 transition-all ${
                  isPlayingAudio
                    ? 'bg-rose-500 text-white animate-pulse'
                    : 'bg-amber-500 hover:bg-amber-400 text-black shadow-md shadow-amber-500/20'
                }`}
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="w-4 h-4 text-white fill-white" />
                    <span>Stop Playback</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-black fill-black" />
                    <span>Listen Voiceover</span>
                  </>
                )}
              </button>
            </div>

            {/* Voice style & Speed Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 rounded-xl bg-[#0a0a0c] border border-white/5">
              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Voice Style
                </label>
                <select
                  id="voice-style-select"
                  value={selectedVoiceStyle}
                  onChange={(e) => setSelectedVoiceStyle(e.target.value as VoiceStyle)}
                  className="w-full p-2.5 rounded-lg bg-[#121216] border border-white/10 text-xs text-white focus:outline-none focus:border-amber-500"
                >
                  <option value="Deep Cinematic">Deep Cinematic</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Child">Child</option>
                  <option value="Calm">Calm</option>
                  <option value="Energetic">Energetic</option>
                  <option value="Emotional">Emotional</option>
                  <option value="Storyteller">Storyteller</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Voice Speed
                </label>
                <div className="flex items-center gap-1">
                  {[
                    { label: '0.8x (Slow)', rate: 0.8 },
                    { label: '1.0x (Norm)', rate: 1.0 },
                    { label: '1.25x (Fast)', rate: 1.25 },
                  ].map((sp) => (
                    <button
                      key={sp.rate}
                      type="button"
                      onClick={() => setSpeechRate(sp.rate)}
                      className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-all ${
                        speechRate === sp.rate
                          ? 'bg-amber-500/10 border-amber-500/40 text-amber-400'
                          : 'bg-[#121216] border-white/5 text-slate-400 hover:text-white'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Estimated Timing
                </label>
                <div className="p-2 rounded-lg bg-[#121216] border border-white/5 text-xs font-mono text-amber-400 flex items-center justify-between">
                  <span>Duration:</span>
                  <span className="font-bold">~{Math.round(pkg.voiceover.estimatedSeconds / speechRate)}s</span>
                </div>
              </div>

              <div>
                <label className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1.5">
                  Word Count
                </label>
                <div className="p-2 rounded-lg bg-[#121216] border border-white/5 text-xs font-mono text-slate-300 flex items-center justify-between">
                  <span>Total Words:</span>
                  <span className="font-bold">{pkg.voiceover.wordCount} words</span>
                </div>
              </div>
            </div>

            {/* Clean Voiceover Text Box */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Clean Narration Script</span>
                <button
                  id="copy-clean-voiceover-btn"
                  onClick={() => handleCopy(pkg.voiceover.text, 'vo-clean')}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                >
                  {copiedKey === 'vo-clean' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'vo-clean' ? 'Copied' : 'Copy Voiceover'}</span>
                </button>
              </div>

              <div className="p-5 rounded-xl bg-[#0a0a0c] border border-white/5 leading-relaxed text-sm sm:text-base text-slate-100 font-medium">
                {pkg.voiceover.text}
              </div>
            </div>

            {/* Pacing Notes */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-200">
              <strong className="text-amber-400">Director Pacing Note: </strong>
              {pkg.voiceover.pacingNotes}
            </div>
          </div>

          {/* Sound & Music Suggestions */}
          <div className="bg-[#121216] border border-white/5 p-6 sm:p-7 rounded-2xl space-y-4">
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5 text-amber-400" />
              <h3 className="text-base font-bold text-white tracking-tight">
                Sound Design & Music Cues
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  🎵 Recommended Background Score
                </span>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {pkg.soundAndMusic.backgroundMusicTrack}
                </p>
                <div className="pt-2">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/5 text-slate-400 border border-white/10">
                    Vibe: {pkg.soundAndMusic.musicVibe}
                  </span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  🔊 Sound Effects Timeline
                </span>
                <ul className="space-y-1">
                  {pkg.soundAndMusic.soundEffectsList.map((sfx, idx) => (
                    <li key={idx} className="text-xs text-slate-300 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                      <span>{sfx}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: CAPTION GENERATOR */}
      {activeTab === 'captions' && (
        <div className="space-y-6">
          <div className="bg-[#121216] border border-white/5 p-6 sm:p-7 rounded-2xl space-y-6">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Share2 className="w-5 h-5 text-amber-400" />
                Optimized Social Media Captions
              </h2>
              <p className="text-xs text-slate-400">
                Tailored for maximum comment engagement and algorithm discoverability.
              </p>
            </div>

            {/* TikTok Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400" />
                  TikTok Caption
                </span>
                <button
                  id="copy-tiktok-caption-btn"
                  onClick={() => handleCopy(pkg.captions.tiktok, 'caption-tt')}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                >
                  {copiedKey === 'caption-tt' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'caption-tt' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                {pkg.captions.tiktok}
              </p>
            </div>

            {/* Instagram Reels Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-400" />
                  Instagram Reels Caption
                </span>
                <button
                  id="copy-reels-caption-btn"
                  onClick={() => handleCopy(pkg.captions.instagramReels, 'caption-reels')}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                >
                  {copiedKey === 'caption-reels' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'caption-reels' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                {pkg.captions.instagramReels}
              </p>
            </div>

            {/* YouTube Shorts Card */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-200 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-400" />
                  YouTube Shorts Description & Tags
                </span>
                <button
                  id="copy-shorts-caption-btn"
                  onClick={() => handleCopy(pkg.captions.youtubeShorts, 'caption-shorts')}
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                >
                  {copiedKey === 'caption-shorts' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedKey === 'caption-shorts' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-sans">
                {pkg.captions.youtubeShorts}
              </p>
            </div>

            {/* Hashtag Cloud */}
            <div className="p-4 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-amber-400">Trending Viral Hashtags</span>
                <button
                  id="copy-hashtags-btn"
                  onClick={() => handleCopy(pkg.captions.hashtags.join(' '), 'hashtags')}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  {copiedKey === 'hashtags' ? 'Copied All' : 'Copy Cloud'}
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {pkg.captions.hashtags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-2.5 py-1 rounded-md bg-[#121216] border border-white/5 text-slate-300 font-mono"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: THUMBNAIL GENERATOR */}
      {activeTab === 'thumbnails' && (
        <div className="space-y-6">
          <div className="bg-[#121216] border border-white/5 p-6 sm:p-7 rounded-2xl space-y-6">
            <div>
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight flex items-center gap-2">
                <Image className="w-5 h-5 text-amber-400" />
                High-CTR Thumbnail Concepts
              </h2>
              <p className="text-xs text-slate-400">
                Bold visual text overlays and Midjourney / Imagen image generation prompts.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {pkg.thumbnails.map((thumb, idx) => (
                <div
                  key={thumb.id || idx}
                  id={`thumbnail-card-${idx}`}
                  className="bg-[#0a0a0c] rounded-xl p-5 border border-white/5 flex flex-col justify-between space-y-4 group relative overflow-hidden"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20">
                        {thumb.styleTag}
                      </span>
                      <span className="text-xs font-mono text-slate-500">#{idx + 1}</span>
                    </div>

                    {/* Thumbnail Mockup Preview Frame */}
                    <div className="aspect-[9/16] rounded-lg bg-black border border-white/10 p-4 flex flex-col justify-end relative overflow-hidden group-hover:border-amber-500/50 transition-colors">
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent z-10" />
                      
                      {/* Bold Text Overlay Mockup */}
                      <div className="relative z-20 space-y-1">
                        <div className="px-2.5 py-1.5 rounded-md bg-amber-500 text-black font-extrabold text-xs sm:text-sm text-center shadow-lg leading-tight uppercase">
                          {thumb.textOverlay}
                        </div>
                      </div>
                    </div>

                    <div>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        <strong className="text-slate-100">Visual: </strong>
                        {thumb.visualDescription}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono text-slate-400">Prompt</span>
                      <button
                        id={`copy-thumb-prompt-${idx}`}
                        onClick={() => handleCopy(thumb.aiImagePrompt, `thumb-${idx}`)}
                        className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                      >
                        {copiedKey === `thumb-${idx}` ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedKey === `thumb-${idx}` ? 'Copied' : 'Copy Prompt'}</span>
                      </button>
                    </div>
                    <p className="text-[11px] font-mono text-slate-400 line-clamp-3 bg-[#121216] p-2.5 rounded-lg border border-white/5">
                      {thumb.aiImagePrompt}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 9: EXPORT STUDIO */}
      {activeTab === 'export' && (
        <div className="bg-[#121216] border border-white/5 p-6 sm:p-8 rounded-2xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                <Download className="w-5 h-5 text-amber-400" />
                Production Package Export Studio
              </h2>
              <p className="text-xs text-slate-400">
                Download your complete short video kit in multiple creator formats.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Export 1: Full Script TXT */}
            <div className="p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/20">
                  <FileText className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-sm text-white">Full Script (.txt)</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Complete screenplay with timestamps, character lines, and audio directions.
                </p>
              </div>
              <button
                id="export-txt-btn"
                onClick={() => handleDownloadFile(pkg.fullScript, `${project.title || 'script'}.txt`)}
                className="w-full py-2 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .txt</span>
              </button>
            </div>

            {/* Export 2: Printable PDF View */}
            <div className="p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/20">
                  <Printer className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-sm text-white">Printable Script (PDF)</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Opens a formatted print-ready view formatted for actors and directors.
                </p>
              </div>
              <button
                id="export-print-pdf-btn"
                onClick={() => window.print()}
                className="w-full py-2 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save as PDF</span>
              </button>
            </div>

            {/* Export 3: Scene Breakdown */}
            <div className="p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/20">
                  <Clapperboard className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-sm text-white">Scene Breakdown (.csv)</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Spreadsheet-compatible scene list for video editors and CapCut/Premiere timelines.
                </p>
              </div>
              <button
                id="export-scenes-csv-btn"
                onClick={() => {
                  const csvRows = [
                    ['Scene Number', 'Duration', 'Visual', 'Camera', 'Voiceover', 'Dialogue', 'SFX'],
                    ...pkg.scenes.map((s) => [
                      s.sceneNumber,
                      `"${s.duration}"`,
                      `"${s.visual.replace(/"/g, '""')}"`,
                      `"${s.cameraMovement.replace(/"/g, '""')}"`,
                      `"${s.voiceover.replace(/"/g, '""')}"`,
                      `"${s.dialogue.replace(/"/g, '""')}"`,
                      `"${s.soundEffect.replace(/"/g, '""')}"`,
                    ]),
                  ];
                  const csvString = csvRows.map((r) => r.join(',')).join('\n');
                  handleDownloadFile(csvString, `${project.title || 'scenes'}-breakdown.csv`, 'text/csv');
                }}
                className="w-full py-2 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download .csv</span>
              </button>
            </div>

            {/* Export 4: Image Prompts */}
            <div className="p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/20">
                  <ImageIcon className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-sm text-white">Midjourney / Flux Prompts</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Batch list of all scene visual prompts with aspect ratio flags.
                </p>
              </div>
              <button
                id="export-img-prompts-btn"
                onClick={() => {
                  const text = pkg.scenes
                    .map((s) => `// Scene ${s.sceneNumber} (${s.duration})\n${s.imagePrompt}`)
                    .join('\n\n');
                  handleDownloadFile(text, `${project.title || 'image'}-prompts.txt`);
                }}
                className="w-full py-2 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Prompts</span>
              </button>
            </div>

            {/* Export 5: Video Prompts */}
            <div className="p-5 rounded-xl bg-[#0a0a0c] border border-white/5 space-y-3 flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/20">
                  <Film className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-sm text-white">Runway / Luma Video Prompts</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Dynamic prompts formatted for AI video generators.
                </p>
              </div>
              <button
                id="export-video-prompts-btn"
                onClick={() => {
                  const text = pkg.scenes
                    .map((s) => `// Scene ${s.sceneNumber}\n${s.videoPrompt}\nCamera: ${s.cameraMovement}`)
                    .join('\n\n');
                  handleDownloadFile(text, `${project.title || 'video'}-prompts.txt`);
                }}
                className="w-full py-2 rounded-lg bg-[#1a1a1f] hover:bg-white/10 border border-white/10 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Video Prompts</span>
              </button>
            </div>

            {/* Export 6: Complete Production Package Bundle */}
            <div className="p-5 rounded-xl bg-[#121216] border border-amber-500/40 space-y-3 flex flex-col justify-between">
              <div>
                <span className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-400 flex items-center justify-center mb-3 border border-amber-500/30">
                  <Sparkles className="w-4 h-4" />
                </span>
                <h3 className="font-bold text-sm text-amber-400">Complete Production Package</h3>
                <p className="text-xs text-slate-300 mt-1">
                  Everything bundled: Hook, Screenplay, Scenes, VO, Prompts, Captions & Thumbnails (JSON).
                </p>
              </div>
              <button
                id="export-complete-json-btn"
                onClick={() => {
                  const fullBundle = JSON.stringify(project, null, 2);
                  handleDownloadFile(fullBundle, `${project.title || 'production-package'}.json`, 'application/json');
                }}
                className="w-full py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-black text-xs font-bold flex items-center justify-center gap-2 transition-colors shadow-md shadow-amber-500/20"
              >
                <Download className="w-3.5 h-3.5 text-black stroke-[2.5]" />
                <span>Download Master Package</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
