import { test } from "node:test";
import assert from "node:assert/strict";
import {
  lastDailyUpdateBoundary,
  newOffersWindowStart,
  isEndingWithin,
  muscatDayKey,
  lastUpdateStamp,
  DAILY_CRON_UTC,
} from "../../src/lib/time.ts";

test("cron schedule is 08:00 Muscat = 04:00 UTC", () => {
  assert.equal(DAILY_CRON_UTC, "0 4 * * *");
});

test("boundary at exactly 08:00 Muscat (04:00 UTC) is that moment", () => {
  const now = new Date("2026-12-29T04:00:00Z");
  assert.equal(lastDailyUpdateBoundary(now).toISOString(), "2026-12-29T04:00:00.000Z");
  assert.equal(newOffersWindowStart(now).toISOString(), "2026-12-28T04:00:00.000Z");
});

test("before 08:00 Muscat the boundary is yesterday 08:00 Muscat", () => {
  const now = new Date("2026-12-29T01:00:00Z"); // 05:00 مسقط
  assert.equal(lastDailyUpdateBoundary(now).toISOString(), "2026-12-28T04:00:00.000Z");
});

test("ending-soon window respects per-user hours", () => {
  const now = new Date("2026-12-29T04:00:00Z");
  assert.equal(isEndingWithin(new Date("2026-12-29T15:00:00Z"), now, 12), true);
  assert.equal(isEndingWithin(new Date("2026-12-29T17:00:00Z"), now, 12), false);
  assert.equal(isEndingWithin(new Date("2026-12-29T03:00:00Z"), now, 12), false);
});

test("muscat day key rolls at midnight Muscat, not UTC", () => {
  assert.equal(muscatDayKey(new Date("2026-12-29T19:59:00Z")), "2026-12-29"); // 23:59 مسقط
  assert.equal(muscatDayKey(new Date("2026-12-29T20:01:00Z")), "2026-12-30"); // 00:01 مسقط
});

test("last-update stamp mentions 8:00 Muscat", () => {
  const stamp = lastUpdateStamp(new Date("2026-12-29T04:00:00Z"), "ar");
  assert.match(stamp, /آخر تحديث/);
  assert.match(stamp, /8:00 صباحًا بتوقيت سلطنة عُمان/);
});
