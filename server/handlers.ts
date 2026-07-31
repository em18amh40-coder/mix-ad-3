import JSZip from "jszip";
import { Type } from "@google/genai";
import { getGeminiClient, generateServerFallback, callGeminiWithRetryAndFallback } from "./gemini";

// Single file interactive HTML/React/Tailwind SPA generator
export function generateSingleFileHtml(
  theme: string,
  textDescription: string,
  selectedCamera: string,
  selectedLighting: string,
  selectedAudio: string,
  targetPlatform: string,
  analysisResult: any
) {
  const resultJson = JSON.stringify(analysisResult, null, 2);
  const escapedDesc = (textDescription || "").replace(/"/g, '\\"').replace(/\n/g, '\\n');

  return `<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>أستوديو الهايبر موشن السينمائي 2026</title>
  <!-- Tailwind CSS -->
  <script src="https://cdn.tailwindcss.com"></script>
  <!-- Google Fonts -->
  <link href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;600;700;900&family=Space+Grotesk:wght@400;600;700&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet">
  
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            gold: {
              DEFAULT: '#D4AF37',
              dark: '#8E6E2D',
              light: '#F3E5AB'
            },
            noir: {
              DEFAULT: '#050505',
              card: '#121212',
              input: '#1a1a1a',
              border: '#333333'
            }
          },
          fontFamily: {
            sans: ['Cairo', 'sans-serif'],
            display: ['Space Grotesk', 'sans-serif'],
            mono: ['Fira Code', 'monospace'],
          }
        }
      }
    }
  </script>
  
  <style>
    body {
      font-family: 'Cairo', sans-serif;
      background-color: #050505;
      color: #ffffff;
    }
    @keyframes wave {
      0%, 100% { transform: scaleY(0.3); }
      50% { transform: scaleY(1); }
    }
    .wave-bar {
      animation: wave 1.2s ease-in-out infinite;
      transform-origin: bottom;
    }
    .scrollbar-thin::-webkit-scrollbar {
      width: 4px;
      height: 4px;
    }
    .scrollbar-thin::-webkit-scrollbar-track {
      background: transparent;
    }
    .scrollbar-thin::-webkit-scrollbar-thumb {
      background: #D4AF37/20;
      border-radius: 2px;
    }
    .scrollbar-thin::-webkit-scrollbar-thumb:hover {
      background: #D4AF37/40;
    }
  </style>
  
  <!-- React and ReactDOM CDN -->
  <script src="https://unpkg.com/react@18/umd/react.production.min.js" crossorigin></script>
  <script src="https://unpkg.com/react-dom@18/umd/react-dom.production.min.js" crossorigin></script>
  <!-- Babel for JSX compilation -->
  <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
</head>
<body class="bg-[#050505] text-white selection:bg-[#D4AF37] selection:text-black">
  <div id="root"></div>

  <script type="text/babel">
    const { useState, useEffect } = React;

    const CAMERA_PRESETS = [
      { id: "phantom-4k", nameAr: "فانتوم فليكس 4K (Phantom Flex)", description: "التصوير الفائق البطء بـ 1000 إطار في الثانية" },
      { id: "bolt-cinebot", nameAr: "ذراع الروبوت بولت (Bolt High-Speed)", description: "حركات كاميرا مستحيلة ومبرمجة تتزامن مع حركة المنتجات السريعة" },
      { id: "arri-alexa", nameAr: "أري أليكسا 35 (ARRI Alexa 35)", description: "الكاميرا المعيارية في هوليود بأفضل مدى ديناميكي للألوان" },
      { id: "red-v-raptor", nameAr: "ريد في-رابتور (RED V-Raptor 8K)", description: "تصوير بدقة 8K فائقة للقطات الحركية السريعة" },
      { id: "cooke-anamorphic", nameAr: "عدسات كوك السينمائية (Cooke Lenses)", description: "انحراف ضوئي جذاب وعمق سينمائي ناعم" }
    ];

    const LIGHTING_PRESETS = [
      { id: "cyberpunk-neon", nameAr: "نيون سايبربانك المتوهج (Neon Cyberpunk)", description: "أضواء متداخلة من الأرجواني المتوهج والأزرق السماوي" },
      { id: "volumetric-noir", nameAr: "سينمائي غامض (Volumetric Moody Noir)", description: "إضاءة جانبية قوية تخترق الضباب أو الدخان" },
      { id: "golden-hour", nameAr: "الساعة الذهبية الدافئة (Golden Hour)", description: "إضاءة شمس دافئة بزاوية مائلة تحاكي الغروب" },
      { id: "high-key-commercial", nameAr: "إضاءة إعلانية ساطعة (High-Key Commercial)", description: "إضاءة ستوديو ناصعة وموزعة بالتساوي لخلفية بيضاء" },
      { id: "moody-rim", nameAr: "هالة الإضاءة الحافة (Rim Light Aura)", description: "إضاءة خلفية مركزة ترسم خطوطًا لامعة حول الحواف" }
    ];

    const AUDIO_PRESETS = [
      { id: "hyper-swoosh", nameAr: "هايبر سووش ومؤثرات حركية (Speed Swooshes)", description: "أصوات حركة سريعة وانتقالات خاطفة" },
      { id: "bass-drop", nameAr: "نبضات وموجات باس ديب (Cinematic Bass Drops)", description: "ترددات منخفضة تترك انطباع الهيبة والقوة" },
      { id: "robotic-clicks", nameAr: "نقرات ومحركات ميكانيكية (Sci-Fi Robotics)", description: "أصوات نقرات تكنولوجية دقيقة ومحركات سريعة" },
      { id: "ambient-reverb", nameAr: "أصوات محيطية واسعة (Cosmic Ambient Drone)", description: "أصوات خلفية مهيبة تعطي إحساساً بالعمق" }
    ];

    function App() {
      const [textDescription, setTextDescription] = useState("${escapedDesc}");
      const [selectedCamera, setSelectedCamera] = useState("${selectedCamera}");
      const [selectedLighting, setSelectedLighting] = useState("${selectedLighting}");
      const [selectedAudio, setSelectedAudio] = useState("${selectedAudio}");
      const [targetPlatform, setTargetPlatform] = useState("${targetPlatform}");
      const [analysisResult, setAnalysisResult] = useState(${resultJson});
      const [selectedSceneIndex, setSelectedSceneIndex] = useState(0);
      const [copiedText, setCopiedText] = useState("");
      const [isPlayingAudio, setIsPlayingAudio] = useState(false);
      const [audioWaves, setAudioWaves] = useState([20, 35, 50, 25, 60, 80, 45, 30, 70, 90, 95, 60, 40, 50, 75, 85, 55, 25, 15]);

      useEffect(() => {
        let interval;
        if (isPlayingAudio) {
          interval = setInterval(() => {
            setAudioWaves(prev => prev.map(() => Math.floor(Math.random() * 85) + 10));
          }, 120);
        } else {
          setAudioWaves([20, 35, 50, 25, 60, 80, 45, 30, 70, 90, 95, 60, 40, 50, 75, 85, 55, 25, 15]);
        }
        return () => clearInterval(interval);
      }, [isPlayingAudio]);

      const handleCopy = (text, label) => {
        navigator.clipboard.writeText(text);
        setCopiedText(label);
        setTimeout(() => setCopiedText(""), 2000);
      };

      const handleCopyAllPrompts = () => {
        if (!analysisResult) return;
        const fullText = analysisResult.scenes.map(s => \`Scene \${s.sceneNumber}: \${s.targetPlatformPrompt}\`).join("\\n\\n");
        handleCopy(fullText, "all");
      };

      return (
        <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#D4AF37] selection:text-black pb-12">
          {/* Header */}
          <header className="h-20 px-6 md:px-12 flex items-center justify-between border-b border-white/10 sticky top-0 z-50 bg-[#050505]/95 backdrop-blur-md">
            <div className="flex items-center space-x-3 gap-3">
              <div className="w-8 h-8 bg-gradient-to-tr from-[#D4AF37] to-[#8E6E2D] rounded-sm rotate-45 flex items-center justify-center">
                <span className="-rotate-45 text-black font-black text-xs">HL</span>
              </div>
              <div className="text-right">
                <h1 className="text-sm md:text-lg font-light tracking-[0.2em] uppercase text-white/90">
                  HYPERLUXE <span className="text-[#D4AF37] font-semibold">STUDIOS</span>
                </h1>
                <p className="text-[9px] text-[#D4AF37] tracking-[0.1em] uppercase">Egypt 2026 Edition</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <span className="hidden sm:inline text-[9px] uppercase tracking-[0.2em] text-white/40">Hollywood Standard Engineering</span>
              <span className="text-[10px] px-2.5 py-1 rounded bg-green-500/10 text-green-400 border border-green-500/20 font-bold">مصدر البيانات: مدمج محلياً</span>
            </div>
          </header>

          <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
            {/* Status Panel */}
            <div className="p-6 border border-white/10 bg-white/[0.02] rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                <span className="w-3 h-3 rounded-full bg-[#D4AF37] animate-pulse shadow-[0_0_15px_#D4AF37]"></span>
                <div className="text-right">
                  <h4 className="text-xs font-bold text-[#D4AF37] uppercase tracking-widest">التصدير السينمائي مكتمل 2026</h4>
                  <p className="text-[10px] text-white/50 mt-0.5">تم تصدير الإعلانات، السيناريوهات والمؤثرات الصوتية وحفظها بالكامل لتعمل في أي جهاز.</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-[10px] font-semibold justify-end">
                <span className="px-3 py-1 bg-[#050505] border border-white/10 rounded text-white/70">
                  🎥 كاميرا: {CAMERA_PRESETS.find(c => c.id === selectedCamera)?.nameAr || selectedCamera}
                </span>
                <span className="px-3 py-1 bg-[#050505] border border-[#D4AF37]/20 rounded text-[#D4AF37]">
                  💡 إضاءة: {LIGHTING_PRESETS.find(l => l.id === selectedLighting)?.nameAr || selectedLighting}
                </span>
                <span className="px-3 py-1 bg-[#050505] border border-white/10 rounded text-white/70">
                  🔊 صوت: {AUDIO_PRESETS.find(a => a.id === selectedAudio)?.nameAr || selectedAudio}
                </span>
              </div>
            </div>

            {/* Analysis Result Display */}
            {analysisResult ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Scenes Slider Sidebar */}
                <div className="lg:col-span-1 space-y-4">
                  <div className="p-6 rounded-xl border border-white/10 bg-white/[0.01] h-[600px] flex flex-col">
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-light text-sm tracking-wider uppercase text-white/60">تايم لاين المشاهد (20)</h3>
                      <button onClick={handleCopyAllPrompts} className="text-[10px] bg-[#D4AF37] hover:bg-[#bfa032] text-black font-bold px-3 py-1.5 rounded transition-colors">
                        {copiedText === "all" ? "✓ تم النسخ" : "نسخ جميع البرومبتس"}
                      </button>
                    </div>
                    
                    <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
                      {analysisResult.scenes.map((scene, idx) => (
                        <button
                          key={idx}
                          onClick={() => setSelectedSceneIndex(idx)}
                          className={\`w-full p-3 rounded text-right transition-all flex justify-between items-center cursor-pointer border \${
                            selectedSceneIndex === idx 
                              ? "border-[#D4AF37] bg-[#D4AF37]/10 text-[#D4AF37] font-bold" 
                              : "border-white/5 bg-white/[0.02] hover:bg-white/[0.05] text-white/70"
                          }\`}
                        >
                          <span>المشهد {scene.sceneNumber} {idx === 0 ? "🔥" : idx === 19 ? "👑" : ""}</span>
                          <span className="text-[10px] opacity-55 font-mono">{scene.duration}S</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Scene Detailed Panel */}
                <div className="lg:col-span-2 space-y-4">
                  <div className="p-8 rounded-xl border border-white/10 bg-white/[0.01]">
                    <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                      <div>
                        <h3 className="font-serif italic text-2xl text-[#D4AF37]">
                          المشهد السينمائي {selectedSceneIndex + 1}
                        </h3>
                        <p className="text-[10px] text-white/40 uppercase tracking-widest mt-1">Hollywood Direction & Audio Blueprint</p>
                      </div>
                      <span className="text-[11px] font-mono border border-white/10 bg-white/5 px-3 py-1 rounded">
                        {analysisResult.scenes[selectedSceneIndex].duration} ثواني
                      </span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
                      <div className="p-5 bg-black/40 rounded-lg border border-white/5 space-y-2">
                        <strong className="text-[#D4AF37] block text-[13px] tracking-wide font-bold">👀 الإخراج والسيناريو البصري:</strong>
                        <p className="leading-relaxed text-white/80">{analysisResult.scenes[selectedSceneIndex].visualDescription}</p>
                      </div>

                      <div className="p-5 bg-black/40 rounded-lg border border-white/5 space-y-2">
                        <strong className="text-white/60 block text-[13px] tracking-wide font-bold">✨ النصوص الحركية الفاخرة (Typography):</strong>
                        <p className="leading-relaxed text-white/80">{analysisResult.scenes[selectedSceneIndex].typographyText}</p>
                      </div>

                      <div className="p-5 bg-black/40 rounded-lg border border-white/5 space-y-2">
                        <strong className="text-white/60 block text-[13px] tracking-wide font-bold">🎥 حركة كاميرا الهايبر موشن:</strong>
                        <p className="leading-relaxed text-white/80">{analysisResult.scenes[selectedSceneIndex].cameraMovement}</p>
                      </div>

                      <div className="p-5 bg-black/40 rounded-lg border border-white/5 space-y-2">
                        <strong className="text-[#D4AF37] block text-[13px] tracking-wide font-bold">🔊 هندسة وتأثيرات الصوت (Sound FX):</strong>
                        <p className="leading-relaxed text-[#D4AF37]/90">{analysisResult.scenes[selectedSceneIndex].soundEffect}</p>
                      </div>
                    </div>

                    <div className="mt-8 p-6 bg-black rounded-lg border border-[#D4AF37]/20">
                      <div className="flex justify-between items-center mb-3">
                        <span className="text-[10px] font-mono tracking-widest text-[#D4AF37] uppercase">🤖 ENGLISH GENERATION PROMPT ({targetPlatform})</span>
                        <button onClick={() => handleCopy(analysisResult.scenes[selectedSceneIndex].targetPlatformPrompt, selectedSceneIndex)} className="text-[11px] text-[#D4AF37] hover:underline">
                          {copiedText === selectedSceneIndex ? "تم النسخ ✓" : "نسخ البرومبت لـ AI"}
                        </button>
                      </div>
                      <div className="font-mono text-xs text-cyan-300 break-words text-left bg-[#050505] p-4 rounded border border-white/5 leading-relaxed" dir="ltr">
                        {analysisResult.scenes[selectedSceneIndex].targetPlatformPrompt}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-20 border border-white/10 rounded-xl bg-white/[0.01]">
                <span className="text-4xl">🎬</span>
                <p className="mt-4 text-sm text-white/50">قم بالتصدير والتحليل في الواجهة الأساسية لاستعراض النتائج.</p>
              </div>
            )}

            {/* Soundstage Visualizer */}
            <div className="p-6 rounded-xl border border-white/10 bg-white/[0.01]">
              <div className="flex justify-between items-center mb-4">
                <div>
                  <h3 className="font-serif italic text-lg text-white">المسرح الهندسي الصوتي (Acoustic Soundstage)</h3>
                  <p className="text-[10px] text-white/40 uppercase tracking-widest">Hollywood Sound Design Simulator</p>
                </div>
                <button 
                  onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                  className={\`px-5 py-2.5 rounded text-xs font-bold transition-all \${isPlayingAudio ? "bg-red-600 hover:bg-red-500 text-white" : "bg-[#D4AF37] hover:bg-[#bfa032] text-black"}\`}
                >
                  {isPlayingAudio ? "إيقاف المؤثر" : "محاكاة الترددات الصوتية المكتملة"}
                </button>
              </div>

              <div className="h-20 flex items-end justify-center gap-1.5 bg-black p-4 rounded-lg border border-white/5">
                {audioWaves.map((h, i) => (
                  <div 
                    key={i} 
                    style={{ height: \`\${h}%\` }}
                    className={\`w-2 rounded-t bg-[#D4AF37]/80 hover:bg-[#D4AF37] transition-all \${isPlayingAudio ? "wave-bar" : ""}\`}
                  ></div>
                ))}
              </div>
            </div>
          </main>
        </div>
      );
    }

    const container = document.getElementById('root');
    const root = ReactDOM.createRoot(container);
    root.render(<App />);
  </script>
</body>
</html>`;
}

// Handler for POST /api/analyze
export async function processAnalyze(body: any, apiKeyOverride?: string) {
  const { mediaFiles, textDescription, targetPlatform, cameraPreset, lightingPreset, audioPreset, adCategory } = body || {};

  const apiKey = apiKeyOverride || (typeof process !== "undefined" ? process.env?.GEMINI_API_KEY : undefined);
  const isApiKeyMissing =
    !apiKey ||
    apiKey.trim() === "" ||
    apiKey === "MY_GEMINI_API_KEY" ||
    apiKey === "undefined" ||
    apiKey === "null" ||
    apiKey === "your_api_key_here" ||
    apiKey === "REPLACE_WITH_YOUR_GEMINI_API_KEY" ||
    apiKey.startsWith("YOUR_");

  if (isApiKeyMissing) {
    console.log("No valid GEMINI_API_KEY found, returning high-fidelity custom fallback...");
    return generateServerFallback(
      textDescription,
      cameraPreset,
      lightingPreset,
      audioPreset,
      true, // isFallback
      true,  // apiKeyError
      mediaFiles,
      adCategory
    );
  }

  try {
    const ai = getGeminiClient(apiKey);
    const parts: any[] = [];

    if (mediaFiles && Array.isArray(mediaFiles) && mediaFiles.length > 0) {
      // Limit total uploaded files to 5 max for performance and safety
      const safeMediaFiles = mediaFiles.slice(0, 5);

      const allowedMimePrefixes = ["image/", "video/"];
      safeMediaFiles.forEach((file: { name?: string; data: string; mimeType: string }) => {
        if (file.data && file.mimeType) {
          const isAllowedType = allowedMimePrefixes.some(prefix => file.mimeType.toLowerCase().startsWith(prefix));
          // Limit base64 length to ~14 million characters (~10MB binary)
          const isSafeSize = file.data.length <= 14000000;

          if (isAllowedType && isSafeSize) {
            parts.push({
              inlineData: {
                mimeType: file.mimeType,
                data: file.data,
              },
            });
          }
        }
      });
    }

    const basePrompt = `
You are a world-class Hollywood cinematographer, visual effects director, and high-end advertising sound engineer.
Your task is to analyze the uploaded visual media (or design from the product description) to generate an incredibly high-impact, cinematic "Hyper Motion" advertising script and reverse-engineered AI Prompts.

CRITICAL PRODUCT IDENTIFICATION DIRECTIVE (HIGH PRIORITY):
If any image or video file is attached in this request, you MUST look at the visual content of the file extremely carefully to identify the precise target product shown.
You MUST extract the exact name, category, and brand of the product you see in the image and write it in the "productName" field in the JSON response (in Arabic).

CRITICAL USER MANDATE - NEGATIVE CONSTRAINTS & CINEMATIC RULES (HIGHEST PRIORITY):
1. ABSOLUTELY NO TEXT OVERLAYS ON THE VIDEO SCREEN (لا تضع لي أي كتابات على الفيديو إطلاقاً):
   - Under no circumstances should any on-screen text overlays, caption banners, or dynamic typography be drawn on top of the video scenes.
   - The typographyText field MUST be left completely empty ("") for ALL 20 scenes to keep the video screen 100% clean and cinema-grade.
2. HEAVY OUT-OF-FOCUS BACKGROUND TEXT (أي كلام على يافطة أو حائط أو باب يكون أوت فوكس جداً جداً بحيث لا يقرأ):
   - Any written text, shop boards, street signs, wall slogans, or door letters in the background MUST be heavily blurred, ultra out-of-focus, with a thick lens bokeh effect so that it is strictly unreadable and indecipherable (مجرد خيال ضبابي غير مقروء إطلاقاً).
3. ABSOLUTELY NO VOICE OVER OR DIALOGUE SPEECH (لا أريد أي فويس أو صوت حوار لأي شخصية أو أحد يتكلم):
   - Do NOT include any voiceover narrations or spoken dialogues for any character.
   - Audio and character descriptions MUST only include organic facial/vocal reactions (تعبيرات وأصوات بدون كلام: ضحكات خفيفة، تنهيدات إعجاب، ابتسامات انبهار، شهقات ذهول) tailored specifically to the product and ad campaign category (${adCategory || "general"}).
4. CREATIVE CINEMATIC ENTRY MOVEMENTS FOR EVERY SCENE (كل لقطة بحركة دخول سينمائية إبداعية):
   - Every single scene cut MUST feature a unique cinematic entry motion (e.g. crash zoom entry, whip-pan slide, split-screen staggered wipe, orbiting parallax).
5. SPLIT-SCREEN CHARACTER DIVERSITY (تنوع الشخصيات في تقسيمات الكادر):
   - If a frame is split into two or three partitions (diptych/triptych), characters in each partition MUST be 100% unique—completely different facial features, different ages, distinct modern modest Egyptian attire (stylish hijab 2026 for women), zero resemblance or cloned lookalikes.
6. TAILORED SOFT CREATIVE NEON LIGHTING (لايت نيون مركز سوفت إبداعي متجدد):
   - Add a soft-focused creative neon rim/glow aura around the product that adapts specifically to the product's shape and material (e.g. warm amber-gold neon for luxury oils/perfumes, icy cyan neon for beverages/tech, rose-gold soft neon for cosmetics). It must never repeat identically across different products.
7. EYE-POPPING GLOSSY SATURATED COLORS (ألوان ناصعة مشبعة مركزة ومغرية جداً):
   - Product colors must be vibrant, high-contrast, rich, glossy, and mouth-watering / desire-inducing so the viewer feels an intense psychological urge to purchase the product immediately.
8. DYNAMIC CAMERA ANGLES, LENSES & HIGH-ENERGY EDITING (تنوع زوايا وأوضاع الكاميرا والعدسات):
   - No monotonous setups! Every scene must vary its camera lens, focal length, angle, motion path, and transition style.
9. NO FOREIGN OR CHINESE STOREFRONTS (لا واجهات ولا يافطات صينية أو أجنبية):
   - Strictly prohibit any Asian, Chinese, Japanese, European, or foreign storefronts, signs, or characters.
10. ABSOLUTELY NO ALTERATIONS TO THE PRODUCT SHAPE, FORM, DESIGN, OR ANY ARABIC WRITING ON THE PRODUCT PACKAGING/BOTTLE.

11. AD NETWORK CATEGORY EXECUTION DIRECTIVE (تنفيذ الإعلان حسب طبيعة القسم المختار):
    - Adapt the ad narrative and scene breakdown according to the selected Ad Campaign Category ("${adCategory || "general"}"):
      - "unboxing": Focus heavily on physical unboxing, hands opening box lids, peeling protective seals, unbundling accessories, revealing inner casing, tactile texture macros.
      - "luxury_romance": Focus on royal prestige, romantic golden hour or candlelight glow, high elegance, emotional intimacy, personal allure.
      - "live_model": Focus on real human interaction with authentic Egyptian models in modern modest 2026 fashion, genuine smiles, natural usage, urban Cairo plaza life.
      - "problem_solution": Start with daily frustration or visual pain point -> sudden dramatic reveal of product -> instant transformation and delight.
      - "before_after": Striking comparison split screen or wiping cuts showing clear proof of efficacy.
      - "product_desc": In-depth craftsmanship breakdown, material close-ups, ergonomics, and build advantages.
      - "imax_tv": Hollywood blockbuster scale, wide camera crane sweeps, epic lighting, volumetric particle effects.
      - "youtube_ads": High-velocity 1-3s pattern interrupt, bold visual curiosity triggers, rapid pacing.

12. TACTILE PRODUCT INTERACTIONS & PHYSICAL TOUCH (التفاعل الحسي والفتح الطبيعي):
    - For products with lids, caps, boxes, perfume bottles, beverage cans, or buttons:
      - Include graceful human hands entering the frame with smooth, natural fluid motion (حركة طبيعية ورقيقة وليست مصطنعة).
      - Hands opening box lids, peeling protective films, lifting caps, pressing buttons, or popping beverage can tabs with realistic tactile physics.
      - FOR PERFUMES & FRAGRANCES: Treat the perfume bottle like a prized personal luxury possession. Show hands feeling the bottle's glass contours, spraying an artistic high-speed slow-motion aerosol mist burst (رشة فنية حركية متلألئة للرذاذ العطري), and the model closing eyes with a deep sigh of emotional delight and scent appreciation (استنشاق رائع ونعيم حسي).

You MUST divide the advertisement into EXACTLY 20 scenes, with precise timing:
- Scene 1 is the Visual Hook (Duration: 3 seconds). It must be a high-velocity edit of multiple angles, neon flashes, and sudden impacts.
- Scenes 2 to 19 (Duration: 5 seconds each) describe the cinematic unfolding.
- Scene 20 is the Outro (Duration: 5 seconds), showing the final polished product and the branding logo clearly with zero text on screen for maximum cinematic clean feel.

EGYPTIAN & MIDDLE EASTERN 2026 MODERN STYLE GUIDELINES:
1. Character Features & Attire: All human characters or hands/models shown must feature highly realistic and authentic Egyptian/Eastern facial traits and complexions. Each person must have completely distinct facial features. Women MUST wear a stylish modern hijab with elegant, modest 2026 contemporary outfits.
2. NO Gulf (Khaliji) Features or Outfits: No thobes, shemaghs, or Gulf streets unless requested.
3. Modern Egypt 2026 Setting: Clean, upscale contemporary Egyptian urban environment of 2026 (طابع مصري، شوارع وميادين مصرية حديثة واقعية جداً وطبيعية).
4. Out of Focus Street Signs & Storefront Diversity: If any streets or background scenes contain written signs, storefront boards, or shop advertisements, you MUST ensure they are written strictly in correct Arabic, heavily blurred, ultra out-of-focus with thick camera bokeh so text is completely indecipherable (أوت فوكس جداً جداً). Zero foreign, Chinese, or European signs.
5. Product Advantage Focus: Focus 100% on highlighting the product's premium build, texture, advantages, and luxury feel.

Product description or user guidance:
"${textDescription || "منشور إعلاني تفاعلي سينمائي للمنتج الموجود في الصورة"}"

Selected Target AI Engine: "${targetPlatform || "Sora / Midjourney"}"
Optional User-Selected Presets:
- Camera: ${cameraPreset || "Auto Detect"}
- Lighting: ${lightingPreset || "Auto Detect"}
- Audio: ${audioPreset || "Auto Detect"}

ADDITIONAL CRITICAL INSTRUCTION FOR DETECTING/SELECTING PRESETS:
Analyze the product description and details to choose the single best matched Preset IDs from the list of available system presets below based on the nature and category of the product:
- suggestedCameraPreset: Choose exactly one ID from: "laowa-probe", "phantom-4k", "fpv-drone", "motorized-slider", "bolt-cinebot", "arri-alexa", "red-v-raptor", "cooke-anamorphic".
- suggestedLightingPreset: Choose exactly one ID from: "cyberpunk-neon", "volumetric-noir", "golden-hour", "high-key-commercial", "moody-rim".
- suggestedAudioPreset: Choose exactly one ID from: "hyper-swoosh", "bass-drop", "robotic-clicks", "ambient-reverb".

Return the response in ARABIC (except for targetPlatformPrompt which should be in English for AI video models like Sora, Runway, Midjourney, Kling, or Luma, incorporating guidelines like 'ultra out-of-focus background Arabic signs, heavily blurred unreadable wall text, no text overlays on screen, authentic Egyptian characters with unique distinct features, tailored soft neon glow, vibrant glossy eye-popping product colors, 8k, hyper-detailed, photorealistic').

Please formulate the JSON response carefully conforming to the schema below.
`;

    parts.push({ text: basePrompt });

    console.log("Calling Gemini API to analyze product with callGeminiWithRetryAndFallback...");
    const response = await callGeminiWithRetryAndFallback(ai, {
      contents: { parts: parts },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "productName",
            "extractedReversePrompt",
            "detectedCameraMotion",
            "optimizedPrompt",
            "suggestedCameraPreset",
            "suggestedLightingPreset",
            "suggestedAudioPreset",
            "colorPalette",
            "dominantEmotion",
            "scenes",
          ],
          properties: {
            productName: {
              type: Type.STRING,
              description: "The name of the detected or described product (in Arabic)",
            },
            extractedReversePrompt: {
              type: Type.STRING,
              description: "Detailed reverse prompt analyzing composition, elements, lighting, style (in Arabic)",
            },
            detectedCameraMotion: {
              type: Type.STRING,
              description: "Analyzed camera motion commands (in Arabic)",
            },
            optimizedPrompt: {
              type: Type.STRING,
              description: "Smart prompt optimizations and suggestions (in Arabic)",
            },
            suggestedCameraPreset: {
              type: Type.STRING,
              description: "Must be exactly one of: 'phantom-4k', 'bolt-cinebot', 'arri-alexa', 'red-v-raptor', 'cooke-anamorphic'",
            },
            suggestedLightingPreset: {
              type: Type.STRING,
              description: "Must be exactly one of: 'cyberpunk-neon', 'volumetric-noir', 'golden-hour', 'high-key-commercial', 'moody-rim'",
            },
            suggestedAudioPreset: {
              type: Type.STRING,
              description: "Must be exactly one of: 'hyper-swoosh', 'bass-drop', 'robotic-clicks', 'ambient-reverb'",
            },
            colorPalette: {
              type: Type.OBJECT,
              required: ["colors", "accent"],
              properties: {
                colors: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                  description: "Dominant color HEX or names (3-4 colors)",
                },
                accent: {
                  type: Type.STRING,
                  description: "Intense neon accent color",
                },
              },
            },
            dominantEmotion: {
              type: Type.STRING,
              description: "The main emotional trigger (luxury, hype, tech, power, speed, awe) (in Arabic)",
            },
            scenes: {
              type: Type.ARRAY,
              description: "EXACTLY 20 scenes, with Scene 1 being 3s, and Scenes 2-20 being 5s each.",
              items: {
                type: Type.OBJECT,
                required: [
                  "sceneNumber",
                  "duration",
                  "visualDescription",
                  "cameraMovement",
                  "lightingStyle",
                  "soundEffect",
                  "typographyText",
                  "targetPlatformPrompt",
                ],
                properties: {
                  sceneNumber: {
                    type: Type.INTEGER,
                    description: "Scene sequence number from 1 to 20",
                  },
                  duration: {
                    type: Type.INTEGER,
                    description: "Duration in seconds (Scene 1 is 3, others are 5)",
                  },
                  visualDescription: {
                    type: Type.STRING,
                    description: "Ultra-detailed visual action (Arabic)",
                  },
                  cameraMovement: {
                    type: Type.STRING,
                    description: "Detailed camera motion & speed parameters (Arabic)",
                  },
                  lightingStyle: {
                    type: Type.STRING,
                    description: "Lighting conditions, shadows, lens flares (Arabic)",
                  },
                  soundEffect: {
                    type: Type.STRING,
                    description: "Hollywood level sound FX, beats, ambient cues (Arabic)",
                  },
                  typographyText: {
                    type: Type.STRING,
                    description: "On-screen text, typography style and timing. MUST be in ENGLISH only or blank. NO Arabic text overlay allowed.",
                  },
                  targetPlatformPrompt: {
                    type: Type.STRING,
                    description: "Fully optimized prompt for video/image generation engine written in ENGLISH.",
                  },
                },
              },
            },
          },
        },
      },
    });

    let rawText = response.text || "";
    let jsonText = rawText.trim();

    const markdownRegex = /```(?:json)?\s*([\s\S]*?)\s*```/i;
    const match = jsonText.match(markdownRegex);
    if (match && match[1]) {
      jsonText = match[1].trim();
    }

    if (!jsonText.startsWith("{")) {
      const startIndex = jsonText.indexOf("{");
      const endIndex = jsonText.lastIndexOf("}");
      if (startIndex !== -1 && endIndex !== -1 && endIndex > startIndex) {
        jsonText = jsonText.substring(startIndex, endIndex + 1);
      }
    }

    try {
      return JSON.parse(jsonText);
    } catch (parseError: any) {
      const sanitized = jsonText
        .replace(/,\s*([\]}])/g, "$1")
        .replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
      return JSON.parse(sanitized);
    }
  } catch (error: any) {
    console.log("INFO: Switching gracefully to high-fidelity local simulator for fast and offline-capable generation.");
    return generateServerFallback(
      textDescription,
      cameraPreset,
      lightingPreset,
      audioPreset,
      true, // isFallback
      true,  // apiKeyError
      mediaFiles,
      adCategory
    );
  }
}

