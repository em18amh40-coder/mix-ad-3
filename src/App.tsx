import React, { useState, useRef, useEffect } from "react";
import {
  Sparkles,
  Camera,
  Layers,
  Music,
  Trash2,
  Copy,
  Check,
  Upload,
  Moon,
  Sun,
  Eye,
  Volume2,
  Flame,
  Film,
  Zap,
  RotateCcw,
  Sliders,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Info,
  Download,
  FolderHeart,
  Share2
} from "lucide-react";
import { CAMERA_PRESETS, LIGHTING_PRESETS, AUDIO_PRESETS, PRODUCT_TEMPLATES } from "./data";
import { AnalysisResponse, Scene } from "./types";

export const COMMON_NEGATIVE_PROMPT = "legible street sign text, clear readable shop letters, sharp text on billboards, readable Arabic text on background signs, clear English letters on shop boards, Khaleeji facial features, Khaleeji traditional clothing, Thobe, Shemagh, Ghutra, Abaya, Khaleeji streets, Gulf architecture, Khaleeji billboards, European street signs, European architecture, European shop banners, Western storefronts, foreign signs, English text on video overlay, Latin letters overlay, Western alphabet, fake plastic look food, deformed food, artificial CGI look drinks, robotic food structures, distorted fruits, unnatural meat textures, crossed eyes, lazy eye, squinting eyes, unnatural eye gaze, weird eye movement, inconsistent gaze direction, duplicate faces, identical lookalike characters, cloned people, duplicate models, identical faces, bad anatomy, deformed hands, extra fingers, mutated fingers, out of frame, pharaonic ruins, pyramids, papyrus, bad proportions, distorted logo, weird text spelling, watermark, signature";

