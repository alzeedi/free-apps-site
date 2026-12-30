// كتالوج منتجات ZO الـ45 — حالات وروابط صادقة متحقق منها 2026-12-30.
// قاعدة البيانات (OurApp) تتجاوز هذه البيانات عند توفر صف منشور بنفس slug.
export type ZoStatus = "available" | "beta" | "development" | "soon";
export interface ZoLink { url: string; labelAr: string; labelEn: string; kind: string }
export interface ZoProduct { slug: string; contentType: "APP" | "GAME"; nameAr: string; nameEn: string;
  taglineAr: string; taglineEn: string; descriptionAr: string; descriptionEn: string;
  features: { ar: string[]; en: string[] }; iconUrl: string; version: string | null;
  status: ZoStatus; downloadLinks: ZoLink[]; sortOrder: number; isNew: boolean }
export const ZO_PRODUCTS: ZoProduct[] = [
 {
  "slug": "freezo-offers",
  "contentType": "APP",
  "nameAr": "Freezo Offers — فريزو",
  "nameEn": "Freezo Offers",
  "taglineAr": "عروض التطبيقات والألعاب المدفوعة التي صارت مجانية مؤقتًا مع عدّادات حية وتنبيه قبل الانتهاء.",
  "taglineEn": "Temporarily free paid apps and games with live countdowns and expiry alerts.",
  "descriptionAr": "عروض التطبيقات والألعاب المدفوعة التي صارت مجانية مؤقتًا مع عدّادات حية وتنبيه قبل الانتهاء.",
  "descriptionEn": "Temporarily free paid apps and games with live countdowns and expiry alerts.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "3.0",
  "status": "beta",
  "downloadLinks": [
   {
    "url": "https://offers.goldenzo.com/ar",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 1,
  "isNew": true
 },
 {
  "slug": "vpnzo",
  "contentType": "APP",
  "nameAr": "VPNZo",
  "nameEn": "VPNZo",
  "taglineAr": "افتح المواقع والألعاب والتطبيقات المحجوبة في بلدك بضغطة واحدة.",
  "taglineEn": "Open blocked sites, games and apps in your country with one tap.",
  "descriptionAr": "افتح المواقع والألعاب والتطبيقات المحجوبة في بلدك بضغطة واحدة.",
  "descriptionEn": "Open blocked sites, games and apps in your country with one tap.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "4.1",
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://freezo.goldenzo.com/vpnzo-4.1.apk",
    "labelAr": "حمّل APK — إصدار 4.1",
    "labelEn": "Download APK v4.1",
    "kind": "apk"
   }
  ],
  "sortOrder": 2,
  "isNew": true
 },
 {
  "slug": "zo-store",
  "contentType": "APP",
  "nameAr": "Zo Store — متجر زو",
  "nameEn": "Zo Store",
  "taglineAr": "كل تطبيقاتنا وألعابنا في متجر واحد مع بحث وتحديثات.",
  "taglineEn": "All our apps and games in one store with search and updates.",
  "descriptionAr": "كل تطبيقاتنا وألعابنا في متجر واحد مع بحث وتحديثات.",
  "descriptionEn": "All our apps and games in one store with search and updates.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "2.1",
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://freezo.goldenzo.com/zstore-2.1.apk",
    "labelAr": "حمّل APK — إصدار 2.1",
    "labelEn": "Download APK v2.1",
    "kind": "apk"
   }
  ],
  "sortOrder": 3,
  "isNew": true
 },
 {
  "slug": "goldenzo",
  "contentType": "APP",
  "nameAr": "Goldenzo — الذهب والعملات",
  "nameEn": "Goldenzo",
  "taglineAr": "أسعار الذهب والعملات وحاسباتها.",
  "taglineEn": "Gold and currency prices and calculators.",
  "descriptionAr": "أسعار الذهب والعملات وحاسباتها.",
  "descriptionEn": "Gold and currency prices and calculators.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 4,
  "isNew": true
 },
 {
  "slug": "shopzo",
  "contentType": "APP",
  "nameAr": "Shopzo — التسوق",
  "nameEn": "Shopzo",
  "taglineAr": "اكتشاف منتجات وروابط شراء من متاجر عالمية.",
  "taglineEn": "Product discovery and shopping links from global stores.",
  "descriptionAr": "اكتشاف منتجات وروابط شراء من متاجر عالمية.",
  "descriptionEn": "Product discovery and shopping links from global stores.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://shop.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 5,
  "isNew": true
 },
 {
  "slug": "techzo",
  "contentType": "APP",
  "nameAr": "TechZo — التقنية",
  "nameEn": "TechZo",
  "taglineAr": "أخبار ومقالات التقنية والهواتف والذكاء الاصطناعي.",
  "taglineEn": "Technology, phones and AI news and articles.",
  "descriptionAr": "أخبار ومقالات التقنية والهواتف والذكاء الاصطناعي.",
  "descriptionEn": "Technology, phones and AI news and articles.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://tech.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 6,
  "isNew": true
 },
 {
  "slug": "lunazo",
  "contentType": "APP",
  "nameAr": "LunaZo — عالم المرأة",
  "nameEn": "LunaZo",
  "taglineAr": "جمال وأزياء ونمط حياة وأدلة عملية.",
  "taglineEn": "Beauty, fashion, lifestyle and practical guides.",
  "descriptionAr": "جمال وأزياء ونمط حياة وأدلة عملية.",
  "descriptionEn": "Beauty, fashion, lifestyle and practical guides.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://luna.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 7,
  "isNew": false
 },
 {
  "slug": "calczo",
  "contentType": "APP",
  "nameAr": "CalcZo — الحاسبة",
  "nameEn": "CalcZo",
  "taglineAr": "حاسبات متقدمة تعمل دون اتصال مع سجل محفوظ.",
  "taglineEn": "Advanced offline calculators with saved history.",
  "descriptionAr": "حاسبات متقدمة تعمل دون اتصال مع سجل محفوظ.",
  "descriptionEn": "Advanced offline calculators with saved history.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.1",
  "status": "beta",
  "downloadLinks": [
   {
    "url": "https://calc.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 8,
  "isNew": false
 },
 {
  "slug": "cvzo",
  "contentType": "APP",
  "nameAr": "CVZo — السيرة الذاتية",
  "nameEn": "CVZo",
  "taglineAr": "إنشاء سيرة ذاتية احترافية وتصديرها.",
  "taglineEn": "Create and export a professional CV.",
  "descriptionAr": "إنشاء سيرة ذاتية احترافية وتصديرها.",
  "descriptionEn": "Create and export a professional CV.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://cv.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 9,
  "isNew": false
 },
 {
  "slug": "namezo",
  "contentType": "APP",
  "nameAr": "NameZo — الأسماء",
  "nameEn": "NameZo",
  "taglineAr": "أسماء ومعانيها وأصولها ومفضلة.",
  "taglineEn": "Names, meanings, origins and favorites.",
  "descriptionAr": "أسماء ومعانيها وأصولها ومفضلة.",
  "descriptionEn": "Names, meanings, origins and favorites.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://name.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 10,
  "isNew": false
 },
 {
  "slug": "qrzo",
  "contentType": "APP",
  "nameAr": "QRZo — رموز QR",
  "nameEn": "QRZo",
  "taglineAr": "إنشاء رموز QR للنص والرابط والواي فاي وجهات الاتصال دون اتصال.",
  "taglineEn": "Create QR codes for text, links, Wi-Fi and contacts offline.",
  "descriptionAr": "إنشاء رموز QR للنص والرابط والواي فاي وجهات الاتصال دون اتصال.",
  "descriptionEn": "Create QR codes for text, links, Wi-Fi and contacts offline.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "beta",
  "downloadLinks": [
   {
    "url": "https://qr.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 11,
  "isNew": false
 },
 {
  "slug": "passzo",
  "contentType": "APP",
  "nameAr": "PassZo — كلمات المرور",
  "nameEn": "PassZo",
  "taglineAr": "مولّد كلمات مرور آمن محليًا بلا إرسال أو تخزين.",
  "taglineEn": "Secure local password generator with no sending or storing.",
  "descriptionAr": "مولّد كلمات مرور آمن محليًا بلا إرسال أو تخزين.",
  "descriptionEn": "Secure local password generator with no sending or storing.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "beta",
  "downloadLinks": [
   {
    "url": "https://pass.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 12,
  "isNew": false
 },
 {
  "slug": "textzo",
  "contentType": "APP",
  "nameAr": "TextZo — النصوص",
  "nameEn": "TextZo",
  "taglineAr": "أدوات نصوص عربية وإنجليزية وعدّ وتنظيف وتنسيق.",
  "taglineEn": "Arabic and English text tools, counting, cleaning and formatting.",
  "descriptionAr": "أدوات نصوص عربية وإنجليزية وعدّ وتنظيف وتنسيق.",
  "descriptionEn": "Arabic and English text tools, counting, cleaning and formatting.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://text.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 13,
  "isNew": false
 },
 {
  "slug": "timezo",
  "contentType": "APP",
  "nameAr": "TimeZo — الوقت",
  "nameEn": "TimeZo",
  "taglineAr": "مناطق زمنية ومؤقتات وبومودورو ومنبهات محلية.",
  "taglineEn": "Time zones, timers, Pomodoro and local alarms.",
  "descriptionAr": "مناطق زمنية ومؤقتات وبومودورو ومنبهات محلية.",
  "descriptionEn": "Time zones, timers, Pomodoro and local alarms.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://time.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 14,
  "isNew": false
 },
 {
  "slug": "fitzo",
  "contentType": "APP",
  "nameAr": "FitZo — اللياقة",
  "nameEn": "FitZo",
  "taglineAr": "خطط تمارين وحاسبة سعرات وBMI وتتبع وزن.",
  "taglineEn": "Workout plans, calorie and BMI calculators and weight tracking.",
  "descriptionAr": "خطط تمارين وحاسبة سعرات وBMI وتتبع وزن.",
  "descriptionEn": "Workout plans, calorie and BMI calculators and weight tracking.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://fit.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 15,
  "isNew": false
 },
 {
  "slug": "recipezo",
  "contentType": "APP",
  "nameAr": "RecipeZo — الوصفات",
  "nameEn": "RecipeZo",
  "taglineAr": "وصفات ومؤقت طبخ وتحويل مقادير وقائمة تسوق.",
  "taglineEn": "Recipes, cooking timer, serving scaler and shopping list.",
  "descriptionAr": "وصفات ومؤقت طبخ وتحويل مقادير وقائمة تسوق.",
  "descriptionEn": "Recipes, cooking timer, serving scaler and shopping list.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://recipe.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 16,
  "isNew": false
 },
 {
  "slug": "ilaf-islam",
  "contentType": "APP",
  "nameAr": "إيلاف الإسلام",
  "nameEn": "Ilaf Al-Islam",
  "taglineAr": "قرآن وأذكار وصوتيات إسلامية بقارئ واحد.",
  "taglineEn": "Quran, adhkar and Islamic audio with a single reciter.",
  "descriptionAr": "قرآن وأذكار وصوتيات إسلامية بقارئ واحد.",
  "descriptionEn": "Quran, adhkar and Islamic audio with a single reciter.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://noor.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 17,
  "isNew": false
 },
 {
  "slug": "jobzo",
  "contentType": "APP",
  "nameAr": "JobZo — الوظائف",
  "nameEn": "JobZo",
  "taglineAr": "وظائف وفرص دخل حقيقية ومتتبع تقديم وسيرة ذاتية.",
  "taglineEn": "Jobs, real income opportunities, application tracker and CV.",
  "descriptionAr": "وظائف وفرص دخل حقيقية ومتتبع تقديم وسيرة ذاتية.",
  "descriptionEn": "Jobs, real income opportunities, application tracker and CV.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.1",
  "status": "beta",
  "downloadLinks": [],
  "sortOrder": 18,
  "isNew": false
 },
 {
  "slug": "souqzo",
  "contentType": "APP",
  "nameAr": "سوق زو الحر",
  "nameEn": "SouqZo",
  "taglineAr": "سوق أغراض مستقل ببيانات بائع وتوصيل.",
  "taglineEn": "Independent goods marketplace with seller and delivery details.",
  "descriptionAr": "سوق أغراض مستقل ببيانات بائع وتوصيل.",
  "descriptionEn": "Independent goods marketplace with seller and delivery details.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.1",
  "status": "beta",
  "downloadLinks": [],
  "sortOrder": 19,
  "isNew": false
 },
 {
  "slug": "voice-memory",
  "contentType": "APP",
  "nameAr": "صوت الذاكرة",
  "nameEn": "Voice Memory",
  "taglineAr": "تسجيل ذكريات صوتية وتنظيمها ونسخها احتياطيًا.",
  "taglineEn": "Record, organize and back up voice memories.",
  "descriptionAr": "تسجيل ذكريات صوتية وتنظيمها ونسخها احتياطيًا.",
  "descriptionEn": "Record, organize and back up voice memories.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.1",
  "status": "beta",
  "downloadLinks": [],
  "sortOrder": 20,
  "isNew": false
 },
 {
  "slug": "future-message",
  "contentType": "APP",
  "nameAr": "رسالة للمستقبل",
  "nameEn": "Message to the Future",
  "taglineAr": "رسائل مجدولة لنفسك في المستقبل.",
  "taglineEn": "Scheduled messages to your future self.",
  "descriptionAr": "رسائل مجدولة لنفسك في المستقبل.",
  "descriptionEn": "Scheduled messages to your future self.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 21,
  "isNew": false
 },
 {
  "slug": "treasure-map",
  "contentType": "APP",
  "nameAr": "خريطة الكنز",
  "nameEn": "Treasure Map",
  "taglineAr": "استكشاف وتحديات ومهام كنز.",
  "taglineEn": "Exploration, challenges and treasure quests.",
  "descriptionAr": "استكشاف وتحديات ومهام كنز.",
  "descriptionEn": "Exploration, challenges and treasure quests.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 22,
  "isNew": false
 },
 {
  "slug": "dream-diary",
  "contentType": "APP",
  "nameAr": "يوميات الأحلام",
  "nameEn": "Dream Diary",
  "taglineAr": "تسجيل الأحلام وتنظيمها وبحثها.",
  "taglineEn": "Record, organize and search dreams.",
  "descriptionAr": "تسجيل الأحلام وتنظيمها وبحثها.",
  "descriptionEn": "Record, organize and search dreams.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 23,
  "isNew": false
 },
 {
  "slug": "habits-21",
  "contentType": "APP",
  "nameAr": "عاداتي 21",
  "nameEn": "My Habits 21",
  "taglineAr": "بناء عادات ومتابعتها يومًا بيوم.",
  "taglineEn": "Build and track habits day by day.",
  "descriptionAr": "بناء عادات ومتابعتها يومًا بيوم.",
  "descriptionEn": "Build and track habits day by day.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 24,
  "isNew": false
 },
 {
  "slug": "mood-diary",
  "contentType": "APP",
  "nameAr": "مزاجي",
  "nameEn": "My Mood",
  "taglineAr": "متابعة المزاج واليوميات وإحصائياتها.",
  "taglineEn": "Track mood, journal entries and statistics.",
  "descriptionAr": "متابعة المزاج واليوميات وإحصائياتها.",
  "descriptionEn": "Track mood, journal entries and statistics.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 25,
  "isNew": false
 },
 {
  "slug": "my-garden",
  "contentType": "APP",
  "nameAr": "حديقتي",
  "nameEn": "My Garden",
  "taglineAr": "نباتاتك ومواعيد العناية والسقي.",
  "taglineEn": "Your plants and care and watering schedules.",
  "descriptionAr": "نباتاتك ومواعيد العناية والسقي.",
  "descriptionEn": "Your plants and care and watering schedules.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 26,
  "isNew": false
 },
 {
  "slug": "flashcards",
  "contentType": "APP",
  "nameAr": "بطاقات المذاكرة",
  "nameEn": "Study Flashcards",
  "taglineAr": "بطاقات تعلم ومراجعة ذكية.",
  "taglineEn": "Learning flashcards and smart review.",
  "descriptionAr": "بطاقات تعلم ومراجعة ذكية.",
  "descriptionEn": "Learning flashcards and smart review.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 27,
  "isNew": false
 },
 {
  "slug": "goal-savings",
  "contentType": "APP",
  "nameAr": "حصالة الهدف",
  "nameEn": "Goal Savings",
  "taglineAr": "أهداف ادخار ومتابعة التقدم.",
  "taglineEn": "Savings goals and progress tracking.",
  "descriptionAr": "أهداف ادخار ومتابعة التقدم.",
  "descriptionEn": "Savings goals and progress tracking.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 28,
  "isNew": false
 },
 {
  "slug": "bedtime-story",
  "contentType": "APP",
  "nameAr": "حكاية قبل النوم",
  "nameEn": "Bedtime Story",
  "taglineAr": "قصص وحكايات قبل النوم.",
  "taglineEn": "Bedtime stories and tales.",
  "descriptionAr": "قصص وحكايات قبل النوم.",
  "descriptionEn": "Bedtime stories and tales.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 29,
  "isNew": false
 },
 {
  "slug": "focus",
  "contentType": "APP",
  "nameAr": "تركيزي",
  "nameEn": "My Focus",
  "taglineAr": "تركيز وإنتاجية ومؤقتات عمل.",
  "taglineEn": "Focus, productivity and work timers.",
  "descriptionAr": "تركيز وإنتاجية ومؤقتات عمل.",
  "descriptionEn": "Focus, productivity and work timers.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 30,
  "isNew": false
 },
 {
  "slug": "gratitude-diary",
  "contentType": "APP",
  "nameAr": "دفتر الامتنان",
  "nameEn": "Gratitude Diary",
  "taglineAr": "يوميات إيجابية وامتنان يومي.",
  "taglineEn": "Positive journaling and daily gratitude.",
  "descriptionAr": "يوميات إيجابية وامتنان يومي.",
  "descriptionEn": "Positive journaling and daily gratitude.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 31,
  "isNew": false
 },
 {
  "slug": "freezo-radar",
  "contentType": "APP",
  "nameAr": "Freezo Radar",
  "nameEn": "Freezo Radar",
  "taglineAr": "رصد العروض المجانية وتنبيهات ذكية.",
  "taglineEn": "Free-offer radar and smart alerts.",
  "descriptionAr": "رصد العروض المجانية وتنبيهات ذكية.",
  "descriptionEn": "Free-offer radar and smart alerts.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.2",
  "status": "beta",
  "downloadLinks": [],
  "sortOrder": 32,
  "isNew": false
 },
 {
  "slug": "zo",
  "contentType": "GAME",
  "nameAr": "Zo — لعبة زو",
  "nameEn": "Zo",
  "taglineAr": "عالم ثلاثي الأبعاد: العب وابنِ والعب مع أصدقائك.",
  "taglineEn": "A 3D world: play, build and join friends.",
  "descriptionAr": "عالم ثلاثي الأبعاد: العب وابنِ والعب مع أصدقائك.",
  "descriptionEn": "A 3D world: play, build and join friends.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "/zo-icon.png",
  "version": "2.0",
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://github.com/alzeedi/Zo3D/releases/download/v2.0/Zo-2.0.apk",
    "labelAr": "حمّل APK — إصدار 2.0",
    "labelEn": "Download APK v2.0",
    "kind": "apk"
   }
  ],
  "sortOrder": 33,
  "isNew": false
 },
 {
  "slug": "zo-fps",
  "contentType": "GAME",
  "nameAr": "Zo FPS",
  "nameEn": "Zo FPS",
  "taglineAr": "تصويب جماعي 6 ضد 6، أزرق ضد أحمر.",
  "taglineEn": "6v6 team shooter, blue vs red.",
  "descriptionAr": "تصويب جماعي 6 ضد 6، أزرق ضد أحمر.",
  "descriptionEn": "6v6 team shooter, blue vs red.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.1",
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://github.com/alzeedi/ZoFPS/releases/download/v1.1/ZoFPS-v1.1.apk",
    "labelAr": "حمّل APK — إصدار 1.1",
    "labelEn": "Download APK v1.1",
    "kind": "apk"
   }
  ],
  "sortOrder": 34,
  "isNew": false
 },
 {
  "slug": "zo-royale",
  "contentType": "GAME",
  "nameAr": "Zo Royale",
  "nameEn": "Zo Royale",
  "taglineAr": "باتل رويال على جزيرة مع زون يتقلص و49 بوتًا محليًا.",
  "taglineEn": "Island battle royale with shrinking zone and 49 local bots.",
  "descriptionAr": "باتل رويال على جزيرة مع زون يتقلص و49 بوتًا محليًا.",
  "descriptionEn": "Island battle royale with shrinking zone and 49 local bots.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.0",
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://github.com/alzeedi/ZoRoyale/releases/download/v1.0/ZoRoyale-v1.0.apk",
    "labelAr": "حمّل APK — إصدار 1.0",
    "labelEn": "Download APK v1.0",
    "kind": "apk"
   },
   {
    "url": "https://freezo91.itch.io/zo-royale",
    "labelAr": "صفحة itch.io",
    "labelEn": "itch.io page",
    "kind": "web"
   }
  ],
  "sortOrder": 35,
  "isNew": false
 },
 {
  "slug": "zo-monsters",
  "contentType": "GAME",
  "nameAr": "وحوش زو",
  "nameEn": "Zo Monsters",
  "taglineAr": "قتال وحوش ثلاثي الأبعاد وأونلاين حقيقي.",
  "taglineEn": "3D monster battles with real online play.",
  "descriptionAr": "قتال وحوش ثلاثي الأبعاد وأونلاين حقيقي.",
  "descriptionEn": "3D monster battles with real online play.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": "1.1",
  "status": "beta",
  "downloadLinks": [],
  "sortOrder": 36,
  "isNew": false
 },
 {
  "slug": "zo-fighter",
  "contentType": "GAME",
  "nameAr": "قتال زو",
  "nameEn": "Zo Fighter",
  "taglineAr": "قتال في غابة الصنوبر.",
  "taglineEn": "Fighting in the pine forest.",
  "descriptionAr": "قتال في غابة الصنوبر.",
  "descriptionEn": "Fighting in the pine forest.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://freezo.goldenzo.com/zo-fighter",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 37,
  "isNew": false
 },
 {
  "slug": "zo-jackaroo",
  "contentType": "GAME",
  "nameAr": "جاكارو زو",
  "nameEn": "Zo Jackaroo",
  "taglineAr": "لعبة جاكارو جماعية.",
  "taglineEn": "Multiplayer Jackaroo game.",
  "descriptionAr": "لعبة جاكارو جماعية.",
  "descriptionEn": "Multiplayer Jackaroo game.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "beta",
  "downloadLinks": [],
  "sortOrder": 38,
  "isNew": false
 },
 {
  "slug": "quizzo",
  "contentType": "GAME",
  "nameAr": "Quizzo",
  "nameEn": "Quizzo",
  "taglineAr": "مسابقات وأسئلة ضد الوقت وتحدي يومي.",
  "taglineEn": "Quizzes against the clock and a daily challenge.",
  "descriptionAr": "مسابقات وأسئلة ضد الوقت وتحدي يومي.",
  "descriptionEn": "Quizzes against the clock and a daily challenge.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://quiz.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 39,
  "isNew": false
 },
 {
  "slug": "coinzo",
  "contentType": "GAME",
  "nameAr": "Coinzo",
  "nameEn": "Coinzo",
  "taglineAr": "جمع عملات ومستويات وإنجازات يومية.",
  "taglineEn": "Coin collecting, levels and daily achievements.",
  "descriptionAr": "جمع عملات ومستويات وإنجازات يومية.",
  "descriptionEn": "Coin collecting, levels and daily achievements.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://game.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 40,
  "isNew": false
 },
 {
  "slug": "zo-adventures",
  "contentType": "GAME",
  "nameAr": "مغامرات زو",
  "nameEn": "Zo Adventures",
  "taglineAr": "مغامرات ومراحل متدرجة الصعوبة.",
  "taglineEn": "Adventures with progressively harder levels.",
  "descriptionAr": "مغامرات ومراحل متدرجة الصعوبة.",
  "descriptionEn": "Adventures with progressively harder levels.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 41,
  "isNew": false
 },
 {
  "slug": "zo-battle-royale",
  "contentType": "GAME",
  "nameAr": "باتل رويال زو",
  "nameEn": "Zo Battle Royale",
  "taglineAr": "باتل رويال متصفح وأونلاين.",
  "taglineEn": "Browser and online battle royale.",
  "descriptionAr": "باتل رويال متصفح وأونلاين.",
  "descriptionEn": "Browser and online battle royale.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 42,
  "isNew": false
 },
 {
  "slug": "zo-castles",
  "contentType": "GAME",
  "nameAr": "قلاع زو",
  "nameEn": "Zo Castles",
  "taglineAr": "بناء قلاع وحروب ثلاثية الأبعاد.",
  "taglineEn": "Castle building and 3D wars.",
  "descriptionAr": "بناء قلاع وحروب ثلاثية الأبعاد.",
  "descriptionEn": "Castle building and 3D wars.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 43,
  "isNew": false
 },
 {
  "slug": "zo-city",
  "contentType": "GAME",
  "nameAr": "مدينة زو",
  "nameEn": "Zo City",
  "taglineAr": "مدينة عالم مفتوح ثلاثية الأبعاد وغرف جماعية.",
  "taglineEn": "3D open-world city and multiplayer rooms.",
  "descriptionAr": "مدينة عالم مفتوح ثلاثية الأبعاد وغرف جماعية.",
  "descriptionEn": "3D open-world city and multiplayer rooms.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "development",
  "downloadLinks": [],
  "sortOrder": 44,
  "isNew": false
 },
 {
  "slug": "pixelzo",
  "contentType": "GAME",
  "nameAr": "Pixelzo",
  "nameEn": "Pixelzo",
  "taglineAr": "محرر بطاقات وصور بخطوط وفلاتر وملصقات وتصدير عالي الدقة.",
  "taglineEn": "Card and image editor with fonts, filters, stickers and HD export.",
  "descriptionAr": "محرر بطاقات وصور بخطوط وفلاتر وملصقات وتصدير عالي الدقة.",
  "descriptionEn": "Card and image editor with fonts, filters, stickers and HD export.",
  "features": {
   "ar": [],
   "en": []
  },
  "iconUrl": "https://offers.goldenzo.com/zo-icon.png",
  "version": null,
  "status": "available",
  "downloadLinks": [
   {
    "url": "https://cards.goldenzo.com",
    "labelAr": "افتح الموقع",
    "labelEn": "Open website",
    "kind": "web"
   }
  ],
  "sortOrder": 45,
  "isNew": false
 }
];
export const zoBySlug = (slug: string) => ZO_PRODUCTS.find((p) => p.slug === slug) ?? null;
export const statusLabel = (s: ZoStatus, locale: "ar" | "en") => ({
  available: ["🟢 متاح للتحميل", "🟢 Available"], beta: ["🔵 إصدار تجريبي", "🔵 Beta"],
  development: ["🟠 قيد التطوير", "🟠 In development"], soon: ["🟣 قريبًا", "🟣 Coming soon"],
}[s][locale === "ar" ? 0 : 1]);
