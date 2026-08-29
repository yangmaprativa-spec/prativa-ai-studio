import { Project, UserProfile, ScriptPackage, ScriptFormData } from '../types';

const PROJECTS_KEY = 'scriptspark_projects_v1';
const USER_KEY = 'scriptspark_user_v1';

export const INITIAL_USER: UserProfile = {
  id: 'usr-1',
  name: 'Prativa Bantawa',
  email: 'userprativabantawa@gmail.com',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  plan: 'pro',
  scriptsGenerated: 14,
  maxFreeLimit: 3,
  savedFolders: ['General', 'TikTok Virals', 'YouTube Shorts', 'Horror Stories', 'Sci-Fi Universe']
};

export const INITIAL_SAMPLE_PROJECTS: Project[] = [
  {
    id: 'proj-demo-1',
    title: 'The Day Leo Met A Living Legend 🦕',
    idea: 'A lonely boy discovers a magical dinosaur in the forest.',
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
    formData: {
      idea: 'A lonely boy discovers a magical dinosaur in the forest.',
      platform: 'YouTube Shorts',
      category: 'Story',
      style: 'Cinematic',
      length: '60 seconds',
      tone: 'Inspirational',
      audience: 'Everyone',
      ending: 'Unexpected Plot Twist 🤯',
      hookStyle: 'Wait Until You See What Happens...',
      language: 'English'
    },
    status: 'favorite',
    folder: 'TikTok Virals',
    tags: ['Dinosaur', 'Viral', 'Cinematic'],
    scriptPackage: {
      titleOptions: [
        'The Day Leo Met A Living Legend 🦕',
        'Everyone Thought He Was Alone Until THIS Happened...',
        'The Secret Hidden Deep in the Whispering Woods',
        'I Found a Real Dinosaur in My Backyard! 😱',
        'The 60-Second Miracle That Changed Everything'
      ],
      selectedTitleIndex: 0,
      favoriteTitles: ['The Day Leo Met A Living Legend 🦕', 'The Secret Hidden Deep in the Whispering Woods'],
      viralHook: {
        hookText: 'Everyone thought Leo was completely alone in the forest... until a shadow 10 times his size stepped out from behind the ancient pine tree.',
        hookType: 'Wait Until You See What Happens...',
        attentionScore: 97,
        whyItWorks: 'Creates high stakes immediately by contrasting an innocent protagonist with a giant mythical reveal within 3 seconds.'
      },
      fullScript: `[HOOK - 0:00-0:05]
(VISUAL: Slow tracking shot behind Leo in mist-covered woods at sunset)
VOICEOVER: "Everyone thought Leo was completely alone in the forest... until a shadow 10 times his size stepped out from behind the ancient pine tree."

[SCENE 1 - 0:05-0:15]
(VISUAL: Snap zoom to glowing cyan footprint in the moss)
LEO: (whispering) "No way... this can't be real."
VOICEOVER: "Until he stepped into a footprint larger than his entire body."
(SFX: Deep bass pulse, crystalline hum)

[SCENE 2 - 0:15-0:30]
(VISUAL: Massive friendly feathered titan dinosaur emerges gently)
VOICEOVER: "It wasn't a monster. It was a creature forgotten by time, searching for someone who understood what it felt like to be alone."
(SFX: Warm purr, emotional orchestral strings)

[SCENE 3 - 0:30-0:45]
(VISUAL: Distant military spotlights pierce the trees)
LEO: "Hold on! We have to run now!"
VOICEOVER: "And now, the government scientists were closing in."
(SFX: Distant helicopter blades, sirens)

[CLIMAX & CTA - 0:45-0:60]
(VISUAL: Epic leap over moonlit ravine into glowing crystal cave)
VOICEOVER: "Will Leo save the last Titan? Like this video and comment 'PART 2' right now for the finale!"`,
      scenes: [
        {
          id: 'sc-1',
          sceneNumber: 1,
          duration: '0-5s',
          visual: 'A young boy in a vintage jacket walking through an atmospheric, mist-covered forest during golden hour sunset.',
          cameraMovement: 'Slow cinematic tracking shot following him from behind, low angle.',
          characterAction: 'Leo glances around nervously, clutching his wooden flashlight.',
          dialogue: '',
          voiceover: 'Every single evening, Leo walked through the Whispering Woods alone...',
          soundEffect: 'Rustling autumn leaves, distant eerie wind whistle.',
          imagePrompt: 'A cinematic shot of a lonely young boy walking through a magical forest at sunset, golden sunlight filtering through misty pine trees, mysterious atmosphere, highly detailed, photorealistic 8k, cinematic composition.',
          videoPrompt: 'A young boy slowly walks through a magical pine forest at golden hour. The camera follows smoothly from a low-angle tracking shot. Leaves drift across the lens, soft golden dust motes illuminated in the air.'
        },
        {
          id: 'sc-2',
          sceneNumber: 2,
          duration: '5-15s',
          visual: 'A massive glowing footprint in the mossy ground emitting a soft cyan luminescence.',
          cameraMovement: 'Dramatic snap zoom from Leo\'s shocked face down to the ground.',
          characterAction: 'He drops to one knee, fingers hovering over the glowing claw print.',
          dialogue: 'Leo (whispering): "No way... this can\'t be real."',
          voiceover: 'Until he stepped into a footprint larger than his entire body.',
          soundEffect: 'Low bass thud, subtle crystalline hum.',
          imagePrompt: 'Close-up shot of an enormous glowing prehistoric dinosaur footprint pressed into mossy forest ground, cyan glow, volumetric light, highly detailed textures, octane render style.',
          videoPrompt: 'Camera quickly zooms into a glowing footprint on the forest floor. Soft cyan particles rise upward as a young boy reaches down cautiously in disbelief.'
        },
        {
          id: 'sc-3',
          sceneNumber: 3,
          duration: '15-30s',
          visual: 'The colossal yet gentle head of a baby feathered titan dinosaur peering between two giant oak trees, eyes glowing warmly.',
          cameraMovement: 'High angle panning down to reveal the creature towering over the boy.',
          characterAction: 'Leo slowly extends his open palm. The dinosaur blinks and gently nudges its snout forward.',
          dialogue: '',
          voiceover: 'It wasn\'t a monster. It was a creature forgotten by time, searching for a friend.',
          soundEffect: 'Deep resonant purr, gentle breath sound, uplifting orchestral swell.',
          imagePrompt: 'A heart-warming cinematic wide shot of a small young boy reaching out his hand to touch a giant friendly feathered dinosaur in a sunlit fairy-tale forest, Pixar quality lighting, hyper-detailed, magical realism.',
          videoPrompt: 'A massive, friendly feathered dinosaur emerges gracefully from behind ancient trees. The creature lowers its head to gently touch the young boy\'s outstretched hand with emotional depth.'
        },
        {
          id: 'sc-4',
          sceneNumber: 4,
          duration: '30-45s',
          visual: 'Dozens of searchlights from a distant military convoy sweep across the forest canopy behind them.',
          cameraMovement: 'Fast panning shot moving from the peaceful moment to the encroaching danger.',
          characterAction: 'Leo looks back in fear, then leaps onto the creature\'s armored shoulder.',
          dialogue: 'Leo: "Hold on! We have to run now!"',
          voiceover: 'And now, they were being hunted.',
          soundEffect: 'Siren wail in distance, heavy helicopter blades whirring, dramatic synth braam.',
          imagePrompt: 'Dramatic tension shot of military searchlights piercing through dark tree branches behind a boy riding a glowing dinosaur, high contrast, cinematic teal and orange action lighting.',
          videoPrompt: 'Bright halogen searchlights cut through dark forest mist. The boy mounts the creature\'s back as it turns quickly to sprint into the dense wilderness.'
        },
        {
          id: 'sc-5',
          sceneNumber: 5,
          duration: '45-60s',
          visual: 'The creature leaps across a deep rocky ravine into a hidden glowing underground crystal sanctuary as the screen fades.',
          cameraMovement: 'Epic drone pull-back shot ascending into the starry night sky.',
          characterAction: 'Leo looks forward with fierce determination.',
          dialogue: '',
          voiceover: 'Drop a follow if you want Part 2 to see where they escaped!',
          soundEffect: 'Triumphant musical climax followed by sudden echoing thud.',
          imagePrompt: 'Epic wide aerial shot of a glowing dinosaur leaping across a moonlit canyon into a hidden illuminated world, starry nebula sky, breathtaking scale, cinematic masterpiece.',
          videoPrompt: 'Drone camera ascends rapidly into the night sky as the glowing creature makes an impossible leap over a misty chasm into a glowing cavern.'
        }
      ],
      voiceover: {
        text: 'Everyone thought Leo was completely alone in the forest... until a shadow ten times his size stepped out from behind the ancient pine tree. He discovered a footprint larger than his entire body. It wasn\'t a monster. It was a creature forgotten by time, searching for someone who understood loneliness. But now, the searchlights were closing in. Drop a like and follow for Part 2!',
        suggestedVoice: 'Deep Cinematic',
        estimatedSeconds: 48,
        wordCount: 72,
        pacingNotes: 'Start with a 1.5s deliberate pause after the opening hook to build suspense. Accelerate pace during the searchlight sequence, then end on a high-energy call to action.'
      },
      captions: {
        tiktok: 'He thought he was alone in the forest... 🦖🌲 But then something huge moved behind the trees! 😱 Wait till the end! #Shorts #StoryTime #Viral #DinosaurFound #MindBlown',
        instagramReels: 'A secret hidden for 65 million years... ✨ Would you run or would you protect it? Drop your answer in the comments! 👇 #reels #cinematicstory #scifiart #storyteller',
        youtubeShorts: 'HE FOUND A LIVING DINOSAUR IN 2026?! 🦖 (Part 1 of 3) #Shorts #Fiction #Story #Animation #PlotTwist',
        hashtags: ['#ViralShorts', '#StoryTime', '#Creativity', '#Animation', '#MindBlowing', '#Part2', '#EpicStory'],
        callToAction: 'Comment \'PART 2\' below to unlock the escape episode!',
        emojis: '🦖🌲✨😱🔥'
      },
      thumbnails: [
        {
          id: 'thumb-1',
          textOverlay: 'HE FOUND A REAL DINOSAUR?! 🦖',
          visualDescription: 'Shocked boy standing face-to-face with a giant glowing feathered dinosaur head in a twilight forest.',
          aiImagePrompt: 'A shocked young boy standing next to a giant friendly feathered dinosaur in a magical forest, cinematic lighting, dramatic YouTube thumbnail style with high contrast vibrant saturated colors and expressive facial emotion.',
          styleTag: 'High CTR / Click Magnet'
        },
        {
          id: 'thumb-2',
          textOverlay: 'THE SECRET IN THE WOODS 🤫',
          visualDescription: 'A glowing giant eye peering through dense ancient pine branches while a boy looks up in awe.',
          aiImagePrompt: 'A mysterious giant luminous reptile eye reflecting moonlight through dark pine tree foliage, cinematic suspense aesthetic, 4K Unreal Engine render style, cinematic depth of field.',
          styleTag: 'Mystery & Intrigue'
        },
        {
          id: 'thumb-3',
          textOverlay: 'DON\'T GO INTO THE FOREST AT NIGHT ⚠️',
          visualDescription: 'Split screen: Searchlights piercing dark misty woods on one side, giant glowing beast silhouette on other.',
          aiImagePrompt: 'Dramatic split composition, military searchlights cutting dark fog vs giant magical prehistoric silhouette glowing cyan, movie poster grade aesthetics, 8K.',
          styleTag: 'Cinematic Poster'
        }
      ],
      soundAndMusic: {
        backgroundMusicTrack: 'Hans Zimmer style cinematic orchestral swell starting with mysterious ambient piano and evolving into pulse-pounding rhythmic hybrid strings.',
        musicVibe: 'Mysterious -> Wonder -> High Stakes -> Epic Climax',
        soundEffectsList: [
          'Deep sub-bass impact (0:03)',
          'Crystalline energy hum (0:09)',
          'Organic dinosaur vocalization purr (0:22)',
          'Heavy helicopter rotor chop and distant sirens (0:36)',
          'Cinematic Braam riser (0:52)'
        ],
        pacingTips: 'Duck background music volume to -12dB whenever voiceover dialogue triggers, surging to -2dB during the climactic ravine jump.'
      }
    }
  }
];

