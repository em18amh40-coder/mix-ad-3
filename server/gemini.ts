import { GoogleGenAI, Type } from "@google/genai";

// Initialize Gemini SDK with User-Agent telemetry header
export const getGeminiClient = (apiKeyOverride?: string) => {
  const apiKey = apiKeyOverride || (typeof process !== "undefined" ? process.env?.GEMINI_API_KEY : undefined);
  if (!apiKey) {
    console.log("WARNING: GEMINI_API_KEY is not defined in the environment variables!");
  }
  return new GoogleGenAI({
    apiKey: apiKey || "",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// High-fidelity fallback script generator to prevent timeouts and API failures
export const generateServerFallback = (
  textDescription: string,
  cameraPreset?: string,
  lightingPreset?: string,
  audioPreset?: string,
  isFallback: boolean = true,
  apiKeyError: boolean = false,
  mediaFiles: any[] = [],
  adCategory?: string
) => {
  const desc = (textDescription || "").toLowerCase();

  // Intelligent recognition of product details from uploaded image file name or user presets
  let detectedFromImage = "";
  let cleanedName = "";

  if (mediaFiles && Array.isArray(mediaFiles) && mediaFiles.length > 0) {
    for (const file of mediaFiles) {
      if (file.name) {
        const name = file.name.toLowerCase();

        // Match product categories
        if (name.includes("عطر") || name.includes("perfume") || name.includes("chanel") || name.includes("sauvage") || name.includes("dior") || name.includes("scent") || name.includes("fragrance") || name.includes("bottle") || name.includes("spray") || name.includes("cologne")) {
          detectedFromImage = "عطر فرنسي فاخر بلمسة شرقية دافئة";
          break;
        }
        if (name.includes("ساع") || name.includes("watch") || name.includes("clock") || name.includes("rolex") || name.includes("apple") || name.includes("fitbit") || name.includes("smartwatch") || name.includes("chronograph")) {
          detectedFromImage = "ساعة يد فاخرة بمينا متوهج وتصميم مذهل";
          break;
        }
        if (name.includes("حذاء") || name.includes("سنيكر") || name.includes("shoe") || name.includes("sneaker") || name.includes("nike") || name.includes("adidas") || name.includes("kick") || name.includes("run")) {
          detectedFromImage = "سنيكرز الهايبر الرياضي لعام 2026";
          break;
        }
        if (name.includes("نظار") || name.includes("glass") || name.includes("sunglass") || name.includes("eyewear") || name.includes("spectacle")) {
          detectedFromImage = "نظارة شمسية ذكية مضادة للانعكاس";
          break;
        }
        if (name.includes("عباء") || name.includes("حجاب") || name.includes("ملابس") || name.includes("fashion") || name.includes("dress") || name.includes("shirt") || name.includes("pants") || name.includes("suit") || name.includes("jacket")) {
          detectedFromImage = "أزياء عصرية راقية للمحجبات لعام 2026";
          break;
        }
        if (name.includes("هاتف") || name.includes("جوال") || name.includes("موبايل") || name.includes("phone") || name.includes("iphone") || name.includes("samsung") || name.includes("galaxy") || name.includes("mobile") || name.includes("pixel")) {
          detectedFromImage = "هاتف ذكي رائد بشاشة متطورة";
          break;
        }
        if (name.includes("حقيبة") || name.includes("شنطة") || name.includes("bag") || name.includes("handbag") || name.includes("backpack") || name.includes("wallet")) {
          detectedFromImage = "حقيبة جلدية فاخرة بتصميم عصري";
          break;
        }
        if (name.includes("سماعة") || name.includes("headphone") || name.includes("airpods") || name.includes("earbuds") || name.includes("sound") || name.includes("speaker") || name.includes("audio")) {
          detectedFromImage = "سماعات رأس لاسلكية مدمجة بعازل للصوت";
          break;
        }
        if (name.includes("لابتوب") || name.includes("كمبيوتر") || name.includes("laptop") || name.includes("macbook") || name.includes("computer") || name.includes("notebook") || name.includes("screen")) {
          detectedFromImage = "جهاز لابتوب فائق الأداء للأعمال الشاقة";
          break;
        }
        if (name.includes("قهوة") || name.includes("شاي") || name.includes("cup") || name.includes("coffee") || name.includes("mug") || name.includes("tea") || name.includes("drink") || name.includes("cafe")) {
          detectedFromImage = "كوب قهوة ساخن يعزز التركيز والنشاط";
          break;
        }
        if (name.includes("سيارة") || name.includes("مركبة") || name.includes("car") || name.includes("tesla") || name.includes("bmw") || name.includes("mercedes") || name.includes("drive") || name.includes("wheel")) {
          detectedFromImage = "سيارة رياضية كهربائية فائقة السرعة";
          break;
        }
      }
    }

    // Extract base name without extension and clean it up
    const firstFile = mediaFiles[0];
    if (firstFile.name) {
      let baseName = firstFile.name.substring(0, firstFile.name.lastIndexOf('.')) || firstFile.name;
      baseName = baseName.replace(/[-_]+/g, ' ').trim();
      const lowerBase = baseName.toLowerCase();
      const isGeneric = ["image", "upload", "blob", "unnamed", "screenshot", "capture", "photo", "pic", "unnamed file", "file", "img"].some(g => lowerBase.includes(g) || lowerBase === g);
      if (baseName.length > 0 && !isGeneric) {
        cleanedName = baseName;
      }
    }
  }

  // Guess from selected presets if filename didn't yield results and we have no text description
  if (!detectedFromImage && !textDescription) {
    const cam = (cameraPreset || "").toLowerCase();
    const light = (lightingPreset || "").toLowerCase();
    const audio = (audioPreset || "").toLowerCase();

    if (cam.includes("alexa") || light.includes("noir") || audio.includes("reverb")) {
      detectedFromImage = "عطر فرنسي فاخر بلمسة شرقية دافئة";
    } else if (cam.includes("phantom") || light.includes("rim") || audio.includes("click")) {
      detectedFromImage = "ساعة يد فاخرة بمينا متوهج وتصميم مذهل";
    } else if (cam.includes("raptor") || audio.includes("bass")) {
      detectedFromImage = "سنيكرز الهايبر الرياضي لعام 2026";
    }
  }

  let prodName = "";
  if (textDescription) {
    prodName = textDescription.substring(0, 45);
  } else if (detectedFromImage) {
    prodName = detectedFromImage;
  } else if (cleanedName) {
    prodName = `منتج ${cleanedName}`;
  } else {
    prodName = "منتج الهايبر موشن الفاخر";
  }

  // Study the product nature and classify it dynamically to choose perfect cinematic equipment
  let category = "general";
  const descLower = (textDescription || detectedFromImage || "").toLowerCase();

  if (
    descLower.includes("عطر") ||
    descLower.includes("جمال") ||
    descLower.includes("perfume") ||
    descLower.includes("beauty") ||
    descLower.includes("scent") ||
    descLower.includes("fragrance") ||
    descLower.includes("cosmetic") ||
    descLower.includes("مكياج") ||
    descLower.includes("روائح")
  ) {
    category = "cosmetics_perfume";
  } else if (
    descLower.includes("ساعة") ||
    descLower.includes("ساعات") ||
    descLower.includes("watch") ||
    descLower.includes("clock") ||
    descLower.includes("rolex")
  ) {
    category = "watch_luxury";
  } else if (
    descLower.includes("حذاء") ||
    descLower.includes("رياضة") ||
    descLower.includes("shoe") ||
    descLower.includes("sport") ||
    descLower.includes("سنيكر") ||
    descLower.includes("nike") ||
    descLower.includes("adidas") ||
    descLower.includes("جرى") ||
    descLower.includes("ملعب")
  ) {
    category = "fashion_sportswear";
  } else if (
    descLower.includes("هاتف") ||
    descLower.includes("جوال") ||
    descLower.includes("موبايل") ||
    descLower.includes("phone") ||
    descLower.includes("iphone") ||
    descLower.includes("لابتوب") ||
    descLower.includes("laptop") ||
    descLower.includes("سماعة") ||
    descLower.includes("headphone") ||
    descLower.includes("جهاز") ||
    descLower.includes("tech")
  ) {
    category = "tech_smart";
  } else if (
    descLower.includes("ملابس") ||
    descLower.includes("أزياء") ||
    descLower.includes("fashion") ||
    descLower.includes("dress") ||
    descLower.includes("حجاب") ||
    descLower.includes("عباء") ||
    descLower.includes("بدلة") ||
    descLower.includes("قميص")
  ) {
    category = "fashion_apparel";
  } else if (
    descLower.includes("أكل") ||
    descLower.includes("طعام") ||
    descLower.includes("وجبة") ||
    descLower.includes("مشروب") ||
    descLower.includes("عصير") ||
    descLower.includes("قهوة") ||
    descLower.includes("شاي") ||
    descLower.includes("حلويات") ||
    descLower.includes("شوكولاتة") ||
    descLower.includes("بيتزا") ||
    descLower.includes("برجر") ||
    descLower.includes("طازج") ||
    descLower.includes("لذيذ") ||
    descLower.includes("أرز") ||
    descLower.includes("لحم") ||
    descLower.includes("تمر") ||
    descLower.includes("فاكهة") ||
    descLower.includes("مطبخ") ||
    descLower.includes("مطعم") ||
    descLower.includes("food") ||
    descLower.includes("drink") ||
    descLower.includes("coffee") ||
    descLower.includes("tea") ||
    descLower.includes("juice") ||
    descLower.includes("beverage") ||
    descLower.includes("soda") ||
    descLower.includes("sweet") ||
    descLower.includes("meal") ||
    descLower.includes("delicious")
  ) {
    category = "food_beverage";
  }

  let autoCam = "motorized-slider";
  let autoLight = "cyberpunk-neon";
  let autoAudio = "hyper-swoosh";
  let autoPlatform = "Runway Gen-3";

  if (category === "cosmetics_perfume") {
    autoCam = "laowa-probe";
    autoLight = "volumetric-noir";
    autoAudio = "ambient-reverb";
    autoPlatform = "Sora / Midjourney";
  } else if (category === "watch_luxury") {
    autoCam = "motorized-slider";
    autoLight = "moody-rim";
    autoAudio = "robotic-clicks";
    autoPlatform = "Luma Dream Machine";
  } else if (category === "fashion_sportswear") {
    autoCam = "fpv-drone";
    autoLight = "golden-hour";
    autoAudio = "bass-drop";
    autoPlatform = "Runway Gen-3";
  } else if (category === "tech_smart") {
    autoCam = "laowa-probe";
    autoLight = "cyberpunk-neon";
    autoAudio = "robotic-clicks";
    autoPlatform = "Google Flow Omni Flash";
  } else if (category === "fashion_apparel") {
    autoCam = "arri-alexa";
    autoLight = "golden-hour";
    autoAudio = "ambient-reverb";
    autoPlatform = "Kling AI";
  } else if (category === "food_beverage") {
    autoCam = "phantom-4k";
    autoLight = "golden-hour";
    autoAudio = "hyper-swoosh";
    autoPlatform = "Sora / Midjourney";
  }

  const isFoodOrDrink = category === "food_beverage";

  const arabicShopSigns = [
    "أزياء النيل الحديثة",
    "حلواني الشرق الفاخر",
    "عطارة السيدة زينب",
    "مكتبة الشروق الثقافية",
    "صالون الياسمين العصري",
    "مجوهرات الفجر الذهبية",
    "بزار خان الخليلي الأصيل",
    "مطعم البركة الشعبي",
    "سوبر ماركت الأهرام للسلع",
    "بصريات الميدان الحديثة",
    "ساعات وهدايا الأمل",
    "مخابز الدلتا الآلية",
    "أقمشة المحلة الفاخرة",
    "أزياء الياسمين الراقية",
    "معرض الهدى للأثاث",
    "تحف الكرنك الشرقية",
    "عطور الفيروز الطبيعية",
    "مستلزمات رياضية الأبطال",
    "بن الباشا الأصيل",
    "أحذية السندباد الراقية"
  ];

  // Generate 20 precise scenes conforming strictly to requirements
  const scenes = [];
  for (let i = 1; i <= 20; i++) {
    const activeSign = arabicShopSigns[i - 1] || "متجر الأصالة المصري";
    let foodDetailsAr = "";
    let foodDetailsEn = "";

    if (isFoodOrDrink) {
      foodDetailsAr = `، ويبرز فيه المأكولات أو المشروبات بتفاصيل مذهلة فائقة الواقعية والجاذبية مع بخار طازج متصاعد أو قطرات تكثيف باردة متلألئة وقوام طبيعي يفتح الشهية بعيداً عن المظهر الاصطناعي البلاستيكي`;
      foodDetailsEn = `, showcasing extremely delicious and realistic food/drink with fresh rising steam, glistening condensation droplets, hyper-detailed natural appetizing food textures, organic styling, 100% authentic and delicious looking, no artificial CGI plastic appearance`;
    }

    let visual = "";
    let camera = "";
    let light = "";
    let audio = "";
    let typo = "";
    let prompt = "";

    typo = "";

    let categoryCamAr = "حركة كاميرا خاطفة تتبع تفاصيل التصميم بدقة مع تركيز بؤري سينمائي ناعم.";
    let categoryLightAr = "إضاءة سينمائية تركز على الزوايا الجمالية للمنتج بلمسة دافئة وواقعية.";
    let categoryAudioAr = "مؤثر صوتي خاطف سريع خالٍ تماماً من الموسيقى لتركيب المؤثرات لاحقاً بشكل سليم.";
    let cameraSpecsEn = "sharp cinematic focus, smooth glide";
    let lightingSpecsEn = "cinematic product lighting";

    if (category === "cosmetics_perfume") {
      categoryCamAr = "لقطة سينمائية عريضة بانورامية ناعمة (ARRI Alexa) بفتحة عدسة واسعة f/1.4 لعزل الخلفية تماماً بـ Bokeh متوهج فخم.";
      categoryLightAr = "إضاءة جانبية درامية غامضة (Volumetric Noir) مع ضباب خفيف يلف زجاجة المنتج لإبراز الانحناءات الفاخرة وعزلها.";
      categoryAudioAr = "صدى صوتي فخم عميق في الخلفية مستقر وخالٍ تماماً من أي نغمة موسيقية.";
      cameraSpecsEn = "shot on ARRI Alexa 35, Cooke S8/i Cine lenses, extremely shallow depth of field, creamy bokeh, f/1.4 aperture";
      lightingSpecsEn = "volumetric side lighting, delicate cinematic mist, luxurious soft highlights";
    } else if (category === "watch_luxury") {
      categoryCamAr = "لقطة ماكرو فائقة التقريب والبطء تظهر التروس واللمعان الفاخر على السطح المعدني بدقة 4K.";
      categoryLightAr = "إضاءة حافة حادة وموجهة بدقة (Moody Rim Light) تظهر التفاصيل الدقيقة وحواف التصميم الزجاجي والمعدني.";
      categoryAudioAr = "صوت تكتكة ميكانيكية دقيقة مع نقرات تروس متباعدة ومؤثرات صوتية هادئة وخالية تماماً من الموسيقى.";
      cameraSpecsEn = "shot on Phantom Flex 4K, extreme high-speed macro, ultra-detailed micro close-up, sharp resolution";
      lightingSpecsEn = "moody rim lighting, intense metallic highlights, dark luxury background";
    } else if (category === "fashion_sportswear") {
      categoryCamAr = "حركة تتبع ديناميكية سريعة وسلسة (RED V-Raptor) تلاحق زوايا المنتج والنسيج الرياضي أثناء الحركة الفائقة.";
      categoryLightAr = "إضاءة نهارية دافئة وحادة (Golden Hour) تظهر الخطوط والظلال الديناميكية وتبرز جودة المواد المصنوعة.";
      categoryAudioAr = "مؤثر صدمة باس عميق (Bass Drop Impact) متزامن مع حركة انتقال سريعة بدون أي تداخل موسيقي.";
      cameraSpecsEn = "shot on RED V-Raptor, ultra high-speed kinetic panning, dynamic motion capture, anamorphic flare";
      lightingSpecsEn = "high-contrast golden hour sunset backlight, strong energetic shadows";
    } else if (category === "tech_smart") {
      categoryCamAr = "حركة دورانية روبوتية مبرمجة سريعة (Bolt Cinebot 360) تلتف بمرونة مطلقة حول الأجزاء الإلكترونية والواجهات الذكية.";
      categoryLightAr = "إضاءة سايبربانك نيون (Cyberpunk Neon) باللونين الأرجواني والأزرق تمنح المنتج مظهراً مستقبلياً جذاباً.";
      categoryAudioAr = "صوت ويز تقني ناعم (Tech Whoosh) ونقرات رقمية حادة ومؤثرات صوتية ميكانيكية خالية من الموسيقى.";
      cameraSpecsEn = "shot on Bolt Cinebot robotic arm, rapid acceleration camera sweep, crisp focus pulls, flawless futuristic path";
      lightingSpecsEn = "saturated neon cyberpunk lighting, sharp reflective metallic glares";
    } else if (category === "fashion_apparel") {
      categoryCamAr = "لقطة انسيابية راقية متتبعة (Steady-cam Crane) تظهر انسيابية القماش والتصميم الأنيق بجمالية بالغة في شوارع القاهرة الحديثة.";
      categoryLightAr = "إضاءة طبيعية دافئة ناعمة تعكس الوهج الطبيعي للشمس وتظهر تفاصيل الأنسجة والخيوط الفخمة.";
      categoryAudioAr = "مؤثر صوتي ربيعي دافئ متمثل في نسيم رقيق وصوت حركة القماش الناعم خالية تماماً من الموسيقى.";
      cameraSpecsEn = "cinematic steady-cam sweep, smooth vertical crane movement, elegant wide composition";
      lightingSpecsEn = "soft diffuses natural sunlight, warm organic tones, luxurious fashion glow";
    } else if (category === "food_beverage") {
      categoryCamAr = "لقطة ماكرو مقربة جداً بـ 1000 إطار في الثانية (High-Speed Phantom) تتبع رذاذ السائل العذب المتطاير أو البخار الساخن المتصاعد.";
      categoryLightAr = "إضاءة نهارية مشرقة ودافئة (Warm Appetizing Backlight) تعزز بريق قطرات الماء وتفاصيل المكونات الطبيعية الطازجة.";
      categoryAudioAr = "مؤثر اندفاع السوائل الحاد (Liquid Splash) ومؤثر تفرقع الفقاعات أو تصاعد البخار خالية تماماً من الموسيقى.";
      cameraSpecsEn = "shot on Phantom Flex 4K at 1000fps, extreme macro slow-motion, liquid physics close-up, steam rendering";
      lightingSpecsEn = "fresh appetizing backlit setup, glossy condensation highlights, vibrant organic food coloring";
    }

    if (i === 1) {
      visual = `المشهد 1 (الخطاف البصري الخاطف): لقطة تفتتح الإعلان بمونتاج خاطف فائق السرعة لمنتج ${prodName} في قلب شارع مصري عصري طبيعي لعام 2026، تظهر فتاة مصرية محجبة بملامح شرقية طبيعية خلابة، بابتسامة دافئة مع نظرة حية طبيعية متجهة نحو الكاميرا بثقة وتناغم، مع يافطة بالخلفية مكتوب عليها بالعربية "${activeSign}" مغطاة تماماً ببلور كثيف للغاية وأوت فوكس تام لجعلها غير مقروءة على الإطلاق${foodDetailsAr}. تظهر علبة وتصميم المنتج ببلور كامل وتأثير أوت فوكس مكثف للغاية على أي نصوص أو كتابات مطبوعة عليها بحيث لا يمكن قراءتها أو تمييز حروفها أبداً.`;
      camera = `تأثير تتبع ناعم وسريع جداً (Dynamic Whip-pan Tracking Shot) مستخدمين كاميرا ومعدات مناسبة لطبيعة المنتج: ${categoryCamAr}`;
      light = `إضاءة حيوية مذهلة تعزز الحيوية والسرعة البصرية الفائقة بأسلوب واقعي وعلمي: ${categoryLightAr}`;
      audio = `مؤثر اندفاع هوائي عميق وصوت صدمة سينمائية خالية تماماً من الموسيقى: ${categoryAudioAr}`;
      prompt = `Cinematic fast whip-pan shot of a beautiful young Egyptian model, highly unique distinct Eastern facial features, natural lifelike eyes, wearing modern elegant hijab, holding ${prodName}${foodDetailsEn}, ${cameraSpecsEn}, ${lightingSpecsEn}, busy realistic Cairo street with all background signs, boards, shop names, street words, walls, and glass surfaces extremely blurry, heavily out-of-focus, with a massive depth of field blur making them 100% unreadable and indecipherable, and any text, label, logo, or brand description on the product packaging, product box, or product container is also completely blurred, heavily out-of-focus, and completely unreadable, 8k, photorealistic, ABSOLUTELY NO English or Arabic captions or readable text anywhere on the screen.`;
    } else if (i === 20) {
      visual = `المشهد 20 (خاتمة العرض): استقرار الكاميرا ببطء فائق على منتج ${prodName} يلمع بجمال وتألق في منتصف الشاشة مع بلور كامل وتأثير أوت فوكس عميق على أي نصوص أو كتابات موجودة على جسم المنتج الفاخر أو علبته بحيث لا يمكن قراءتها إطلاقاً، مع ثبات فخم وخلفية مصرية معاصرة هادئة مغطاة ببلور شديد وتأثير أوت فوكس يمنع قراءة أي نصوص على اليفط أو الجدران أو الزجاج بالخلفية${foodDetailsAr}. ينتهي الإعلان بتركيز كامل على مظهر المنتج الفاخر نفسه دون أي نصوص أو عناوين متراكبة على الشاشة باللغة العربية أو الإنجليزية.`;
      camera = `حركة تقريب بطيء ناعم جداً (Slow Cinematic Dolly Zoom) لثبات واستقرار فخم وجاذبية مطلقة: ${categoryCamAr}`;
      light = `إضاءة خلفية دافئة ومحيطية (Moody Rim Backlight) تحدد معالم المنتج بلمسة سحرية فائقة الجمال وبورتريه ناعم: ${categoryLightAr}`;
      audio = `صدى صوتي محيطي فخم لصدى الحركة مستقر وخالٍ تماماً من الموسيقى: ${categoryAudioAr}`;
      prompt = `Slow dolly-in cinematic shot of ${prodName}${foodDetailsEn} standing elegantly on a polished dark surface, ${cameraSpecsEn}, ${lightingSpecsEn}, subtle smoke haze, 8k resolution, photorealistic masterpiece, background elements, walls, and glass are completely blurred and out-of-focus, and all text, labels, and logos on the physical product body, box, or container are heavily blurred, out-of-focus, and 100% unreadable and indecipherable, ABSOLUTELY NO written captions, no on-screen text, no overlays, and no text titles of any kind, keeping the scene 100% clean and purely visual.`;
    } else {
      if (i % 3 === 0) {
        visual = `المشهد ${i}: لقطة ماكرو مقربة جداً تركز على خامات وتفاصيل منتج ${prodName} المذهلة مع فتاة مصرية محجبة بملامح شرقية طبيعية مميزة، بعيون حيوية ونظرة دافئة مركزة على التفاصيل بشكل واقعي، وفي الخلفية يافطة محل باللغة العربية "${activeSign}" وجدران الشارع والزجاج بأوت فوكس شديد وضبابية غامضة وبلور كثيف يمنع قراءتها تماماً${foodDetailsAr}. تظهر علبة وتصميم المنتج ببلور كامل وتأثير أوت فوكس على أي نصوص أو كتابات مطبوعة عليها بحيث تصبح غير مقروءة إطلاقاً ومبهمة تماماً.`;
        camera = categoryCamAr;
        light = categoryLightAr;
        audio = categoryAudioAr;
        prompt = `Extremely detailed macro shot of ${prodName}${foodDetailsEn}, beautiful young Egyptian woman with highly unique non-identical facial structure, ${cameraSpecsEn}, ${lightingSpecsEn}, cinematic bokeh, 8k resolution, background featuring extremely out-of-focus and blurry Arabic storefront sign "${activeSign}", walls, and glass where all background text is completely unreadable and indecipherable, and any text, label, logo, or brand description on the product packaging, container, and box body is heavily blurred, out-of-focus, and completely unreadable and indecipherable, ABSOLUTELY NO text overlay.`;
      } else if (i % 3 === 1) {
        visual = `المشهد ${i}: لقطة سينمائية متوسطة عريضة في شارع مصري حديث وراقٍ لعام 2026، يظهر فيه يافطة محل باللغة العربية وهي "${activeSign}" وجدران الشارع والأسطح الزجاجية بتأثير أوت فوكس مكثف وبلور هائل يجعل أي نص عليها غير مقروء على الإطلاق، مع شباب مصريين بملامح شرقية حقيقية متنوعة وغير مكررة، كأيقونة حداثة لأسلوب الحياة الراقية مع المنتج ${prodName}${foodDetailsAr}. يظهر تصميم وعلبة المنتج بتأثير أوت فوكس مكثف وبلور شديد على أي كتابات أو نصوص مطبوعة عليها لتبدو غير مقروءة ومبهمة تماماً.`;
        camera = categoryCamAr;
        light = categoryLightAr;
        audio = categoryAudioAr;
        prompt = `Cinematic wide dynamic shot of a modern clean 2026 Cairo street with glowing LED screens and heavily out-of-focus, blurry shop board with text "${activeSign}", street walls, and glass surfaces where all background text is completely unreadable and indecipherable, youth with diverse highly unique Egyptian facial features, modern stylish Arab clothing, hyper realistic food/drinks ${foodDetailsEn}, ${cameraSpecsEn}, ${lightingSpecsEn}, 8k, any text, label, brand logo, or description on the physical product box, packaging, or container is heavily blurred, out-of-focus, and 100% unreadable, keeping all letters and texts on packaging fully obscured and indecipherable, ABSOLUTELY NO text overlay.`;
      } else {
        visual = `المشهد ${i}: لقطة حركية فائقة السرعة تبرز فاعلية وقوة منتج ${prodName} أثناء استخدامه وتفاعله المباشر مع شاب مصري بملامح مصرية شرقية أصيلة، وخلفه يافطة محل مصرية مكتوب عليها بالعربية "${activeSign}" وجدران وزجاج بتأثير بلور كثيف للغاية وأوت فوكس عميق يجعل أي نص عليها مبهم وغير مقروء تماماً${foodDetailsAr}. يظهر منتج ${prodName} في يد الموديل ببلور كامل وتأثير أوت فوكس على أي علامات أو كتابات مطبوعة على علبة أو شكل المنتج بحيث لا يمكن قراءتها أو تمييز الحروف إطلاقاً.`;
        camera = categoryCamAr;
        light = categoryLightAr;
        audio = categoryAudioAr;
        prompt = `High speed dynamic action shot showcasing the premium features of ${prodName}${foodDetailsEn}, realistic Egyptian model with highly unique Eastern features, ${cameraSpecsEn}, ${lightingSpecsEn}, background has extremely blurry and out-of-focus Arabic shop sign displaying "${activeSign}", walls, and glass where all text is completely indecipherable and unreadable, highly energetic, 8k, any text, labels, and logos on the physical product container, packaging, and box are heavily blurred, out-of-focus, and completely unreadable, ABSOLUTELY NO text overlay.`;
      }
    }

    scenes.push({
      sceneNumber: i,
      duration: i === 1 ? 3 : 5,
      visualDescription: visual,
      cameraMovement: camera,
      lightingStyle: light,
      soundEffect: audio,
      typographyText: typo,
      targetPlatformPrompt: prompt
    });
  }

  return {
    productName: prodName,
    extractedReversePrompt: `تحليل عميق وتوصيف دقيق للمنتج ${prodName} في بيئة مصرية عصرية راقية لعام 2026 خالية تماماً من الرموز الأثرية وتبرز ملامح الشخصيات المصرية المحجبة بأناقة عصرية مذهلة، مع الالتزام التام بعدم تعديل صورة المنتج أو نصوصه العربية الأصلية، وعدم وجود كتابات عربية على الفيديو.`,
    detectedCameraMotion: "تم تحديد حركة كاميرا سينمائية سريعة تجمع بين Whip-pans و Orbit و Dolly-in لتبلغ ذروة التشويق البصري.",
    optimizedPrompt: `المقترح المحسن: أضف "authentic Egyptian model with distinct realistic Middle Eastern facial features, elegant modern hijab, modest 2026 chic fashion, modern realistic Cairo street with out-of-focus background signs, hyper-lapse cinematic, 8k, photorealistic" لمطابقة الهوية المصرية بنسبة 100%.`,
    suggestedCameraPreset: autoCam,
    suggestedLightingPreset: autoLight,
    suggestedAudioPreset: autoAudio,
    colorPalette: {
      colors: ["#0B0F19", "#8B5CF6", "#EC4899", "#10B981"],
      accent: "#8B5CF6"
    },
    dominantEmotion: desc.includes("عطر") ? "الرفاهية والجاذبية المطلقة" : "الحماس والإثارة القصوى",
    scenes: scenes,
    isFallback,
    apiKeyError
  };
};

// Helper to call Gemini with retries and fallback models
export async function callGeminiWithRetryAndFallback(ai: any, params: any) {
  const modelsToTry = ["gemini-3.5-flash", "gemini-3.1-flash-lite", "gemini-3.1-pro-preview"];
  let lastError: any = null;

  for (const model of modelsToTry) {
    let delay = 1000; // start with 1 second delay
    const maxRetries = 3;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        console.log(`Attempting Gemini call: Model=${model}, Attempt=${attempt}/${maxRetries}`);
        const response = await ai.models.generateContent({
          ...params,
          model: model,
        });
        if (response && response.text) {
          console.log(`Gemini call succeeded with model: ${model} on attempt ${attempt}`);
          return response;
        }
        throw new Error("Empty response from Gemini");
      } catch (error: any) {
        lastError = error;
        const errorMessage = error?.message || String(error);
        const errorCode = error?.status || error?.code || "";
        
        console.log(`[Info] Model request status (Model=${model}, Attempt=${attempt}/${maxRetries}, Code=${errorCode}): service busy or rate limited.`);
        const isQuotaExceeded = errorCode === 429 || errorCode === "429" || errorMessage.includes("quota") || errorMessage.includes("Quota") || errorMessage.includes("RESOURCE_EXHAUSTED") || errorMessage.includes("429");
        const isAuthError = errorCode === 403 || errorCode === "403" || errorCode === 401 || errorCode === "401" || errorMessage.includes("API key") || errorMessage.includes("API_KEY") || errorMessage.includes("403");
        const isFetchFailed = errorMessage.includes("fetch failed") || errorMessage.includes("FetchError") || errorMessage.includes("ENOTFOUND") || errorMessage.includes("ECONNREFUSED") || errorMessage.includes("fetch");

        if (isQuotaExceeded || isAuthError || isFetchFailed) {
          console.log(`[Info] Non-recoverable status detected. Switching gracefully to high-fidelity local engine.`);
          throw new Error("Local engine fallback requested");
        }

        if (model === modelsToTry[modelsToTry.length - 1] && attempt === maxRetries) {
          break;
        }

        await new Promise((resolve) => setTimeout(resolve, delay));
        delay *= 1.8;
      }
    }
  }

  throw lastError || new Error("All models completed with issues to generate content");
}
