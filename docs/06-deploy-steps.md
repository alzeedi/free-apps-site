# خطوات نشر موقع التطبيقات المجانية — جاهزة للتنفيذ بالمتصفح (بلا دفع)

الحسابات الجاهزة: Vercel Hobby فريق `abdullah-alzeidi`، وقاعدة Neon
مجانية `free-apps-db` داخل Vercel (غير مربوطة بمشروع بعد).

## الحزمة
- `~/workspace/free-apps-site-deploy.zip` (145KB، 178 ملفًا، بلا
  node_modules وبلا أي أسرار).
- أسرار النشر مولّدة محليًا في
  `~/workspace/free-apps-site/.deploy-secrets.env` (صلاحية 600،
  مستبعدة من الحزمة ومن git): CRON_SECRET، ADMIN_EMAIL،
  ADMIN_PASSWORD، مفاتيح VAPID، EMAIL_FROM، NEXT_PUBLIC_SITE_URL.
  تُقرأ قيمها من الملف وتُلصق في Vercel Environment Variables فقط —
  لا تُنشر في أي مستودع ولا تُرسل لأحد.

## التنفيذ
1. أنشئ مستودع GitHub باسم `free-apps-site` (عام أو خاص) وارفع
   محتويات مجلد `free-apps-site` من الحزمة إلى جذره (لا مجلدًا داخل
   مجلد)، أو استورد الحزمة مباشرة إن أتاح Vercel ذلك.
2. في Vercel → Add New Project → استورد المستودع، الخطة Hobby
   المجانية، اسم المشروع `free-apps-site`، Framework: Next.js
   (أمر البناء مضبوط في `vercel.json`).
3. قبل أول Deploy أو بعده مباشرة: اربط قاعدة Neon `free-apps-db`
   بالمشروع (Connect to Project) فتُضاف `DATABASE_URL` تلقائيًا.
4. أضف متغيرات البيئة من `.deploy-secrets.env` كلها
   (Production + Preview + Development).
5. Deploy. أمر البناء يشغّل: `prisma generate` ثم
   `prisma db push` (إنشاء الجداول في Neon) ثم البذرة (منصات +
   Freezo 1.8/VPNZo 3.0/Zo Store 2.1 + حساب الأدمن) ثم `next build`.
   Cron اليومي `0 4 * * *` UTC = 08:00 مسقط مضبوط في vercel.json.
6. تحقق بعد النشر: افتح `/api/health`، الصفحة الرئيسية العربية،
   قسم «تطبيقاتنا وألعابنا»، وسجّل دخول الأدمن بالبريد وكلمة المرور
   من ملف الأسرار. حدّث `NEXT_PUBLIC_SITE_URL` إن اختلف رابط Vercel
   الفعلي عن `https://free-apps-site.vercel.app` وأعد النشر.
7. اختياري لاحقًا بلا دفع: ربط نطاق فرعي من goldenzo.com من
   Vercel Domains + سجل DNS في Cloudflare.

## حدود صادقة
- البناء الكامل لم يُتحقق محليًا: تنزيل محركات Prisma محجوب في هذه
  البيئة (ECONNRESET)، فيعمل `prisma generate` على Vercel. الاختبارات
  المحلية 9/9 ناجحة.
- لا عروض وهمية في البذرة؛ العروض تُدخل من لوحة الإدارة بروابط
  متاجر رسمية فقط.
- البريد اختياري: بلا RESEND_API_KEY/SMTP تُتخطى قناة البريد بهدوء،
  وPush يعمل بمفاتيح VAPID المولّدة.

## تحديث الواجهة 0.6.0 (2026-12-29)
- هوية داكنة فاخرة افتراضيًا (#0B0F19) مع وضع فاتح بزر تبديل يحفظ الاختيار، خط IBM Plex Sans Arabic عبر next/font (يُستضاف ذاتيًا عند البناء).
- Navbar زجاجي لاصق + بحث Ctrl+K + جرس إشعارات بنقطة حمراء، Hero بشارة تحديث نابضة وفلاتر منصات وإحصاءات حية، بطاقة عرض مميز بعدّاد صناديق، بطاقات بشريط وقت وشارات مجاني/ينتهي قريبًا وقلب مفضلة، قسم تطبيقاتنا Showcase، صفحات تفاصيل ببطاقة إجراء ثابتة ومعرض لقطات، Skeleton loading، تذييل أعمدة.
- أُصلح خطآ البناء السابقان في المصدر (serialize نُقل إلى src/lib/offers.ts، وأنواع our-apps صريحة) فلا حاجة لتجاهل أخطاء TypeScript/ESLint عند إعادة النشر؛ إن بقي التجاهل في نسخة GitHub يمكن إزالته من next.config.mjs.
- إعادة النشر: ارفع محتويات الحزمة الجديدة إلى جذر مستودع alzeedi/free-apps-site (استبدال الملفات) فيعيد Vercel البناء تلقائيًا، أو ارفع عبر واجهة GitHub. لا متغيرات بيئة جديدة.
