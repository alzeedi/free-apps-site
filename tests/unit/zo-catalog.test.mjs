import test from "node:test"; import assert from "node:assert";
import { readFileSync } from "node:fs";
const src = readFileSync(new URL("../../src/lib/zo-catalog.ts", import.meta.url), "utf8");
const slugs = [...src.matchAll(/"slug": "([^"]+)"/g)].map((m) => m[1]);
test("45 unique products, 32 apps + 13 games", () => {
  assert.equal(slugs.length, 45); assert.equal(new Set(slugs).size, 45);
  assert.equal((src.match(/"contentType": "APP"/g) ?? []).length, 32);
  assert.equal((src.match(/"contentType": "GAME"/g) ?? []).length, 13);
});
test("no Tradezo, no aab/source/key links", () => {
  assert.ok(!/tradezo/i.test(src)); assert.ok(!/\.aab|\.jks|keystore/i.test(src));
});
