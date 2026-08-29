export type Platform =
  | 'YouTube Shorts'
  | 'TikTok'
  | 'Instagram Reels'
  | 'YouTube Video'
  | 'Facebook Video';

export type VideoCategory =
  | 'Story'
  | 'Horror'
  | 'Romance'
  | 'Comedy'
  | 'Motivation'
  | 'Educational'
  | 'Mystery'
  | 'Sci-Fi'
  | 'Fantasy'
  | 'Kids'
  | 'Adventure'
  | 'Emotional'
  | 'Documentary'
  | 'History'
  | 'News Style'
  | 'Gaming';

export type VideoStyle =
  | 'Cinematic'
  | 'Realistic'
  | 'Animated'
  | 'Pixar-style'
  | 'Anime'
  | 'Dark'
  | 'Dreamy'
  | 'Magical'
  | 'Documentary'
  | 'Funny'
  | 'Dramatic'
  | 'Emotional'
  | 'Fast-paced';

export type ScriptLength =
  | '15 seconds'
  | '30 seconds'
  | '45 seconds'
  | '60 seconds'
  | '90 seconds'
  | '3 minutes'
  | 'Custom';

export type Tone =
  | 'Inspirational'
  | 'Funny'
  | 'Emotional'
  | 'Dark'
  | 'Suspenseful'
  | 'Mysterious'
  | 'Happy'
  | 'Sad'
  | 'Romantic'
  | 'Epic'
  | 'Scary'
  | 'Professional';

export type TargetAudience =
  | 'Kids'
  | 'Teenagers'
  | 'Young Adults'
  | 'Adults'
  | 'Everyone';

export type StoryEnding =
  | 'Happy Ending 😊'
  | 'Sad Ending 😢'
  | 'Unexpected Plot Twist 🤯'
  | 'Cliffhanger 😱'
  | 'Inspirational Ending 🌟'
  | 'Open Ending ❓'
  | 'AI Chooses 🎲';

export type HookStyle =
  | 'Question'
  | 'Shocking Statement'
  | 'Mystery'
  | 'Emotional'
  | 'Funny'
  | 'Wait Until You See What Happens...'
  | 'Story Begins Immediately'
  | 'AI Chooses';

export type Language =
  | 'English'
  | 'Nepali'
  | 'Hindi'
  | 'Spanish'
  | 'French'
  | 'Custom';

export type CameraStyle =
  | 'Cinematic camera'
  | 'Static camera'
  | 'Drone shot'
  | 'Close-up'
  | 'Slow motion'
  | 'Fast action'
  | 'Handheld camera';

export type VoiceStyle =
  | 'Male'
  | 'Female'
  | 'Child'
  | 'Deep Cinematic'
  | 'Calm'
  | 'Energetic'
  | 'Emotional'
  | 'Storyteller';

export type VoiceSpeed = 'Slow' | 'Normal' | 'Fast';

export interface SceneItem {
  id: string;
  sceneNumber: number;
  duration: string;
  visual: string;
  cameraMovement: string;
  characterAction: string;
  dialogue: string;
  voiceover: string;
  soundEffect: string;
  imagePrompt: string;
  videoPrompt: string;
}

export interface ThumbnailOption {
  id: string;
  textOverlay: string;
  visualDescription: string;
  aiImagePrompt: string;
  styleTag: string;
}

export interface ScriptPackage {
  titleOptions: string[];
  selectedTitleIndex: number;
  favoriteTitles: string[];
  viralHook: {
    hookText: string;
    hookType: string;
    attentionScore: number;
    whyItWorks: string;
  };
  fullScript: string;
  scenes: SceneItem[];
  voiceover: {
    text: string;
    suggestedVoice: VoiceStyle;
    estimatedSeconds: number;
    wordCount: number;
    pacingNotes: string;
  };
  captions: {
    tiktok: string;
    instagramReels: string;
    youtubeShorts: string;
    hashtags: string[];
    callToAction: string;
    emojis: string;
  };
  thumbnails: ThumbnailOption[];
  soundAndMusic: {
    backgroundMusicTrack: string;
    musicVibe: string;
    soundEffectsList: string[];
    pacingTips: string;
  };
}

export interface ScriptFormData {
  idea: string;
  platform: Platform;
  category: VideoCategory;
  style: VideoStyle;
  length: ScriptLength;
  customLengthSeconds?: number;
  tone: Tone;
  audience: TargetAudience;
  ending: StoryEnding;
  hookStyle: HookStyle;
  language: Language;
  customLanguage?: string;
}

export type ProjectStatus = 'draft' | 'completed' | 'favorite';

export interface Project {
  id: string;
  title: string;
  idea: string;
  createdAt: string;
  updatedAt: string;
  formData: ScriptFormData;
  scriptPackage: ScriptPackage;
  status: ProjectStatus;
  folder: string;
  tags?: string[];
}

export interface QuickTemplate {
  id: string;
  title: string;
  emoji: string;
  category: VideoCategory;
  style: VideoStyle;
  tone: Tone;
  ending: StoryEnding;
  hookStyle: HookStyle;
  length: ScriptLength;
  description: string;
  sampleIdea: string;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  plan: 'free' | 'pro';
  scriptsGenerated: number;
  maxFreeLimit: number;
  savedFolders: string[];
}

export type ActiveTab =
  | 'overview'
  | 'fullScript'
  | 'scenes'
  | 'visualPrompts'
  | 'videoPrompts'
  | 'voiceover'
  | 'captions'
  | 'thumbnails'
  | 'export';
