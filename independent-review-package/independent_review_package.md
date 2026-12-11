# Independent Implementation Review Package — CyberCityHelp.in

**Prepared:** December 12, 2026  
**Repository:** `https://github.com/akash-pandit04/CyberCityHelp.in` (local review branch)  
**Repository State:** Strictly local uncommitted changes on top of baseline commit `e84e61ed61d7dda1c8d97b4b4e023269efaaf383` (**no commit, no push, no deploy, no DNS/WordPress/AdSense changes**).

---

## 1. Downloadable Patch, Source Archive & All-in-One Bundle

All review artifacts are stored outside the Git repository inside the conversation artifact directory so the working tree remains 100% untouched:

- **Complete Unified Patch (27 modified + 7 new files including binary PNGs):**  
  [cybercityhelp_remediation.patch](./cybercityhelp_remediation.patch)
- **Text-Only Unified Patch (ideal for direct upload/reading in ChatGPT):**  
  [cybercityhelp_remediation_text.patch](./cybercityhelp_remediation_text.patch)
- **Complete Source Archive (all 37 working-tree files, excluding `.git/`):**  
  [cybercityhelp-in_source.zip](./cybercityhelp-in_source.zip)

---

## 2 & 3. Baseline Commit SHA, `git status --short`, and `git diff --check`

```text
BASELINE_HEAD_SHA=e84e61ed61d7dda1c8d97b4b4e023269efaaf383
=== git log -1 ===
e84e61ed61d7dda1c8d97b4b4e023269efaaf383
Akash Kumar Pandit <110347257+akash-pandit04@users.noreply.github.com>
Sat Dec 12 01:36:12 2026 +0530
Add CyberCityHelp.in static cyber safety toolkit, tools, and guides

=== git status --short ===
M 404.html
 M README.md
 M about/index.html
 M assets/css/styles.css
 M assets/js/tools.js
 M contact/index.html
 M disclaimer/index.html
 M guides/block-lost-stolen-phone-ceir/index.html
 M guides/check-sim-cards-on-aadhaar-tafcop/index.html
 M guides/digital-arrest-scam-india/index.html
 M guides/file-cybercrime-complaint-india/index.html
 M guides/hacked-whatsapp-instagram-recovery/index.html
 M guides/index.html
 M guides/qr-code-payment-scams/index.html
 M guides/telegram-task-job-scams/index.html
 M guides/upi-banking-security-checklist/index.html
 M guides/upi-fraud-action-plan/index.html
 M guides/whatsapp-apk-scam-removal/index.html
 M index.html
 M privacy-policy/index.html
 M robots.txt
 M sitemap.xml
 M terms/index.html
 M tools/index.html
 M tools/link-checker/index.html
 M tools/password-tool/index.html
 M tools/scam-quiz/index.html
?? _redirects
?? assets/img/apple-touch-icon.png
?? assets/img/favicon-32x32.png
?? assets/img/og-image.png
?? functions/
?? guides/google-find-my-device-setup/
?? guides/google-safe-browsing-transparency-report/

=== git diff --check (exit code 0) ===
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'assets/css/styles.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'assets/js/tools.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'robots.txt', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'sitemap.xml', LF will be replaced by CRLF the next time Git touches it
```

*(Summary: Exit code of `git diff --check` is **`0`** — zero trailing-whitespace errors, zero conflict markers. The 5 `LF will be replaced by CRLF` lines are standard Windows `core.autocrlf=true` informational notices.)*

---

## 4. Exact Test Commands & Verbatim Outputs

```text
### Automated HTML/SEO/Link/Sitemap/_redirects Check
Command: python C:\Users\Akash Pandit\.gemini\antigravity\brain\be5b22aa-b741-4ea5-8b09-f2ebec117a37\scratch\verify_remediation.py
Exit Code: 0
STDOUT:
HTML pages found: 24
Sitemap URLs: 23
_redirects rules: 9

--- PAGE STATS ---
  404.html                                                 | words=  47 | title=33c | desc=129c | schema=[]
  about/index.html                                         | words= 389 | title=46c | desc=142c | schema=['Organization', 'BreadcrumbList']
  contact/index.html                                       | words= 202 | title=29c | desc=147c | schema=['BreadcrumbList']
  disclaimer/index.html                                    | words= 259 | title=29c | desc=142c | schema=['BreadcrumbList']
  guides/block-lost-stolen-phone-ceir/index.html           | words= 776 | title=49c | desc=151c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/check-sim-cards-on-aadhaar-tafcop/index.html      | words= 673 | title=54c | desc=143c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/digital-arrest-scam-india/index.html              | words= 732 | title=47c | desc=148c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/file-cybercrime-complaint-india/index.html        | words= 793 | title=51c | desc=149c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/google-find-my-device-setup/index.html            | words= 872 | title=52c | desc=150c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/google-safe-browsing-transparency-report/index.html | words= 637 | title=59c | desc=144c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/hacked-whatsapp-instagram-recovery/index.html     | words= 769 | title=55c | desc=143c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/index.html                                        | words= 447 | title=54c | desc=155c | schema=['CollectionPage', 'BreadcrumbList']
  guides/qr-code-payment-scams/index.html                  | words= 795 | title=52c | desc=142c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/telegram-task-job-scams/index.html                | words= 754 | title=50c | desc=149c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/upi-banking-security-checklist/index.html         | words= 733 | title=51c | desc=147c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/upi-fraud-action-plan/index.html                  | words=1065 | title=53c | desc=152c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/whatsapp-apk-scam-removal/index.html              | words= 733 | title=50c | desc=153c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  index.html                                               | words= 866 | title=59c | desc=150c | schema=['WebSite', 'Organization', 'FAQPage']
  privacy-policy/index.html                                | words= 603 | title=33c | desc=149c | schema=['BreadcrumbList']
  terms/index.html                                         | words= 295 | title=31c | desc=140c | schema=['BreadcrumbList']
  tools/index.html                                         | words= 361 | title=52c | desc=145c | schema=['BreadcrumbList']
  tools/link-checker/index.html                            | words= 434 | title=53c | desc=149c | schema=['WebApplication', 'BreadcrumbList', 'FAQPage']
  tools/password-tool/index.html                           | words= 456 | title=56c | desc=132c | schema=['WebApplication', 'BreadcrumbList', 'FAQPage']
  tools/scam-quiz/index.html                               | words= 431 | title=47c | desc=143c | schema=['WebApplication', 'BreadcrumbList']

ALL AUTOMATED CHECKS PASSED: 0 errors across 24 HTML pages, sitemap.xml, and _redirects!
STDERR:
(empty)

### Node Syntax Check: assets/js/main.js
Command: node --check C:\Users\Akash Pandit\.gemini\antigravity\scratch\cybercityhelp-in\assets\js\main.js
Exit Code: 0
STDOUT:
(empty)
STDERR:
(empty)

### Node Syntax Check: assets/js/tools.js
Command: node --check C:\Users\Akash Pandit\.gemini\antigravity\scratch\cybercityhelp-in\assets\js\tools.js
Exit Code: 0
STDOUT:
(empty)
STDERR:
(empty)

### Node Syntax Check: functions/_middleware.js
Command: node --check C:\Users\Akash Pandit\.gemini\antigravity\scratch\cybercityhelp-in\functions\_middleware.js
Exit Code: 0
STDOUT:
(empty)
STDERR:
(empty)

### Cloudflare Pages Middleware Unit Test
Command: node C:\Users\Akash Pandit\.gemini\antigravity\brain\be5b22aa-b741-4ea5-8b09-f2ebec117a37\scratch\test_middleware.mjs
Exit Code: 0
STDOUT:
ALL MIDDLEWARE UNIT TESTS PASSED (410 confirmed paths active, 8 INVESTIGATE posts held inactive, live paths untouched)
STDERR:
(node:4720) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///C:/Users/Akash%20Pandit/.gemini/antigravity/scratch/cybercityhelp-in/functions/_middleware.js is not specified and it doesn't parse as CommonJS.
Reparsing as ES module because module syntax was detected. This incurs a performance overhead.
To eliminate this warning, add "type": "module" to \\?\C:\Users\Akash Pandit\.gemini\antigravity\scratch\package.json.
(Use `node --trace-warnings ...` to show where the warning was created)
```