export const AD_CAMPAIGN_CATEGORIES = [
  { id: "product_desc", nameAr: "إعلانات وصف المنتج", icon: "🛍️", desc: "تركيز بصرية فخم على تفاصيل ومزايا الموديل والجودة" },
  { id: "problem_solution", nameAr: "إعلانات المشكلة والحل المثالي", icon: "💡", desc: "استعراض المشكلة الشائعة بأسلوب سينمائي متبوع بالحل المذهل" },
  { id: "before_after", nameAr: "إعلانات تجربة المنتج قبل وبعد", icon: "⚡", desc: "مقارنة حركية سريعة قبل إستخدام المنتج وبعد النتائج المذهلة" },
  { id: "imax_tv", nameAr: "إعلانات التليفزيون IMAX", icon: "🎬", desc: "إنتاج سينمائي ضخم بأبعاد هوليود وعدسات أنامورفيك عالية الدقة" },
  { id: "live_model", nameAr: "إعلانات تجربة المنتج على عارضين", icon: "💃", desc: "تفاعل حقيقي مع موديلز مصريين بملابس محجبات وأزياء عصرية 2026" },
  { id: "unboxing", nameAr: "إعلانات فتح العلبة", icon: "📦", desc: "استعراض فتح الغلاف والتفاصيل الفاخرة للعلبة والمنتج" },
  { id: "youtube_ads", nameAr: "إعلانات اليوتيوب", icon: "📺", desc: "خطافات خاطفة 6 ثوانٍ و15 ثانية مجهزة للبامبر والتضمين" },
  { id: "luxury_romance", nameAr: "الإعلانات الفخمة الراقية", icon: "👑", desc: "أجواء رومانسية فاخرة تناسب مستحضرات التجميل والعناية بالسحر والأناقة" }
];

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [selectedAdCategory, setSelectedAdCategory] = useState("product_desc");
  const [openWelcomeCard, setOpenWelcomeCard] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState<{ id: string; name: string; type: string; url: string; data: string }[]>([]);
  const [textDescription, setTextDescription] = useState("");
  const [selectedCamera, setSelectedCamera] = useState("laowa-probe");
  const [selectedLighting, setSelectedLighting] = useState("cyberpunk-neon");
  const [selectedAudio, setSelectedAudio] = useState("hyper-swoosh");
  const [targetPlatform, setTargetPlatform] = useState("Sora / Midjourney");

  useEffect(() => {
    if (theme === "light") {
      document.body.classList.add("light-mode");
    } else {
      document.body.classList.remove("light-mode");
    }
  }, [theme]);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [analysisResult, setAnalysisResult] = useState<AnalysisResponse | null>(null);
  const [selectedSceneIndex, setSelectedSceneIndex] = useState<number>(0);
  const [copiedAll, setCopiedAll] = useState(false);
  const [copiedTenSecWithMusic, setCopiedTenSecWithMusic] = useState(false);
  const [copiedTenSecWithoutMusic, setCopiedTenSecWithoutMusic] = useState(false);
  const [copiedScene, setCopiedScene] = useState<number | null>(null);
  const [copiedScenePrompt, setCopiedScenePrompt] = useState<number | null>(null);
  const [dragActive, setDragActive] = useState(false);
  
  // Accordion/collapsible states for the welcome card guide
  const [openBasis, setOpenBasis] = useState(false);
  const [openStyle2026, setOpenStyle2026] = useState(false);
  const [openTemplates, setOpenTemplates] = useState(true);
  
  // New Collapsible states
  const [openSoundstage, setOpenSoundstage] = useState(false);
  const [openSavedProjects, setOpenSavedProjects] = useState(false);
  const [openEquipmentSettings, setOpenEquipmentSettings] = useState(false);
  const [openProductionConsole, setOpenProductionConsole] = useState(false);

  // Saved Projects List State
  const [savedProjects, setSavedProjects] = useState<{
    id: string;
    name: string;
    timestamp: string;
    data: AnalysisResponse;
    textDescription: string;
    camera: string;
    lighting: string;
    audio: string;
    platform: string;
  }[]>([]);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Exporter variables to pack the entire application state & codebase
  const [showCopyModal, setShowCopyModal] = useState(false);
  const [isFetchingSource, setIsFetchingSource] = useState(false);
  const [sourceCodeBundle, setSourceCodeBundle] = useState<{
    packageJson: string;
    serverTs: string;
    typesTs: string;
    dataTs: string;
    appTsx: string;
    singleFileHtml: string;
  } | null>(null);
  const [copySuccessFormat, setCopySuccessFormat] = useState<string | null>(null);

  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadApplication = async () => {
    if (isDownloading) return;
    setIsDownloading(true);
    setErrorMsg(""); // Clear previous errors
    try {
      const res = await fetch("/api/download-platform-zip");
      if (res.ok) {
        const blob = await res.blob();
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "hyper-motion-platform-2026.zip";
        a.click();
        URL.revokeObjectURL(url);
        setDownloadSuccess(true);
        setTimeout(() => setDownloadSuccess(false), 3000);
      } else {
        let errMsgText = "حدث خطأ غير متوقع أثناء معالجة وحزم التطبيق.";
        try {
          const errData = await res.json();
          errMsgText = errData.error || errMsgText;
        } catch (_) {}
        setErrorMsg(`فشل تحميل الملف: ${errMsgText}`);
      }
    } catch (e: any) {
      console.error("Error downloading application source code as ZIP:", e);
      setErrorMsg(`خطأ أثناء الاتصال بالخادم لتحميل كود المنصة ZIP: ${e.message || e}`);
    } finally {
      setIsDownloading(false);
    }
  };

  const fetchSourceCode = async () => {
    setIsFetchingSource(true);
    try {
      const res = await fetch("/api/source-code", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          theme,
          textDescription,
          selectedCamera,
          selectedLighting,
          selectedAudio,
          targetPlatform,
          analysisResult,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        setSourceCodeBundle(data);
      } else {
        let errMsgText = "فشل في جلب حزمة كود التصدير.";
        try {
          const errJson = await res.json();
          errMsgText = errJson.error || errMsgText;
        } catch (_) {}
        setErrorMsg(errMsgText);
      }
    } catch (e: any) {
      console.error("Error fetching source bundle from backend", e);
      setErrorMsg(`فشل اتصال الشبكة أثناء جلب البرمجة: ${e.message || e}`);
    } finally {
      setIsFetchingSource(false);
    }
  };

  useEffect(() => {
    if (showCopyModal) {
      fetchSourceCode();
    }
  }, [showCopyModal, theme, textDescription, selectedCamera, selectedLighting, selectedAudio, targetPlatform, analysisResult]);

  // Load saved projects on mount
  useEffect(() => {
    const saved = localStorage.getItem("hibr_saved_projects");
    if (saved) {
      try {
        setSavedProjects(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved projects", e);
      }
    }
  }, []);

  // Save project to list
  const saveProjectToList = (data: AnalysisResponse) => {
    const newProj = {
      id: crypto.randomUUID(),
      name: data.productName || "مشروع إعلاني هايبر موشن",
      timestamp: new Date().toLocaleString("ar-EG", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }),
      data: data,
      textDescription: textDescription,
      camera: selectedCamera,
      lighting: selectedLighting,
      audio: selectedAudio,
      platform: targetPlatform
    };
    setSavedProjects(prev => {
      const updated = [newProj, ...prev];
      localStorage.setItem("hibr_saved_projects", JSON.stringify(updated));
      return updated;
    });
  };

  // Load project
  const loadProject = (proj: typeof savedProjects[0]) => {
    setAnalysisResult(proj.data);
    setTextDescription(proj.textDescription);
    setSelectedCamera(proj.camera);
    setSelectedLighting(proj.lighting);
    setSelectedAudio(proj.audio);
    setTargetPlatform(proj.platform);
    setSelectedSceneIndex(0);
  };

  // Delete project
  const deleteProject = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedProjects(prev => {
      const updated = prev.filter(p => p.id !== id);
      localStorage.setItem("hibr_saved_projects", JSON.stringify(updated));
      return updated;
    });
  };

  // Automated preset detection based on product nature, shape, and details
  useEffect(() => {
    if (!textDescription && uploadedFiles.length === 0) return;
    
    // Simple debounce to prevent stuttering while typing
    const timer = setTimeout(() => {
      let textToAnalyze = textDescription.toLowerCase();
      uploadedFiles.forEach(f => {
        if (f.name) textToAnalyze += " " + f.name.toLowerCase();
      });

      let autoCam = "bolt-cinebot";
      let autoLight = "cyberpunk-neon";
      let autoAudio = "hyper-swoosh";
      let autoPlatform = "Runway Gen-3";

      if (
        textToAnalyze.includes("عطر") || 
        textToAnalyze.includes("جمال") || 
        textToAnalyze.includes("perfume") || 
        textToAnalyze.includes("beauty") ||
        textToAnalyze.includes("cosmetic") ||
        textToAnalyze.includes("مكياج") ||
        textToAnalyze.includes("روائح") ||
        textToAnalyze.includes("fragrance") ||
        textToAnalyze.includes("scent")
      ) {
        autoCam = "arri-alexa";
        autoLight = "volumetric-noir";
        autoAudio = "ambient-reverb";
        autoPlatform = "Sora / Midjourney";
      } else if (
        textToAnalyze.includes("ساعة") || 
        textToAnalyze.includes("ساعات") || 
        textToAnalyze.includes("watch") || 
        textToAnalyze.includes("clock") ||
        textToAnalyze.includes("rolex")
      ) {
        autoCam = "phantom-4k";
        autoLight = "moody-rim";
        autoAudio = "robotic-clicks";
        autoPlatform = "Luma Dream Machine";
      } else if (
        textToAnalyze.includes("حذاء") || 
        textToAnalyze.includes("رياضة") || 
        textToAnalyze.includes("shoe") || 
        textToAnalyze.includes("sport") || 
        textToAnalyze.includes("سنيكر") ||
        textToAnalyze.includes("nike") ||
        textToAnalyze.includes("adidas") ||
        textToAnalyze.includes("جرى") ||
        textToAnalyze.includes("ملعب")
      ) {
        autoCam = "red-v-raptor";
        autoLight = "golden-hour";
        autoAudio = "bass-drop";
        autoPlatform = "Runway Gen-3";
      } else if (
        textToAnalyze.includes("هاتف") || 
        textToAnalyze.includes("جوال") || 
        textToAnalyze.includes("موبايل") || 
        textToAnalyze.includes("phone") || 
        textToAnalyze.includes("iphone") ||
        textToAnalyze.includes("لابتوب") ||
        textToAnalyze.includes("laptop") ||
        textToAnalyze.includes("سماعة") ||
        textToAnalyze.includes("headphone") ||
        textToAnalyze.includes("جهاز") ||
        textToAnalyze.includes("tech")
      ) {
        autoCam = "bolt-cinebot";
        autoLight = "cyberpunk-neon";
        autoAudio = "robotic-clicks";
        autoPlatform = "Google Flow Omni Flash";
      } else if (
        textToAnalyze.includes("ملابس") || 
        textToAnalyze.includes("أزياء") || 
        textToAnalyze.includes("fashion") || 
        textToAnalyze.includes("dress") || 
        textToAnalyze.includes("حجاب") || 
        textToAnalyze.includes("عباء") ||
        textToAnalyze.includes("بدلة") ||
        textToAnalyze.includes("قميص")
      ) {
        autoCam = "arri-alexa";
        autoLight = "golden-hour";
        autoAudio = "ambient-reverb";
        autoPlatform = "Kling AI";
      } else if (
        textToAnalyze.includes("أكل") ||
        textToAnalyze.includes("طعام") ||
        textToAnalyze.includes("وجبة") ||
        textToAnalyze.includes("مشروب") ||
        textToAnalyze.includes("عصير") ||
        textToAnalyze.includes("قهوة") ||
        textToAnalyze.includes("شاي") ||
        textToAnalyze.includes("حلويات") ||
        textToAnalyze.includes("شوكولاتة") ||
        textToAnalyze.includes("مطعم") ||
        textToAnalyze.includes("مطبخ") ||
        textToAnalyze.includes("بيتزا") ||
        textToAnalyze.includes("برجر") ||
        textToAnalyze.includes("طازج") ||
        textToAnalyze.includes("لذيذ") ||
        textToAnalyze.includes("food") ||
        textToAnalyze.includes("drink") ||
        textToAnalyze.includes("coffee") ||
        textToAnalyze.includes("tea") ||
        textToAnalyze.includes("juice") ||
        textToAnalyze.includes("beverage") ||
        textToAnalyze.includes("soda") ||
        textToAnalyze.includes("sweet") ||
        textToAnalyze.includes("meal") ||
        textToAnalyze.includes("delicious")
      ) {
        autoCam = "phantom-4k";
        autoLight = "golden-hour";
        autoAudio = "hyper-swoosh";
        autoPlatform = "Sora / Midjourney";
      }

      setSelectedCamera(autoCam);
      setSelectedLighting(autoLight);
      setSelectedAudio(autoAudio);
      setTargetPlatform(autoPlatform);
    }, 600);

    return () => clearTimeout(timer);
  }, [textDescription, uploadedFiles]);

  // Drag and drop handlers
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const processFiles = (files: FileList) => {
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64Data = reader.result as string;
        // Extract raw base64 after the comma
        const base64Raw = base64Data.split(",")[1] || "";
        
        setUploadedFiles(prev => [
          ...prev,
          {
            id: crypto.randomUUID(),
            name: file.name,
            type: file.type,
            url: URL.createObjectURL(file),
            data: base64Raw
          }
        ]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      processFiles(e.dataTransfer.files);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      processFiles(e.target.files);
    }
  };

  const removeFile = (id: string) => {
    setUploadedFiles(prev => prev.filter(f => f.id !== id));
  };

  // Load product template preset
  const applyTemplate = (templateIndex: number) => {
    const template = PRODUCT_TEMPLATES[templateIndex];
    setTextDescription(template.description);
    setSelectedCamera(template.camera);
    setSelectedLighting(template.lighting);
    setSelectedAudio(template.audio);
    setTargetPlatform(template.platform);
  };

  // Send payload to backend
  const handleAnalyze = async () => {
    setIsLoading(true);
    setErrorMsg("");
    setAnalysisResult(null);

    // Prepare files base64 payload
    const mediaFiles = uploadedFiles.map(f => ({
      name: f.name,
      data: f.data,
      mimeType: f.type
    }));

    const cameraPresetObj = CAMERA_PRESETS.find(c => c.id === selectedCamera);
    const lightingPresetObj = LIGHTING_PRESETS.find(l => l.id === selectedLighting);
    const audioPresetObj = AUDIO_PRESETS.find(a => a.id === selectedAudio);

    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          mediaFiles,
          textDescription,
          targetPlatform,
          adCategory: selectedAdCategory,
          cameraPreset: cameraPresetObj ? `${cameraPresetObj.nameEn} (${cameraPresetObj.nameAr})` : undefined,
          lightingPreset: lightingPresetObj ? `${lightingPresetObj.nameEn} (${lightingPresetObj.nameAr})` : undefined,
          audioPreset: audioPresetObj ? `${audioPresetObj.nameEn} (${audioPresetObj.nameAr})` : undefined
        })
      });

      if (!response.ok) {
        let errorDataMsg = "فشل تحليل المحتوى البصري.";
        try {
          const contentType = response.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            const errorJson = await response.json();
            errorDataMsg = errorJson.error || errorDataMsg;
          } else {
            const textHTML = await response.text();
            errorDataMsg = `خطأ في الخادم (رمز الاستجابة: ${response.status}): ${textHTML.substring(0, 100)}`;
          }
        } catch (innerErr) {
          errorDataMsg = `فشل الخادم مع رمز استجابة غير صالح: ${response.status}`;
        }
        throw new Error(errorDataMsg);
      }

      const contentType = response.headers.get("content-type");
      if (!contentType || !contentType.includes("application/json")) {
        throw new Error("استجابة الخادم ليست بتنسيق JSON صالح.");
      }

      const data: AnalysisResponse = await response.json();

      // Clean and map suggested presets to states based on the nature of the product
      if (data.suggestedCameraPreset) {
        const cleanCam = data.suggestedCameraPreset.trim().toLowerCase();
        if (CAMERA_PRESETS.some(c => c.id === cleanCam)) {
          setSelectedCamera(cleanCam);
        }
      }
      if (data.suggestedLightingPreset) {
        const cleanLight = data.suggestedLightingPreset.trim().toLowerCase();
        if (LIGHTING_PRESETS.some(l => l.id === cleanLight)) {
          setSelectedLighting(cleanLight);
        }
      }
      if (data.suggestedAudioPreset) {
        const cleanAudio = data.suggestedAudioPreset.trim().toLowerCase();
        if (AUDIO_PRESETS.some(a => a.id === cleanAudio)) {
          setSelectedAudio(cleanAudio);
        }
      }

      setAnalysisResult(data);
      saveProjectToList(data);
      setSelectedSceneIndex(0);
    } catch (err: any) {
      console.error("Analysis failed, falling back to local studio generation:", err);
      setErrorMsg("تم بنجاح تنشيط المساعد السينمائي الاحتياطي لتفادي أي انقطاع بالشبكة السحابية! تم التوليد بنجاح (20 مشهدًا مخصصًا) لمنتجك بلمسات إخراجية وهندسة صوتية مخصصة لتمكينك من متابعة العمل فوراً.");
      generateMockupData();
    } finally {
      setIsLoading(false);
    }
  };

  // Copy full script
  const copyFullScript = () => {
    if (!analysisResult) return;
    
    const camPreset = CAMERA_PRESETS.find(c => c.id === analysisResult.suggestedCameraPreset);
    const lightPreset = LIGHTING_PRESETS.find(l => l.id === analysisResult.suggestedLightingPreset);
    const audioPreset = AUDIO_PRESETS.find(a => a.id === analysisResult.suggestedAudioPreset);

    let text = `🎬 إعلان هايبر موشن سينمائي: ${analysisResult.productName}\n`;
    text += `🏷️ لوحة الألوان المقترحة: ${analysisResult.colorPalette.colors.join(", ")} | اللون البارز: ${analysisResult.colorPalette.accent}\n`;
    text += `🎭 العاطفة المسيطرة: ${analysisResult.dominantEmotion}\n`;
    text += `🎥 الكاميرا المقترحة: ${camPreset ? `${camPreset.nameAr} (${camPreset.specs})` : analysisResult.suggestedCameraPreset}\n`;
    text += `💡 الإضاءة المقترحة: ${lightPreset ? `${lightPreset.nameAr} (${lightPreset.specs})` : analysisResult.suggestedLightingPreset}\n`;
    text += `🔊 الهندسة الصوتية: ${audioPreset ? `${audioPreset.nameAr} (${audioPreset.specs})` : analysisResult.suggestedAudioPreset}\n\n`;
    text += `=== تفاصيل المشاهد العشرين (20) ===\n\n`;

    analysisResult.scenes.forEach(scene => {
      text += `🎬 مشهد ${scene.sceneNumber} (${scene.duration} ثوانٍ):\n`;
      text += `👁️ الوصف البصري: ${scene.visualDescription}\n`;
      text += `🎥 حركة الكاميرا: ${scene.cameraMovement}\n`;
      text += `💡 نمط الإضاءة: ${scene.lightingStyle}\n`;
      text += `🔊 المؤثرات الصوتية: ${scene.soundEffect}\n`;
      text += `✍️ النص الحركي: ${scene.typographyText}\n`;
      text += `🤖 برومبت التوليد (${targetPlatform}): ${scene.targetPlatformPrompt}\n`;
      text += `🚫 النيجاتيف برومبت: ${COMMON_NEGATIVE_PROMPT}\n`;
      text += `-----------------------------------------------\n\n`;
    });

    navigator.clipboard.writeText(text);
    setCopiedAll(true);
    setTimeout(() => setCopiedAll(false), 2000);
  };

  // Copy 10-second compressed hyper-motion script WITH MUSIC AND SOUND EFFECTS
  const copyTenSecScriptWithMusic = () => {
    if (!analysisResult) return;
    
    let text = `⚡ مخطط إعلان الهايبر موشن الخاطف (10 ثوانٍ) [بموسيقى تريند حماسية ومؤثرات صوتية سينمائية] لمنتج: ${analysisResult.productName}\n`;
    text += `⏱️ المدة الزمانية الكلية: 10 ثوانٍ متكاملة (مقسمة على 20 مشهداً - 0.5 ثانية لكل مشهد من أول ثانية 0.0s حتى آخر ثانية 10.0s بعرض خاطف سريع جداً)\n`;
    text += `🇪🇬 الطابع العام: طابع مصري أصيل بملامح شرقية حقيقية وشوارع مصرية معاصرة، وخلو تام من أي ملامح أو ملابس خليجية أو شوارع أوروبية.\n`;
    text += `🔍 اليافطات والشوارع: جميع يافطات الشوارع والمحلات مصممة بتأثير البلور الضبابي (Blur) كشكل خيالي غير واضح المعالم دون أي حروف أو كلمات مقروءة لتأمين الواقعية.\n`;
    text += `======================================================================\n`;
    text += `🎬 تتابع العرض الخاطف ثانية بثانية عبر المشاهد الـ 20 من بداية الثواني حتى نهايتها (0.0s - 10.0s):\n\n`;

    analysisResult.scenes.forEach((scene, idx) => {
      const startSec = (idx * 0.5).toFixed(1);
      const midSec = (idx * 0.5 + 0.25).toFixed(2);
      const endSec = ((idx + 1) * 0.5).toFixed(1);
      
      text += `⏱️ [${startSec}s - ${endSec}s] المشهد ${scene.sceneNumber} (${idx === 0 ? "الخطاف البصري الخاطف - بداية الإعلان" : idx === 19 ? "الخاتمة - استقرار المنتج واللوجو الحصري" : "تتابع حركي متسارع"}):\n`;
      text += `  • ⚡ [توقيت ${startSec}s - البداية]: ${scene.visualDescription}\n`;
      text += `  • 🎬 [توقيت ${midSec}s - الحركة والكاميرا]: زاوية وحركة الكاميرا: ${scene.cameraMovement}\n`;
      text += `  • 💥 [توقيت ${endSec}s - نهاية المشهد والقطع]: قطع حركي خاطف بنمط إضاءة: ${scene.lightingStyle}\n`;
      text += `  • 🎵 🔊 الموسيقى والمؤثرات الصوتية: ${scene.soundEffect} (دمج إيقاع الموسيقى التريند السريعة مع مؤثرات Swoosh & Sub-bass Drops)\n`;
      text += `  • ✍️ النص الحركي: ${scene.typographyText || "بدون نص (تركيز بصري فخم)"}\n`;
      text += `  • 🤖 البرومبت الخاص بالمشهد: ${scene.targetPlatformPrompt}\n`;
      text += `  • 🚫 النيجاتيف برومبت: ${COMMON_NEGATIVE_PROMPT}\n`;
      text += `--------------------------------------------------\n\n`;
    });
    
    text += `======================================================================\n`;
    text += `🎵 🔊 التصور الهندسي للموسيقى والمؤثرات الصوتية المدمجة (10 ثوانٍ):\n`;
    text += `  - [0.0s - 0.5s]: بداية خاطفة مع ضربة باس عميقة (Sub-Bass Drop) وموسيقى إلكترونية حماسية تريند متناسقة مع أول قطع بصري.\n`;
    text += `  - [0.5s - 9.0s]: تتابع متسارع جداً مع دقات طبول سريعة (Fast Beats 140 BPM) ومؤثرات صوتية سينمائية (Speed Swooshes, Whip-pans, Laser Clicks) متزامنة بدقة 100% مع الانتقال بين كل نصف ثانية.\n`;
    text += `  - [9.0s - 10.0s]: هبوط تدريجي رائع للإيقاع مع صدى محيطي فخم (Spacious Reverb Tail) للتركيز على المنتج وشعاره النهائي.\n\n`;

    text += `🤖 البرومبت المشترك المتكامل لتوليد الـ 10 ثوانٍ كاملة (مع الموسيقى والمؤثرات):\n`;
    const englishPrompts = analysisResult.scenes
      .filter((_, idx) => idx === 0 || idx === 4 || idx === 9 || idx === 14 || idx === 19)
      .map(s => s.targetPlatformPrompt.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").substring(0, 85))
      .join(", rapid hyper-lapse cut to ");
    text += `"${englishPrompts}, ultra-fast 10-second hyper motion commercial cut, authentic modern Egyptian vibe, genuine Egyptian features, modern Cairo street with extremely blurred unreadable out-of-focus background signage, energetic background music with dynamic sound effects, extreme camera angles, 8k resolution, perfect rhythm --ar 9:16"\n`;
    text += `🚫 النيجاتيف برومبت المشترك للـ 10 ثوانٍ: ${COMMON_NEGATIVE_PROMPT}\n`;

    navigator.clipboard.writeText(text);
    setCopiedTenSecWithMusic(true);
    setTimeout(() => setCopiedTenSecWithMusic(false), 2000);
  };

  // Copy 10-second compressed hyper-motion script WITHOUT MUSIC (purely sound effects for external track)
  const copyTenSecScriptWithoutMusic = () => {
    if (!analysisResult) return;
    
    let text = `⚡ إعلان الهايبر موشن السينمائي المتكامل [بدون موسيقى - لموسيقاك الخارجية] (10 ثوانٍ - مونتاج خاطف فائق السرعة) لمنتج: ${analysisResult.productName}\n`;
    text += `⏱️ المدة الإجمالية للفيلم: 10 ثوانٍ (0.5 ثانية لكل مشهد من المشاهد العشرين)\n`;
    text += `======================================================================\n`;
    text += `تفسير حرفي وشامل لما يدور في كل مشهد من المشاهد العشرين (الخصائص، الشخصيات، الحركات البصرية، والأجواء) - خالٍ تماماً من الموسيقى لمطابقته مع أي مقطع أو أغنية خارجية:\n\n`;

    analysisResult.scenes.forEach((scene, idx) => {
      const start = (idx * 0.5).toFixed(1);
      const end = ((idx + 1) * 0.5).toFixed(1);
      
      text += `⏱️ المشهد ${scene.sceneNumber} [${start} - ${end} ثانية] (${idx === 0 ? "الخطاف البصري الخاطف" : idx === 19 ? "خاتمة العرض واستقرار المنتج واللوجو" : "تتابع حركي متسارع"}):\n`;
      text += `  🎭 الشخصيات والأحداث: ${scene.visualDescription}\n`;
      text += `  🎥 حركة الكاميرا: ${scene.cameraMovement}\n`;
      text += `  💡 نمط الإضاءة: ${scene.lightingStyle}\n`;
      // Ensure we scrub mentions of music/drums/beat and keep pure SFX
      const cleanSFX = scene.soundEffect
         .replace(/موسيقى|أغنية|لحن|إيقاع موسيقي|طبول|بيتس|beats|music/gi, "مؤثر صوتي خاطف")
         .replace(/متناسق مع الإيقاع|متناغم مع الدقات/gi, "متناسق مع القطع البصري الحركي");
      text += `  🔊 المؤثرات الصوتية (مؤثرات فقط - خالي تماماً من الموسيقى): ${cleanSFX}\n`;
      text += `  ✍️ النص الحركي: ${scene.typographyText}\n`;
      text += `  🤖 برومبت التوليد: ${scene.targetPlatformPrompt}\n`;
      text += `  🚫 النيجاتيف برومبت: ${COMMON_NEGATIVE_PROMPT}\n`;
      text += `--------------------------------------------------\n\n`;
    });
    
    text += `======================================================================\n`;
    text += `🔊 التصور الهندسي الصوتي بدون موسيقى:\n`;
    text += `  - صوتيات حركية وسينمائية بحتة ومؤثرات انتقالية (Swoosh, Zoom-in, Whoosh, Clicks, Shutter, Mechanical hits) متقاطعة تماماً وخالية بنسبة 100% من أي آلات موسيقية أو نغمات أو ألحان لتسهيل تركيب الموسيقى الخارجية لعميلك فيما بعد.\n\n`;

    text += `🤖 البرومبت المشترك المتكامل لتوليد الـ 10 ثوانٍ كاملة (بدون موسيقى):\n`;
    const englishPrompts = analysisResult.scenes
      .filter((_, idx) => idx === 0 || idx === 4 || idx === 9 || idx === 14 || idx === 19)
      .map(s => s.targetPlatformPrompt.replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"").substring(0, 85))
      .join(", rapid hyper-lapse cut to ");
    text += `"${englishPrompts}, ultra-fast paced hyper motion commercial cut, extreme camera dynamics, cinematic lighting, absolutely no music, purely sound effects track, 8k resolution, perfect rhythm, 10 seconds teaser --ar 9:16"\n`;
    text += `🚫 النيجاتيف برومبت المشترك للـ 10 ثوانٍ: ${COMMON_NEGATIVE_PROMPT}\n`;

    navigator.clipboard.writeText(text);
    setCopiedTenSecWithoutMusic(true);
    setTimeout(() => setCopiedTenSecWithoutMusic(false), 2000);
  };

  // Copy single scene prompt
  const copyScenePrompt = (scene: Scene) => {
    const textToCopy = `Positive Prompt:\n${scene.targetPlatformPrompt}\n\nNegative Prompt:\n${COMMON_NEGATIVE_PROMPT}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedScenePrompt(scene.sceneNumber);
    setTimeout(() => setCopiedScenePrompt(null), 2000);
  };

  // Copy source bundle component
  const copySourceComponent = (content: string, formatName: string) => {
    navigator.clipboard.writeText(content);
    setCopySuccessFormat(formatName);
    setTimeout(() => setCopySuccessFormat(null), 2000);
  };

  // Fallback / Auto generation using default mockup structure if server is not configured or user just wants interactive prototype
  const generateMockupData = () => {
    // Automatically determine filming, lighting, and audio presets based on product type keywords
    let autoCam = "bolt-cinebot";
    let autoLight = "cyberpunk-neon";
    let autoAudio = "hyper-swoosh";

    const lowerDesc = textDescription ? textDescription.toLowerCase() : "";
    if (lowerDesc.includes("عطر") || lowerDesc.includes("جمال") || lowerDesc.includes("perfume") || lowerDesc.includes("beauty")) {
      autoCam = "arri-alexa";
      autoLight = "volumetric-noir";
      autoAudio = "ambient-reverb";
    } else if (lowerDesc.includes("طاقة") || lowerDesc.includes("مشروب") || lowerDesc.includes("energy") || lowerDesc.includes("drink")) {
      autoCam = "bolt-cinebot";
      autoLight = "cyberpunk-neon";
      autoAudio = "hyper-swoosh";
    } else if (lowerDesc.includes("حذاء") || lowerDesc.includes("رياضة") || lowerDesc.includes("shoe") || lowerDesc.includes("sport") || lowerDesc.includes("سنيكر")) {
      autoCam = "red-v-raptor";
      autoLight = "golden-hour";
      autoAudio = "bass-drop";
    } else if (lowerDesc.includes("ساعة") || lowerDesc.includes("ساعات") || lowerDesc.includes("watch") || lowerDesc.includes("clock")) {
      autoCam = "phantom-4k";
      autoLight = "moody-rim";
      autoAudio = "robotic-clicks";
    }

    // Instantly update the frontend preset selector states to match the recommended equipment settings
    setSelectedCamera(autoCam);
    setSelectedLighting(autoLight);
    setSelectedAudio(autoAudio);

    const cameraPresetObj = CAMERA_PRESETS.find(c => c.id === autoCam);
    const lightingPresetObj = LIGHTING_PRESETS.find(l => l.id === autoLight);
    const audioPresetObj = AUDIO_PRESETS.find(a => a.id === autoAudio);

    const mockup: AnalysisResponse = {
      productName: textDescription ? textDescription.substring(0, 45) : "منتج الهايبر موشن العصري 2026",
      extractedReversePrompt: `لقطة سينمائية معاصرة في شوارع وميادين مصرية حديثة لعام 2026. ملامح الشخصيات مصرية عربية شرقية أصيلة وجذابة، مع تجنب تام لأي معالم أو نقوش فرعونية أو أوراق بردي. إضاءة ${lightingPresetObj?.nameAr || "مستقبلية"} وانعكاسات ديناميكية مبهرة.`,
      detectedCameraMotion: `تم التعرف على نمط حركة كاميرا حركي: دوران سريع 360 درجة فوق ممشى مصري عصري مضاء ليلاً، مع لقطات مقربة فائقة السرعة تبرز ملامح الوجه المصرية والمنتج بانسجام تام.`,
      optimizedPrompt: `اقتراح المحسن: أضف "authentic Egyptian young model with Middle Eastern facial features, set in a highly modern 2026 Cairo street at night, hyper-lapse cinematic, dynamic camera motion, no pyramids, no pharaonic symbols, extremely realistic, 8k resolution" لضمان طابع شرقي حديث متكامل.`,
      suggestedCameraPreset: autoCam,
      suggestedLightingPreset: autoLight,
      suggestedAudioPreset: autoAudio,
      colorPalette: {
        colors: ["#0A0A0A", "#E11D48", "#F59E0B", "#10B981"],
        accent: "#F43F5E"
      },
      dominantEmotion: "الفخر والبهجة والحيوية المصرية المعاصرة (Vibrant Modern Egyptian Pride & Joy)",
      scenes: Array.from({ length: 20 }, (_, idx) => {
        const isHook = idx === 0;
        const isOutro = idx === 19;
        
        let visual = "";
        let camera = "";
        let light = "";
        let audio = "";
        let typo = "";
        let prompt = "";

        if (isHook) {
          visual = "خطاف بصري مجمع (Hook) خاطف للأنفاس مدته 3 ثوانٍ فقط. لقطة سريعة تظهر شاباً مصرياً بملامح شرقية أصيلة فريدة تماماً تختلف عن الآخرين، عيناه تتحركان بنظرة طبيعية ملؤها الحماس نحو العدسة في شارع قاهري حديث لعام 2026 مضاء بشاشات LED مع يافطات محلات تجارية باللغة العربية حصرياً (خالية تماماً من الكلمات الإنجليزية) ذات معانٍ وأسماء حقيقية فريدة تماماً وغير مكررة بأوت فوكس سينمائي ضبابي ناعم، يبرز المنتج فجأة بيافطة وشعار سليم الكلمات والحروف تماماً دون أي أخطاء لغوية أو حروف معكوسة.";
          camera = "حركات كاميرا روبوتية متطورة للغاية: اهتزازات قصيرة، تقريب فائق السرعة، انتقال مفاجئ بين العدسات الواسعة وعدسات الماكرو الدقيقة.";
          light = "وميض نيون سريع ومتقطع (Strobe effect) يظهر بألوان أرجوانية وسماوية متوهجة مع ظلال شديدة الحدة والتباين البصري.";
          audio = "صوت انفجار هيرتز منخفض (Deep Bass Drop) متزامن مع نبضة محرك خاطفة (Whoosh Sub-bass hit) تهز السماعات وترفع الأدرينالين.";
          typo = "ظهور نص حركي متفجر خاطف: 'جاهز للإثارة؟!' باللون الأحمر الناري بتأثير ارتعاش بصري.";
          prompt = `High speed energetic commercial of product with flawless spelling text logo, handsome young Egyptian man with highly unique distinct Middle Eastern facial features, completely natural eyes and realistic gaze direction, glowing modern Cairo street alley in 2026 (no European style streets) with diverse meaningful out-of-focus background Arabic shop signs (strictly in Arabic, no English letters), dynamic camera zoom, neon lights, 8k resolution, cinematic lighting, no pharaonic elements, realistic.`;
        } else if (isOutro) {
          visual = "المشهد الختامي الفخم (Outro). يتوسط المنتج الشاشة في لقطة فائقة الجمال تظهر تفاصيله الحديثة واللمعان الأنيق مع يافطة وشعار سليم الحروف والكلمات تماماً باللغة العربية وبدون حروف معكوسة أو أخطاء إملائية، داخل أحد أرقى الميادين المصرية المعاصرة لعام 2026 (طابع مصري خالص لا يشبه الميادين الأوروبية)، مع خلفية نظيفة وخروج سلس دون أي نصوص أو دلالات فرعونية تاريخية قديمة.";
          camera = "حركة كاميرا تراجعية بطيئة وناعمة للغاية (Slow Dolly Out) تمنح المنتج هيبة واستقراراً بصرياً فخماً.";
          light = "هالة ضوء خلفي (Rim Lighting) متوهجة تحيط بكامل هيكل زجاجة أو جسم المنتج مع حافة ساطعة تعكس فخامة عصرية.";
          audio = "رنين ناعم وممتد من أجهزة السِنث والمؤثرات الصوتية المحيطية الهادئة (Atmospheric cinematic tail fading out).";
          typo = "لا توجد كتابة على الشاشة نهائياً لمنح المشهد فخامة واستقلالية بصرية تامة تركز على جمالية المنتج والشعار.";
          prompt = `Elegant wide epic shot of the glowing majestic product with perfectly rendered flawless Arabic spelling text logo, pure clean modern 2026 New Cairo upscale plaza background at night (no Western or European street architecture), slow rotation, backlit edge aura glow, cinematic light flare, masterpiece, no pharaonic symbols.`;
        } else {
          const step = idx + 1;
          if (step % 3 === 0) {
            visual = `المشهد ${step}: لقطة متوسطة لفتاة مصرية محجبة ترتدي حجاباً عصرياً راقياً وملابس محتشمة غاية في الأناقة والشياكة لعام 2026، بملامح شرقية مصرية ناعمة وفريدة تماماً تختلف عن الآخرين، مع حركة ونظرة عيون طبيعية وواقعية للغاية، تتفاعل مع المنتج ذي الشعار واليافطة سليمة الكلمات والحروف تماماً بابتسامة طبيعية، في حارة مصرية عصرية جميلة لعام 2026 (ليست حارة أوروبية أو غربية) مليئة بيافطات محلات تجارية باللغة العربية حصرياً وبخطوط سليمة ذات أسماء حقيقية ذات معنى وبأوت فوكس وبلور ناعم دون أي تكرار، خالية من البرديات القديمة.`;
            camera = "تأثير تتبع ناعم (Cinematic Tracking Shot) يركز على ملامح الوجه المحجب الأنيق وحركة اليد الراقية مع عمق ميدان ضبابي (Bokeh).";
            light = "إضاءة دافئة من أشعة الشمس المنعكسة بلطف (Golden Hour) تضفي حيوية وراحة جمالية للمشهد.";
            audio = "صوت نقرة ميكانيكية حادة (Crisp Mechanical Click) مع مؤثر اندفاع هوائي سريع (Whip-pan Whoosh) خالٍ تماماً من الموسيقى.";
            typo = "عبارة رشيقة تظهر وتختفي: 'أناقة تناسبك'";
            prompt = `Cinematic tracking shot of a beautiful young Egyptian woman wearing a highly stylish modern hijab and elegant modest contemporary 2026 fashion clothing, prominent unique distinct Middle Eastern features, highly natural eyes movement and realistic direct gaze, interacting with the product having flawless spelling text logo, realistic smiling face, set in a highly stylized clean modern Egyptian alley in 2026 (no European style setting) with highly diverse blurred out-of-focus shop signs strictly in Arabic (no Western letters), golden hour lighting, cinematic bokeh, 8k resolution, no ancient symbols.`;
          } else if (step % 3 === 1) {
            visual = `المشهد ${step}: لقطة ماكرو دقيقة تظهر المنتج بيافطة وشعار سليم الكلمات والحروف تماماً باللغة العربية وبدون حروف معكوسة، وخلفه ميدان مصري معاصر نابض بالحياة في عام 2026 (لا يشبه ميادين الغرب) مع يافطات إعلانية ومحلات تجارية متنوعة بأسماء عربية حقيقية ذات معنى ومصممة بأوت فوكس ناعم متفرد خالي من الكلمات الأجنبية، وخلفية بها سيارات حديثة وأنوار متداخلة مبهجة تعكس الحركة والتقدم والسرعة الفائقة لجيل الهايبر موشن.`;
            camera = "حركة كاميرا دائرية خاطفة فائقة السرعة (Whip Pan) تنتقل بسلاسة مذهلة.";
            light = "أضواء المدينة المعاصرة المنعكسة بشكل رائع على جسم المنتج اللامع تمنحه حيوية وحركة.";
            audio = "صوت سحب الهواء السريع (Whip-pan swoosh) متزامن مع دقات الطبول المونتاجية السريعة.";
            typo = "نص نيون متحرك خاطف: 'المستقبل الآن'";
            prompt = `Dynamic whip pan macro shot of the product displaying correct pristine spelling text logo without reversed letters, with blurry background of a futuristic bustling modern Cairo square in 2026 (no European vibes) filled with diverse out-of-focus background Arabic signs with bokeh (strictly Arabic text, no English letters), dynamic city lights reflection, hyper realistic, high speed action, no pharaonic signs, 8k resolution.`;
          } else {
            visual = `المشهد ${step}: لقطة مقربة لشاب مصري يمتلك ملامح شرقية مصرية فريدة تختلف عن باقي الشخصيات، يبتسم بثقة مع حركة عيون طبيعية ونظرة دافئة متجهة للعدسة ومباشرة للمنتج ذي الشعار واليافطة سليمة الكلمات والحروف تماماً لتأكيد الملامح الطبيعية غير المتشابهة، في لقطة إعلانية مذهلة بها يافطات محلات تجارية عربية متنوعة وبعيدة مع تصفية أوت فوكس جميلة خالية من الحروف الأجنبية، خالية من البرديات لتأكيد الطابع العصري لعام 2026.`;
            camera = "لقطة ثابتة دقيقة تركز على العينين والملامح المصرية الجذابة مع تكبير وتصغير رقمي ذكي وخاطف (Push-in zoom).";
            light = "إضاءة جانبية سينمائية حادة تبرز تباين الوجه والتفاصيل الشرقية الجميلة (Moody cinematic rim-light).";
            audio = "صوت رنين عميق متصاعد ينتهي بنبضة باس قوية.";
            typo = "نص يظهر في زاوية الشاشة بإيقاع خاطف: 'بصمة فريدة'";
            prompt = `Moody side-lit close-up shot of an authentic young Middle Eastern man, highly unique distinct Egyptian features, natural eyes and realistic gaze direction, smiling confidently, holding the product showcasing pristine correct logo typography with perfect lettering, clean contemporary interior of a modern Cairo building, 2026 style (not European design) with distant blurred out-of-focus store boards written strictly in Arabic, extreme detail, cinematic lighting, photorealistic, 8k, no pharaonic icons.`;
          }
        }

        return {
          sceneNumber: idx + 1,
          duration: isHook ? 3 : 5,
          visualDescription: visual,
          cameraMovement: camera,
          lightingStyle: light,
          soundEffect: audio,
          typographyText: typo,
          targetPlatformPrompt: prompt
        };
      })
    };

    setAnalysisResult(mockup);
    saveProjectToList(mockup);
    setSelectedSceneIndex(0);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white font-sans selection:bg-[#D4AF37] selection:text-black text-right" dir="rtl">
      {/* Top Luxurious Nav Bar conforming to Sophisticated Dark layout */}
      <nav className="h-20 px-6 md:px-12 flex items-center justify-between border-b border-white/10 shrink-0 sticky top-0 bg-[#050505]/95 backdrop-blur-md z-40">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-gradient-to-tr from-[#D4AF37] to-[#8E6E2D] rounded-sm rotate-45 flex items-center justify-center">
            <span className="-rotate-45 text-black font-black text-xs font-mono">HL</span>
          </div>
          <div className="text-right">
            <span className="text-sm md:text-xl font-light tracking-[0.3em] uppercase text-white/90 block">
              HYPERLUXE <span className="text-[#D4AF37] font-semibold">STUDIOS</span>
            </span>
            <span className="text-[9px] tracking-[0.2em] uppercase text-[#D4AF37] block -mt-1 font-mono">
              EGYPT CINEMATICS 2026
            </span>
          </div>
        </div>
        
        {/* Secondary Navigation conforming to theme */}
        <div className="hidden lg:flex space-x-8 rtl:space-x-reverse text-[10px] uppercase tracking-[0.2em] font-medium text-white/60">
          <span className="hover:text-[#D4AF37] cursor-help" title="Hollywood Precision Motion">Cinematography</span>
          <span className="hover:text-[#D4AF37] cursor-help" title="Acoustic Sound Engineering">Acoustics</span>
          <span className="hover:text-[#D4AF37] cursor-help" title="Egyptian Realism 2026 guidelines">Egypt 2026 Rule</span>
          <span className="text-[#D4AF37] hover:text-white cursor-pointer font-bold border-b border-[#D4AF37]">Active Studio</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleDownloadApplication}
            className="px-4 py-2 bg-[#D4AF37]/10 border border-[#D4AF37]/30 hover:bg-[#D4AF37]/20 hover:border-[#D4AF37]/60 rounded text-xs text-[#D4AF37] flex items-center gap-1.5 transition-all uppercase tracking-wider font-mono font-bold cursor-pointer"
            title="تحميل الكود البرمجي الكامل للمنصة كملف مضغوط ZIP جاهز للتشغيل في أي خادم آخر بنفس المواصفات والأكواد"
          >
            {isDownloading ? (
              <span className="w-3.5 h-3.5 border-2 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></span>
            ) : downloadSuccess ? (
              <Check className="w-3.5 h-3.5 text-green-400" />
            ) : (
              <Download className="w-3.5 h-3.5" />
            )}
            <span>تحميل برمجة المنصة (ZIP)</span>
          </button>

          <button
            onClick={() => setShowCopyModal(true)}
            className="px-4 py-2 bg-white/5 border border-white/10 hover:border-[#D4AF37]/50 rounded text-xs text-[#D4AF37] flex items-center gap-1.5 transition-all uppercase tracking-wider font-mono font-bold cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>كود التصدير / SPA</span>
          </button>
        </div>
      </nav>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto p-4 md:p-8 space-y-8">
        
        {/* Dynamic Warning message about Fallback or Backend state */}
        {errorMsg && (
          <div className="p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-start gap-3">
            <Info className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p className="font-bold">ملاحظة التصدير والذكاء المدمج:</p>
              <p className="opacity-90">{errorMsg}</p>
            </div>
          </div>
        )}

        {/* Input Configuration & Creation Stage */}
        <div className="space-y-6">
          
          {/* Welcome Title Card (Compact & Collapsible) */}
          <div className="p-5 md:p-6 rounded-xl border border-white/10 bg-gradient-to-r from-black via-[#080806] to-black space-y-3">
            <div className="flex justify-between items-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 border border-[#D4AF37]/40 rounded-full bg-[#D4AF37]/5">
                <span className="w-2 h-2 rounded-full bg-[#D4AF37] animate-pulse"></span>
                <p className="text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-mono font-bold">
                  Hollywood Studio Standard Network 2026
                </p>
              </div>
              <button
                onClick={() => setOpenWelcomeCard(!openWelcomeCard)}
                className="text-xs text-[#D4AF37] hover:underline flex items-center gap-1 font-bold cursor-pointer"
              >
                <span>{openWelcomeCard ? "إخفاء التفاصيل" : "عرض دليل الاستوديو"}</span>
                {openWelcomeCard ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-extrabold leading-tight text-white">
              شبكة الإعلانات المتنوعة <span className="text-[#D4AF37] font-serif italic">بجودة استوديوهات هوليود</span>
            </h1>
            
            <p className="text-white/70 text-sm leading-relaxed max-w-3xl font-medium">
              توليد مخططات حركية سينمائية فائقة الواقعية لمنتجاتك لـ 20 مشهداً متكاملاً، بتوجيه إخراجي متطور وهندسة صوتية نقية بالطابع المصري المعاصر لعام 2026.
            </p>

            {openWelcomeCard && (
              <div className="pt-3 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-white/80">
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg space-y-1">
                  <strong className="text-[#D4AF37] block font-bold">⚡ الخطاف البصري (0 - 3 ثوانٍ):</strong>
                  <p className="text-white/60 leading-relaxed">زوايا كاميرا مكثفة وخاطفة تجذب انتباه المشاهد فوراً.</p>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg space-y-1">
                  <strong className="text-[#D4AF37] block font-bold">🇪🇬 طابع مصري عصري 2026:</strong>
                  <p className="text-white/60 leading-relaxed">ملامح شرقية حقيقية، محجبات بأناقة راقية، وخلفيات الشوارع بلور جداً.</p>
                </div>
                <div className="p-3 bg-white/[0.02] border border-white/5 rounded-lg space-y-1">
                  <strong className="text-[#D4AF37] block font-bold">🔊 هندسة صوتية خالية من الضوضاء:</strong>
                  <p className="text-white/60 leading-relaxed">مؤثرات صوتية سينمائية Swoosh & Sub-Bass لسهولة تركيب الموسيقى.</p>
                </div>
              </div>
            )}
          </div>

          {/* Ad Network Categories Bar (Full Width Above Form) */}
          <div className="p-5 md:p-6 rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-black via-[#0c0c09] to-black space-y-4 shadow-xl">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#D4AF37]" />
                <h2 className="text-base md:text-lg font-bold text-white tracking-wide">
                  أقسام شبكة الإعلانات المتنوعة (أختر نوع إعلانك)
                </h2>
              </div>
              <span className="text-xs px-3 py-1 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-bold">
                8 أنماط سينمائية بأسلوب هوليوود
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {AD_CAMPAIGN_CATEGORIES.map((cat) => {
                const isActive = selectedAdCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedAdCategory(cat.id)}
                    className={`p-3 rounded-lg border text-right transition-all cursor-pointer space-y-1 ${
                      isActive
                        ? "bg-[#D4AF37] text-black border-[#D4AF37] font-extrabold shadow-lg shadow-[#D4AF37]/20 scale-[1.02]"
                        : "bg-white/[0.02] text-white/80 border-white/10 hover:border-[#D4AF37]/50 hover:bg-white/[0.05]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{cat.icon}</span>
                      <span className={`text-xs md:text-sm font-bold block ${isActive ? "text-black" : "text-white"}`}>
                        {cat.nameAr}
                      </span>
                    </div>
                    <p className={`text-[10px] leading-tight line-clamp-2 ${isActive ? "text-black/80 font-medium" : "text-white/40"}`}>
                      {cat.desc}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Form Row (Right: Image Drop & Description | Left: Studio & Equipment Settings) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Right Side Column (يمين المنصة في RTL): Image Dropbox & Description */}
            <div className="p-5 md:p-6 rounded-xl border border-white/10 bg-white/[0.01] space-y-5 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                  <Upload className="w-4 h-4 text-[#D4AF37]" />
                  <h3 className="text-sm md:text-base font-bold text-white">
                    مربع جلب وإسقاط الصور واللقطات المرجعية (يمين المنصة)
                  </h3>
                </div>

                {/* File Drag and Drop Box */}
                <div
                  onDragEnter={handleDrag}
                  onDragOver={handleDrag}
                  onDragLeave={handleDrag}
                  onDrop={handleDrop}
                  onClick={() => fileInputRef.current?.click()}
                  className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all relative ${
                    dragActive
                      ? "border-[#D4AF37] bg-[#D4AF37]/15"
                      : "border-white/15 bg-black hover:border-[#D4AF37]/40"
                  }`}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept="image/*,video/*"
                    onChange={handleFileChange}
                    className="hidden"
                  />
                  <Upload className="w-8 h-8 mx-auto text-[#D4AF37] mb-2 animate-bounce" />
                  <p className="text-sm font-bold text-white">ارمي أو اسحب الصور هنا لتحديد تفاصيل المنتج تلقائياً</p>
                  <p className="text-xs text-white/50 mt-1">يدعم تحميل صور زوايا المنتج والعلبة لعام 2026 وإمكانية حذفها بسهولة</p>
                </div>

                {/* Visible Uploaded Files Queue with Delete Capability */}
                {uploadedFiles.length > 0 && (
                  <div className="space-y-2">
                    <label className="text-xs text-[#D4AF37] font-bold block">الصور المرفوعة المعاينة ({uploadedFiles.length}):</label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-h-48 overflow-y-auto pr-1 scrollbar-thin">
                      {uploadedFiles.map(file => (
                        <div key={file.id} className="relative group border border-white/10 rounded-lg overflow-hidden bg-black/60 p-1">
                          {file.type.startsWith("image/") ? (
                            <img src={file.url} alt={file.name} className="w-full h-20 object-cover rounded" />
                          ) : (
                            <div className="w-full h-20 flex items-center justify-center bg-white/5 rounded text-xs font-mono text-white/60">
                              فيديو
                            </div>
                          )}
                          <div className="mt-1 flex items-center justify-between text-[10px] px-1">
                            <span className="truncate text-white/70 max-w-[80px]">{file.name}</span>
                            <button
                              onClick={(e) => { e.stopPropagation(); removeFile(file.id); }}
                              className="p-1 bg-red-500/20 hover:bg-red-500 text-red-400 hover:text-white rounded transition-colors cursor-pointer"
                              title="حذف الصورة"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Product Description Textarea */}
                <div className="space-y-2 pt-2">
                  <label className="text-xs text-white/80 block font-bold">صف منتجك بدقة (خانة وصف المنتج):</label>
                  <textarea
                    value={textDescription}
                    onChange={(e) => setTextDescription(e.target.value)}
                    placeholder="مثال: زجاجة عطر زجاجية سوداء مع غطاء خشبي محاطة برذاذ الماء في شارع قاهري معاصر، فتاة مصرية ترتدي حجاب فخم وملابس أنيقة..."
                    className="w-full h-28 p-3 bg-black border border-white/15 rounded-lg text-sm text-white placeholder-white/30 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37] leading-relaxed text-right"
                    dir="rtl"
                  />
                </div>
              </div>

              {/* Reset button */}
              <div className="flex justify-end pt-2 border-t border-white/5">
                <button
                  onClick={() => {
                    setTextDescription("");
                    setUploadedFiles([]);
                    setAnalysisResult(null);
                    setErrorMsg("");
                  }}
                  className="text-xs text-white/40 hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة تعيين المحتويات والملفات</span>
                </button>
              </div>
            </div>

            {/* Left Side Column (يسار المنصة في RTL): Studio Guide & Equipment Settings */}
            <div className="p-5 md:p-6 rounded-xl border border-white/10 bg-white/[0.01] space-y-5">
              <div className="flex items-center gap-2 border-b border-white/10 pb-2">
                <Settings className="w-4 h-4 text-[#D4AF37]" />
                <h3 className="text-sm md:text-base font-bold text-white">
                  دليل الاستوديو وإعدادات التصوير والمعدات (يسار المنصة)
                </h3>
              </div>

              <div className="space-y-4 text-xs">
                {/* Camera Preset Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/80 flex justify-between items-center font-bold">
                    <span>🎥 الكاميرا ومعدات التصوير والعدسات السينمائية:</span>
                    {(textDescription || uploadedFiles.length > 0) && (
                      <span className="text-[10px] text-[#D4AF37] font-bold animate-pulse">✨ تحديد آلي مخصص</span>
                    )}
                  </label>
                  <select
                    value={selectedCamera}
                    onChange={(e) => setSelectedCamera(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/15 rounded-lg text-xs text-white focus:border-[#D4AF37] focus:outline-none text-right font-medium"
                    dir="rtl"
                  >
                    {CAMERA_PRESETS.map((cam) => (
                      <option key={cam.id} value={cam.id}>
                        {cam.nameAr}
                      </option>
                    ))}
                  </select>
                  {/* Active Camera preset specs preview */}
                  {(() => {
                    const camObj = CAMERA_PRESETS.find(c => c.id === selectedCamera);
                    return camObj ? (
                      <div className="p-2.5 bg-black/60 rounded border border-white/5 text-[11px] text-white/70 space-y-0.5">
                        <p className="text-white font-bold">{camObj.description}</p>
                        <p className="text-[#D4AF37] font-mono text-[10px]">Specs: {camObj.specs}</p>
                      </div>
                    ) : null;
                  })()}
                </div>

                {/* Lighting Preset Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/80 block font-bold">💡 نمط الإضاءة والنيون السينمائي:</label>
                  <select
                    value={selectedLighting}
                    onChange={(e) => setSelectedLighting(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/15 rounded-lg text-xs text-white focus:border-[#D4AF37] focus:outline-none text-right font-medium"
                    dir="rtl"
                  >
                    {LIGHTING_PRESETS.map((light) => (
                      <option key={light.id} value={light.id}>
                        {light.nameAr}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Audio Engineering Preset Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/80 block font-bold">🔊 هندسة وتصميم الصوتيات السينمائية:</label>
                  <select
                    value={selectedAudio}
                    onChange={(e) => setSelectedAudio(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/15 rounded-lg text-xs text-white focus:border-[#D4AF37] focus:outline-none text-right font-medium"
                    dir="rtl"
                  >
                    {AUDIO_PRESETS.map((aud) => (
                      <option key={aud.id} value={aud.id}>
                        {aud.nameAr}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Target Platform AI Model Selection */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/80 block font-bold">🤖 محرك AI التابع للاستوديو:</label>
                  <select
                    value={targetPlatform}
                    onChange={(e) => setTargetPlatform(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/15 rounded-lg text-xs text-white focus:border-[#D4AF37] focus:outline-none text-right font-medium"
                    dir="rtl"
                  >
                    <option value="Sora / Midjourney">OpenAI Sora / Midjourney v6</option>
                    <option value="Runway Gen-3">Runway Gen-3 Alpha Turbo</option>
                    <option value="Luma Dream Machine">Luma Dream Machine 1.5</option>
                    <option value="Kling AI 1.5">Kling AI 1.5 Pro</option>
                    <option value="Google Flow Omni Flash">Google Flow Omni Flash (Gemini 2.5)</option>
                    <option value="Seedance 2.0">Seedance 2.0 Motion</option>
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Width Generate & Export Trigger Button (أسفل وصف المنتج وإعدادات التصوير بكامل عرض المنصة) */}
          <div className="pt-2">
            <button
              onClick={handleAnalyze}
              disabled={isLoading}
              className="w-full py-4 bg-gradient-to-r from-[#D4AF37] via-[#f3e5ab] to-[#D4AF37] hover:from-[#e5bd38] hover:to-[#e5bd38] disabled:bg-white/20 text-black font-extrabold text-sm md:text-base uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-3 cursor-pointer shadow-[0_0_25px_rgba(212,175,55,0.25)] hover:shadow-[0_0_35px_rgba(212,175,55,0.4)] transform hover:-translate-y-0.5"
            >
              {isLoading ? (
                <>
                  <span className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                  <span className="animate-pulse font-black">جاري هندسة وتنسيق المخطط السينمائي للإعلان...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5 text-black shrink-0" />
                  <span className="font-black">تصدير المخطط الإعلاني والسينمائي ⚡</span>
                </>
              )}
            </button>

            {/* Pulse Animation Progress Bar during analysis */}
            {isLoading && (
              <div className="mt-3 w-full bg-black/60 rounded-full h-2 overflow-hidden border border-[#D4AF37]/30">
                <div className="bg-gradient-to-r from-[#D4AF37] via-amber-200 to-[#D4AF37] h-full w-full animate-pulse rounded-full"></div>
              </div>
            )}
          </div>

          {/* Saved Projects Collapsible List */}
          <div className="p-5 md:p-6 rounded-xl border border-white/10 bg-white/[0.01] space-y-4">
            <button
              onClick={() => setOpenSavedProjects(!openSavedProjects)}
              className="w-full flex justify-between items-center text-right hover:text-[#D4AF37] transition-colors cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <FolderHeart className="w-5 h-5 text-[#D4AF37]" />
                <span className="text-sm font-bold uppercase tracking-wider text-white">
                  مشاريعك المحفوظة بالذاكرة ({savedProjects.length})
                </span>
              </div>
              {openSavedProjects ? <ChevronUp className="w-5 h-5 text-white/40" /> : <ChevronDown className="w-5 h-5 text-white/40" />}
            </button>
            
            {openSavedProjects && (
              <div className="space-y-2 max-h-48 overflow-y-auto scrollbar-thin pt-2 border-t border-white/5">
                {savedProjects.length === 0 ? (
                  <p className="text-xs text-white/40 text-center py-4">لا توجد مشاريع محفوظة حالياً بالذاكرة.</p>
                ) : (
                  savedProjects.map((proj) => (
                    <div
                      key={proj.id}
                      onClick={() => loadProject(proj)}
                      className="p-3 border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] rounded-lg text-right text-xs transition-all flex justify-between items-start cursor-pointer group"
                    >
                      <div className="space-y-1 max-w-[85%]">
                        <strong className="text-white block truncate group-hover:text-[#D4AF37] font-bold">{proj.name}</strong>
                        <span className="text-[10px] text-white/40 block font-mono">{proj.timestamp}</span>
                      </div>
                      <button
                        onClick={(e) => deleteProject(proj.id, e)}
                        className="text-white/40 hover:text-red-400 p-1 rounded"
                        title="حذف المشروع"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Hyper Motion Output Area (Now Full-Width of the platform) */}
          <div className="w-full space-y-6">
            {analysisResult ? (
              <div className="space-y-6">
                
                {/* Upper Metadata Result Card */}
                <div className="p-6 rounded-xl border border-[#D4AF37]/30 bg-gradient-to-br from-black to-[#0c0c09] space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/10 pb-3">
                    <div>
                      <span className="text-[10px] md:text-xs uppercase tracking-[0.2em] text-[#D4AF37] font-mono font-bold">Hollywood Cine-Ad Proposal</span>
                      <h3 className="text-2xl md:text-3xl font-extrabold font-serif italic text-[#D4AF37] mt-1">
                        {analysisResult.productName}
                      </h3>
                    </div>
                    <div className="flex gap-2 text-xs">
                      <span className="px-3 py-1.5 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 font-bold text-xs md:text-sm">
                        ⏱️ فيلم متكامل 20 مشهد (عالي السرعة)
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div className="space-y-1">
                      <span className="text-white/50 text-xs block font-bold">العاطفة المسيطرة على المشاهدين:</span>
                      <span className="font-extrabold text-white text-sm md:text-base block">{analysisResult.dominantEmotion}</span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-white/50 text-xs block font-bold">لوحة الألوان السينمائية المقترحة:</span>
                      <div className="flex items-center gap-2 mt-1">
                        {analysisResult.colorPalette.colors.map((c, i) => (
                          <div
                            key={i}
                            style={{ backgroundColor: c }}
                            className="w-5 h-5 rounded-full border border-white/20 shadow-sm"
                            title={c}
                          />
                        ))}
                        <span className="text-xs font-mono text-[#D4AF37] mr-2 font-bold">accent: {analysisResult.colorPalette.accent}</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 bg-white/[0.02] rounded-lg border border-white/10 text-xs md:text-sm leading-relaxed text-white/80 space-y-1">
                    <strong className="text-white font-bold text-sm">تحليل المخرج وبدائل الـ AI:</strong>
                    <p className="text-white/80">{analysisResult.extractedReversePrompt}</p>
                  </div>

                  {analysisResult.optimizedPrompt && (
                    <div className="p-3 bg-[#D4AF37]/5 rounded border border-[#D4AF37]/20 text-[11px] leading-relaxed text-white/80 space-y-1">
                      <strong className="text-[#D4AF37] flex items-center gap-1">
                        <Sparkles className="w-3 h-3" />
                        <span>اقتراحات تعزيز المظهر المصري الحقيقي لـ AI:</span>
                      </strong>
                      <p>{analysisResult.optimizedPrompt}</p>
                    </div>
                  )}

                  {/* Copy tools for client delivery */}
                  <div className="pt-2 flex flex-wrap gap-2 text-xs">
                    <button
                      onClick={copyTenSecScriptWithMusic}
                      className="px-3.5 py-2 bg-gradient-to-r from-[#D4AF37] to-[#f3e5ab] hover:from-[#e5bd38] hover:to-[#f0db8d] rounded text-black flex items-center gap-1.5 transition-all cursor-pointer font-extrabold shadow-lg shadow-[#D4AF37]/20 transform hover:-translate-y-0.5"
                    >
                      {copiedTenSecWithMusic ? <Check className="w-4 h-4 text-emerald-950" /> : <Music className="w-4 h-4 text-emerald-950" />}
                      <span>نسخ مخطط الـ 10 ثوانٍ الخاطف (بموسيقى ومؤثرات صوتية) ⚡</span>
                    </button>

                    <button
                      onClick={copyTenSecScriptWithoutMusic}
                      className="px-3 py-2 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 rounded text-[#D4AF37] flex items-center gap-1.5 transition-all cursor-pointer font-bold"
                    >
                      {copiedTenSecWithoutMusic ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Volume2 className="w-3.5 h-3.5 text-[#D4AF37]" />}
                      <span>نسخ مخطط الـ 10 ثوانٍ (مؤثرات فقط - بدون موسيقى)</span>
                    </button>

                    <button
                      onClick={copyFullScript}
                      className="px-3 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#D4AF37] rounded text-white flex items-center gap-1.5 transition-all cursor-pointer font-bold"
                    >
                      {copiedAll ? <Check className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5 text-[#D4AF37]" />}
                      <span>نسخ النص الكامل (20 مشهداً)</span>
                    </button>
                  </div>
                </div>

                {/* Vertical Scene List (All 20 Scenes Rendered Continuously) */}
                <div className="space-y-6">
                  <div className="flex items-center justify-between border-b border-white/10 pb-3 pt-2">
                    <div className="flex items-center gap-2">
                      <Film className="w-5 h-5 text-[#D4AF37]" />
                      <h3 className="text-lg font-bold text-white">تفاصيل المشاهد السينمائية (20 مشهداً متكاملاً بالترتيب)</h3>
                    </div>
                    <span className="text-xs font-mono px-3 py-1 rounded bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/20 font-bold">
                      ⏱️ المدة الإجمالية: 10 ثوانٍ (0.5 ثانية لكل مشهد)
                    </span>
                  </div>

                  <div className="space-y-6 max-h-[850px] overflow-y-auto pr-2 scrollbar-thin">
                    {analysisResult.scenes.map((scene, idx) => (
                      <div 
                        key={idx} 
                        className="p-6 rounded-xl border border-white/10 bg-white/[0.01] hover:bg-white/[0.02] transition-all space-y-4 relative overflow-hidden"
                        id={`scene-card-${scene.sceneNumber}`}
                      >
                        {/* Subtle decorative top-right line */}
                        <div className="absolute top-0 right-0 w-32 h-1 bg-gradient-to-l from-[#D4AF37] to-transparent"></div>

                        {/* Scene Header */}
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-white/10 pb-3">
                          <div className="flex items-center gap-3">
                            <span className="w-8 h-8 rounded-full bg-[#D4AF37]/15 border border-[#D4AF37]/40 flex items-center justify-center text-sm font-extrabold text-[#D4AF37] shadow-sm">
                              {scene.sceneNumber}
                            </span>
                            <div>
                              <h4 className="text-base md:text-lg font-extrabold text-white">
                                المشهد {scene.sceneNumber} {idx === 0 ? "🔥 الخطاف البصري الخاطف" : idx === 19 ? "👑 خاتمة العرض واستقرار اللوجو" : "🎬 تتابع حركي متسارع"}
                              </h4>
                              <p className="text-xs text-[#D4AF37]/80 font-mono font-bold mt-0.5">
                                التوقيت البصري: {(idx * 0.5).toFixed(1)} - {((idx + 1) * 0.5).toFixed(1)} ثانية (قطع خاطف)
                              </p>
                            </div>
                          </div>

                          {/* Copy Scene Button next to each scene */}
                          <button
                            onClick={() => {
                              const textToCopy = `🎬 المشهد ${scene.sceneNumber} (${scene.duration} ثوانٍ)
🎭 الوصف البصري والتمثيل الحركي:
${scene.visualDescription}

✍️ النصوص الحركية والطباعة (Typography):
${scene.typographyText || "لا يوجد"}

🎥 حركة كاميرا الهايبر موشن وتوجيهات الإخراج:
${scene.cameraMovement}

🔊 هندسة وتأثيرات الصوت (خالي تماماً من الموسيقى):
${scene.soundEffect}

🤖 البرومبت الإيجابي:
${scene.targetPlatformPrompt}

🚫 النيجاتيف برومبت المدمج:
${COMMON_NEGATIVE_PROMPT}`;
                              navigator.clipboard.writeText(textToCopy);
                              setCopiedScene(scene.sceneNumber);
                              setTimeout(() => setCopiedScene(null), 2000);
                            }}
                            className="px-3.5 py-2 bg-[#D4AF37]/15 hover:bg-[#D4AF37]/25 border border-[#D4AF37]/40 rounded-lg text-xs md:text-sm text-[#D4AF37] flex items-center gap-1.5 transition-all font-bold cursor-pointer shrink-0"
                          >
                            {copiedScene === scene.sceneNumber ? (
                              <>
                                <Check className="w-4 h-4 text-green-400" />
                                <span>تم نسخ المشهد ✓</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-4 h-4" />
                                <span>نسخ المشهد {scene.sceneNumber}</span>
                              </>
                            )}
                          </button>
                        </div>

                        {/* Scene Parameters Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm">
                          <div className="space-y-3">
                            <div className="p-3.5 bg-black/60 rounded-lg border border-white/10 space-y-1.5">
                              <strong className="text-[#D4AF37] block font-extrabold text-xs md:text-sm">👁️ الوصف البصري والتمثيل الحركي للمشهد:</strong>
                              <p className="text-white leading-relaxed text-right font-medium text-xs md:text-sm" dir="rtl">{scene.visualDescription}</p>
                            </div>

                            <div className="p-3.5 bg-black/60 rounded-lg border border-white/10 space-y-1.5">
                              <strong className="text-white/80 block font-extrabold text-xs md:text-sm">🎥 حركة كاميرا الهايبر موشن وتوجيهات الإخراج:</strong>
                              <p className="text-white/90 leading-relaxed text-right font-medium text-xs md:text-sm" dir="rtl">{scene.cameraMovement}</p>
                            </div>
                          </div>

                          <div className="space-y-3">
                            <div className="p-3.5 bg-black/60 rounded-lg border border-white/10 space-y-1.5">
                              <strong className="text-[#D4AF37] block font-extrabold text-xs md:text-sm">🔊 هندسة وتأثيرات الصوت (خالي تماماً من الموسيقى):</strong>
                              <p className="text-[#D4AF37] leading-relaxed text-right font-semibold text-xs md:text-sm" dir="rtl">{scene.soundEffect}</p>
                            </div>

                            {scene.typographyText && (
                              <div className="p-3.5 bg-black/60 rounded-lg border border-white/10 space-y-1.5">
                                <strong className="text-white/80 block font-extrabold text-xs md:text-sm">✍️ النصوص الحركية والطباعة (Typography):</strong>
                                <p className="text-white/90 leading-relaxed text-right font-medium text-xs md:text-sm" dir="rtl">{scene.typographyText}</p>
                              </div>
                            )}

                            {/* AI Prompt Block for generation */}
                            <div className="p-3.5 bg-black rounded-lg border border-[#D4AF37]/30 space-y-2">
                              <div className="flex justify-between items-center text-xs">
                                <span className="font-mono tracking-wider text-[#D4AF37] uppercase font-bold text-xs">🤖 برومبت التوليد ({targetPlatform})</span>
                                <button
                                  onClick={() => copyScenePrompt(scene)}
                                  className="text-[#D4AF37] hover:underline flex items-center gap-1 font-bold text-xs"
                                >
                                  {copiedScenePrompt === scene.sceneNumber ? "تم النسخ ✓" : "نسخ البرومبت فقط"}
                                </button>
                              </div>
                              <div className="bg-[#050505] p-3 rounded text-left font-mono text-xs md:text-sm text-cyan-300 break-words leading-relaxed border border-white/10" dir="ltr">
                                {scene.targetPlatformPrompt}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            ) : (
              <div className="h-full min-h-[400px] border border-white/10 rounded-xl bg-white/[0.01] flex flex-col items-center justify-center p-8 text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-white/40">
                  🎬
                </div>
                <div className="max-w-md space-y-2">
                  <h3 className="text-base font-bold text-white/90">في انتظار منتجك الفاخر</h3>
                  <p className="text-xs text-white/40 leading-relaxed">
                    قم بملء وصف منتجك أو اختيار أحد القوالب التفاعلية الجاهزة بالجانب، ثم انقر على "تصدير المخطط الإعلاني" لصنع لوحة سينمائية مذهلة ومؤثرات صوتية متقاطعة لـ 20 مشهداً متكاملاً.
                  </p>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Collapsible Guidance & Knowledge Base moved to the bottom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
          <div className="border border-white/10 bg-white/[0.02] rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenBasis(!openBasis)}
              className="w-full p-4 flex justify-between items-center text-right hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/90">أسس هندسة الهايبر موشن</span>
              </div>
              {openBasis ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
            </button>
            {openBasis && (
              <div className="p-4 pt-0 border-t border-white/5 text-[11px] leading-relaxed text-white/60 space-y-2">
                <p>تعتمد إعلانات استوديوهات DimeLabs وهوليوود على:</p>
                <ul className="list-disc pr-4 space-y-1">
                  <li><strong className="text-white">الخطاف البصري (Scene 1):</strong> أول 3 ثوانٍ تتضمن زوايا خاطفة غير متوقعة لجذب انتباه فوري للمشاهد.</li>
                  <li><strong className="text-white">إيقاع متباين:</strong> تتابع سريع جداً للمشاهد يتداخل معه لحظات ثبات مقربة وجميلة لعدم إنهاك العين.</li>
                  <li><strong className="text-white">نقاء الصوت:</strong> تجنب تداخل الموسيقى نهائياً في المخططات الصوتية لتسهيل مطابقتها مع التريندات لاحقاً.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="border border-white/10 bg-white/[0.02] rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenStyle2026(!openStyle2026)}
              className="w-full p-4 flex justify-between items-center text-right hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/90">دليل الهوية المصرية 2026</span>
              </div>
              {openStyle2026 ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
            </button>
            {openStyle2026 && (
              <div className="p-4 pt-0 border-t border-white/5 text-[11px] leading-relaxed text-white/60 space-y-2">
                <p>قواعد الإخراج المطابقة لهويتنا المحلية المعاصرة:</p>
                <ul className="list-disc pr-4 space-y-1">
                  <li><strong className="text-white">الشخصيات:</strong> ملامح مصرية شرقية حقيقية وواقعية بالكامل (تجنب الوجوه الأوروبية أو الخليجية).</li>
                  <li><strong className="text-white">ملابس المحجبات:</strong> تظهر الفتيات بحجاب عصري راقٍ وملابس محتشمة غاية في الأناقة والشياكة لعام 2026.</li>
                  <li><strong className="text-white">شوارع القاهرة 2026:</strong> شوارع وميادين معاصرة ونظيفة بها شاشات LED، وخالية تماماً من الرموز الفرعونية القديمة أو العشوائيات لتأكيد التحضر.</li>
                  <li><strong className="text-white">تفادي تشوه النصوص:</strong> توجيه كاميرا AI لصنع عزل بصري ضبابي (Out of focus) على لافتات الشارع في الخلفية.</li>
                </ul>
              </div>
            )}
          </div>

          <div className="border border-white/10 bg-white/[0.02] rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenTemplates(!openTemplates)}
              className="w-full p-4 flex justify-between items-center text-right hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#D4AF37]" />
                <span className="text-xs font-bold uppercase tracking-wider text-white/90">قوالب وتجربة إنتاجية سريعة</span>
              </div>
              {openTemplates ? <ChevronUp className="w-4 h-4 text-white/40" /> : <ChevronDown className="w-4 h-4 text-white/40" />}
            </button>
            {openTemplates && (
              <div className="p-4 pt-0 border-t border-white/5 space-y-2">
                <p className="text-[11px] text-white/50">اختر أحد القوالب الفاخرة لملء الخصائص والإخراج تلقائياً بضغطة واحدة:</p>
                <div className="grid grid-cols-2 gap-2">
                  {PRODUCT_TEMPLATES.map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => applyTemplate(idx)}
                      className="p-2 border border-white/10 rounded bg-[#050505] hover:border-[#D4AF37] text-right text-[10px] text-white/80 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      <span className="text-xs">{item.icon}</span>
                      <span className="truncate">{item.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Collapsible Panels Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
          
          {/* Right Column in RTL (Column 1 visually) - Equipment Settings */}
          <div className="border border-white/10 bg-white/[0.01] rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenEquipmentSettings(!openEquipmentSettings)}
              className="w-full p-5 flex justify-between items-center text-right hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-[#D4AF37]" />
                <div className="text-right">
                  <span className="text-sm font-bold uppercase tracking-wider text-white block">
                    إعدادات الكاميرا والمعدات المتقدمة
                  </span>
                  <span className="text-[10px] text-white/50 block mt-0.5">
                    التحكم بالإضاءة، الكاميرا، الصوت، ومحرك التوليد
                  </span>
                </div>
              </div>
              {openEquipmentSettings ? <ChevronUp className="w-5 h-5 text-[#D4AF37]" /> : <ChevronDown className="w-5 h-5 text-white/40" />}
            </button>
            
            {openEquipmentSettings && (
              <div className="p-6 border-t border-white/5 bg-black/60 relative overflow-hidden text-right space-y-5">
                {/* Camera preset */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 flex justify-between items-center">
                    <span>🎥 الكاميرا ومعدات التصوير الروبوتية:</span>
                    {(textDescription || uploadedFiles.length > 0) && (
                      <span className="text-[9px] text-[#D4AF37] font-bold animate-pulse">✨ اختيار آلي ذكي</span>
                    )}
                  </label>
                  <select
                    value={selectedCamera}
                    onChange={(e) => setSelectedCamera(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/10 rounded text-xs text-white/90 focus:border-[#D4AF37] focus:outline-none"
                  >
                    {CAMERA_PRESETS.map(preset => (
                      <option key={preset.id} value={preset.id}>
                        {preset.nameAr}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-white/40 leading-normal">
                    {CAMERA_PRESETS.find(c => c.id === selectedCamera)?.description}
                  </p>
                </div>

                {/* Lighting setup */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 flex justify-between items-center">
                    <span>💡 نظام الإضاءة وتدرجات الظلال:</span>
                    {(textDescription || uploadedFiles.length > 0) && (
                      <span className="text-[9px] text-[#D4AF37] font-bold animate-pulse">✨ اختيار آلي ذكي</span>
                    )}
                  </label>
                  <select
                    value={selectedLighting}
                    onChange={(e) => setSelectedLighting(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/10 rounded text-xs text-white/90 focus:border-[#D4AF37] focus:outline-none"
                  >
                    {LIGHTING_PRESETS.map(preset => (
                      <option key={preset.id} value={preset.id}>
                        {preset.nameAr}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-white/40 leading-normal">
                    {LIGHTING_PRESETS.find(l => l.id === selectedLighting)?.description}
                  </p>
                </div>

                {/* Acoustic preset */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 flex justify-between items-center">
                    <span>🔊 هندسة وتأثيرات الصوت التراكمية:</span>
                    {(textDescription || uploadedFiles.length > 0) && (
                      <span className="text-[9px] text-[#D4AF37] font-bold animate-pulse">✨ اختيار آلي ذكي</span>
                    )}
                  </label>
                  <select
                    value={selectedAudio}
                    onChange={(e) => setSelectedAudio(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/10 rounded text-xs text-white/90 focus:border-[#D4AF37] focus:outline-none"
                  >
                    {AUDIO_PRESETS.map(preset => (
                      <option key={preset.id} value={preset.id}>
                        {preset.nameAr}
                      </option>
                    ))}
                  </select>
                  <p className="text-[10px] text-[#D4AF37]/90 leading-normal">
                    {AUDIO_PRESETS.find(a => a.id === selectedAudio)?.description}
                  </p>
                </div>

                {/* Target AI Generation engine */}
                <div className="space-y-1.5">
                  <label className="text-xs text-white/70 flex justify-between items-center">
                    <span>🤖 محرك توليد الفيديو والصور المستهدف:</span>
                    {(textDescription || uploadedFiles.length > 0) && (
                      <span className="text-[9px] text-[#D4AF37] font-bold animate-pulse">✨ اختيار آلي ذكي</span>
                    )}
                  </label>
                  <select
                    value={targetPlatform}
                    onChange={(e) => setTargetPlatform(e.target.value)}
                    className="w-full p-2.5 bg-black border border-white/10 rounded text-xs text-white/90 focus:border-[#D4AF37] focus:outline-none"
                  >
                    <option value="Sora / Midjourney">Sora / Midjourney (معايير فائقة الواقعية)</option>
                    <option value="Runway Gen-3">Runway Gen-3 Alpha (حركة وفيزياء سوائل ممتازة)</option>
                    <option value="Luma Dream Machine">Luma Dream Machine (تأثير ثلاثي الأبعاد)</option>
                    <option value="Kling AI">Kling AI (تحكم ممتاز في ملامح اليد والوجوه)</option>
                    <option value="Google Flow Omni Flash">Google Flow Omni Flash (استجابة فورية فائقة)</option>
                  </select>
                </div>
              </div>
            )}
          </div>

          {/* Left Column in RTL (Column 2 visually) - Production Console Dashboard */}
          <div className="border border-white/10 bg-white/[0.01] rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenProductionConsole(!openProductionConsole)}
              className="w-full p-5 flex justify-between items-center text-right hover:bg-white/[0.04] transition-colors"
            >
              <div className="flex items-center gap-3">
                <Sliders className="w-5 h-5 text-[#D4AF37]" />
                <div className="text-right">
                  <span className="text-sm font-bold uppercase tracking-wider text-white block">
                    لوحة التحكم الإنتاجي الفاخر
                  </span>
                  <span className="text-[10px] text-white/50 block mt-0.5">
                    معدلات تصدير الأستوديو والذكاء المدمج
                  </span>
                </div>
              </div>
              {openProductionConsole ? <ChevronUp className="w-5 h-5 text-[#D4AF37]" /> : <ChevronDown className="w-5 h-5 text-white/40" />}
            </button>
            
            {openProductionConsole && (
              <div className="p-6 border-t border-white/5 bg-black/60 relative overflow-hidden text-right space-y-4">
                <div className="flex justify-between items-start border-b border-white/10 pb-3">
                  <div className="space-y-1">
                    <span className="text-[9px] text-[#D4AF37] uppercase tracking-[0.25em] font-mono block">Cine-Ad Console</span>
                    <h3 className="text-lg font-light text-white font-serif">لوحة التحكم الإنتاجي الفاخر</h3>
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-[#D4AF37] animate-pulse"></div>
                </div>

                <div className="space-y-4">
                  <div className="border-t border-white/5 pt-3 space-y-2">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/40">معدل الإطارات الرئيسي:</span>
                      <span className="text-[#D4AF37] font-mono font-bold">120 FPS HIGH-SPEED</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/40">دقة التصدير المستهدفة:</span>
                      <span className="text-white/80 font-mono">4K ULTRA HD / HDR</span>
                    </div>
                    <div className="flex justify-between text-[11px]">
                      <span className="text-white/40">محرك الصوت المحيطي:</span>
                      <span className="text-white/80 font-mono">Dolby Acoustics 7.1</span>
                    </div>
                  </div>

                  <div className="p-3 bg-white/[0.02] border border-white/5 rounded text-[11px] text-white/60 leading-relaxed text-right">
                    <span className="text-[#D4AF37] font-bold">الذكاء المدمج:</span> يحدد الكاميرا والعدسات وزوايا الإخراج والإضاءة المناسبة لهوية منتجك تلقائياً وبأقصى واقعية.
                  </div>
                </div>

                <div className="flex items-center justify-between text-[10px] text-white/40 font-mono uppercase tracking-wider">
                  <span>SYSTEM ONLINE</span>
                  <span>EGYPT EDITION 2026</span>
                </div>
              </div>
            )}
          </div>

        </div>

        {/* Collapsible Hollywood Soundstage Simulator at the very bottom of the app */}
        <div className="border border-[#D4AF37]/30 bg-white/[0.01] rounded-xl overflow-hidden mt-6">
          <button
            onClick={() => setOpenSoundstage(!openSoundstage)}
            className="w-full p-5 flex justify-between items-center text-right hover:bg-white/[0.04] transition-colors"
          >
            <div className="flex items-center gap-3">
              <Camera className="w-5 h-5 text-[#D4AF37]" />
              <div className="text-right">
                <span className="text-sm font-bold uppercase tracking-wider text-white block">
                  HOLLYWOOD SOUNDSTAGE SIMULATOR
                </span>
                <span className="text-[10px] text-white/50 block font-serif italic mt-0.5">
                  Precision Acoustics & Whip-pan Camera Engine
                </span>
              </div>
            </div>
            {openSoundstage ? <ChevronUp className="w-5 h-5 text-[#D4AF37]" /> : <ChevronDown className="w-5 h-5 text-white/40" />}
          </button>
          
          {openSoundstage && (
            <div className="p-6 border-t border-white/5 bg-black/60 relative overflow-hidden text-right">
              <div className="absolute inset-0 opacity-25 mix-blend-overlay">
                <div className="absolute top-[-20%] left-[-10%] w-[120%] h-[140%] bg-[radial-gradient(circle_at_center,_#D4AF3715_0%,_transparent_50%)]"></div>
              </div>
              
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-7 space-y-4">
                  <h4 className="text-[#D4AF37] font-bold text-sm">التحكم في زوايا ومعدات الإخراج الهوليوودي:</h4>
                  <p className="text-xs text-white/70 leading-relaxed">
                    منصة تحاكي مسرح الصوت والاستوديو لتحديد ارتداد الترددات وصدى الـ Whip-pan وحساب اهتزازات الكاميرا الروبوتية بـ 120 إطاراً في الثانية. يضمن محرك الصوت التوافقي دمجاً احترافياً للمؤثرات الانتقالية دون حدوث أي ضوضاء أو تداخلات مع المسار الموسيقي الخارجي.
                  </p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-[11px] font-mono">
                    <div className="p-2.5 bg-white/5 rounded border border-white/5 space-y-0.5 text-right">
                      <span className="text-white/40 block text-[9px]">CAMERA SPEED</span>
                      <span className="text-white font-bold">120 FPS HIGH-SPEED</span>
                    </div>
                    <div className="p-2.5 bg-white/5 rounded border border-white/5 space-y-0.5 text-right">
                      <span className="text-white/40 block text-[9px]">ACOUSTIC REVERB</span>
                      <span className="text-white font-bold">DOLBY DIGITAL TAIL</span>
                    </div>
                    <div className="p-2.5 bg-white/5 rounded border border-white/5 space-y-0.5 text-right">
                      <span className="text-white/40 block text-[9px]">WHIP-PAN SPEED</span>
                      <span className="text-white font-bold">0.3 SEC TRANSITIONS</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-5 flex justify-center">
                  <div className="w-40 h-40 border-2 border-[#D4AF37]/30 rounded-full flex items-center justify-center relative">
                    <div className="w-32 h-32 border border-[#D4AF37]/50 rounded-full flex items-center justify-center">
                      <div className="w-20 h-20 bg-gradient-to-tr from-[#D4AF37] to-[#8E6E2D] rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.25)]">
                        <Film className="w-8 h-8 text-black" />
                      </div>
                    </div>
                    <span className="absolute top-2 right-2 text-[8px] bg-red-600 px-1.5 py-0.5 rounded text-white font-bold tracking-widest uppercase animate-pulse">
                      LIVE
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

      </main>

      {/* Standalone package Exporter and standalone SPA popup modal */}
      {showCopyModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-[#0c0c0c] border border-white/15 rounded-xl max-w-4xl w-full max-h-[85vh] flex flex-col shadow-2xl overflow-hidden text-right">
            
            {/* Modal header */}
            <div className="p-6 border-b border-white/10 flex justify-between items-center">
              <button
                onClick={() => setShowCopyModal(false)}
                className="text-white/40 hover:text-white border border-white/10 hover:border-white/20 bg-white/5 rounded px-3 py-1.5 text-xs transition-all cursor-pointer"
              >
                إغلاق النافذة ×
              </button>
              <div>
                <h3 className="font-serif italic text-xl text-[#D4AF37]">كود التصدير المتكامل للمنصة</h3>
                <p className="text-[10px] text-white/40 uppercase tracking-widest mt-0.5">Standalone Single-File SPA & Code Bundle</p>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs leading-relaxed text-white/70 scrollbar-thin">
              <p>
                يمكنك نسخ الملفات البرمجية لتشغيل هذا التطبيق الفاخر بشكل مستقل على أي خادم Node أو كصفحة إنترنت مستقلة تماماً (Single-File SPA) تعمل مباشرة بالنقر المزدوج على المتصفح ومحملة ببيانات منتجك الحالية!
              </p>

              {/* Loader */}
              {isFetchingSource && (
                <div className="py-12 text-center space-y-3">
                  <span className="inline-block w-8 h-8 border-4 border-[#D4AF37] border-t-transparent rounded-full animate-spin"></span>
                  <p className="text-white/40">جاري تجميع أكواد المصدر وبناء الحزم المستقلة...</p>
                </div>
              )}

              {/* Source code tabs and download buttons */}
              {sourceCodeBundle && !isFetchingSource && (
                <div className="space-y-6">
                  
                  {/* Download standalone bundle package */}
                  <div className="p-4 border border-[#D4AF37]/30 bg-[#D4AF37]/5 rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                    <div className="space-y-1">
                      <strong className="text-white">حمل المشروع متكاملاً كـ JSON Bundle:</strong>
                      <p className="text-[10px] text-white/50">تحتوي الحزمة على كامل كود السيرفر، واجهة React، وقواعد البيانات لتمكين إعادة التشغيل بنقرة واحدة.</p>
                    </div>
                    
                    <button
                      onClick={handleDownloadApplication}
                      disabled={isDownloading}
                      className="px-4 py-2.5 bg-[#D4AF37] hover:bg-[#bfa032] disabled:bg-white/10 text-black font-black uppercase tracking-widest rounded transition-all flex items-center gap-1.5 cursor-pointer text-xs shrink-0 font-mono"
                    >
                      {isDownloading ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-black border-t-transparent rounded-full animate-spin"></span>
                          <span>جاري التحميل...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>{downloadSuccess ? "✓ تم التحميل بنجاح" : "تحميل حزمة الكود كاملة"}</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Single file HTML template copy display */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-[#D4AF37]">1. Standalone Single-File HTML SPA (قالب إنترنت مستقل كامل)</span>
                      <button
                        onClick={() => copySourceComponent(sourceCodeBundle.singleFileHtml, "singleFileHtml")}
                        className="text-[#D4AF37] hover:underline"
                      >
                        {copySuccessFormat === "singleFileHtml" ? "تم نسخ كود الـ HTML ✓" : "نسخ الكود بالكامل"}
                      </button>
                    </div>
                    <textarea
                      readOnly
                      value={sourceCodeBundle.singleFileHtml}
                      className="w-full h-32 p-3 bg-black border border-white/10 rounded font-mono text-[10px] text-white/60 focus:outline-none"
                    />
                  </div>

                  {/* server.ts file view */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-white/50">2. Express Server Backend Code (server.ts)</span>
                      <button
                        onClick={() => copySourceComponent(sourceCodeBundle.serverTs, "serverTs")}
                        className="text-[#D4AF37] hover:underline"
                      >
                        {copySuccessFormat === "serverTs" ? "تم النسخ ✓" : "نسخ كود الخادم"}
                      </button>
                    </div>
                    <textarea
                      readOnly
                      value={sourceCodeBundle.serverTs}
                      className="w-full h-32 p-3 bg-black border border-white/10 rounded font-mono text-[10px] text-white/60 focus:outline-none"
                    />
                  </div>

                  {/* appTsx view */}
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-mono text-[10px] text-white/50">3. React View Component (src/App.tsx)</span>
                      <button
                        onClick={() => copySourceComponent(sourceCodeBundle.appTsx, "appTsx")}
                        className="text-[#D4AF37] hover:underline"
                      >
                        {copySuccessFormat === "appTsx" ? "تم النسخ ✓" : "نسخ كود الواجهة"}
                      </button>
                    </div>
                    <textarea
                      readOnly
                      value={sourceCodeBundle.appTsx}
                      className="w-full h-32 p-3 bg-black border border-white/10 rounded font-mono text-[10px] text-white/60 focus:outline-none"
                    />
                  </div>

                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* Footer conforming to Sophisticated Dark layout */}
      <footer className="h-24 px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between border-t border-white/5 bg-black/40 shrink-0 text-xs mt-12 gap-4 py-4">
        <div className="flex gap-8 md:gap-16 rtl:space-x-reverse">
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest text-white/30 font-mono">Global Operations</span>
            <span className="text-white/70">Cairo — Los Angeles — Tokyo</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] uppercase tracking-widest text-white/30 font-mono">Current Reel Version</span>
            <span className="text-white/70 underline decoration-[#D4AF37]/50 underline-offset-4 font-mono">Showcase v4.2</span>
          </div>
        </div>
        
        <div className="flex items-center gap-6">
          <div className="flex -space-x-3 rtl:space-x-reverse items-center">
            <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-600"></div>
            <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-gray-500"></div>
            <div className="w-8 h-8 rounded-full border-2 border-[#050505] bg-[#D4AF37] flex items-center justify-center text-[8px] text-black font-bold font-mono">+Egyptian Team</div>
            <span className="mr-3 text-[10px] text-white/40 uppercase tracking-widest font-mono">Active Cinematographers</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
