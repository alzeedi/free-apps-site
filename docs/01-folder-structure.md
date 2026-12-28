# المرحلة 1 — هيكلة مشروع Next.js

مشروع واحد (Monorepo خفيف داخل مجلد واحد): Next.js App Router للواجهة
والـ API معًا، Prisma لقاعدة PostgreSQL، Redis للكاش والمهام، وCron
يومي 08:00 بتوقيت مسقط. العربية هي اللغة الافتراضية (RTL) والإنجليزية
ثانية (LTR) عبر مقاطع `[locale]` في المسارات.

## شجرة المجلدات الكاملة

```
free-apps-site/
├── README.md                        # نظرة عامة وحالة المراحل
├── docs/
│   ├── 01-folder-structure.md       # هذه الوثيقة (المرحلة 1)
│   └── 02-database.md               # شرح قاعدة البيانات (المرحلة 2)
├── prisma/
│   ├── schema.prisma                # مخطط قاعدة البيانات الكامل (المرحلة 2)
│   ├── migrations/                  # هجرات Prisma (تُولَّد في المرحلة 4)
│   └── seed.ts                      # بذرة: منصات + أدمن + عروض تجريبية (مرحلة 4)
├── public/
│   ├── icons/                       # أيقونات المنصات (Apple/Android/Windows/macOS/PS/Xbox/Switch)
│   ├── images/                      # صور ثابتة (شعار، og-image)
│   ├── manifest.webmanifest         # PWA: اسم/أيقونات/ألوان
│   └── sw.js                        # Service Worker لإشعارات Web Push (مرحلة 3)
├── messages/                        # ترجمات واجهة المستخدم (next-intl)
│   ├── ar.json                      # العربية (افتراضية، RTL)
│   └── en.json                      # الإنجليزية (LTR)
├── src/
│   ├── app/
│   │   ├── layout.tsx               # الجذر: خطوط، ThemeProvider، dir/lang
│   │   ├── globals.css              # Tailwind + متغيرات الألوان (Dark/Light)
│   │   ├── [locale]/                # كل الصفحات العامة تحت ar|en
│   │   │   ├── layout.tsx           # هيدر/فوتر + جرس إشعارات + مبدّل لغة/ثيم
│   │   │   ├── page.tsx             # الرئيسية: عاجل (<24س) + جديد اليوم + بحث/فلاتر
│   │   │   ├── offers/
│   │   │   │   ├── page.tsx         # كل العروض مع فلاتر (منصة/نوع/خصم/مدة)
│   │   │   │   └── [slug]/page.tsx  # تفاصيل العرض: سعر قبل/بعد، عداد، حالة، زر متجر رسمي
│   │   │   ├── platforms/
│   │   │   │   ├── page.tsx         # فهرس المنصات
│   │   │   │   └── [platform]/page.tsx  # apple|android|windows|macos|playstation|xbox|switch
│   │   │   ├── our-apps/
│   │   │   │   ├── page.tsx         # تطبيقاتنا وألعابنا (Zo/Freezo)
│   │   │   │   └── [slug]/page.tsx  # تفاصيل تطبيقنا + روابط تحميل + دعم
│   │   │   ├── search/page.tsx      # نتائج بحث متقدم
│   │   │   ├── auth/
│   │   │   │   ├── login/page.tsx
│   │   │   │   ├── register/page.tsx
│   │   │   │   ├── verify-email/page.tsx
│   │   │   │   └── forgot-password/page.tsx
│   │   │   ├── dashboard/           # حساب المستخدم (محمي)
│   │   │   │   ├── page.tsx         # ملف شخصي
│   │   │   │   ├── favorites/page.tsx
│   │   │   │   ├── notifications/page.tsx   # سجل الإشعارات
│   │   │   │   ├── preferences/page.tsx     # تفضيلات التنبيه (منصات/قنوات)
│   │   │   │   └── support/page.tsx         # تذاكري
│   │   │   ├── support/
│   │   │   │   ├── page.tsx         # مركز الدعم + نموذج تواصل
│   │   │   │   └── [ticketId]/page.tsx      # محادثة تذكرة
│   │   │   ├── admin/               # لوحة الإدارة (دور ADMIN فقط)
│   │   │   │   ├── page.tsx         # إحصائيات زيارات/نقرات/عروض
│   │   │   │   ├── offers/page.tsx          # إضافة/تعديل/أرشفة عروض
│   │   │   │   ├── our-apps/page.tsx        # إدارة تطبيقاتنا
│   │   │   │   ├── users/page.tsx           # إدارة الأعضاء
│   │   │   │   ├── support/page.tsx         # الرد على التذاكر
│   │   │   │   └── broadcasts/page.tsx      # إشعار جماعي + تشغيل تحديث يدوي
│   │   │   ├── privacy/page.tsx     # سياسة الخصوصية
│   │   │   ├── terms/page.tsx       # شروط الاستخدام
│   │   │   └── disclaimer/page.tsx  # إخلاء مسؤولية الروابط الخارجية
│   │   ├── api/
│   │   │   ├── auth/[...nextauth]/route.ts  # Auth.js (بريد + Google/Apple)
│   │   │   ├── offers/route.ts              # GET قائمة/بحث/فلاتر
│   │   │   ├── offers/[slug]/route.ts       # GET تفاصيل + عدّ نقرة المتجر
│   │   │   ├── favorites/route.ts           # POST/DELETE مفضلة (مصادق)
│   │   │   ├── notifications/route.ts       # GET سجل + PATCH قراءة
│   │   │   ├── push/subscribe/route.ts      # اشتراك/إلغاء Web Push
│   │   │   ├── preferences/route.ts         # تفضيلات الإشعارات
│   │   │   ├── support/tickets/route.ts     # إنشاء/قائمة تذاكر (+Rate Limit/Captcha)
│   │   │   ├── support/tickets/[id]/route.ts# رد/إغلاق
│   │   │   ├── account/route.ts             # PATCH ملف + DELETE حذف الحساب نهائيًا
│   │   │   ├── admin/                       # كلها محمية بدور ADMIN
│   │   │   │   ├── offers/route.ts
│   │   │   │   ├── our-apps/route.ts
│   │   │   │   ├── users/route.ts
│   │   │   │   ├── broadcasts/route.ts
│   │   │   │   └── stats/route.ts
│   │   │   └── cron/
│   │   │       └── daily-update/route.ts    # Cron 08:00 مسقط (سرّ CRON_SECRET) — مرحلة 3
│   │   ├── sitemap.ts               # خريطة موقع ديناميكية (SEO)
│   │   ├── robots.ts
│   │   └── opengraph-image.tsx      # صورة مشاركة افتراضية
│   ├── components/
│   │   ├── ui/                      # عناصر أساسية (Button, Card, Badge, Input, Dialog)
│   │   ├── layout/                  # Header, Footer, LocaleSwitcher, ThemeToggle
│   │   ├── offers/                  # OfferCard, CountdownTimer, PriceBadge,
│   │   │                            # PlatformIcon, OfferFilters, FavoriteButton
│   │   ├── our-apps/                # OurAppCard, DownloadButtons
│   │   ├── notifications/           # NotificationBell, NotificationList
│   │   ├── support/                 # TicketForm, TicketThread
│   │   ├── admin/                   # OfferForm, StatsCards, BroadcastForm
│   │   └── auth/                    # LoginForm, RegisterForm, SocialButtons
│   ├── lib/
│   │   ├── db.ts                    # Prisma Client (singleton)
│   │   ├── redis.ts                 # عميل Redis (كاش/Rate Limit/أقفال)
│   │   ├── auth.ts                  # إعداد Auth.js + callbacks + أدوار
│   │   ├── auth-guard.ts            # requireUser / requireAdmin للـ API والصفحات
│   │   ├── offers.ts                # منطق العروض: حالة، عداد، allowlist نطاقات المتاجر
│   │   ├── platforms.ts             # تعريف المنصات والمتاجر الرسمية ونطاقاتها
│   │   ├── notifications.ts         # إرسال Push/Email/In-App (مرحلة 3)
│   │   ├── email.ts                 # Resend/Nodemailer + قوالب
│   │   ├── push.ts                  # Web Push VAPID
│   │   ├── cron-daily.ts            # منطق التحديث اليومي القابل للاختبار (مرحلة 3)
│   │   ├── rate-limit.ts            # حدود معدل (Redis) للدخول والدعم والبحث
│   │   ├── validation.ts            # مخططات Zod لكل مدخلات API
│   │   ├── i18n.ts                  # إعداد next-intl + اتجاه RTL/LTR
│   │   ├── time.ts                  # Asia/Muscat: تنسيق، «ينتهي قريبًا»، آخر تحديث
│   │   └── utils.ts                 # slugify، تنسيق أسعار/تواريخ، cn()
│   ├── hooks/                       # useCountdown, useFavorites, useNotifications
│   ├── types/                       # أنواع مشتركة (OfferDTO, SessionUser...)
│   └── middleware.ts                # locale routing + حماية dashboard/admin + headers
├── tests/
│   ├── unit/                        # حالة العرض، allowlist، توقيت مسقط، dedupe إشعارات
│   └── e2e/                         # تسجيل، مفضلة، تذكرة، نشر عرض (Playwright)
├── .env.example                     # كل المتغيرات بلا أسرار (مرحلة 5)
├── next.config.js                   # Security Headers: CSP/HSTS/X-Frame-Options (مرحلة 5)
├── tailwind.config.ts
├── tsconfig.json
├── package.json
└── vercel.json                      # Cron: { "path": "/api/cron/daily-update", "schedule": "0 4 * * *" }
```