---

## 5. Browser QA Screenshots (Desktop `1280x800` & Mobile `375x812`)

All screenshots below were captured against the live local preview (`http://localhost:8765/`) after remediation with zero console errors and zero failed network requests:

### 5.1 Desktop (`1280x800`) — Emergency Wizard Anchor Offset (`y = 84.1px`), `#0f766e` AA Contrast & Jio `*413` / `##002#` Checklist
![Desktop 1280x800 Emergency Wizard showing sticky header clearance and Jio *413 call-forwarding step](./screenshots/qa_desktop_1280x800_wizard_jio_offset.png)

### 5.2 Mobile (`375x812`) — `/tools/link-checker/` Zero Horizontal Overflow, Clean Header (`Menu` Visible, No `.brand-badge` Overlap) & `https://paytm.com/login` → `Low Risk (0/100)`
![Mobile 375x812 Link Checker showing clean header, zero overflow, and paytm.com Low Risk 0/100](./screenshots/qa_mobile_375x812_link_checker_paytm.png)

### 5.3 Desktop (`1280x800`) — Migrated Guide `/guides/google-find-my-device-setup/` (Named Author Akash Pandit + Table)
![Desktop 1280x800 Migrated Google Find My Device Guide](./screenshots/qa_desktop_1280x800_migrated_find_my_device.png)

### 5.4 Desktop (`1280x800`) — `/404.html` Post-Remediation (Fixed `H1→H2` Footer, `#0f766e` Primary CTA, Skip Link)
![Desktop 404.html post-remediation](./screenshots/qa_desktop_404_post_remediation.png)

---

## 6. Complete Verbatim Contents of Key Config, Edge & Migrated Files

### 6.1 `functions/_middleware.js`
```javascript
/**
 * Cloudflare Pages Middleware — Clean HTTP 410 Gone Retirement for Confirmed Legacy WordPress URLs
 *
 * Scope:
 * - Serves HTTP 410 Gone ONLY for confirmed retired URLs:
 *     1. All 250 thin tag archives (/tag/*)
 *     2. All 5 off-topic legacy category archives (/category/*)
 *     3. Legacy author archive (/author/*)
 *     4. Thin /advertise/ page
 *     5. 23 confirmed off-topic legacy posts (Nov-Dec 2025 Python/MySQL/SEO + Jul 2026 Google AdX/Colab/Trends/Analytics)
 *
 * IMPORTANT RESTRICTION:
 * - The 8 recent "INVESTIGATE" posts (Jul-Sep 2026) are intentionally NOT active in CONFIRMED_410_PATHS.
 *   Do NOT move any path from PENDING_GSC_REVIEW_PATHS into CONFIRMED_410_PATHS until its Google Search Console
 *   clicks, impressions, and backlinks have been reviewed and approved for retirement.
 */

const CONFIRMED_410_PREFIXES = [
  "/tag/",
  "/category/",
  "/author/",
];

const CONFIRMED_410_PATHS = new Set([
  // Thin legacy utility page
  "/advertise",

  // 4 Jul 2026 off-topic Google product tutorials (confirmed 410)
  "/google-adx-what-it-is-its-elegibility-criteria-features-and-how-to-get-adx-account",
  "/google-colab-what-it-is-its-features-limitations-and-how-to-get-started",
  "/google-trends-what-it-is-how-it-is-used-for-keyword-research-and-seo",
  "/google-analytics-what-it-is-how-to-use-and-how-to-get-started",

  // 11 Nov-Dec 2025 Python & MySQL tutorials (off-topic)
  "/numpy-library-what-exactly-is-this-how-its-used-in-python",
  "/python-print-function-definition-syntax-methods-and-use-cases",
  "/pycharm-installation-what-is-pycharm-how-to-install-pycharm",
  "/python-installation-how-to-download-and-install-python-idle-software",
  "/python-basics-translators-compilers-and-interpreters-explained",
  "/python-what-it-is-exactly-its-applications-and-usages",
  "/mysql-operators-how-to-use-and-or-and-not-operators-in-mysql",
  "/mysql-concepts-how-to-retrieve-data-using-select-and-where-clauses-in-mysql",
  "/mysql-tutorial-how-to-import-csv-or-sql-files-into-mysql",
  "/mysql-installation-guide-how-to-install-mysql-on-windows-linux-or-ubantu",
  "/mysql-basics-defination-types-languages-and-importance",

  // 8 Nov 2025 generic SEO tutorials (off-topic)
  "/top-8-best-most-powerfull-keyword-research-tools",
  "/keyword-research-basics-defination-benefits-strategies-and-implementation-explained",
  "/keywords-basics-targeting-on-site-paid-intent-keywords-keywords-by-length-explained",
  "/technical-seo-basics-canonicalization-redirects-page-speed-website-optimization-explained",
  "/off-page-seo-basics-domain-authority-page-rank-backlinks-link-building-explained",
  "/on-page-seo-basics-title-keyword-meta-description-eeat-explained",
  "/how-search-engine-works-crawling-indexing-crawler-budget-explained",
  "/what-is-seo-why-seo-is-important-for-businesses-or-brand",
]);

/**
 * INACTIVE / HELD PENDING GSC REVIEW — DO NOT ACTIVATE WITHOUT SEPARATE APPROVAL.
 * These 8 posts are intentionally excluded from HTTP 410 matching.
 */
export const PENDING_GSC_REVIEW_PATHS = Object.freeze([
  "/100-continue-what-it-is-why-it-appears-should-you-worry-about-it",
  "/301-redirection-when-to-use-it-and-when-to-avoid-it-why-it-is-risky-for-seo",
  "/how-to-connect-vps-server-to-command-line-interface",
  "/shared-drive-what-it-is-pros-and-cons-how-to-get-a-shared-drive",
  "/google-ads-what-it-is-features-keyword-planner-how-to-get-started",
  "/google-workspace-what-it-is-plans-pricing-and-how-to-get-started",
  "/google-ad-manager-what-it-is-who-can-use-how-to-create-gam-account",
  "/google-adsense-what-it-is-what-its-requirements-how-to-get-started-with-google-adsense",
]);

function normalizePath(pathname) {
  const lower = pathname.toLowerCase();
  return lower.length > 1 && lower.endsWith("/") ? lower.slice(0, -1) : lower;
}

export function isConfirmedGone(pathname) {
  const lower = pathname.toLowerCase();
  if (CONFIRMED_410_PREFIXES.some((prefix) => lower.startsWith(prefix))) {
    return true;
  }
  return CONFIRMED_410_PATHS.has(normalizePath(pathname));
}

const GONE_HTML = `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Page Retired (410 Gone) | CyberCityHelp.in</title>
  <meta name="robots" content="noindex, follow">
  <link rel="stylesheet" href="/assets/css/styles.css">
