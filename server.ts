import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy initialize Gemini client
function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

// Fallback script generator for smooth reliability
function generateFallbackScriptPackage(formData: any) {
  const idea = formData.idea || 'A lonely boy discovers a magical dinosaur in the forest.';
  const platform = formData.platform || 'YouTube Shorts';
  const category = formData.category || 'Story';
  const style = formData.style || 'Cinematic';
  const tone = formData.tone || 'Suspenseful';
  const ending = formData.ending || 'Unexpected Plot Twist 🤯';
  const hookStyle = formData.hookStyle || 'Wait Until You See What Happens...';
  const language = formData.language || 'English';

  const titleOptions = [
    `The Day Leo Met A Living Legend 🦕`,
    `Everyone Thought He Was Alone Until THIS Happened...`,
    `The Secret Hidden Deep in the Whispering Woods`,
    `I Found a Real Dinosaur in My Backyard! 😱`,
    `The 60-Second Miracle That Changed Everything`
  ];

  const viralHook = {
    hookText: `Everyone thought Leo was completely alone in the forest... until a shadow 10 times his size stepped out from behind the ancient pine tree.`,
    hookType: hookStyle,
    attentionScore: 96,
    whyItWorks: `Creates high stakes instantly by contrasting a vulnerable protagonist with an immense, unexpected reveal in under 3 seconds.`
  };

  const scenes = [
    {
      id: 'sc-1',
      sceneNumber: 1,
      duration: '0-5s',
      visual: `A young boy in a vintage jacket walking through an atmospheric, mist-covered forest during golden hour sunset.`,
      cameraMovement: `Slow cinematic tracking shot following him from behind, low angle.`,
      characterAction: `Leo glances around nervously, clutching his wooden flashlight.`,
      dialogue: ``,
      voiceover: `Every single evening, Leo walked through the Whispering Woods alone...`,
      soundEffect: `Rustling autumn leaves, distant eerie wind whistle.`,
      imagePrompt: `A cinematic shot of a lonely young boy walking through a magical forest at sunset, golden sunlight filtering through misty pine trees, mysterious atmosphere, highly detailed, photorealistic 8k, cinematic composition.`,
      videoPrompt: `A young boy slowly walks through a magical pine forest at golden hour. The camera follows smoothly from a low-angle tracking shot. Leaves drift across the lens, soft golden dust motes illuminated in the air.`
    },
    {
      id: 'sc-2',
      sceneNumber: 2,
      duration: '5-15s',
      visual: `A massive glowing footprint in the mossy ground emitting a soft cyan luminescence.`,
      cameraMovement: `Dramatic snap zoom from Leo's shocked face down to the ground.`,
      characterAction: `He drops to one knee, fingers hovering over the glowing claw print.`,
      dialogue: `Leo (whispering): "No way... this can't be real."`,
      voiceover: `Until he stepped into a footprint larger than his entire body.`,
      soundEffect: `Low bass thud, subtle crystalline hum.`,
      imagePrompt: `Close-up shot of an enormous glowing prehistoric dinosaur footprint pressed into mossy forest ground, cyan glow, volumetric light, highly detailed textures, octane render style.`,
      videoPrompt: `Camera quickly zooms into a glowing footprint on the forest floor. Soft cyan particles rise upward as a young boy reaches down cautiously in disbelief.`
    },
    {
      id: 'sc-3',
      sceneNumber: 3,
      duration: '15-30s',
      visual: `The colossal yet gentle head of a baby feathered titan dinosaur peering between two giant oak trees, eyes glowing warmly.`,
      cameraMovement: `High angle panning down to reveal the creature towering over the boy.`,
      characterAction: `Leo slowly extends his open palm. The dinosaur blinks and gently nudges its snout forward.`,
      dialogue: ``,
      voiceover: `It wasn't a monster. It was a creature forgotten by time, searching for a friend.`,
      soundEffect: `Deep resonant purr, gentle breath sound, uplifting orchestral swell.`,
      imagePrompt: `A heart-warming cinematic wide shot of a small young boy reaching out his hand to touch a giant friendly feathered dinosaur in a sunlit fairy-tale forest, Pixar quality lighting, hyper-detailed, magical realism.`,
      videoPrompt: `A massive, friendly feathered dinosaur emerges gracefully from behind ancient trees. The creature lowers its head to gently touch the young boy's outstretched hand with emotional depth.`
    },
    {
      id: 'sc-4',
      sceneNumber: 4,
      duration: '30-45s',
      visual: `Dozens of searchlights from a distant military convoy sweep across the forest canopy behind them.`,
      cameraMovement: `Fast panning shot moving from the peaceful moment to the encroaching danger.`,
      characterAction: `Leo looks back in fear, then leaps onto the creature's armored shoulder.`,
      dialogue: `Leo: "Hold on! We have to run now!"`,
      voiceover: `And now, they were being hunted.`,
      soundEffect: `Siren wail in distance, heavy helicopter blades whirring, dramatic synth braam.`,
      imagePrompt: `Dramatic tension shot of military searchlights piercing through dark tree branches behind a boy riding a glowing dinosaur, high contrast, cinematic teal and orange action lighting.`,
      videoPrompt: `Bright halogen searchlights cut through dark forest mist. The boy mounts the creature's back as it turns quickly to sprint into the dense wilderness.`
    },
    {
      id: 'sc-5',
      sceneNumber: 5,
      duration: '45-60s',
      visual: `The creature leaps across a deep rocky ravine into a hidden glowing underground crystal sanctuary as the screen fades.`,
      cameraMovement: `Epic drone pull-back shot ascending into the starry night sky.`,
      characterAction: `Leo looks forward with fierce determination.`,
      dialogue: ``,
      voiceover: `Drop a follow if you want Part 2 to see where they escaped!`,
      soundEffect: `Triumphant musical climax followed by sudden echoing thud.`,
      imagePrompt: `Epic wide aerial shot of a glowing dinosaur leaping across a moonlit canyon into a hidden illuminated world, starry nebula sky, breathtaking scale, cinematic masterpiece.`,
      videoPrompt: `Drone camera ascends rapidly into the night sky as the glowing creature makes an impossible leap over a misty chasm into a glowing cavern.`
    }
  ];

  const fullScript = `[HOOK - 0:00-0:05]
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
(SFX: Warm purr, emotional cinematic strings)

[SCENE 3 - 0:30-0:45]
(VISUAL: Distant military spotlights pierce the trees)
LEO: "Hold on! We have to run now!"
VOICEOVER: "And now, the government scientists were closing in."
(SFX: Distant helicopter blades, sirens)

[CLIMAX & CTA - 0:45-0:60]
(VISUAL: Epic leap over moonlit ravine into glowing crystal cave)
VOICEOVER: "Will Leo save the last Titan? Like this video and comment 'PART 2' right now for the finale!"`;

  const voiceover = {
    text: `Everyone thought Leo was completely alone in the forest... until a shadow ten times his size stepped out from behind the ancient pine tree. He discovered a footprint larger than his entire body. It wasn't a monster. It was a creature forgotten by time, searching for someone who understood loneliness. But now, the searchlights were closing in. Drop a like and follow for Part 2!`,
    suggestedVoice: 'Deep Cinematic' as const,
    estimatedSeconds: 48,
    wordCount: 72,
    pacingNotes: `Start with a 1.5s deliberate pause after the opening hook to build suspense. Accelerate pace during the searchlight sequence, then end on a high-energy call to action.`
  };

  const captions = {
    tiktok: `He thought he was alone in the forest... 🦖🌲 But then something huge moved behind the trees! 😱 Wait till the end! #Shorts #StoryTime #Viral #DinosaurFound #MindBlown`,
    instagramReels: `A secret hidden for 65 million years... ✨ Would you run or would you protect it? Drop your answer in the comments! 👇 #reels #cinematicstory #scifiart #storyteller`,
    youtubeShorts: `HE FOUND A LIVING DINOSAUR IN 2026?! 🦖 (Part 1 of 3) #Shorts #Fiction #Story #Animation #PlotTwist`,
    hashtags: ['#ViralShorts', '#StoryTime', '#Creativity', '#Animation', '#MindBlowing', '#Part2', '#EpicStory'],
    callToAction: `Comment 'PART 2' below to unlock the escape episode!`,
    emojis: `🦖🌲✨😱🔥`
  };

  const thumbnails = [
    {
      id: 'thumb-1',
      textOverlay: `HE FOUND A REAL DINOSAUR?! 🦖`,
      visualDescription: `Shocked boy standing face-to-face with a giant glowing feathered dinosaur head in a twilight forest.`,
      aiImagePrompt: `A shocked young boy standing next to a giant friendly feathered dinosaur in a magical forest, cinematic lighting, dramatic YouTube thumbnail style with high contrast vibrant saturated colors and expressive facial emotion.`,
      styleTag: `High CTR / Click Magnet`
    },
    {
      id: 'thumb-2',
      textOverlay: `THE SECRET IN THE WOODS 🤫`,
      visualDescription: `A glowing giant eye peering through dense ancient pine branches while a boy looks up in awe.`,
      aiImagePrompt: `A mysterious giant luminous reptile eye reflecting moonlight through dark pine tree foliage, cinematic suspense aesthetic, 4K Unreal Engine render style, cinematic depth of field.`,
      styleTag: `Mystery & Intrigue`
    },
    {
      id: 'thumb-3',
      textOverlay: `DON'T GO INTO THE FOREST AT NIGHT ⚠️`,
      visualDescription: `Split screen: Searchlights piercing dark misty woods on one side, giant glowing beast silhouette on other.`,
      aiImagePrompt: `Dramatic split composition, military searchlights cutting dark fog vs giant magical prehistoric silhouette glowing cyan, movie poster grade aesthetics, 8K.`,
      styleTag: `Cinematic Poster`
    }
  ];

  const soundAndMusic = {
    backgroundMusicTrack: `Hans Zimmer style cinematic orchestral swell starting with mysterious ambient piano and evolving into pulse-pounding rhythmic hybrid strings.`,
    musicVibe: `Mysterious -> Wonder -> High Stakes -> Epic Climax`,
    soundEffectsList: [
      `Deep sub-bass impact (0:03)`,
      `Crystalline energy hum (0:09)`,
      `Organic dinosaur vocalization purr (0:22)`,
      `Heavy helicopter rotor chop and distant sirens (0:36)`,
      `Cinematic Braam riser (0:52)`
    ],
    pacingTips: `Duck background music volume to -12dB whenever voiceover dialogue triggers, surging to -2dB during the climactic ravine jump.`
  };

  return {
    titleOptions,
    selectedTitleIndex: 0,
    favoriteTitles: [titleOptions[0]],
    viralHook,
    fullScript,
    scenes,
    voiceover,
    captions,
    thumbnails,
    soundAndMusic
  };
}