export const DEMO_SCRIPT_PACKAGE = INITIAL_SAMPLE_PROJECTS[0].scriptPackage;

export function getStoredProjects(): Project[] {
  try {
    const data = localStorage.getItem(PROJECTS_KEY);
    if (!data) {
      localStorage.setItem(PROJECTS_KEY, JSON.stringify(INITIAL_SAMPLE_PROJECTS));
      return INITIAL_SAMPLE_PROJECTS;
    }
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_SAMPLE_PROJECTS;
  }
}

export function saveStoredProjects(projects: Project[]): void {
  try {
    localStorage.setItem(PROJECTS_KEY, JSON.stringify(projects));
  } catch (e) {
    console.error('Failed to save projects to localStorage', e);
  }
}

export function getStoredUser(): UserProfile {
  try {
    const data = localStorage.getItem(USER_KEY);
    if (!data) {
      localStorage.setItem(USER_KEY, JSON.stringify(INITIAL_USER));
      return INITIAL_USER;
    }
    return JSON.parse(data);
  } catch (e) {
    return INITIAL_USER;
  }
}

export function saveStoredUser(user: UserProfile): void {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  } catch (e) {
    console.error('Failed to save user to localStorage', e);
  }
}

export function getProjects(): Project[] {
  return getStoredProjects();
}

