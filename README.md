# موقع التطبيقات والألعاب المدفوعة المجانية مؤقتًا — Freezo Offers

منصة عربية RTL / إنجليزية LTR لرصد التطبيقات والألعاب المدفوعة التي أصبحت
مجانية لفترة محدودة عبر Apple وAndroid وWindows وmacOS والكونسول، مع قسم
«تطبيقاتنا وألعابنا»، حسابات، مفضلة، إشعارات، دعم، ولوحة إدارة.
التحديث اليومي: **08:00 صباحًا بتوقيت سلطنة عُمان `Asia/Muscat`**
(`0 4 * * *` UTC).

## حالة المراحل

| المرحلة | المحتوى | الحالة |
|---|---|---|
| 1 | هيكلة مشروع Next.js (شجرة مجلدات كاملة) | ✅ منجزة — [docs/01-folder-structure.md](docs/01-folder-structure.md) |
| 2 | قاعدة البيانات `prisma/schema.prisma` | ✅ منجزة — [prisma/schema.prisma](prisma/schema.prisma) |
| 3 | الأتمتة والإشعارات (Cron 08:00 مسقط + Push/Email) | ✅ منجزة — [docs/03-automation-notifications.md](docs/03-automation-notifications.md) |
| 4 | الواجهات الأساسية والـ API | ✅ منجزة — [docs/04-frontend-api.md](docs/04-frontend-api.md) |
| 5 | الأمان والنشر (`.env.example`، Security Headers، Vercel/VPS) | ✅ منجزة — [docs/05-security-deployment.md](docs/05-security-deployment.md) |

> المرحلة 3 مبنية ومفحوصة الأنواع والاختبارات، لكن لم يُنشر شيء بعد:
> لا قاعدة حية ولا مفاتيح VAPID/بريد، والتفعيل مع النشر في المرحلة 5.
> المراحل الخمس منجزة كودًا وتوثيقًا. النشر الفعلي (حساب Vercel مجاني +
> قاعدة PostgreSQL مجانية + ربط نطاق) خطوة حساب بلا دفع — خطواتها في
> docs/05-security-deployment.md.

## التقنيات المعتمدة في التصميم

- **Frontend:** Next.js (App Router) + TypeScript + Tailwind CSS، عربي RTL
  افتراضيًا وإنجليزي LTR، Dark/Light، متجاوب.
- **Backend/DB:** Next.js API Routes + PostgreSQL عبر Prisma ORM + Redis
  (كاش، Rate Limiting، أقفال Cron، طوابير إشعارات).
- **Auth:** Auth.js (NextAuth) — بريد/كلمة مرور (Argon2id) + Google/Apple،
  JWT قصير + Refresh Tokens دوّارة مخزنة مجزّأة في قاعدة البيانات.
- **Notifications:** Web Push (Service Worker + VAPID) + إشعارات داخل
  الموقع (جرس) + بريد عبر Resend/Nodemailer.
- **Cron:** يوميًا 08:00 `Asia/Muscat` — إنهاء العروض المنتهية، تنبيه
  الجديد والمنتهي خلال 12 ساعة والمزال/العائد مدفوعًا، وختم «آخر تحديث».

## قرارات تصميم أساسية (تنعكس في المخطط)

1. **روابط رسمية فقط:** كل عرض يرتبط بمتجر رسمي واحد عبر `storeUrl`،
   ويُتحقق من نطاقه في طبقة الخدمة (allowlist) قبل الحفظ — لا روابط
   تحميل مباشرة ولا مصادر مقرصنة.
2. **سعر قبل/بعد:** `originalPrice` + `currency` + `discountPercent`
   محسوب، و`freeUntil` هو مصدر الحقيقة للعداد التنازلي (UTC في القاعدة،
   يُعرض بتوقيت مسقط).
3. **حالة العرض:** `ACTIVE / ENDING_SOON / EXPIRED / REMOVED` — الانتقالات
   يقوم بها Cron أو الأدمن فقط، وتُسجَّل في `UpdateLog`.
4. **لا كلمات مرور صريحة:** `passwordHash` فقط (Argon2id)، وتوكنات
   التحقق/إعادة التعيين/التحديث تُخزن مجزّأة (SHA-256) مع انتهاء صلاحية.
5. **حذف الحساب:** حذف فعلي لبيانات المستخدم (Cascade) مع إخفاء هوية
   تذاكر الدعم المحفوظة لأغراض تشغيلية — شرط متاجر وخصوصية.
6. **تعدد لغات المحتوى:** حقول `titleAr/titleEn` و`descriptionAr/En`
   بدل جدول ترجمات منفصل (بساطة MVP، قابل للترحيل لاحقًا).
7. **إشعارات بلا إزعاج:** تفضيلات لكل مستخدم (منصات + أنواع أحداث +
   قنوات)، و`dedupeKey` يمنع إرسال التنبيه نفسه مرتين.
8. **قسم تطبيقاتنا منفصل:** `OurApp` مستقل عن `Offer` حتى لا تختلط
   عروض المتاجر الخارجية بتطبيقات Zo/Freezo وروابط تحميلها المباشرة.

## ملفات هذه الحزمة

- [docs/01-folder-structure.md](docs/01-folder-structure.md) — المرحلة 1:
  شجرة المجلدات الكاملة مع شرح دور كل جزء وقواعد الاعتماد.
- [docs/02-database.md](docs/02-database.md) — المرحلة 2: شرح الجداول
  والعلاقات والفهارس وقرارات الأمان والخصوصية.
- [prisma/schema.prisma](prisma/schema.prisma) — مخطط Prisma الكامل
  الجاهز لـ `prisma migrate` عند بدء المرحلة 4.
- [docs/03-automation-notifications.md](docs/03-automation-notifications.md) —
  المرحلة 3: Cron اليومي والإشعارات والبريد ومتغيرات البيئة.
- `src/lib/` + `src/app/api/cron/` + `public/sw.js` + `vercel.json` —
  كود المرحلة 3 الفعلي.