</head>
<body>
  <main id="main" class="section">
    <div class="container narrow" style="text-align:center;padding:36px 0;">
      <span class="tag tag-warn">410 &mdash; Content Retired</span>
      <h1 style="margin:14px 0 10px;color:#0f172a;">This Legacy Article Has Been Permanently Retired</h1>
      <p style="color:#475569;max-width:560px;margin:0 auto 24px;">CyberCityHelp.in now focuses exclusively on Indian cyber safety, scam prevention tools, and digital recovery guides.</p>
      <div style="display:flex;flex-wrap:wrap;justify-content:center;gap:12px;">
        <a href="/" class="btn btn-primary">Go to CyberCityHelp.in Home</a>
        <a href="/tools/" class="btn btn-secondary">Free Safety Tools</a>
        <a href="/guides/" class="btn btn-secondary">Cyber Safety Guides</a>
      </div>
    </div>
  </main>
</body>
</html>`;

export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (isConfirmedGone(url.pathname)) {
    return new Response(GONE_HTML, {
      status: 410,
      statusText: "Gone",
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "X-Robots-Tag": "noindex, follow",
        "Cache-Control": "public, max-age=86400",
      },
    });
  }
  return context.next();
}
```

### 6.2 `_redirects`
```text
# Cloudflare Pages 301 Redirects for CyberCityHelp.in
# Only exact semantic equivalents and migrated cyber-safety articles are 301-redirected.
# Unrelated off-topic legacy posts are NEVER redirected to the homepage (no soft-404s).

# Core page semantic equivalents
/about-us /about/ 301
/about-us/ /about/ 301
/contact-us /contact/ 301
/contact-us/ /contact/ 301

# Migrated cyber-safety-relevant WordPress posts
/find-my-device-what-it-is-how-to-setup-how-to-find-a-lost-device /guides/google-find-my-device-setup/ 301
/find-my-device-what-it-is-how-to-setup-how-to-find-a-lost-device/ /guides/google-find-my-device-setup/ 301
/google-transparency-report-what-it-is-what-it-does-what-you-should-do /guides/google-safe-browsing-transparency-report/ 301
/google-transparency-report-what-it-is-what-it-does-what-you-should-do/ /guides/google-safe-browsing-transparency-report/ 301

# Yoast legacy sitemap index to new static sitemap
/sitemap_index.xml /sitemap.xml 301
```

### 6.3 `_headers`
```text
/*
  X-Frame-Options: DENY
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=()

/assets/*
  Cache-Control: public, max-age=604800
```

### 6.4 `robots.txt`
```text
User-agent: *
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: Google-Display-Ads-Bot
Allow: /

Sitemap: https://cybercityhelp.in/sitemap.xml
```

### 6.5 `sitemap.xml`
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://cybercityhelp.in/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/tools/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/tools/link-checker/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/tools/scam-quiz/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/tools/password-tool/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/upi-fraud-action-plan/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/file-cybercrime-complaint-india/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/block-lost-stolen-phone-ceir/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/google-find-my-device-setup/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/digital-arrest-scam-india/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/whatsapp-apk-scam-removal/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/qr-code-payment-scams/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/google-safe-browsing-transparency-report/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/hacked-whatsapp-instagram-recovery/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/check-sim-cards-on-aadhaar-tafcop/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/telegram-task-job-scams/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/guides/upi-banking-security-checklist/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/about/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/contact/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.5</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/privacy-policy/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/terms/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.4</priority>
  </url>
  <url>
    <loc>https://cybercityhelp.in/disclaimer/</loc>
    <lastmod>2026-12-12</lastmod>
    <priority>0.4</priority>
  </url>
