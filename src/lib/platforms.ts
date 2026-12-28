export const PLATFORMS = [
  { code: "APPLE_IOS", slug: "apple", nameAr: "آبل — آيفون وآيباد", nameEn: "Apple — iPhone & iPad", icon: "🍎" },
  { code: "ANDROID", slug: "android", nameAr: "أندرويد — Google Play", nameEn: "Android — Google Play", icon: "🤖" },
  { code: "WINDOWS", slug: "windows", nameAr: "ويندوز", nameEn: "Windows", icon: "🪟" },
  { code: "MACOS", slug: "macos", nameAr: "ماك", nameEn: "macOS", icon: "💻" },
  { code: "PLAYSTATION", slug: "playstation", nameAr: "بلايستيشن PS4/PS5", nameEn: "PlayStation PS4/PS5", icon: "🎮" },
  { code: "XBOX", slug: "xbox", nameAr: "إكس بوكس", nameEn: "Xbox", icon: "🕹️" },
  { code: "NINTENDO_SWITCH", slug: "switch", nameAr: "نينتندو سويتش", nameEn: "Nintendo Switch", icon: "🔴" },
] as const;
export type PlatformCodeT = (typeof PLATFORMS)[number]["code"];
export const platformBySlug = (s: string) => PLATFORMS.find((p) => p.slug === s);
export const platformByCode = (c: string) => PLATFORMS.find((p) => p.code === c);

/** نطاقات المتاجر الرسمية فقط — أي رابط عرض خارجها يُرفض. */
export const STORE_HOSTS: Record<string, string[]> = {
  APP_STORE: ["apps.apple.com", "itunes.apple.com"],
  MAC_APP_STORE: ["apps.apple.com", "itunes.apple.com"],
  GOOGLE_PLAY: ["play.google.com"],
  MICROSOFT_STORE: ["apps.microsoft.com", "microsoft.com", "xbox.com"],
  STEAM: ["store.steampowered.com"],
  EPIC_GAMES: ["store.epicgames.com", "epicgames.com"],
  GOG: ["gog.com", "www.gog.com"],
  PLAYSTATION_STORE: ["store.playstation.com", "playstation.com"],
  XBOX_STORE: ["xbox.com", "www.xbox.com", "apps.microsoft.com"],
  NINTENDO_ESHOP: ["nintendo.com", "www.nintendo.com"],
};
export function isOfficialStoreUrl(store: string, url: string): boolean {
  try {
    const u = new URL(url);
    if (u.protocol !== "https:") return false;
    const hosts = STORE_HOSTS[store] ?? [];
    return hosts.some((h) => u.hostname === h || u.hostname.endsWith("." + h));
  } catch { return false; }
}