## قواعد الهيكلة

1. **الصفحات تعرض، والخدمات تقرر:** منطق العروض والإشعارات والحسابات في
   `src/lib/` فقط؛ مكوّنات وصفحات `app/` تستدعيها ولا تحتوي قواعد عمل.
2. **API رفيع:** كل `route.ts` يتحقق من المدخلات (Zod) والصلاحية
   (`auth-guard`) ثم يفوّض لـ `lib/` — لا استعلامات Prisma داخل المسارات.
3. **حماية مزدوجة للإدارة:** `middleware.ts` يحجب `/admin` عن غير
   المسجلين، وكل مسار `api/admin/*` يعيد فحص الدور خادميًا (لا اعتماد
   على الواجهة).
4. **Cron قابل للتشغيل اليدوي:** منطق التحديث في `lib/cron-daily.ts`
   منفصل عن مسار HTTP، فيستدعيه Cron المجدول وزر «تشغيل يدوي» في لوحة
   الإدارة والدالة نفسها في الاختبارات. قفل Redis يمنع تشغيلين متزامنين.
5. **التوقيت مصدر واحد:** كل حسابات «اليوم/ينتهي قريبًا/آخر تحديث» تمر
   عبر `lib/time.ts` بتوقيت `Asia/Muscat`؛ قاعدة البيانات تخزن UTC فقط.
6. **RTL أولًا:** `dir` يُضبط من الـ locale في الجذر، والمكوّنات تستخدم
   خصائص منطقية (`ms-/me-/ps-/pe-` في Tailwind) لا يسار/يمين صريحة.
7. **أسرار خارج الكود:** لا مفاتيح في المستودع؛ `.env.example` يوثّق
   الأسماء فقط (المرحلة 5)، و`CRON_SECRET` وVAPID وResend من البيئة.

## ما لم يُبنَ بعد (عمدًا)

المرحلتان 1 و2 هيكلة ومخطط فقط. لا `package.json` فعلي ولا كود واجهة
ولا API ولا Cron حتى موافقة عبود على الانتقال للمرحلة 3.