</urlset>
```

### 6.6 `guides/google-find-my-device-setup/index.html`
```html
<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Google Find My Device Setup Guide | CyberCityHelp.in</title>
  <meta name="description" content="Step-by-step guide for Indian Android users to configure Google Find My Device before losing a phone, track offline devices, and combine it with CEIR.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://cybercityhelp.in/guides/google-find-my-device-setup/">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/img/favicon-32x32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="CyberCityHelp.in">
  <meta property="og:title" content="Google Find My Device Setup Guide | CyberCityHelp.in">
  <meta property="og:description" content="Step-by-step guide for Indian Android users to configure Google Find My Device before losing a phone, track offline devices, and combine it with CEIR.">
  <meta property="og:url" content="https://cybercityhelp.in/guides/google-find-my-device-setup/">
  <meta property="og:image" content="https://cybercityhelp.in/assets/img/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Google Find My Device Setup Guide | CyberCityHelp.in">
  <meta name="twitter:description" content="Step-by-step guide for Indian Android users to configure Google Find My Device before losing a phone, track offline devices, and combine it with CEIR.">
  <meta name="twitter:image" content="https://cybercityhelp.in/assets/img/og-image.png">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "Google Find My Device Setup: How to Locate, Lock & Erase a Lost Android Phone",
      "description": "Step-by-step guide for Indian Android users to configure Google Find My Device before losing a phone, track offline devices, and combine it with CEIR.",
      "datePublished": "2026-12-12",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Akash Pandit",
        "url": "https://cybercityhelp.in/about/#author-akash-pandit",
        "jobTitle": "Founder & Independent Tech/Cyber-Safety Writer"
      },
      "publisher": {
        "@type": "Organization",
        "name": "CyberCityHelp.in",
        "url": "https://cybercityhelp.in/",
        "logo": "https://cybercityhelp.in/assets/img/apple-touch-icon.png",
        "email": "contact@cybercityhelp.in"
      },
      "image": "https://cybercityhelp.in/assets/img/og-image.png",
      "mainEntityOfPage": "https://cybercityhelp.in/guides/google-find-my-device-setup/"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://cybercityhelp.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Guides",
          "item": "https://cybercityhelp.in/guides/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Phone Tracking",
          "item": "https://cybercityhelp.in/guides/google-find-my-device-setup/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Can Google Find My Device track a lost phone if the app was not installed separately?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes. Find My Device is built into Google Play Services on certified Android phones. As long as it is turned on in Settings and your phone is signed into your Google Account, you do not need to install a separate app on the lost phone."
          }
        },
        {
          "@type": "Question",
          "name": "Can Find My Device work if the phone is offline or switched off?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "On supported Android 9+ devices with 'Find your offline devices' enabled, Google's encrypted crowdsourced network can still report approximate locations when offline (and selected newer flagship models even support brief powered-off finding)."
          }
        }
      ]
    }
  ]
}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>

  <div class="notice-strip" role="note">
    <div class="container">
      <span><strong>Independent Resource:</strong> CyberCityHelp.in is an educational safety guide, not a government website.</span>
      <span>Live financial fraud in India? Call <strong>1930</strong> or visit <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a></span>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand" aria-label="CyberCityHelp.in Home">
        <img src="/assets/img/favicon.svg" alt="" width="30" height="30">
        <span>CyberCityHelp.in</span>
        <span class="brand-badge">India Safety Hub</span>
      </a>
      <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" aria-controls="primary-nav">Menu</button>
      <nav aria-label="Primary navigation">
        <ul id="primary-nav" class="nav-links" data-nav-menu>
          <li><a href="/">Home</a></li>
          <li><a href="/tools/">Safety Tools</a></li>
          <li><a href="/guides/" class="active">Guides</a></li>
          <li><a href="/about/">About</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="page-banner">
      <div class="container narrow">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/guides/">Guides</a> / Phone Tracking</div>
        <span class="tag " style="margin-bottom:10px;">Phone Tracking</span>
        <h1>Google Find My Device Setup: How to Locate, Lock & Erase a Lost Android Phone</h1>
        <div class="page-meta">
          <span>By <a href="/about/#author-akash-pandit"><strong>Akash Pandit</strong></a></span>
          <span>Reviewed: December 12, 2026</span>
          <span>Reading time: 7 min read</span>
          <span>Region: India</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container narrow">
        <article class="article-body">
          <div class="author-byline">
            <span><strong>Author:</strong> <a href="/about/#author-akash-pandit">Akash Pandit</a> (Independent Tech &amp; Cyber-Safety Writer)</span>
            <span>&bull; Fact-checked against official Indian authorities &bull; <a href="/about/">Editorial Policy</a></span>
          </div>
          <p style="font-size:0.86rem;color:#475569;margin-top:0;"><em>Editorially updated and migrated from CyberCityHelp.in's original Find My Device tutorial to include offline tracking, Android security settings, and India's Sanchar Saathi CEIR workflow.</em></p>
          <p>Most smartphone owners discover Google&rsquo;s tracking tools only <em>after</em> their phone is missing—when it is often too late to turn on location settings or offline network tracking. Taking five minutes to configure <strong>Google Find My Device</strong> (increasingly shown as <strong>Find Hub / Find My Device</strong> on modern Android phones) ensures you can immediately ring, locate, lock, or factory-erase your handset if it is misplaced or stolen.</p>

          <h2>What Google Find My Device Can (and Cannot) Do</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Action</th>
                  <th>What It Does</th>
                  <th>When to Use It</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Locate on Map</strong></td>
                  <td>Shows live GPS location (or recent offline location via Google&rsquo;s encrypted Find My Device network on supported Android 9+ devices).</td>
                  <td>Immediately after realizing your phone is missing.</td>
                </tr>
                <tr>
                  <td><strong>Play Sound</strong></td>
                  <td>Rings your phone at full volume for 5 minutes—even if it is set to Silent or Vibrate.</td>
                  <td>Misplaced at home, office, cab, or cafe.</td>
                </tr>
                <tr>
                  <td><strong>Secure Device</strong></td>
                  <td>Locks the screen with your PIN/password, signs out your Google account remotely, and displays a custom message + callback phone number on the lock screen.</td>
                  <td>Lost outside where a good samaritan may find it.</td>
                </tr>
                <tr>
                  <td><strong>Factory Reset Device</strong></td>
                  <td>Permanently wipes apps, banking logins, photos, and local files (note: once wiped, live tracking stops, though Factory Reset Protection keeps the phone tied to your Google account).</td>
                  <td>Confirmed theft where protecting banking/UPI/private data matters more than locating the phone.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>How to Set Up Google Find My Device Properly (Before You Lose Your Phone)</h2>
          <ol>
            <li><strong>Verify your Google Account &amp; Location:</strong> Open Android <strong>Settings &rarr; Google &rarr; All services &rarr; Find My Device</strong> (or <em>Settings &rarr; Security &amp; privacy &rarr; Device finders</em> on newer Android versions).</li>
            <li><strong>Toggle &ldquo;Use Find My Device&rdquo; ON.</strong></li>
            <li><strong>Enable Offline Finding (&ldquo;Find your offline devices&rdquo;):</strong> Select <em>With network in high-traffic areas</em> or <em>With network in all areas</em>. This allows nearby Android devices to anonymously relay encrypted location pings even if the thief turns off mobile data or Wi-Fi.</li>
            <li><strong>Turn on Device Location &amp; Strong Screen Lock:</strong> Ensure Location services are enabled and use a strong 6-digit PIN or alphanumeric password (never a simple pattern like an &ldquo;L&rdquo; or &ldquo;Z&rdquo;).</li>
            <li><strong>Test it today:</strong> Visit <a href="https://www.google.com/android/find/" target="_blank" rel="noopener noreferrer">google.com/android/find</a> from a laptop, sign in, and confirm your current phone appears on the map with its battery level and IMEI info (tap the <strong>info &ldquo;i&rdquo; icon</strong> next to the device name to view your IMEI!).</li>
          </ol>

          <h2>How to Track or Lock a Lost Phone Step-by-Step</h2>
          <ol>
            <li>Open <a href="https://www.google.com/android/find/" target="_blank" rel="noopener noreferrer">android.com/find</a> on a computer or open the official <strong>Find My Device</strong> app on a trusted family member&rsquo;s phone using <strong>Sign in as guest</strong>.</li>
            <li>Sign in with the primary Google account linked to the missing phone.</li>
            <li>Select the missing handset from the device list to view its last seen location and timestamp.</li>
            <li>If it is nearby, tap <strong>Play sound</strong>. If it was left in an auto, metro, or public place, tap <strong>Secure device</strong> and add an alternate family phone number on the lock screen.</li>
            <li>If the phone appears to be moving away or stolen, <strong>never chase a thief alone</strong>. Share the live location with local police, suspend your SIM with your telecom operator, and proceed to IMEI blocking.</li>
          </ol>

          <h2>Pairing Find My Device With India&rsquo;s Sanchar Saathi (CEIR)</h2>
          <p>Google Find My Device protects your <strong>data</strong>, whereas DoT&rsquo;s <strong>Sanchar Saathi CEIR</strong> blocks the stolen handset&rsquo;s <strong>IMEI across all Indian telecom networks</strong>. Use both in sequence:</p>
          <ol>
            <li>First, use Find My Device to note your <strong>IMEI</strong> (via the info icon) and lock/wipe the phone.</li>
            <li>Next, suspend your SIM with Jio/Airtel/Vi/BSNL so thieves cannot read banking OTPs.</li>
            <li>Finally, file a police Lost Report / e-FIR and submit your IMEI on <code>sancharsaathi.gov.in</code>—follow our full <a href="/guides/block-lost-stolen-phone-ceir/">Sanchar Saathi (CEIR) IMEI Blocking Guide</a>.</li>
          </ol>

          <h2>Frequently Asked Questions</h2>
          <div class="faq-list"><details class="faq-item"><summary>Can Google Find My Device track a lost phone if the app was not installed separately?</summary><p>Yes. Find My Device is built into Google Play Services on certified Android phones. As long as it is turned on in Settings and your phone is signed into your Google Account, you do not need to install a separate app on the lost phone.</p></details><details class="faq-item"><summary>Can Find My Device work if the phone is offline or switched off?</summary><p>On supported Android 9+ devices with 'Find your offline devices' enabled, Google's encrypted crowdsourced network can still report approximate locations when offline (and selected newer flagship models even support brief powered-off finding).</p></details></div>
          <div class="sources-box">
            <h2>Official Sources &amp; References</h2>
            <ul>
              <li><a href="https://www.google.com/android/find/" target="_blank" rel="noopener noreferrer">Google Official Find My Device Portal</a></li><li><a href="https://support.google.com/android/answer/6160491" target="_blank" rel="noopener noreferrer">Google Account Help: Be Ready to Find a Lost Android Device</a></li><li><a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">DoT Sanchar Saathi Portal (CEIR IMEI Blocking)</a></li>
            </ul>
          </div>

          <h2>Related Safety Resources</h2>
          <ul>
            <li><a href="/guides/block-lost-stolen-phone-ceir/">Block & Unblock a Lost Phone IMEI via Sanchar Saathi (CEIR)</a></li><li><a href="/guides/upi-banking-security-checklist/">Essential UPI & Mobile Banking Security Checklist</a></li><li><a href="/#scam-wizard">Open the Lost / Stolen Phone Emergency Wizard</a></li>
          </ul>
          <p style="font-size:0.86rem;color:#475569;margin-top:16px;"><em>Disclaimer: CyberCityHelp.in is an independent educational resource, not affiliated with any government agency, police department, RBI, NPCI, DoT, or bank. Always verify live steps directly on official portals.</em></p>
        </article>
      </div>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2>CyberCityHelp.in</h2>
          <p>An independent, plain-English cyber safety and online scam awareness hub built for everyday internet, UPI, and smartphone users in India.</p>
          <p>All interactive tools on this site run 100% locally inside your browser—your links, answers, and passwords are never uploaded to our servers.</p>
        </div>
        <div>
          <h2>Free Safety Tools</h2>
          <ul>
            <li><a href="/#scam-wizard">Scam Emergency Wizard</a></li>
            <li><a href="/tools/link-checker/">Suspicious Link Checker</a></li>
            <li><a href="/tools/scam-quiz/">Is This a Scam? Quiz</a></li>
            <li><a href="/tools/password-tool/">Password Strength &amp; Generator</a></li>
          </ul>
        </div>
        <div>
          <h2>Popular Guides</h2>
          <ul>
            <li><a href="/guides/upi-fraud-action-plan/">UPI Fraud: First 60 Mins</a></li>
            <li><a href="/guides/file-cybercrime-complaint-india/">How to File on cybercrime.gov.in</a></li>
            <li><a href="/guides/block-lost-stolen-phone-ceir/">Block Lost Phone via CEIR</a></li>
            <li><a href="/guides/google-find-my-device-setup/">Google Find My Device Setup</a></li>
            <li><a href="/guides/digital-arrest-scam-india/">Digital Arrest Scam Guide</a></li>
          </ul>
        </div>
        <div>
          <h2>Trust &amp; Policies</h2>
          <ul>
            <li><a href="/about/">About &amp; Editorial Policy</a></li>
            <li><a href="/contact/">Contact Us</a></li>
            <li><a href="/privacy-policy/">Privacy Policy</a></li>
            <li><a href="/terms/">Terms of Use</a></li>
            <li><a href="/disclaimer/">Disclaimer</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 CyberCityHelp.in. All rights reserved.</span>
        <span>Not affiliated with Government of India, I4C, MHA, RBI, NPCI, DoT, or any police department.</span>
      </div>
    </div>
  </footer>

  <script src="/assets/js/main.js" defer></script>
