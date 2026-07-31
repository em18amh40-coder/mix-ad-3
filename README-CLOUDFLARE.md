# دليل رفع وتشعيل مشروع أستوديو الهايبر موشن السينمائي 2026 على Cloudflare Pages

هذا المستند يشرح بالخطوات التفصيلية كيفية نشر وتفعيل تطبيق **أستوديو الهايبر موشن السينمائي 2026 (Hyper Luxe Cinema 2026)** على بيئة **Cloudflare Pages** باحترافية وكفاءة عالية.

---

## 🛠️ 1. المكونات والمتطلبات الأساسية

1. **حساب Cloudflare** مجاني أو مدفوع.
2. **مفتاح Gemini API** (GEMINI_API_KEY) من منصة Google AI Studio.
3. بيئة عمل **Node.js 18+** و **npm** (في حال البناء المحلي).

---

## 🚀 2. خطوات النشر السريع (Cloudflare Pages Dashboard)

### الخطوة الأولى: إنشاء مشروع جديد
1. ادخل إلى لوحة تحكم [Cloudflare Dashboard](https://dash.cloudflare.com).
2. اختر من القائمة الجانبية **Workers & Pages**.
3. انقر على **Create application** ثم اختر لسان التبويب **Pages**.
4. اضغط على **Connect to Git** وقم بربط مستودع GitHub الخاص بأستوديو الهايبر موشن.

---

### الخطوة الثانية: إعدادات البناء (Build Configuration)

أثناء إعداد المشروع على Cloudflare Pages، قم بضبط الإعدادات التالية:

* **Project Name**: `hyper-motion-platform-2026`
* **Framework Preset**: `Vite`
* **Build Command**: `npm run build`
* **Build Output Directory**: `dist`
* **Root Directory**: `/` (أو اتركه فارغاً)

---

### الخطوة الثالثة: إضافة مفتاح السر (GEMINI_API_KEY)

> **ملاحظة أمنية هامة جداً**: المفتاح لا يظهر مطلقاً للمتصفح أو كود العميل (Client-side)، ويتم استدعاؤه بشكل آمن تماماً عبر خوادم Edge الخاصة بـ Cloudflare Pages Functions.

1. في صفحة الإعدادات قبل النشر (أو بعد النشر من قسم **Settings** > **Environment variables**):
2. أضف متغير بيئة جديد باسم:
   * **Variable Name**: `GEMINI_API_KEY`
   * **Value**: *(ضع مفتاح Gemini الخاص بك هنا)*
3. اضغط **Save and Deploy**.

---

## 💻 3. النشر عبر السطر البرمجي (Wrangler CLI)

إذا كنت تفضل النشر مباشرة عبر السطر البرمجي باستخدام `wrangler`:

```bash
# 1. تثبيت الحزم والبناء
npm install
npm run build

# 2. النشر المباشر على Cloudflare Pages
npx wrangler pages deploy dist --project-name=hyper-motion-platform-2026

# 3. إضافة المفتاح السري عبر السطر البرمجي
npx wrangler pages secret put GEMINI_API_KEY --project-name=hyper-motion-platform-2026
```

---

## 🌐 4. مسارات API المتاحة في المشروع (API Endpoints)

تطبيقك يعمل بنظام **Full-Stack SPA** يجمع بين الواجهة الأمامية وخوادم edge التابعة لـ Cloudflare عبر المسارات التالية:

| المسار (Endpoint) | النوع (Method) | الوصف |
| :--- | :--- | :--- |
| `/api/analyze` | `POST` | تحليل الصور والمنتجات عبر Gemini وتوليد المشاهد والبرومبتات الـ 20 باللغة العربية والإنجليزية. |
| `/api/source-code` | `POST` | التوليد الفوري لكود التطبيق الكامل كملف منفرد جاهز للنسخ واستخدامه فورياً. |
| `/api/download-platform-zip` | `GET` | تحميل سورس كود المنصة كاملاً كملف مضغوط ZIP محمي وآمن 100%. |

---

## 🛡️ 5. الميزات والحمايات المدمجة تلقائياً

* **Local Fallback Engine**: في حال غياب المفتاح أو تجاوز حدود الاستخدام (Rate Limit 429)، يعمل المحرك المحلي فوراً بدون توقف الواجهة.
* **Auto Retries & Multi-Model Switching**: تجربة النماذج المتاحة بترتيب تلقائي (`gemini-3.5-flash` ثم `gemini-3.1-flash-lite` ثم `gemini-3.1-pro-preview`).
* **Safe Memory ZIP**: توليد الأرشيف المضغوط كاملاً داخل الذاكرة من خلال `JSZip` متوافق 100% مع بيئة Cloudflare Edge.
* **Smart Media Validation**: فحص وحماية حجم الصور وعدد الملفات المرفوعة لتفادي استهلاك الذاكرة.

---

## 🧪 6. الاختبار والتحقق المحلي (Local Testing)

لاختبار المشروع محلياً قبل النشر:

```bash
# تشغيل السيرفر المحلي
npm run dev

# فحص كود TypeScript والأخطاء
npm run lint

# اختبار عملية التجميع والتأكد من نجاحها
npm run build
```

---

تهانينا! مشروعك الآن جاهز للعمل اليومي المستقر على الرابط الخاص بك:
`https://hyper-motion-platform-2026.pages.dev`
