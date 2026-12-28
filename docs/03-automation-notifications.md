# المرحلة 3 — الأتمتة والإشعارات (Cron 08:00 مسقط + Push/Email)

معتمدة من عبود في 2026-12-29 («موافق اكمل»). الكود مبني ومفحوص
الأنواع، لكنه **غير منشور**: لا قاعدة حية ولا مفاتيح VAPID/بريد بعد،
والتفعيل الفعلي يأتي مع النشر في المرحلة 5.

## ما بُني

| الملف | الدور |
|---|---|
| `vercel.json` | Cron يومي `0 4 * * *` UTC = **08:00 صباحًا Asia/Muscat** على `/api/cron/daily-update` |
| `src/app/api/cron/daily-update/route.ts` | مسار Cron؛ يرفض كل طلب بلا `Authorization: Bearer <CRON_SECRET>` (مقارنة ثابتة الزمن، fail-closed) |
| `src/lib/cron-daily.ts` | منطق التحديث اليومي القابل للاختبار والتشغيل اليدوي من الإدارة |
| `src/lib/notifications.ts` | خدمة موحدة: جرس داخل الموقع + Push + بريد، مع تفضيلات ومنع تكرار |
| `src/lib/push.ts` | Web Push بـ VAPID؛ الاشتراكات الميتة (404/410) تُحذف تلقائيًا |
| `src/lib/email.ts` | بريد Resend أو SMTP (Nodemailer)، قوالب عربي RTL/إنجليزي مع تعقيم HTML |
| `src/lib/time.ts` | مصدر التوقيت الواحد: حدود 08:00 مسقط، ختم «آخر تحديث»، نوافذ الانتهاء |
| `src/lib/db.ts` | Prisma Client singleton |
| `public/sw.js` | Service Worker: عرض Push وفتح رابط داخلي فقط عند النقر |
| `tests/unit/time.test.mjs` | 6 اختبارات توقيت مسقط — كلها ناجحة |
| `package.json` / `tsconfig.json` | تبعيات المرحلة (Next/Prisma/web-push/nodemailer) وإعدادات TypeScript |

## خطوات التشغيل اليومي (`runDailyUpdate`)

1. **قفل تشغيل واحد:** صف `UpdateLog` حديث غير منتهٍ يمنع التزامن
   (بديل خفيف عن Redis؛ عند تعدد نسخ الخادم يُستبدل بقفل Redis).
2. **إنهاء المنتهي:** كل `ACTIVE/ENDING_SOON` تجاوز `freeUntil` يصير
   `EXPIRED` ويُسجَّل انتقاله في `UpdateLog`.
3. **وسم العاجل:** ما ينتهي خلال 24 ساعة يصير `ENDING_SOON`
   (شريط «تنتهي قريبًا» في الرئيسية).
4. **الجديد اليوم:** عروض `discoveredAt` منذ حدّ الأمس 08:00 مسقط
   تُشعَر بها حسابات `notifyNewOffers` مع فلترة منصاتها المفضلة
   (قائمة فارغة = كل المنصات).
5. **قبل الانتهاء:** مفضِّلو العرض (`notifyBeforeEnd`) يُنبَّهون قبل
   `endingSoonHours` ساعة من `freeUntil` (افتراضي 12).
6. **المزال/المنتهي:** عروض `REMOVED` في النافذة والمنتهية في هذا
   التشغيل تُشعَر بها مفضِّلوها (`notifyRemoved`).
7. **الختم:** ملخص عددي كامل في `UpdateLog.summary`، و
   `lastSuccessfulUpdate()` يغذي «آخر تحديث: [التاريخ] الساعة 8:00
   صباحًا بتوقيت سلطنة عُمان» أعلى الموقع.

## قواعد الإشعارات

- **منع التكرار:** صف الجرس بـ `dedupeKey` فريد هو القفل؛ إعادة
  تشغيل Cron أو التشغيل اليدوي لا يعيد إرسال أي قناة (P2002 = تخطٍّ).
- **التفضيلات تحكم:** قنوات (جرس/Push/بريد) وأنواع أحداث ومنصات
  ومهلة قبل الانتهاء من `NotificationPreference`؛ غياب الصف = الكل مفعّل.
- **البريد للمحقق فقط:** لا يُرسل لمن لم يؤكد بريده.
- **فشل قناة لا يُسقط الباقي:** كل قناة تُسجَّل نتيجتها، وصفوف
  `PUSH/EMAIL` في `Notification` سجل إرسال مقروء مسبقًا لا يزحم الجرس.
- **بلا إعدادات = تخطٍّ هادئ:** غياب مفاتيح VAPID أو مزود البريد
  يجعل القناة `skipped` ولا يفشل Cron.
- **لغة المستخدم:** عنوان/نص Push والبريد بلغة حسابه (عربي افتراضيًا).

## متغيرات البيئة المطلوبة (قيمها عند النشر — مرحلة 5)

```
CRON_SECRET=            # سر مسار Cron (Vercel يرسله Bearer تلقائيًا)
DATABASE_URL=           # PostgreSQL
NEXT_PUBLIC_SITE_URL=   # مثال: https://freezo.goldenzo.com
VAPID_PUBLIC_KEY=       # تولَّد بـ: npx web-push generate-vapid-keys
VAPID_PRIVATE_KEY=
VAPID_SUBJECT=          # mailto:...
RESEND_API_KEY=         # أو بديلًا: SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS
EMAIL_FROM=             # مثال: Freezo Offers <alerts@…>
```

## ما ينتظر المراحل التالية

- تسجيل اشتراك Push من المتصفح (`/api/push/subscribe`) وجرس الواجهة
  وتفضيلات الحساب: المرحلة 4.
- بث الإدارة الجماعي يستخدم `notifyMany` نفسها: المرحلة 4.
- `.env.example` الكامل وSecurity Headers وخطوات Vercel/VPS: المرحلة 5.
- بديل VPS للجدولة: `crontab` بسطر `0 4 * * * curl -H "Authorization: Bearer $CRON_SECRET" https://…/api/cron/daily-update`.