</body>
</html>
```

### 6.7 `guides/google-safe-browsing-transparency-report/index.html`
```html
<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Check Unsafe Links: Google Safe Browsing | CyberCityHelp.in</title>
  <meta name="description" content="Learn how to use Google's official Safe Browsing Site Status tool alongside URL inspection to spot phishing and malware domains before clicking.">
  <meta name="robots" content="index, follow">
  <link rel="canonical" href="https://cybercityhelp.in/guides/google-safe-browsing-transparency-report/">
  <link rel="icon" href="/assets/img/favicon.svg" type="image/svg+xml">
  <link rel="icon" href="/assets/img/favicon-32x32.png" sizes="32x32" type="image/png">
  <link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="CyberCityHelp.in">
  <meta property="og:title" content="Check Unsafe Links: Google Safe Browsing | CyberCityHelp.in">
  <meta property="og:description" content="Learn how to use Google's official Safe Browsing Site Status tool alongside URL inspection to spot phishing and malware domains before clicking.">
  <meta property="og:url" content="https://cybercityhelp.in/guides/google-safe-browsing-transparency-report/">
  <meta property="og:image" content="https://cybercityhelp.in/assets/img/og-image.png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Check Unsafe Links: Google Safe Browsing | CyberCityHelp.in">
  <meta name="twitter:description" content="Learn how to use Google's official Safe Browsing Site Status tool alongside URL inspection to spot phishing and malware domains before clicking.">
  <meta name="twitter:image" content="https://cybercityhelp.in/assets/img/og-image.png">
  <link rel="stylesheet" href="/assets/css/styles.css">
  <script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Article",
      "headline": "How to Check Unsafe Websites Using Google Transparency Report & Safe Browsing",
      "description": "Learn how to use Google's official Safe Browsing Site Status tool alongside URL inspection to spot phishing and malware domains before clicking.",
      "datePublished": "2026-12-12",
      "dateModified": "2026-12-12",
      "author": {
        "@type": "Person",
        "name": "Akash Pandit",
        "url": "https://cybercityhelp.in/about/#author-akash-pandit",
        "jobTitle": "Founder & Independent Tech/Cyber-Safety Writer"
      },
      "publisher": {
        "@type": "Organization",
        "name": "CyberCityHelp.in",
        "url": "https://cybercityhelp.in/",
        "logo": "https://cybercityhelp.in/assets/img/apple-touch-icon.png",
        "email": "contact@cybercityhelp.in"
      },
      "image": "https://cybercityhelp.in/assets/img/og-image.png",
      "mainEntityOfPage": "https://cybercityhelp.in/guides/google-safe-browsing-transparency-report/"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://cybercityhelp.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Guides",
          "item": "https://cybercityhelp.in/guides/"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Safe Browsing",
          "item": "https://cybercityhelp.in/guides/google-safe-browsing-transparency-report/"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "Does checking a link on Google Transparency Report mean I visited the scam website?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "No. You are only querying Google's own Safe Browsing database about that domain—your browser never connects to the suspicious website."
          }
        },
        {
          "@type": "Question",
          "name": "Why do brand-new Indian scam links sometimes say 'No unsafe content found'?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Scammers register fresh disposable domains (.xyz, .top, .site) right before sending bulk SMS/WhatsApp messages. Because blacklists take time to detect brand-new domains, always combine Safe Browsing with manual domain inspection."
          }
        }
      ]
    }
  ]
}
  </script>
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>

  <div class="notice-strip" role="note">
    <div class="container">
      <span><strong>Independent Resource:</strong> CyberCityHelp.in is an educational safety guide, not a government website.</span>
      <span>Live financial fraud in India? Call <strong>1930</strong> or visit <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a></span>
    </div>
  </div>

  <header class="site-header">
    <div class="container header-inner">
      <a href="/" class="brand" aria-label="CyberCityHelp.in Home">
        <img src="/assets/img/favicon.svg" alt="" width="30" height="30">
        <span>CyberCityHelp.in</span>
        <span class="brand-badge">India Safety Hub</span>
      </a>
      <button type="button" class="nav-toggle" data-nav-toggle aria-expanded="false" aria-controls="primary-nav">Menu</button>
      <nav aria-label="Primary navigation">
        <ul id="primary-nav" class="nav-links" data-nav-menu>
          <li><a href="/">Home</a></li>
          <li><a href="/tools/">Safety Tools</a></li>
          <li><a href="/guides/" class="active">Guides</a></li>
          <li><a href="/about/">About</a></li>
          <li><a href="/contact/">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>

  <main id="main">
    <section class="page-banner">
      <div class="container narrow">
        <div class="breadcrumb"><a href="/">Home</a> / <a href="/guides/">Guides</a> / Safe Browsing</div>
        <span class="tag " style="margin-bottom:10px;">Safe Browsing</span>
        <h1>How to Check Unsafe Websites Using Google Transparency Report & Safe Browsing</h1>
        <div class="page-meta">
          <span>By <a href="/about/#author-akash-pandit"><strong>Akash Pandit</strong></a></span>
          <span>Reviewed: December 12, 2026</span>
          <span>Reading time: 6 min read</span>
          <span>Region: India</span>
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container narrow">
        <article class="article-body">
          <div class="author-byline">
            <span><strong>Author:</strong> <a href="/about/#author-akash-pandit">Akash Pandit</a> (Independent Tech &amp; Cyber-Safety Writer)</span>
            <span>&bull; Fact-checked against official Indian authorities &bull; <a href="/about/">Editorial Policy</a></span>
          </div>
          <p style="font-size:0.86rem;color:#475569;margin-top:0;"><em>Editorially updated and migrated from CyberCityHelp.in's original Google Transparency Report article to focus on practical Safe Browsing phishing checks for Indian internet users.</em></p>
          <p>When an unfamiliar link arrives via SMS, WhatsApp, or email—claiming to be an electricity bill alert, bank KYC update, courier fee, or investment platform—never click it just to &ldquo;see what opens.&rdquo; Instead, pair structural URL inspection with Google&rsquo;s free official <strong>Safe Browsing Site Status</strong> tool inside the <a href="https://transparencyreport.google.com/safe-browsing/search" target="_blank" rel="noopener noreferrer">Google Transparency Report</a>.</p>

          <h2>What Is Google Transparency Report&rsquo;s Safe Browsing Check?</h2>
          <p>Google Safe Browsing continuously scans billions of web URLs worldwide to identify deceptive phishing sites, social engineering pages, drive-by malware hosts, and unwanted software downloads. The public <strong>Site Status</strong> lookup lets any internet user paste a suspicious domain name and check whether Google has detected unsafe content on it—without opening the dangerous website in your own browser.</p>

          <h2>Two-Step Safe Link Verification Workflow</h2>
          <ol>
            <li><strong>Step 1 — Inspect the URL structure first:</strong> Copy the link text (long-press &rarr; Copy Link—never tap it) and paste it into our browser-only <a href="/tools/link-checker/">Suspicious Link &amp; Phishing Checker</a>. This immediately catches brand-new scams that aren&rsquo;t on blacklists yet, including raw IP addresses, <code>.apk</code> downloads, Punycode tricks, URL shorteners, and fake Indian KYC keywords.</li>
            <li><strong>Step 2 — Check live blacklist status on Google Safe Browsing:</strong> Open <a href="https://transparencyreport.google.com/safe-browsing/search" target="_blank" rel="noopener noreferrer">transparencyreport.google.com/safe-browsing/search</a>, paste the domain name (not sensitive personal query parameters), and press Search.</li>
          </ol>

          <h2>How to Interpret Google Safe Browsing Results</h2>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Reported Status</th>
                  <th>What It Means</th>
                  <th>Recommended Action</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>&ldquo;Unsafe content found&rdquo; / Social Engineering / Malware</strong></td>
                  <td>Google has confirmed phishing pages, credential-stealing forms, or malicious downloads on this domain.</td>
                  <td><strong>Do NOT visit.</strong> Delete the message and report the scam sender on Sanchar Saathi (Chakshu).</td>
                </tr>
                <tr>
                  <td><strong>&ldquo;Some pages on this site are unsafe&rdquo;</strong></td>
                  <td>A legitimate website may have been hacked or hosts user-uploaded malicious redirects.</td>
                  <td>Avoid entering credentials or downloading files until the site owner cleans it up.</td>
                </tr>
                <tr>
                  <td><strong>&ldquo;No unsafe content found&rdquo;</strong></td>
                  <td>Google has not flagged the domain yet—<strong>NOT a 100% safety guarantee!</strong> Brand-new Indian scam domains often go live minutes before SMS blasts and take hours to be blacklisted.</td>
                  <td>Combine with structural checks (domain spelling, official <code>.gov.in</code> or verified bank domain) before trusting any request.</td>
                </tr>
              </tbody>
            </table>
          </div>

          <h2>How to Report a Newly Spotted Phishing Site</h2>
          <p>If you spot a brand-new Indian phishing domain (for example, a fake SBI KYC or RTO challan site) that still shows &ldquo;No unsafe content found,&rdquo; you can protect thousands of other users in 30 seconds:</p>
          <ul>
            <li>Submit the phishing URL to Google&rsquo;s official report form: <a href="https://safebrowsing.google.com/safebrowsing/report_phish/" target="_blank" rel="noopener noreferrer">safebrowsing.google.com/safebrowsing/report_phish/</a>.</li>
            <li>Report the scam SMS/WhatsApp number on DoT&rsquo;s <a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">Sanchar Saathi (Chakshu)</a> portal.</li>
          </ul>

          <h2>Frequently Asked Questions</h2>
          <div class="faq-list"><details class="faq-item"><summary>Does checking a link on Google Transparency Report mean I visited the scam website?</summary><p>No. You are only querying Google's own Safe Browsing database about that domain—your browser never connects to the suspicious website.</p></details><details class="faq-item"><summary>Why do brand-new Indian scam links sometimes say 'No unsafe content found'?</summary><p>Scammers register fresh disposable domains (.xyz, .top, .site) right before sending bulk SMS/WhatsApp messages. Because blacklists take time to detect brand-new domains, always combine Safe Browsing with manual domain inspection.</p></details></div>
          <div class="sources-box">
            <h2>Official Sources &amp; References</h2>
            <ul>
              <li><a href="https://transparencyreport.google.com/safe-browsing/search" target="_blank" rel="noopener noreferrer">Google Transparency Report — Safe Browsing Site Status</a></li><li><a href="https://safebrowsing.google.com/safebrowsing/report_phish/" target="_blank" rel="noopener noreferrer">Google Safe Browsing — Report a Phishing Page</a></li><li><a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">DoT Sanchar Saathi — Report Fraud Communications (Chakshu)</a></li>
            </ul>
          </div>

          <h2>Related Safety Resources</h2>
          <ul>
            <li><a href="/tools/link-checker/">Inspect Any URL Locally with Our Suspicious Link Checker</a></li><li><a href="/guides/whatsapp-apk-scam-removal/">WhatsApp APK Scams: How to Spot & Clean Your Phone</a></li><li><a href="/tools/scam-quiz/">Take the 'Is This a Scam?' Risk Quiz</a></li>
          </ul>
          <p style="font-size:0.86rem;color:#475569;margin-top:16px;"><em>Disclaimer: CyberCityHelp.in is an independent educational resource, not affiliated with any government agency, police department, RBI, NPCI, DoT, or bank. Always verify live steps directly on official portals.</em></p>
        </article>
      </div>
    </section>

  </main>

  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div>
          <h2>CyberCityHelp.in</h2>
          <p>An independent, plain-English cyber safety and online scam awareness hub built for everyday internet, UPI, and smartphone users in India.</p>
          <p>All interactive tools on this site run 100% locally inside your browser—your links, answers, and passwords are never uploaded to our servers.</p>
        </div>
        <div>
          <h2>Free Safety Tools</h2>
          <ul>
            <li><a href="/#scam-wizard">Scam Emergency Wizard</a></li>
            <li><a href="/tools/link-checker/">Suspicious Link Checker</a></li>
            <li><a href="/tools/scam-quiz/">Is This a Scam? Quiz</a></li>
            <li><a href="/tools/password-tool/">Password Strength &amp; Generator</a></li>
          </ul>
        </div>
        <div>
          <h2>Popular Guides</h2>
          <ul>
            <li><a href="/guides/upi-fraud-action-plan/">UPI Fraud: First 60 Mins</a></li>
            <li><a href="/guides/file-cybercrime-complaint-india/">How to File on cybercrime.gov.in</a></li>
            <li><a href="/guides/block-lost-stolen-phone-ceir/">Block Lost Phone via CEIR</a></li>
            <li><a href="/guides/google-find-my-device-setup/">Google Find My Device Setup</a></li>
            <li><a href="/guides/digital-arrest-scam-india/">Digital Arrest Scam Guide</a></li>
          </ul>
        </div>
        <div>
          <h2>Trust &amp; Policies</h2>
          <ul>
            <li><a href="/about/">About &amp; Editorial Policy</a></li>
            <li><a href="/contact/">Contact Us</a></li>
            <li><a href="/privacy-policy/">Privacy Policy</a></li>
            <li><a href="/terms/">Terms of Use</a></li>
            <li><a href="/disclaimer/">Disclaimer</a></li>
          </ul>
        </div>
      </div>
      <div class="footer-bottom">
        <span>&copy; 2026 CyberCityHelp.in. All rights reserved.</span>
        <span>Not affiliated with Government of India, I4C, MHA, RBI, NPCI, DoT, or any police department.</span>
      </div>
    </div>
  </footer>

  <script src="/assets/js/main.js" defer></script>
