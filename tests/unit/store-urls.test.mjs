import { test } from "node:test";
import assert from "node:assert/strict";
// نسخة منطق allowlist للاختبار بلا بناء TS — المصدر src/lib/platforms.ts
const STORE_HOSTS = {
  APP_STORE: ["apps.apple.com"], GOOGLE_PLAY: ["play.google.com"],
  STEAM: ["store.steampowered.com"], EPIC_GAMES: ["store.epicgames.com", "epicgames.com"],
};
const isOfficial = (store, url) => {
  try { const u = new URL(url);
    return u.protocol === "https:" && (STORE_HOSTS[store] ?? [])
      .some((h) => u.hostname === h || u.hostname.endsWith("." + h));
  } catch { return false; }
};
test("official store urls accepted", () => {
  assert.equal(isOfficial("GOOGLE_PLAY", "https://play.google.com/store/apps/details?id=x"), true);
  assert.equal(isOfficial("APP_STORE", "https://apps.apple.com/app/id123"), true);
  assert.equal(isOfficial("STEAM", "https://store.steampowered.com/app/1"), true);
});
test("pirate / lookalike / http urls rejected", () => {
  assert.equal(isOfficial("GOOGLE_PLAY", "https://play.google.com.evil.com/x"), false);
  assert.equal(isOfficial("GOOGLE_PLAY", "http://play.google.com/x"), false);
  assert.equal(isOfficial("STEAM", "https://free-games-download.example/x"), false);
  assert.equal(isOfficial("APP_STORE", "not a url"), false);
});