// Handler for POST /api/source-code
export function processSourceCode(body: any) {
  const {
    theme = "dark",
    textDescription = "",
    selectedCamera = "bolt-cinebot",
    selectedLighting = "cyberpunk-neon",
    selectedAudio = "hyper-swoosh",
    targetPlatform = "Sora / Midjourney",
    analysisResult = null,
  } = body || {};

  const packageJson = JSON.stringify({
    name: "hyper-motion-platform-2026",
    private: true,
    version: "1.0.0",
    type: "module",
    scripts: {
      dev: "vite",
      build: "vite build",
      preview: "vite preview"
    },
    dependencies: {
      "react": "^19.0.1",
      "react-dom": "^19.0.1",
      "lucide-react": "^0.546.0",
      "motion": "^12.23.24",
      "hono": "^4.12.33",
      "@google/genai": "^2.4.0",
      "jszip": "^3.10.1"
    },
    devDependencies: {
      "@vitejs/plugin-react": "^5.0.4",
      "@tailwindcss/vite": "^4.1.14",
      "tailwindcss": "^4.1.14",
      "typescript": "~5.8.2",
      "vite": "^6.2.3"
    }
  }, null, 2);

  const serverTs = `import { app } from "./server/app";
export default app;
`;

  const typesTs = `export interface Scene {
  sceneNumber: number;
  duration: number;
  visualDescription: string;
  cameraMovement: string;
  lightingStyle: string;
  soundEffect: string;
  typographyText: string;
  targetPlatformPrompt: string;
}

export interface ColorPalette {
  colors: string[];
  accent: string;
}

export interface AnalysisResponse {
  productName: string;
  extractedReversePrompt: string;
  detectedCameraMotion: string;
  optimizedPrompt: string;
  suggestedCameraPreset: string;
  suggestedLightingPreset: string;
  suggestedAudioPreset: string;
  colorPalette: ColorPalette;
  dominantEmotion: string;
  scenes: Scene[];
  isFallback?: boolean;
  apiKeyError?: boolean;
}
`;

  const dataTs = `// Hyper Motion Cinema 2026 Preset Data
export const CAMERA_PRESETS = [
  { id: "laowa-probe", nameAr: "عدسة الماكرو المعلقة (Laowa Periprobe Macro)" },
  { id: "phantom-4k", nameAr: "فانتوم فليكس 4K (Phantom Flex)" },
  { id: "fpv-drone", nameAr: "كاميرا الدرون السريعة (FPV Racing Drone)" },
  { id: "motorized-slider", nameAr: "حامل السلايدر الميكانيكي (Linear Motorized Slider)" },
  { id: "arri-alexa", nameAr: "أري أليكسا 35 (ARRI Alexa 35)" },
  { id: "red-v-raptor", nameAr: "ريد في-رابتور (RED V-Raptor 8K)" },
  { id: "bolt-cinebot", nameAr: "ذراع الروبوت بولت (Bolt High-Speed)" }
];
`;

  let appTsx = `// Hyper Motion Cinema 2026 App Component
// Pre-configured with state from current session
`;

  const singleFileHtml = generateSingleFileHtml(
    theme,
    textDescription,
    selectedCamera,
    selectedLighting,
    selectedAudio,
    targetPlatform,
    analysisResult
  );

  return {
    packageJson,
    serverTs,
    typesTs,
    dataTs,
    appTsx,
    singleFileHtml
  };
}