</body>
</html>
```

---

## 7. Regulatory & Factual Source-Verification Table

| Authority / Source | Official URL / Circular Reference | Specific Statements in CyberCityHelp.in Supported by This Source | Verification Notes |
|---|---|---|---|
| **I4C / Ministry of Home Affairs (MHA)** | `https://cybercrime.gov.in/` (CFCFRMS & National Cyber Crime Helpline **1930**) | • Dial **1930** for financial cyber fraud during the golden hour so CFCFRMS alerts beneficiary banks to place a lien/hold.<br>• Calling 1930 generates a **14-digit acknowledgement number** (typically starting with `3` via SMS).<br>• Complainants must complete/formalize the full complaint on `cybercrime.gov.in` within **24 hours**.<br>• Portal categories: Financial Frauds, Women/Children Related Crime (with anonymous option), Other Cybercrimes. | Verified via I4C/MHA portal & PIB/state police advisories. |
| **Reserve Bank of India (RBI)** | Circular **`DBR.No.Leg.BC.78/09.07.005/2017-18`** (*Customer Protection – Limiting Liability of Customers in Unauthorised Electronic Banking Transactions*, `https://www.rbi.org.in/commonman/English/Scripts/Notification.aspx?Id=2254`) & RBI Integrated Ombudsman (`https://cms.rbi.org.in/`) | • **Zero liability** for bank negligence, or for third-party breaches reported within **3 working days**.<br>• **Limited liability** for third-party breaches reported in **4–7 working days**: capped at **₹5,000** (BSBD), **₹10,000** (Savings, PPIs, Credit Cards up to ₹5 lakh, MSME/individual current), or **₹25,000** (other Current/CC/OD).<br>• **Beyond 7 working days:** Bank Board-approved policy.<br>• **Customer negligence** (sharing OTP/PIN): customer bears loss until reported; post-reporting loss borne by bank.<br>• **10 working days** mandatory shadow reversal; **90 days** maximum resolution.<br>• **30 days** escalation window to RBI Integrated Ombudsman (`cms.rbi.org.in`). | Verified directly against RBI notifications & Ombudsman guidelines. |
| **NPCI (National Payments Corporation of India)** | Circular **`NPCI/UPI/OC/220/2025-26`** (July 29, 2025, effective **Oct 1, 2025**); Circulars **`NPCI/UPI/OC No. 240/2026-27`** & **`241/2026-27`**; Official URLs `https://www.npci.org.in/what-we-do/upi/product-overview` & `https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism` | • NPCI officially **discontinued Person-to-Person (P2P) UPI Collect requests effective October 1, 2025** to curb scams.<br>• Payer-initiated QR push payments, payment links, and P2M merchant flows remain operational; entering a UPI PIN always debits funds.<br>• UPI disputes run through TPAP in-app reporting and NPCI's **URCS / UDIR** framework (with 2026 updates including Payee PSP routing for P2M disputes). | Verified against NPCI circular references and official NPCI dispute redressal portal. |
| **Department of Telecommunications (DoT) — Sanchar Saathi** | `https://sancharsaathi.gov.in/` (Modules: **CEIR**, **TAFCOP**, **Chakshu** & official Sanchar Saathi app) | • **TAFCOP SIM Limits:** Up to **9 mobile connections** per individual nationwide; strictly **6 connections** in **Jammu & Kashmir, Assam, and North-Eastern states**.<br>• **CEIR:** Nationwide IMEI blocking across all Indian telecom networks with police complaint/e-FIR + duplicate SIM OTP, plus **Un-Block Found Mobile** using saved Request ID.<br>• **Chakshu:** Citizen reporting of suspected fraud calls, SMS, and WhatsApp communications.<br>• 24-hour SMS bar on newly replaced/swapped SIMs as anti-SIM-swap safeguard. | Verified via `sancharsaathi.gov.in` documentation. |
| **UIDAI (Unique Identification Authority of India)** | `https://myaadhaar.uidai.gov.in/` | • Downloading a **Masked Aadhaar** (hiding the first 8 digits) for offline photocopies.<br>• Locking/unlocking **Aadhaar biometrics** online or via mAadhaar to prevent unauthorized biometric SIM activation. | Official UIDAI portal feature. |
| **CERT-In & PIB Fact Check** | `https://www.cert-in.org.in/` & `https://factcheck.pib.gov.in/` | • Advisories warning against malicious Android `.apk` files distributed via WhatsApp/SMS (RTO challans, wedding invites, KYC apps) and confirming **"digital arrest" does not exist under Indian law**. | Verified official Government of India portals. |
| **Indian Telecom Operators (Reliance Jio, Airtel, Vi, BSNL)** | Official carrier call-forwarding deactivation codes (`jio.com`, `myvi.in`, standard GSM USSD) | • **`##002#`** cancels conditional/unconditional call forwarding on Airtel, Vi, and BSNL.<br>• **`*413`** (or **MyJio App → Profile → Call Forwarding**) cancels call forwarding on **Reliance Jio** (where GSM `##002#` often fails on VoLTE).<br>• Warning against scammer-dictated `*401*`, `*21*`, `**67*` forwarding codes. | Verified against Jio & Vi support documentation. |
| **Google (Find My Device, Safe Browsing, Play Protect, Account Security)** | `https://www.google.com/android/find/`, `https://support.google.com/android/answer/6160491`, `https://transparencyreport.google.com/safe-browsing/search`, `https://safebrowsing.google.com/safebrowsing/report_phish/`, `https://support.google.com/googleplay/answer/2812853`, `https://myaccount.google.com/security` | • Built-in Android Find My Device / offline finding network, Play Sound, Secure Device, Factory Reset.<br>• Safe Browsing Site Status checks without visiting the target URL, plus phishing submission form.<br>• Google Play Protect scanning and disabling "Install unknown apps." | Verified official Google product & support URLs. |
| **WhatsApp & Instagram (Meta)** | `https://faq.whatsapp.com/1131652970717250` & `https://www.instagram.com/hacked/` | • Re-registering via SMS OTP logs out the hijacker immediately; unknown attacker 2FA PIN triggers a **7-day waiting period** (do not repeatedly reinstall/re-register during the wait).<br>• Instagram recovery via `instagram.com/hacked`, `security@mail.instagram.com` revert link, and video-selfie verification. | Verified official Meta recovery flows. |

