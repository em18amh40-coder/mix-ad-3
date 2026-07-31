import { ProductTemplate } from "./types";

export interface PresetItem {
  id: string;
  nameAr: string;
  nameEn: string;
  description: string;
  specs: string;
}

export const CAMERA_PRESETS: PresetItem[] = [
  {
    id: "laowa-probe",
    nameAr: "عدسة الماكرو المعلقة (Laowa Periprobe Macro)",
    nameEn: "Laowa Probe 24mm 2:1 Macro Lens",
    description: "عدسة مجهرية أنبوبية تخترق مجسمات المنتجات وتمر داخل قطرات السوائل وتفاصيل العطور والساعات والأجهزة بدقة إخراجية تبهر العين.",
    specs: "2x magnification, LED ring tip, 360 rotation, Extreme macro depth"
  },
  {
    id: "phantom-4k",
    nameAr: "فانتوم فليكس 4K (Phantom Flex)",
    nameEn: "Phantom Flex 4K Ultra slow-mo",
    description: "تتميز بالتصوير الفائق البطء بـ 1000 إطار في الثانية للهايبر موشن لالتقاط جزيئات السوائل أو رذاذ المشروبات وانفجار النكهات.",
    specs: "1000fps @ 4K, Liquid splash physics, Extreme slow-mo detail"
  },
  {
    id: "fpv-drone",
    nameAr: "كاميرا الدرون السريعة (FPV Racing Drone)",
    nameEn: "Cinematic FPV Racing Drone",
    description: "طائرة درون خاطفة فائقة المناورة للقطات الانقضاضية الثلاثية الأبعاد والدوران الحلزوني حول المنتجات والسيارات والأزياء.",
    specs: "Acro 3D orbits, High-speed dive cuts, 4K Cinema DNG"
  },
  {
    id: "motorized-slider",
    nameAr: "حامل السلايدر الميكانيكي (Linear Motorized Slider)",
    nameEn: "Precision Linear Motorized Slider",
    description: "حركة خطية انسيابية هادئة جداً تتنقل برزانة وفخامة بين تفاصيل المنتج وتبرز انعكاسات الإضاءة على الأسطح الزجاجية والمعدنية.",
    specs: "Ultra-smooth motion, Sub-millimeter repeatable glide, Pure elegance"
  },
  {
    id: "arri-alexa",
    nameAr: "أري أليكسا 35 (ARRI Alexa 35)",
    nameEn: "ARRI Alexa 35 Hollywood standard",
    description: "الكاميرا المعيارية في هوليود بأفضل مدى ديناميكي للألوان (Dynamic Range) وتدرجات الإضاءة الفاخرة للمنتجات والأزياء والجمال.",
    specs: "17 stops dynamic range, REVEAL Color Science, Hollywood look"
  },
  {
    id: "red-v-raptor",
    nameAr: "ريد في-رابتور (RED V-Raptor 8K)",
    nameEn: "RED V-Raptor 8K Cinematic Speed",
    description: "تصوير بدقة 8K فائقة مع استجابة بصرية مذهلة وحركة سريعة تناسب الإعلانات الرياضية ومنتجات الطاقة والسرعة.",
    specs: "8K @ 120fps, High dynamic response, compact format"
  },
  {
    id: "cooke-anamorphic",
    nameAr: "عدسات كوك السينمائية (Cooke Lenses)",
    nameEn: "Cooke Anamorphic /i Technology",
    description: "تمنح تأثيراً ناعماً للخلفية مع انحراف ضوئي جذاب (Flare) وعمق سينمائي يبهر العين مع تباين فخم.",
    specs: "Anamorphic bokeh, Oval light distribution, Warm skin tones"
  },
  {
    id: "bolt-cinebot",
    nameAr: "ذراع الروبوت بولت (Bolt High-Speed)",
    nameEn: "Bolt Cinebot Robotics",
    description: "ذراع آلي فائق السرعة لتصوير حركات كاميرا مبرمجة تتزامن مع حركة المنتجات السريعة بدقة ميكرومترية.",
    specs: "Precision path tracking, Motion control sync, 4m/s movement"
  }
];

export const LIGHTING_PRESETS: PresetItem[] = [
  {
    id: "cyberpunk-neon",
    nameAr: "نيون سايبربانك المتوهج (Neon Cyberpunk)",
    nameEn: "Vibrant Cyberpunk Duotone",
    description: "أضواء متداخلة من الأرجواني المتوهج والأزرق السماوي مع تباين حاد وظلال عميقة تمنح المنتج لمسة مستقبلية.",
    specs: "Saturated purples/blues, high contrast, specular glows"
  },
  {
    id: "volumetric-noir",
    nameAr: "سينمائي غامض (Volumetric Moody Noir)",
    nameEn: "Volumetric Cinematic Shadows",
    description: "إضاءة جانبية قوية تخترق الضباب أو الدخان مع ظلال طويلة تبرز خطوط وتفاصيل المنتج وتوحي بالفخامة والغموض.",
    specs: "Rim lighting, volumetric haze, stark silhouette play"
  },
  {
    id: "golden-hour",
    nameAr: "الساعة الذهبية الدافئة (Golden Hour)",
    nameEn: "Warm Sun-Kissed Golden Hour",
    description: "إضاءة شمس دافئة بزاوية مائلة تحاكي الغروب مع انعكاسات برتقالية ناعمة تضفي جمالاً طبيعياً وراحة نفسية.",
    specs: "Soft orange & amber hues, long golden reflection, organic feel"
  },
  {
    id: "high-key-commercial",
    nameAr: "إضاءة إعلانية ساطعة (High-Key Commercial)",
    nameEn: "Studio High-Key Clean Lighting",
    description: "إضاءة ستوديو ناصعة وموزعة بالتساوي مع خلفية بيضاء مضيئة تبرز ألوان وتفاصيل المنتج بوضوح تجاري فائق.",
    specs: "Shadowless clean studio backdrop, high-end glossy product look"
  },
  {
    id: "moody-rim",
    nameAr: "هالة الإضاءة الحافة (Rim Light Aura)",
    nameEn: "Backlit Specular Rim Light",
    description: "إضاءة خلفية مركزة ترسم خطوطًا لامعة حول حواف المنتج مع بقاء الواجهة معتمة نسبيًا لإثارة الفضول القصوى.",
    specs: "Accent outline glow, dark product body, mystery reveal"
  }
];