// Generate Script Endpoint
app.post('/api/generate-script', async (req, res) => {
  try {
    const formData = req.body;
    const gemini = getGeminiClient();

    if (!gemini) {
      console.log('No GEMINI_API_KEY found, using intelligent fallback script engine');
      const fallbackPackage = generateFallbackScriptPackage(formData);
      return res.json({ success: true, data: fallbackPackage, isAiGenerated: false });
    }

    const systemPrompt = `You are ScriptSpark AI, the world's most elite short-video viral scriptwriter and creative director for YouTube Shorts, TikTok, and Instagram Reels.
Your task is to turn the user's idea and creative parameters into a complete, professional, Hollywood-grade short video production package.

Output strictly valid JSON matching this exact structure:
{
  "titleOptions": ["Title 1", "Title 2", "Title 3", "Title 4", "Title 5"],
  "selectedTitleIndex": 0,
  "favoriteTitles": ["Title 1"],
  "viralHook": {
    "hookText": "Opening 3-second hook line",
    "hookType": "Type of hook",
    "attentionScore": 95,
    "whyItWorks": "Explanation of psychology"
  },
  "fullScript": "Complete formatted script with [HOOK], [SCENE 1], [SCENE 2], [CLIMAX], and [CTA] sections including actor cues and voiceover lines",
  "scenes": [
    {
      "id": "sc-1",
      "sceneNumber": 1,
      "duration": "0-5s",
      "visual": "Detailed visual shot description",
      "cameraMovement": "Camera angle and movement description (e.g. Slow cinematic tracking shot)",
      "characterAction": "What characters do",
      "dialogue": "Spoken dialogue if any",
      "voiceover": "Voiceover narration for this scene",
      "soundEffect": "Specific SFX",
      "imagePrompt": "Detailed AI image generation prompt for Midjourney / Flux / Imagen 3 with style, lighting, camera and composition keywords",
      "videoPrompt": "Detailed AI video prompt for Runway Gen-3 / Kling / Luma with camera motions and dynamic atmospheric cues"
    }
  ],
  "voiceover": {
    "text": "Clean continuous voiceover text for reading",
    "suggestedVoice": "Deep Cinematic",
    "estimatedSeconds": 45,
    "wordCount": 75,
    "pacingNotes": "Pacing instructions for voice artist or TTS"
  },
  "captions": {
    "tiktok": "Engaging TikTok caption with hashtags",
    "instagramReels": "Engaging Instagram Reels caption with hashtags",
    "youtubeShorts": "Engaging YouTube Shorts caption with hashtags",
    "hashtags": ["#Shorts", "#Viral", "#Story"],
    "callToAction": "Specific high-converting CTA",
    "emojis": "🦖✨😱🔥"
  },
  "thumbnails": [
    {
      "id": "thumb-1",
      "textOverlay": "BOLD THUMBNAIL TEXT (3-5 words max)",
      "visualDescription": "Visual thumbnail description",
      "aiImagePrompt": "High CTR thumbnail image prompt with lighting and composition",
      "styleTag": "High CTR / Click Magnet"
    }
  ],
  "soundAndMusic": {
    "backgroundMusicTrack": "Specific music style, tempo and progression",
    "musicVibe": "Emotional vibe progression",
    "soundEffectsList": ["SFX 1", "SFX 2"],
    "pacingTips": "Audio mix tips"
  }
}`;

    const userPrompt = `Generate a complete viral short-video script package for:
Idea: "${formData.idea}"
Platform: ${formData.platform || 'YouTube Shorts'}
Category: ${formData.category || 'Story'}
Visual Style: ${formData.style || 'Cinematic'}
Script Target Length: ${formData.length || '60 seconds'}
Tone: ${formData.tone || 'Inspirational'}
Target Audience: ${formData.audience || 'Everyone'}
Story Ending: ${formData.ending || 'Unexpected Plot Twist 🤯'}
Hook Style: ${formData.hookStyle || 'Wait Until You See What Happens...'}
Language: ${formData.language || 'English'} ${formData.customLanguage ? `(${formData.customLanguage})` : ''}

Make the script gripping, emotionally resonant, and perfectly timed. Include 4 to 6 scene breakdowns with vivid AI prompt details.
Return ONLY valid JSON.`;

    const response = await gemini.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: 'application/json',
        temperature: 0.85,
      },
    });

    const rawText = response.text || '';
    let parsedData;
    try {
      parsedData = JSON.parse(rawText.trim());
    } catch (parseError) {
      console.warn('JSON parsing error from Gemini, attempting cleanup:', parseError);
      // Attempt markdown code fence extraction
      const jsonMatch = rawText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        parsedData = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse Gemini JSON response');
      }
    }

    return res.json({ success: true, data: parsedData, isAiGenerated: true });
  } catch (error: any) {
    console.error('Error generating script with Gemini:', error);
    const fallbackPackage = generateFallbackScriptPackage(req.body);
    return res.json({
      success: true,
      data: fallbackPackage,
      isAiGenerated: false,
      warning: error.message || 'Generation used high-fidelity creative template'
    });
  }
});

