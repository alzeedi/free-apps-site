// إرسال البريد: Resend أولًا إن وُجد مفتاحه، وإلا SMTP عبر Nodemailer.
// بلا إعدادات يُتخطى الإرسال بهدوء (skipped) ولا يفشل Cron بسببه.
// الأسرار من البيئة فقط: RESEND_API_KEY / SMTP_HOST / SMTP_PORT /
// SMTP_USER / SMTP_PASS / EMAIL_FROM — انظر docs/03-automation-notifications.md

export interface EmailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
}

export type SendResult =
  | { status: "sent"; provider: "resend" | "smtp" }
  | { status: "skipped"; reason: string }
  | { status: "failed"; error: string };

export function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

const FROM = () => process.env.EMAIL_FROM ?? "Freezo Offers <no-reply@example.com>";

async function sendViaResend(msg: EmailMessage, apiKey: string): Promise<SendResult> {
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: FROM(),
        to: [msg.to],
        subject: msg.subject,
        html: msg.html,
        text: msg.text,
      }),
    });
    if (!res.ok) return { status: "failed", error: `Resend HTTP ${res.status}` };
    return { status: "sent", provider: "resend" };
  } catch (err) {
    return { status: "failed", error: err instanceof Error ? err.message : String(err) };
  }
}

async function sendViaSmtp(msg: EmailMessage): Promise<SendResult> {
  try {
    // استيراد ديناميكي: Nodemailer اختياري لمن يستخدم Resend فقط.
    const nodemailer = (await import("nodemailer")).default;
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT ?? 587),
      secure: process.env.SMTP_SECURE === "true",
      auth:
        process.env.SMTP_USER && process.env.SMTP_PASS
          ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS }
          : undefined,
    });
    await transporter.sendMail({
      from: FROM(),
      to: msg.to,
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
    });
    return { status: "sent", provider: "smtp" };
  } catch (err) {
    return { status: "failed", error: err instanceof Error ? err.message : String(err) };
  }
}

export async function sendEmail(msg: EmailMessage): Promise<SendResult> {
  if (process.env.RESEND_API_KEY) return sendViaResend(msg, process.env.RESEND_API_KEY);
  if (process.env.SMTP_HOST) return sendViaSmtp(msg);
  return { status: "skipped", reason: "no email provider configured" };
}

/** قالب بريد إشعار ثنائي اللغة؛ العربية RTL افتراضيًا. */
export function notificationEmail(opts: {
  locale: "ar" | "en";
  title: string;
  body: string;
  linkUrl?: string | null;
  siteUrl: string;
}): { subject: string; html: string; text: string } {
  const dir = opts.locale === "ar" ? "rtl" : "ltr";
  const cta = opts.locale === "ar" ? "عرض التفاصيل" : "View details";
  const footer =
    opts.locale === "ar"
      ? "تصلك هذه الرسالة لأنك فعّلت تنبيهات العروض. عدّل تفضيلاتك من لوحة حسابك."
      : "You receive this because offer alerts are enabled. Manage preferences in your dashboard.";
  const link = opts.linkUrl ? `${opts.siteUrl}${opts.linkUrl}` : opts.siteUrl;
  const html = `<!doctype html><html lang="${opts.locale}" dir="${dir}"><body style="font-family:system-ui,sans-serif;line-height:1.7">
<h2>${escapeHtml(opts.title)}</h2>
<p>${escapeHtml(opts.body)}</p>
<p><a href="${escapeHtml(link)}" style="display:inline-block;padding:10px 18px;background:#0f766e;color:#fff;border-radius:8px;text-decoration:none">${cta}</a></p>
<p style="color:#666;font-size:13px">${footer}</p>
</body></html>`;
  return {
    subject: opts.title,
    html,
    text: `${opts.title}\n\n${opts.body}\n\n${link}\n\n${footer}`,
  };
}
