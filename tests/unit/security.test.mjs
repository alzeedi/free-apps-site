import { test } from "node:test";
import assert from "node:assert/strict";
import config from "../../next.config.mjs";
test("security headers present", async () => {
  const [rule] = await config.headers();
  const keys = rule.headers.map(h => h.key);
  for (const k of ["Content-Security-Policy","Strict-Transport-Security","X-Frame-Options","X-Content-Type-Options","Referrer-Policy","Permissions-Policy"])
    assert.ok(keys.includes(k), k);
  const csp = rule.headers.find(h => h.key === "Content-Security-Policy").value;
  assert.match(csp, /frame-ancestors 'none'/);
  assert.match(csp, /object-src 'none'/);
  assert.equal(config.poweredByHeader, false);
});