// Handler for GET /api/download-platform-zip
export async function processDownloadZip(): Promise<Uint8Array> {
  const zip = new JSZip();

  const sourceCode = processSourceCode({});

  zip.file("package.json", sourceCode.packageJson);
  zip.file("src/types.ts", sourceCode.typesTs);
  zip.file("src/data.ts", sourceCode.dataTs);
  zip.file("index.html", sourceCode.singleFileHtml);
  zip.file(
    "wrangler.toml",
    `name = "hyper-motion-platform-2026"\npages_build_output_dir = "./dist"\ncompatibility_date = "2026-01-01"\ncompatibility_flags = ["nodejs_compat"]\n`
  );
  zip.file(".env.example", `GEMINI_API_KEY="YOUR_GEMINI_API_KEY"\n`);
  zip.file(
    "functions/api/analyze.ts",
    `import { processAnalyze } from "../../server/handlers";

export async function onRequestPost(context: { request: Request; env: any }) {
  try {
    const body = await context.request.json();
    const apiKey = context.env?.GEMINI_API_KEY || (typeof process !== "undefined" ? process.env?.GEMINI_API_KEY : undefined);
    const result = await processAnalyze(body, apiKey);
    return new Response(JSON.stringify({ success: true, ...result }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: any) {
    console.error("Cloudflare Worker Error in /api/analyze:", error);
    return new Response(JSON.stringify({ success: false, error: error.message || "Internal server error" }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
`
  );
  zip.file(
    "functions/api/source-code.ts",
    `import { processSourceCode } from "../../server/handlers";

export async function onRequestPost(context: { request: Request }) {
  try {
    const body = await context.request.json();
    const result = processSourceCode(body);
    return new Response(JSON.stringify({ success: true, ...result }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: any) {
    console.error("Cloudflare Worker Error in /api/source-code:", error);
    return new Response(JSON.stringify({ success: false, error: error.message || "Failed to generate source bundle." }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
`
  );
  zip.file(
    "functions/api/download-platform-zip.ts",
    `import { processDownloadZip } from "../../server/handlers";

export async function onRequestGet() {
  try {
    const buffer = await processDownloadZip();
    return new Response(buffer, {
      status: 200,
      headers: {
        "Content-Type": "application/zip",
        "Content-Disposition": 'attachment; filename="hyper-motion-platform-2026.zip"',
        "Content-Length": buffer.byteLength.toString()
      }
    });
  } catch (error: any) {
    console.error("Cloudflare Worker Error in /api/download-platform-zip:", error);
    return new Response(JSON.stringify({ success: false, error: "Failed to create ZIP archive: " + error.message }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
`
  );
  zip.file("README-CLOUDFLARE.md", `# Hyper Motion Cinema 2026 - Cloudflare Pages

Full Cloudflare Pages + Pages Functions + Vite platform.
See README-CLOUDFLARE.md for deployment instructions.
`);

  const buffer = await zip.generateAsync({ type: "uint8array" });
  return buffer;
}
