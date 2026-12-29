import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, t } from "@/lib/utils";
import { zoGame } from "@/lib/zo-game";

export const metadata = {
  title: "Zo 1.7.2 — تحميل اللعبة",
  description: "صفحة تحميل لعبة Zo الرسمية للأندرويد: عالم ثلاثي الأبعاد تبنيه وتلعب فيه مع أصدقائك.",
};

export default async function ZoPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const apkReady = Boolean(zoGame.apkUrl);
  return (
    <div className="detail">
      <div>
        <p><Link className="muted" href={`/${locale}/our-apps`}>
          {t(locale, "تطبيقاتنا وألعابنا", "Our apps & games")}</Link></p>
        <div className="detail-head">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="icon" src={zoGame.iconUrl} alt="Zo" />
          <div>
            <h1 style={{ fontSize: "clamp(26px,3.6vw,38px)", margin: "0 0 6px" }}>Zo</h1>
            <p className="muted" style={{ margin: 0 }}>
              {t(locale, "عالم ثلاثي الأبعاد تبنيه وتلعب فيه مع أصدقائك",
                "A 3D world you build and play in with your friends")}</p>
            <p style={{ margin: "10px 0 0", display: "flex", gap: 10, flexWrap: "wrap" }}>
              <span className="badge">{t(locale, "لعبة", "Game")}</span>
              <span className="badge plain">{t(locale, "إصدار ", "v")}{zoGame.version}</span>
              <span className="badge plain">Android</span>
            </p>
          </div>
        </div>
        <section style={{ margin: "30px 0 0" }}>
          <h2>{t(locale, "عن اللعبة", "About")}</h2>
          <p className="prose">{t(locale,
            "ابنِ عالمك بقطع ملونة، شاركه مع اللاعبين، والعب ألعابًا مصغّرة: سباق جمع العملات، أرضية الحمم، والغميضة. أصدقاء ودعوات غرف ومهام يومية وحركات اجتماعية، بالعربية والإنجليزية.",
            "Build your world with colorful blocks, share it with players, and play mini-games: coin race, floor is lava, and hide & seek. Friends, room invites, daily quests and emotes, in Arabic and English.")}</p>
          <h2 style={{ marginTop: 26 }}>{t(locale, "قريبًا على المتاجر", "Coming to stores")}</h2>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 12 }}>
            {zoGame.stores.map((s) => s.url ? (
              <a key={s.id} className="btn ghost" href={s.url} target="_blank" rel="noopener noreferrer">
                {locale === "ar" ? s.nameAr : s.nameEn}</a>
            ) : (
              <span key={s.id} className="btn ghost" aria-disabled="true"
                style={{ opacity: 0.55, pointerEvents: "none" }}>
                {locale === "ar" ? s.nameAr : s.nameEn} · {t(locale, "قريبًا", "Soon")}</span>
            ))}
          </div>
        </section>
      </div>
      <aside className="action-card" aria-label={t(locale, "تحميل اللعبة", "Download the game")}>
        <span className="price-free" style={{ fontSize: 28 }}>
          {t(locale, "تحميل مباشر", "Direct download")}</span>
        {apkReady ? (
          <a className="btn green" href={zoGame.apkUrl!} download>
            ⬇ {t(locale, "تحميل الأندرويد APK", "Download Android APK")}</a>
        ) : (
          <button className="btn green" disabled aria-disabled="true"
            style={{ opacity: 0.55, cursor: "not-allowed" }}>
            ⬇ {t(locale, "التحميل يُجهَّز الآن", "Download being prepared")}</button>
        )}
        <a className="btn ghost" href={zoGame.privacyUrl} target="_blank" rel="noopener noreferrer">
          🔒 {t(locale, "سياسة الخصوصية", "Privacy policy")}</a>
        <div>
          <div className="spec-row"><span>{t(locale, "الإصدار", "Version")}</span>
            <b>{zoGame.version} ({zoGame.versionCode})</b></div>
          <div className="spec-row"><span>{t(locale, "حجم الملف", "File size")}</span>
            <b>{zoGame.apkSize ?? t(locale, "يُعلن عند الإطلاق", "Announced at launch")}</b></div>
          <div className="spec-row"><span>{t(locale, "آخر تحديث", "Last updated")}</span>
            <b>{zoGame.updatedAt}</b></div>
          <div className="spec-row"><span>{t(locale, "النظام", "Platform")}</span>
            <b>Android</b></div>
        </div>
      </aside>
    </div>
  );
}