export const AUDIO_PRESETS: PresetItem[] = [
  {
    id: "hyper-swoosh",
    nameAr: "هايبر سووش ومؤثرات حركية (Speed Swooshes)",
    nameEn: "Hollywood Hyper swooshes & Sweeps",
    description: "أصوات حركة سريعة وانتقالات خاطفة تعزز إحساس الحركة الفائقة والقفزات المفاجئة بين الكاميرات.",
    specs: "Airy sweeps, Doppler speed sound, dynamic panning"
  },
  {
    id: "bass-drop",
    nameAr: "نبضات وموجات باس ديب (Cinematic Bass Drops)",
    nameEn: "Cinematic Bass Drop & Impacts",
    description: "مؤثرات صوتية ذات ترددات منخفضة تترك انطباع الهيبة والقوة عند الانتقال إلى لقطة المنتج الكبرى.",
    specs: "Sub-bass rumble, dramatic peak impact, room shaker"
  },
  {
    id: "robotic-clicks",
    nameAr: "نقرات ومحركات ميكانيكية (Sci-Fi Robotics)",
    nameEn: "Sci-Fi Mechanical clicks & whirs",
    description: "أصوات نقرات تكنولوجية دقيقة ومحركات سريعة تلائم الإعلانات التقنية والسيارات والساعات الفاخرة.",
    specs: "Piston movements, metallic high-frequency clicks, gear turnings"
  },
  {
    id: "ambient-reverb",
    nameAr: "أصوات محيطية واسعة (Cosmic Ambient Drone)",
    nameEn: "Spacious Ambient Reverb & Pads",
    description: "أصوات خلفية مهيبة تعطي إحساساً بالعمق اللامتناهي والرهبة الكونية تترك المشاهد متشوقاً لمعرفة المزيد.",
    specs: "Infinite trailing echo, warm cosmic synthesizer pads, calm space"
  }
];

export const PRODUCT_TEMPLATES: ProductTemplate[] = [
  {
    name: "ساعة الكرونوغراف الذكية 2026",
    icon: "⏱️",
    description: "ساعة ذكية فاخرة يرتديها شاب مصري وسيم بملامح شرقية عربية أصيلة، جالس في مقهى عصري راقٍ في قلب القاهرة الحديثة عام 2026، مع خلفية حيوية من الشوارع المضاءة بشاشات LED متطورة، ودون أي نقوش فرعونية أو تاريخية قديمة.",
    camera: "phantom-4k",
    lighting: "cyberpunk-neon",
    audio: "robotic-clicks",
    platform: "Sora / Midjourney"
  },
  {
    name: "مشروب الطاقة سيبر-مصر 2026",
    icon: "⚡",
    description: "علبة مشروب طاقة رياضية عصرية تتوسط لقطة في ميدان مصري حديث ومزدحم بالمارة ذوي الملامح المصرية والوجوه العربية المبتسمة والنشيطة لعام 2026، مع خلفيات الإعلانات الضوئية المعاصرة وتصوير روبوتي خاطف، وخلو تام من البرديات أو الأهرامات والرموز الفرعونية.",
    camera: "bolt-cinebot",
    lighting: "cyberpunk-neon",
    audio: "hyper-swoosh",
    platform: "Runway Gen-3"
  },
  {
    name: "حذاء الهايبر الرياضي لعام 2026",
    icon: "👟",
    description: "حذاء ركض فائق التطور يرتديه عداء مصري رياضي ذو ملامح عربية سمراء جذابة وهو ينطلق على ممشى أو جسر مصري حديث في عام 2026 وقت الغروب، مع إضاءة برتقالية دافئة مذهلة وأبراج حديثة في الخلفية، دون وجود أي لمسات فرعونية على الإطلاق.",
    camera: "red-v-raptor",
    lighting: "golden-hour",
    audio: "bass-drop",
    platform: "Seedance 2.0"
  },
  {
    name: "عطر العود العصري الفاخر",
    icon: "🧪",
    description: "زجاجة عطر زجاجية داكنة ذات تصميم هندسي فخم تبرز جمال العود الشرقي في متجر راقٍ ومستقبلي بمدينة القاهرة الجديدة لعام 2026، تظهر فتاة مصرية أنيقة محجبة بحجاب عصري راقٍ وملابس محتشمة غاية في الشياكة والجمال وهي ترش العطر بتناغم بصري فائق، مع إضاءة سينمائية وخلفية حديثة كلياً دون أي رموز فرعونية.",
    camera: "arri-alexa",
    lighting: "volumetric-noir",
    audio: "ambient-reverb",
    platform: "Google Flow Omni Flash"
  }
];