---

## 8. Evidence for Reported AdSense Invalid-Traffic Restriction (`drivesalerts.com`) — Account/Product-Level vs. Site-Level

*(Read-only evidence preserved verbatim from user-supplied screenshots, read-only GA4 inspection, and official Google AdSense documentation. Zero AdSense actions taken.)*

### 8.1 Scope Determination: **Account / AdSense-Product Level (Not Isolated to a Single Site)**
- **Exact text observed in the user's Google AdSense Policy Center screenshot (`Dec 11, 2026`):**
  - Top red alert banner: *"The number of ads you can show has been limited for **one or more of your AdSense products**. For more information, go to the Policy Center."*
  - Issue card: *"Ad serving is currently limited."*
  - **Limited ad serving started on:** `Dec 2, 2026`
  - **What's happening:** *"Invalid traffic concerns: Ad serving on **your product** is currently limited because of invalid traffic. We'll automatically review and update this limit as we continue to monitor your traffic."*
- **Official Google AdSense Help Confirmation (`support.google.com/adsense` — Ad Serving Limits):**
  - Google's official documentation states that **"Invalid traffic concerns"** ad serving limits are enforced at the **account / AdSense product level** (e.g., *AdSense for Content*), meaning the limitation restricts ad serving **across the publisher account / product** rather than being strictly isolated to a single URL or site.
  - **Implication for `CyberCityHelp.in`:** If `cybercityhelp.in` is added under the same publisher account (`pub-1543234859948707`) while the account-level invalid-traffic limit remains active, ad delivery on `cybercityhelp.in` will also be affected until Google's automated monitoring confirms clean traffic across the account (primarily by stopping the bot bursts on `drivesalerts.com`).

