# المرحلة 5 — الأمان والنشر (بلا دفع)

## الأمان المطبّق
- **Security Headers** في `next.config.mjs` على كل المسارات: CSP
  (`frame-ancestors 'none'`، `object-src 'none'`، صور https فقط)،
  HSTS سنتين + preload، `X-Frame-Options: DENY`، `nosniff`،
  Referrer-Policy، Permissions-Policy (لا كاميرا/ميكروفون/موقع/دفع)،
  COOP/CORP، و`poweredByHeader: false`.
- **CSRF:** middleware يرفض أي طلب API مُغيِّر من أصل مختلف (403)،
  عدا Cron المحمي بـ `Bearer CRON_SECRET`؛ كوكي الجلسة
  `HttpOnly + SameSite=Lax + Secure` في الإنتاج.
- **SQL Injection:** Prisma بمعاملات مربوطة فقط، لا SQL خام في الكود.
- **XSS:** React يهرّب النصوص افتراضيًا؛ لا `dangerouslySetInnerHTML`
  في المشروع؛ روابط العروض allowlist نطاقات متاجر رسمية فقط.
- **كلمات المرور/التوكنات:** scrypt بملح، وتوكنات جلسة/تحقق مجزّأة
  SHA-256 في القاعدة. Rate Limit على الدخول والدعم (ذاكرة العملية).
- **الأسرار:** `.env.example` فقط في المشروع؛ `.gitignore` يستبعد
  `.env*` الحقيقية. لا سر داخل الكود.
- **فحص صحة:** `GET /api/health` بلا بيانات حساسة.

## النشر المجاني — الخيار الأساسي: Vercel Hobby + PostgreSQL مجاني
1. أنشئ قاعدة PostgreSQL مجانية (Neon أو Supabase free tier) وانسخ
   `DATABASE_URL` (مع `sslmode=require`).
2. ارفع المشروع إلى GitHub ثم استورده في Vercel (Hobby = مجاني).
3. في Vercel → Settings → Environment Variables ضع قيم `.env.example`
   كلها بقيم حقيقية: `DATABASE_URL`، `NEXT_PUBLIC_SITE_URL` (رابط
   الموقع النهائي)، `CRON_SECRET` (`openssl rand -hex 32`)،
   `ADMIN_EMAIL/ADMIN_PASSWORD`، ومفاتيح VAPID/البريد إن فعّلتهما.
4. أمر البناء الافتراضي `npm run build` يشغّل `prisma generate` أولًا.
5. بعد أول نشر، طبّق الهجرات والبذرة مرة واحدة من جهازك:
   ```bash
   DATABASE_URL="..." npx prisma migrate deploy
   DATABASE_URL="..." ADMIN_EMAIL=... ADMIN_PASSWORD=... npm run db:seed
   ```
   (إن لم توجد هجرات بعد: `npx prisma migrate dev --name init` محليًا أولًا وارفع مجلد `prisma/migrations`.)
6. Cron اليومي جاهز في `vercel.json`: `0 4 * * *` UTC = 08:00 صباحًا
   مسقط، وVercel يرسل `Authorization: Bearer CRON_SECRET` تلقائيًا.
7. اربط نطاقًا فرعيًا من goldenzo.com (مثل offers) في Vercel Domains
   ثم حدّث `NEXT_PUBLIC_SITE_URL` وأعد النشر. تحقق: `/api/health`،
   تسجيل حساب، دخول الأدمن، إضافة عرض تجريبي ثم حذفه، وتشغيل
   التحديث اليومي يدويًا من لوحة الإدارة.

## البديل: VPS / Docker
```bash
cp .env.example .env   # املأ القيم + POSTGRES_PASSWORD
docker compose up -d --build
```
وCron على الخادم (08:00 مسقط = 04:00 UTC):
```cron
0 4 * * * curl -fsS -H "Authorization: Bearer $CRON_SECRET" https://YOUR-DOMAIN/api/cron/daily-update
```
ضع الموقع خلف HTTPS (Caddy/Nginx + Let's Encrypt) — HSTS وSecure
cookies يتطلبان HTTPS فعليًا.

## حدود صادقة قبل الإطلاق العام
- لم يُنشر فعليًا بعد: النشر يحتاج حساب Vercel/قاعدة مجانية وربط
  نطاق — خطوات حساب عند عبود أو بجلسة متصفحه، بلا أي دفع.
- بناء Next الكامل يُتحقق عند النشر (`prisma generate` يحتاج تنزيل
  محركات Prisma؛ كانت محجوبة في بيئة البناء هنا).
- Rate Limit بذاكرة العملية يكفي نسخة واحدة؛ عند التوسع يُنقل Redis.
- Google/Apple OAuth يحتاجان مفاتيح مزودين (مجانية) عند التفعيل.
