import assert from "node:assert/strict";
import path from "node:path";
import { pathToFileURL } from "node:url";

const repoDir = path.resolve(process.argv[2] || process.cwd());
const mwUrl = pathToFileURL(path.join(repoDir, "functions", "_middleware.js")).href;
const { isConfirmedGone, PENDING_GSC_REVIEW_PATHS, onRequest } = await import(mwUrl);

// 1. Confirmed retired prefixes & paths MUST return 410
const mustBeGone = [
  "/tag/100-continue/",
  "/tag/how-to-install-mysql-in-ubantu/",
  "/category/seo/",
  "/category/programming/",
  "/author/admin/",
  "/advertise",
  "/advertise/",
  "/mysql-basics-defination-types-languages-and-importance/",
  "/python-what-it-is-exactly-its-applications-and-usages/",
  "/google-adx-what-it-is-its-elegibility-criteria-features-and-how-to-get-adx-account/",
];
for (const p of mustBeGone) {
  assert.equal(isConfirmedGone(p), true, `Expected 410 for ${p}`);
}

// 2. ALL 8 INVESTIGATE posts MUST NOT return 410 (held pending GSC review)
assert.equal(PENDING_GSC_REVIEW_PATHS.length, 8, "Expected exactly 8 PENDING_GSC_REVIEW_PATHS");
for (const p of PENDING_GSC_REVIEW_PATHS) {
  assert.equal(isConfirmedGone(p), false, `INVESTIGATE post must NOT be 410: ${p}`);
  assert.equal(isConfirmedGone(p + "/"), false, `INVESTIGATE post (trailing slash) must NOT be 410: ${p}/`);
}

// 3. Active site paths & migrated guide targets MUST NOT return 410
const mustStayLive = [
  "/",
  "/tools/",
  "/tools/link-checker/",
  "/guides/",
  "/guides/upi-fraud-action-plan/",
  "/guides/google-find-my-device-setup/",
  "/guides/google-safe-browsing-transparency-report/",
  "/privacy-policy/",
  "/about/",
  "/contact/",
];
for (const p of mustStayLive) {
  assert.equal(isConfirmedGone(p), false, `Active URL must NOT be 410: ${p}`);
}

// 4. Full onRequest handler test
const goneResp = await onRequest({
  request: new Request("https://cybercityhelp.in/tag/how-to-install-mysql-in-ubantu/"),
  next: async () => new Response("OK", { status: 200 }),
});
assert.equal(goneResp.status, 410);
assert.equal(goneResp.headers.get("X-Robots-Tag"), "noindex, follow");

const heldResp = await onRequest({
  request: new Request("https://cybercityhelp.in/google-adsense-what-it-is-what-its-requirements-how-to-get-started-with-google-adsense/"),
  next: async () => new Response("PASSTHROUGH", { status: 200 }),
});
assert.equal(heldResp.status, 200);
assert.equal(await heldResp.text(), "PASSTHROUGH");

console.log("ALL MIDDLEWARE UNIT TESTS PASSED (410 confirmed paths active, 8 INVESTIGATE posts held inactive, live paths untouched)");