// AI Assistant Chat / Modification Endpoint
app.post('/api/ai-assistant', async (req, res) => {
  try {
    const { currentPackage, instruction } = req.body;
    const gemini = getGeminiClient();

    if (!gemini) {
      // Local surgical modification simulator
      const modified = JSON.parse(JSON.stringify(currentPackage));
      if (instruction.toLowerCase().includes('scarier') || instruction.toLowerCase().includes('horror')) {
        modified.viralHook.hookText = `Do NOT look behind you after reading this... because what Leo found in that dark forest was never meant to be awakened.`;
        modified.fullScript = `[SCARY REMIX]\n` + modified.fullScript;
      } else if (instruction.toLowerCase().includes('twist') || instruction.toLowerCase().includes('plot twist')) {
        modified.viralHook.hookText = `Everyone thought the dinosaur was the monster... until they realized the boy was controlling it all along.`;
      } else if (instruction.toLowerCase().includes('shorter')) {
        modified.voiceover.text = modified.voiceover.text.split('.').slice(0, 2).join('.') + '.';
        modified.voiceover.estimatedSeconds = 25;
      } else if (instruction.toLowerCase().includes('nepali')) {
        modified.viralHook.hookText = `सबैले सोचेका थिए केटो एक्लै छ... तर रूखहरू पछाडि केहि विशाल हल्लियो।`;
      }
      return res.json({ success: true, data: modified, isAiGenerated: false });
    }

    const prompt = `You are ScriptSpark AI assistant. The user wants to update their existing video script package according to this instruction:
"${instruction}"

Current Script Package JSON:
${JSON.stringify(currentPackage)}

Update the titles, viralHook, fullScript, scenes, voiceover, captions, and thumbnails to incorporate this modification while preserving high production quality.
Return ONLY valid JSON matching the ScriptPackage structure.`;

    const response = await gemini.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.8,
      },
    });

    const parsedData = JSON.parse(response.text!.trim());
    return res.json({ success: true, data: parsedData, isAiGenerated: true });
  } catch (error: any) {
    console.error('Error in AI assistant:', error);
    return res.status(500).json({ success: false, error: error.message });
  }
});

