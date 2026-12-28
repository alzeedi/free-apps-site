# المرحلة 2 — قاعدة البيانات (Prisma + PostgreSQL)

المخطط الكامل في [`prisma/schema.prisma`](../prisma/schema.prisma).
الجداول المطلوبة كلها موجودة: `User`, `Offer`, `Platform`, `OurApp`,
`Favorite`, `Notification`, `SupportTicket`, `TicketReply`, `UpdateLog` —
ومعها جداول المصادقة والإشعارات اللازمة فعليًا (`Account`, `Session`,
`RefreshToken`, `VerificationToken`, `NotificationPreference`,
`PushSubscription`).

## الجداول وعلاقاتها

| الجدول | الغرض | علاقات رئيسية |
|---|---|---|
| `User` | حسابات الأعضاء والأدمن (`role`) | 1‑N مع كل جداول المستخدم |
| `Account` | ربط Google/Apple (Auth.js) | N‑1 `User`، فريد `(provider, providerAccountId)` |
| `Session` | جلسات قاعدة البيانات، توكن مجزّأ | N‑1 `User` |
| `RefreshToken` | Refresh دوّار بعائلات وكشف إعادة استخدام | N‑1 `User` |
| `VerificationToken` | تحقق بريد / إعادة تعيين، مجزّأ وأحادي الاستعمال | مستقل (بالبريد) |
| `Platform` | Apple/Android/Windows/macOS/PS/Xbox/Switch | 1‑N `Offer`، M‑N تفضيلات |
| `Offer` | عرض مجاني مؤقت: سعر قبل، `freeUntil`، حالة، رابط متجر رسمي | N‑1 `Platform`، 1‑N `Favorite` |
| `OurApp` | تطبيقاتنا وألعابنا وروابط تحميلها | مستقل عن العروض |
| `Favorite` | مفضلة المستخدم + تنبيه قبل الانتهاء | فريد `(userId, offerId)` |
| `NotificationPreference` | قنوات/أنواع/منصات التنبيه لكل مستخدم | 1‑1 `User`، M‑N `Platform` |
| `Notification` | إشعار داخل الموقع/Push/بريد مع `dedupeKey` | N‑1 `User` |
| `PushSubscription` | اشتراكات Web Push لكل جهاز/متصفح | N‑1 `User`، `endpoint` فريد |
| `SupportTicket` | تذاكر دعم الأعضاء والزوار | N‑1 `User` (SetNull عند الحذف) |
| `TicketReply` | ردود التذكرة (مستخدم/إدارة) | N‑1 `SupportTicket` |
| `UpdateLog` | سجل Cron اليومي والانتقالات والبث | مصدر ختم «آخر تحديث» |

## قرارات مهمة

1. **التوقيت:** كل `DateTime` بصيغة UTC في PostgreSQL. «اليوم» و«ينتهي
   قريبًا» و«آخر تحديث 8:00 صباحًا» تُحسب في `lib/time.ts` بتوقيت
   `Asia/Muscat` — لا توقيت محلي داخل القاعدة أبدًا.
2. **حالة العرض وCron:** `Offer.status` ∈
   `ACTIVE/ENDING_SOON/EXPIRED/REMOVED`. Cron الساعة 08:00 مسقط
   (`0 4 * * *` UTC، المرحلة 3) يحوّل ما تجاوز `freeUntil` إلى
   `EXPIRED`، وما ينتهي خلال 24 ساعة إلى `ENDING_SOON`، ويسجّل كل
   انتقال في `UpdateLog` — فلا تتغير حالة بلا أثر قابل للتدقيق.
3. **منع تكرار العرض:** قيد فريد `(store, storeAppId)` يمنع إدخال
   التطبيق نفسه من المتجر نفسه مرتين؛ إعادة رصده بعد انتهائه تحدّث
   الصف نفسه بموعد `freeUntil` جديد بدل صف مكرر.
4. **روابط رسمية فقط:** `storeUrl` إلزامي، وطبقة الخدمة تتحقق أن نطاقه
   ضمن allowlist المتجر المعلن (`apps.apple.com`, `play.google.com`,
   `store.steampowered.com` …) قبل الحفظ. `StoreCode.DIRECT` محجوز
   لروابط `OurApp` ولا يُقبل في `Offer`.
5. **الأمان:** `passwordHash` بـ Argon2id فقط، وكل التوكنات
   (جلسة/تحديث/تحقق) تُخزن مجزّأة SHA-256. `RefreshToken.familyId`
   يكشف سرقة التوكن: إعادة استخدام توكن مُلغى تلغي العائلة كلها.
6. **حذف الحساب:** حذف `User` يزيل حساباته وجلساته ومفضلته وإشعاراته
   واشتراكات Push فعليًا (Cascade)، بينما تبقى تذاكر الدعم بلا هوية
   (`SetNull`) للسجل التشغيلي — تنفيذًا لشرط حذف البيانات في المتاجر.
7. **إشعارات بلا تكرار:** `Notification.dedupeKey` الفريد يمنع إرسال
   «ينتهي قريبًا» نفسه مرتين عند إعادة تشغيل Cron أو تشغيله يدويًا.
   التفضيلات (منصات/قنوات/أنواع/ساعات قبل الانتهاء) في جدول مستقل
   1‑1 حتى لا تتضخم صفوف `User`.
8. **ثنائية اللغة بلا جدول ترجمات:** حقول `*Ar/*En` في `Offer` و
   `OurApp` و`Notification` — أبسط للـ MVP والاستعلامات، والترحيل
   لجدول ترجمات ممكن لاحقًا دون كسر الروابط (`slug` ثابت).
9. **فهارس على مسارات الاستعلام الحقيقية:** `(status, freeUntil)`
   لشريط العاجل وCron، `(platformId, status)` لصفحات المنصات،
   `(userId, readAt, createdAt)` لجرس الإشعارات، `(kind, startedAt)`
   لختم آخر تحديث.
10. **إحصائيات خفيفة:** `viewCount/clickCount` عدّادات على الصف نفسه
    للوحة الإدارة؛ تحليلات أعمق (زيارات/مصادر) تأتي من مزود تحليلات
    خارجي في مرحلة النشر، لا من تضخيم القاعدة.

## ما ينتظر المراحل التالية

- الهجرات والبذرة (`migrations/`, `seed.ts`) تُولَّد عند بدء المرحلة 4
  مع أول تشغيل فعلي لـ Prisma — لا قاعدة حية ولا نشر الآن.
- منطق Cron والإشعارات الذي يقرأ/يكتب هذه الجداول هو المرحلة 3،
  بانتظار موافقة عبود.