export function saveProject(project: Project): Project[] {
  const current = getStoredProjects();
  const index = current.findIndex((p) => p.id === project.id);
  let updated: Project[];
  if (index >= 0) {
    updated = [...current];
    updated[index] = { ...project, updatedAt: new Date().toISOString() };
  } else {
    updated = [project, ...current];
  }
  saveStoredProjects(updated);
  return updated;
}

export function deleteProject(projectId: string): Project[] {
  const current = getStoredProjects();
  const updated = current.filter((p) => p.id !== projectId);
  saveStoredProjects(updated);
  return updated;
}

export function duplicateProject(projectId: string): Project[] {
  const current = getStoredProjects();
  const target = current.find((p) => p.id === projectId);
  if (!target) return current;

  const duplicated: Project = {
    ...target,
    id: 'proj_' + Date.now(),
    title: `${target.title} (Copy)`,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    status: 'draft',
  };

  const updated = [duplicated, ...current];
  saveStoredProjects(updated);
  return updated;
}

export function toggleFavoriteProject(projectId: string): Project[] {
  const current = getStoredProjects();
  const updated = current.map((p) => {
    if (p.id === projectId) {
      return {
        ...p,
        status: (p.status === 'favorite' ? 'completed' : 'favorite') as 'completed' | 'favorite',
        updatedAt: new Date().toISOString(),
      };
    }
    return p;
  });
  saveStoredProjects(updated);
  return updated;
}

export function updateScriptPackage(projectId: string, pkg: ScriptPackage): Project[] {
  const current = getStoredProjects();
  const updated = current.map((p) => {
    if (p.id === projectId) {
      return {
        ...p,
        scriptPackage: pkg,
        updatedAt: new Date().toISOString(),
      };
    }
    return p;
  });
  saveStoredProjects(updated);
  return updated;
}

export function getUserProfile(): UserProfile {
  return getStoredUser();
}

export function saveUserProfile(user: UserProfile): void {
  saveStoredUser(user);
}