### 8.2 Direct Visual Evidence (Policy Center & GA4 Home)

#### AdSense Policy Center Screenshot (Dec 2, 2026 Invalid Traffic Limit)
![User-uploaded AdSense Policy Center screenshot showing Dec 2, 2026 invalid traffic ad serving limit](./screenshots/evidence_adsense_policy_center_dec2.png)

#### Google Analytics 4 Home Screenshot (`drivesalerts.com` — Dec 1, 2026 Traffic Collapse)
> *[Excluded from public GitHub branch for privacy: the original full-desktop GA4 screenshot contained private Google Analytics account/property identifiers and browser session details. The verified forensic traffic numbers from that GA4 inspection are preserved in Section 8.3 below.]*

### 8.3 Corroborating GA4 Read-Only Forensic Evidence (`drivesalerts.com`, Nov 14 – Dec 11, 2026)
- **Oscillating on/off `google / organic` surges:** Alternated abruptly between `2,370–3,610` views/day (Nov 14–18, Nov 24, Dec 3–4, Dec 7–10) and `15–67` views/day (Nov 20–23, Nov 26–Dec 2, including **0 Organic Search sessions on Dec 1**, one day before the Dec 2 AdSense limit).
- **Robotic uniformity across 8 unrelated posts:** Views clustered tightly at `686–827` and `form_submit` clustered tightly at `252–276` across 8 distinct posts (`13,462` total `form_submit` events, 98.4% from oscillating `google / organic`).
- **Concentrated ad clicks:** `110` of `111` `ad_click` events (99.1%) and `\$1.91` of `\$1.95` revenue originated from that same oscillating traffic.
- **Data-center/bot Direct bursts:** Direct spiked to `61` and `67` sessions on Nov 27–28 (overall Direct engagement rate `13.96%`, avg `16s`); Singapore logged `381` users (`6.77%` engagement, `6s` avg; Singapore city `290` users, `2.41%` engagement, `0s` avg).