// Surprise Me Endpoint
app.post('/api/surprise-me', async (req, res) => {
  try {
    const gemini = getGeminiClient();
    if (!gemini) {
      const surpriseList = [
        {
          idea: 'An elderly watchmaker accidentally builds a pocket watch that rewinds time by 15 seconds every time it ticks.',
          platform: 'TikTok',
          category: 'Sci-Fi',
          style: 'Cinematic',
          tone: 'Suspenseful',
          ending: 'Unexpected Plot Twist 🤯',
          hookStyle: 'Wait Until You See What Happens...'
        },
        {
          idea: 'A street artist in Tokyo paints murals that come alive and roam the neon alleyways after 3 AM.',
          platform: 'YouTube Shorts',
          category: 'Fantasy',
          style: 'Anime',
          tone: 'Mysterious',
          ending: 'Inspirational Ending 🌟',
          hookStyle: 'Question'
        },
        {
          idea: 'Why billionaire tech founders are secretly buying land near dormant volcanic islands in the Pacific.',
          platform: 'Instagram Reels',
          category: 'Educational',
          style: 'Documentary',
          tone: 'Professional',
          ending: 'Open Ending ❓',
          hookStyle: 'Shocking Statement'
        }
      ];
      const randomItem = surpriseList[Math.floor(Math.random() * surpriseList.length)];
      return res.json({ success: true, data: randomItem });
    }

    const response = await gemini.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: `Generate one hyper-viral, intriguing, high-retention short video concept.
Return JSON with fields:
"idea": string (20-30 words, captivating premise),
"platform": "YouTube Shorts" | "TikTok" | "Instagram Reels",
"category": "Story" | "Horror" | "Sci-Fi" | "Comedy" | "Mystery" | "Educational" | "Fantasy",
"style": "Cinematic" | "Realistic" | "Anime" | "Pixar-style" | "Dark" | "Dreamy",
"tone": "Suspenseful" | "Inspirational" | "Funny" | "Mysterious" | "Epic",
"ending": "Unexpected Plot Twist 🤯" | "Cliffhanger 😱" | "Happy Ending 😊",
"hookStyle": "Shocking Statement" | "Question" | "Wait Until You See What Happens..."`,
      config: {
        responseMimeType: 'application/json',
        temperature: 0.95,
      },
    });

    const parsed = JSON.parse(response.text!.trim());
    return res.json({ success: true, data: parsed });
  } catch (error) {
    return res.json({
      success: true,
      data: {
        idea: 'An abandoned robot in an overgrown cyberpunk ruin discovers the last blooming cherry blossom on Earth.',
        platform: 'YouTube Shorts',
        category: 'Sci-Fi',
        style: 'Cinematic',
        tone: 'Emotional',
        ending: 'Inspirational Ending 🌟',
        hookStyle: 'Emotional'
      }
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Vite Middleware for Dev and Static Serving for Production
async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`ScriptSpark AI server running on http://localhost:${PORT}`);
  });
}

startServer();
