# Targeted Correction Pass Report — CyberCityHelp.in (9 Approved Items)

**Date:** December 12, 2026  
**Scope:** Strictly the 9 approved surgical corrections on the existing local remediation working tree (`<repo>`).  
**Restrictions Honored:** Zero commits, zero pushes, zero merges, zero deployments, zero DNS/Cloudflare/WordPress/AdSense changes, and zero unrelated rewrites.

---

## 1. Checklist of the 9 Approved Corrections & Safeguard Verification

| # | Approved Correction | Files Updated | Status |
|---|---|---|---|
| **1** | Rewrite Privacy Policy Section 4 with accurate conditional CMP wording (no claim that a CMP is currently installed). | `privacy-policy/index.html` | **DONE** |
| **2** | Clarify in migration docs that all 8 held `INVESTIGATE` URLs currently return **HTTP `404 Not Found`** after a Cloudflare Pages cutover unless migrated or otherwise dispositioned. | `README.md`, `functions/_middleware.js` (comment only) | **DONE** |
| **3** | Correct RBI circular link to `https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11040&Mode=0`. | `guides/upi-fraud-action-plan/index.html` | **DONE** |
| **4** | Add missing RBI Table 1 qualifiers (`Individual Current/CC/OD accounts with annual average balance or limit up to ₹25 lakh`; `Credit Cards with limit above ₹5 lakh` under `₹25,000` cap). | `guides/upi-fraud-action-plan/index.html` | **DONE** |
| **5** | Replace PIB Fact Check login URL (`factcheck.pib.gov.in`) with public official PIB homepage (`https://pib.gov.in/`). | `guides/digital-arrest-scam-india/index.html` | **DONE** |
| **6** | Qualify 1930 formalization on `cybercrime.gov.in` as operational SMS/police guidance, not a statutory 24-hour deadline. | `guides/upi-fraud-action-plan/index.html`, `guides/file-cybercrime-complaint-india/index.html`, `guides/qr-code-payment-scams/index.html`, `guides/telegram-task-job-scams/index.html`, `index.html`, `guides/index.html`, `assets/js/tools.js` | **DONE** |
| **7** | Remove guaranteed "14-digit (starting with `3`)" acknowledgement format and fixed "30–60 minute golden-hour" window guarantees; advise calling 1930 immediately and retaining the acknowledgement number received by SMS. | `guides/upi-fraud-action-plan/index.html`, `guides/file-cybercrime-complaint-india/index.html`, `guides/qr-code-payment-scams/index.html`, `guides/telegram-task-job-scams/index.html`, `index.html`, `guides/index.html`, `assets/js/tools.js` | **DONE** |
| **8** | Update `*401#` advice to accurately describe DoT's directive: **temporary suspension of USSD-based call forwarding from 15 April 2024 until further notice**. | `guides/hacked-whatsapp-instagram-recovery/index.html` | **DONE** |
| **9** | Do not present `*#21#` (or any single USSD code) as universally supported; recommend smartphone native Call Forwarding settings and official carrier apps/support with official carrier sources (`jio.com/help/faq/`, `airtel.in/airtel-thanks-app`, `dot.gov.in`). | `guides/hacked-whatsapp-instagram-recovery/index.html`, `guides/index.html`, `assets/js/tools.js` | **DONE** |

### Verification Safeguards Confirmed
- **8 `INVESTIGATE` paths preserved in pending state:** Verified via `test_middleware.mjs` (`PENDING_GSC_REVIEW_PATHS.length === 8`, all 8 return `isConfirmedGone() === false` and HTTP `200 PASSTHROUGH`).
- **No `410` activated for those 8 paths:** Confirmed unchanged in `functions/_middleware.js`.
- **No unrelated legacy posts redirected to `/`:** Confirmed by `verify_remediation.py` (`_redirects` has 9 valid 301 rules; `0` redirects to `/`).
- **No commit, push, merge, deployment, DNS, Cloudflare production, WordPress, or AdSense changes performed.**

---

## 2. Updated Regulatory & Official Source-Verification Table

| Authority / Organization | Verified Official Source URL(s) | Live HTTP Status | Specific Statements Supported |
|---|---|---|---|
| **Reserve Bank of India (RBI)** | • Circular `RBI/2017-18/15` (`DBR.No.Leg.BC.78/09.07.005/2017-18`, July 6, 2017): `https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11040&Mode=0`<br>• RBI Integrated Ombudsman (CMS): `https://cms.rbi.org.in/` | `200 OK` (circular text & exact figures verified live) | Bank negligence/fraud → Zero liability; third-party breach within 3 working days → Zero liability; 4–7 working days → lower of transaction value or Table 1 cap (₹5,000 BSBD; ₹10,000 all other SB, PPIs & Gift Cards, MSME Current/CC/OD, Individual Current/CC/OD with annual average balance/limit up to ₹25 lakh, Credit Cards up to ₹5 lakh; ₹25,000 all other Current/CC/OD and Credit Cards above ₹5 lakh); >7 working days → Board policy; customer negligence → customer bears loss until reported; 10 working days shadow reversal; 90 days max resolution; 30-day Ombudsman escalation. |
| **NPCI** | • UPI Circulars Archive: `https://www.npci.org.in/what-we-do/upi/circulars`<br>• UPI Dispute Redressal: `https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism`<br>• UPI Product Overview: `https://www.npci.org.in/what-we-do/upi/product-overview`<br>*(Circulars referenced: `NPCI/UPI/OC/220/2025-26` dated July 29, 2025, effective Oct 1, 2025; `240/2026-27` & `241/2026-27`)* | WAF-protected (`403` to bot `urllib`; accessible in standard browsers) | Discontinuation of P2P UPI Collect requests effective Oct 1, 2025 (P2M merchant flows & QR push payments remain active); TPAP in-app dispute and URCS/UDIR redressal mechanism. *(Retain circular PDF as offline archival evidence prior to publication.)* |
| **I4C / Ministry of Home Affairs (MHA) & PIB** | • National Cyber Crime Reporting Portal: `https://cybercrime.gov.in/`<br>• Press Information Bureau (public): `https://pib.gov.in/` | `200 OK` (`Cybercrime Portal`; `PIB`) | Helpline **1930** & CFCFRMS real-time bank alert workflow; free official reporting across Financial Frauds, Women/Children, and Other Cybercrimes; no "digital arrest" under Indian law. Calling 1930 immediately may improve stopping/tracing funds; retaining SMS acknowledgement and completing full details on `cybercrime.gov.in` promptly (generally advised within 24 hours) is presented accurately as operational SMS/police guidance. |
| **Department of Telecommunications (DoT) & Sanchar Saathi** | • DoT: `https://dot.gov.in/`<br>• Sanchar Saathi Portal: `https://sancharsaathi.gov.in/`<br>• TAFCOP: `https://tafcop.sancharsaathi.gov.in/telecomUser/`<br>• CEIR: `https://ceir.sancharsaathi.gov.in/Home/index.jsp`<br>• Chakshu: `https://sancharsaathi.gov.in/sfc/` | All 5 returned `200 OK` | TAFCOP mobile connection cap (**9** nationwide; **6** in J&K, Assam, and North-Eastern states); CEIR nationwide IMEI block & unblock on recovery; Chakshu suspected fraud communication reporting; DoT directive temporarily suspending USSD-based call forwarding (`*401#`) effective **April 15, 2024 until further notice**. |
| **UIDAI** | • `https://myaadhaar.uidai.gov.in/` | `200 OK` | Masked Aadhaar hides first 8 digits (last 4 visible); Biometric Lock blocks fingerprint/iris/face authentication while OTP authentication remains available. |
| **Indian Telecom Carriers** | • Reliance Jio Help & FAQs: `https://www.jio.com/help/faq/`<br>• Airtel Thanks App: `https://www.airtel.in/airtel-thanks-app` | Both returned `200 OK` | Device Call Forwarding settings and official carrier apps (MyJio App → Profile → Mobile Settings → Service Settings → Call Forwarding; Airtel Thanks / Vi app) as primary safe methods rather than relying on universal USSD codes (`*#21#` is NOT presented as universally reliable). |
| **CERT-In, Google & Meta** | • `https://www.cert-in.org.in/`<br>• `https://www.google.com/android/find/` & `https://support.google.com/android/answer/6160491`<br>• `https://transparencyreport.google.com/safe-browsing/search` & `https://safebrowsing.google.com/safebrowsing/report_phish/`<br>• `https://support.google.com/googleplay/answer/2812853`<br>• `https://faq.whatsapp.com/1131652970717250` & `https://www.instagram.com/hacked/` | Verified `200 OK` | APK malware hygiene, Google Play Protect, Android Find My Device, Safe Browsing Site Status checks, WhatsApp SMS re-registration & 7-day 2FA wait, Instagram official hacked recovery. |

---

## 3. Exact Before / After Unified Diffs (All 12 Modified Files in Correction Pass)

```diff
--- before/privacy-policy/index.html
+++ after/privacy-policy/index.html
@@ -115,4 +115,4 @@
 
-          <h2>4. EEA, UK &amp; Switzerland Visitor Consent (EU User Consent Policy)</h2>
-          <p>Before serving personalized or non-personalized Google ads to visitors in the European Economic Area (EEA), the United Kingdom, or Switzerland, CyberCityHelp.in uses a Google-certified IAB Transparency and Consent Framework (TCF) Consent Management Platform (CMP) to request prior consent for cookies and ad personalization. Visitors in those regions may review, update, or withdraw their consent preferences at any time via the consent settings link provided by the CMP banner/footer.</p>
+          <h2>4. Advertising Cookies &amp; EEA, UK &amp; Switzerland Consent</h2>
+          <p>CyberCityHelp.in does <strong>not currently serve advertisements</strong> or set advertising/personalization cookies. If Google AdSense or third-party advertising is enabled in the future, CyberCityHelp.in will first implement a Google-certified IAB Transparency and Consent Framework (TCF) Consent Management Platform (CMP) for visitors in the European Economic Area (EEA), the United Kingdom, and Switzerland prior to serving ads or setting non-essential cookies. Once active, visitors in those regions will be able to grant, manage, or withdraw consent at any time via the CMP consent banner and footer settings link.</p>
 

--- before/README.md
+++ after/README.md
@@ -14,3 +14,3 @@
 - **5 Trust & Policy Pages**: `/about/` (named author Akash Pandit + Editorial Policy), `/contact/`, `/privacy-policy/` (Google AdSense cookies, EEA/UK CMP readiness, India DPDP Act 2023 notice), `/terms/`, and `/disclaimer/`.
-- **Migration & Edge Files**: `_redirects` (301 rules for exact semantic matches & migrated posts), `functions/_middleware.js` (HTTP `410 Gone` for confirmed retired legacy WP URLs/tags; **8 `INVESTIGATE` posts held inactive pending GSC review**), `_headers`, `robots.txt`, and `sitemap.xml`.
+- **Migration & Edge Files**: `_redirects` (301 rules for exact semantic matches & migrated posts), `functions/_middleware.js` (HTTP `410 Gone` for confirmed retired legacy WP URLs/tags; **8 `INVESTIGATE` posts remain excluded from `410` — note that because no static pages exist for them, they currently return HTTP `404 Not Found` after a Cloudflare Pages cutover unless migrated or otherwise dispositioned after GSC review**), `_headers`, `robots.txt`, and `sitemap.xml`.
 
@@ -42,3 +42,3 @@
 ## Pre-AdSense Production Gate (Requires Separate Approval)
-1. Review Google Search Console clicks for the **8 held `INVESTIGATE` posts** in `functions/_middleware.js` (`PENDING_GSC_REVIEW_PATHS`) before deciding whether to retire them.
+1. **Mandatory Pre-Cutover Gate — 8 Held `INVESTIGATE` Posts:** Review Google Search Console performance for the 8 paths in `functions/_middleware.js` (`PENDING_GSC_REVIEW_PATHS`). **Important:** Excluding these 8 paths from `410 Gone` does **not** preserve their content—because no static HTML files exist for them in this repository, all 8 will return **HTTP `404 Not Found`** after a Cloudflare Pages cutover unless explicitly migrated (`HTTP 200`) or dispositioned (`410 Gone`) following GSC review. Never redirect unrelated legacy posts to the homepage (`/`).
 2. Confirm your single active AdSense Publisher ID (`pub-1543234859948707`), then add root `ads.txt` and AdSense verification `<meta>` / `<head>` code (excluding `404.html`).

--- before/functions/_middleware.js
+++ after/functions/_middleware.js
@@ -13,4 +13,7 @@
  * - The 8 recent "INVESTIGATE" posts (Jul-Sep 2026) are intentionally NOT active in CONFIRMED_410_PATHS.
- *   Do NOT move any path from PENDING_GSC_REVIEW_PATHS into CONFIRMED_410_PATHS until its Google Search Console
- *   clicks, impressions, and backlinks have been reviewed and approved for retirement.
+ * - NOTE ON ACTUAL HTTP BEHAVIOR: Excluding these 8 paths from HTTP 410 does NOT preserve their articles.
+ *   Because no static HTML files exist for these 8 slugs in this repository, all 8 currently return
+ *   HTTP 404 Not Found after a Cloudflare Pages cutover unless individually migrated (HTTP 200) or
+ *   explicitly approved for 410 retirement after Google Search Console review.
+ * - Do NOT move any path from PENDING_GSC_REVIEW_PATHS into CONFIRMED_410_PATHS without separate approval.
  */

--- before/assets/js/tools.js
+++ after/assets/js/tools.js
@@ -12,3 +12,3 @@
         title: "UPI or Bank Account Fraud — Immediate Action Plan",
-        summary: "Act within the first 30–60 minutes (the 'golden hour') so banks can place a lien/hold on the receiving account before money is withdrawn.",
+        summary: "Call 1930 immediately—early reporting may improve the chance of stopping or tracing funds before scammers move them.",
         guideHref: "/guides/upi-fraud-action-plan/",
@@ -18,3 +18,3 @@
           { time: "First 10 mins", cls: "", text: "Call your bank's official 24x7 fraud helpline (printed on the back of your debit card or inside your official bank app—never search Google for customer care numbers) and request an immediate block on compromised cards/net banking." },
-          { time: "Within 30 mins", cls: "soon", text: "Complete and formalize your financial fraud complaint on cybercrime.gov.in within 24 hours of calling 1930 (save the 14-digit acknowledgement number starting with '3' sent via SMS)." },
+          { time: "Promptly", cls: "soon", text: "Retain the acknowledgement number received by SMS and complete your full financial fraud complaint on cybercrime.gov.in promptly (per operational 1930 SMS and police guidance, generally advised within 24 hours)." },
           { time: "Within 1 hour", cls: "soon", text: "Take screenshots of the UPI transaction receipt, SMS alerts, WhatsApp/SMS chats, call logs, and the scammer's profile or QR code." },
@@ -48,3 +48,3 @@
           { time: "Within 30 mins", cls: "soon", text: "Enable Two-Step Verification (PIN on WhatsApp; Authenticator App 2FA on Gmail & Instagram) and set a strong unique password." },
-          { time: "Within 24 hrs", cls: "later", text: "Cancel any hidden call forwarding tricked onto your SIM: dial ##002# on Airtel/Vi/BSNL, or dial *413 (or use MyJio App → Call Forwarding) on Reliance Jio." },
+          { time: "Within 24 hrs", cls: "later", text: "Check and disable any unauthorized call forwarding via your phone's native Call Forwarding settings or official carrier app (MyJio App → Call Forwarding for Jio; Airtel Thanks / Vi app or carrier support; where supported on Airtel/Vi/BSNL, ##002# may also clear GSM forwards)." },
           { time: "Within 24 hrs", cls: "later", text: "If anyone sent money to the hacker pretending to be you, report the incident at cybercrime.gov.in and dial 1930." }

--- before/index.html
+++ after/index.html
@@ -50,3 +50,3 @@
             "@type": "Answer",
-            "text": "No. Only your bank, the receiving bank, and law enforcement via the official National Cyber Crime Helpline (1930) and cybercrime.gov.in can freeze funds or investigate fraud. Use our checklists to report through official channels within the first 60 minutes."
+            "text": "No. Only your bank, the receiving bank, and law enforcement via the official National Cyber Crime Helpline (1930) and cybercrime.gov.in can freeze funds or investigate fraud. Use our checklists to report through official channels immediately."
           }
@@ -63,6 +63,6 @@
           "@type": "Question",
-          "name": "Why is the first 60 minutes after UPI fraud called the golden hour?",
+          "name": "Why should I call 1930 immediately after UPI fraud?",
           "acceptedAnswer": {
             "@type": "Answer",
-            "text": "Scammers rapidly split and withdraw stolen funds across mule accounts. Reporting on 1930 within the first hour gives the I4C CFCFRMS platform and banks the best chance to place a lien on funds before they leave the banking trail. After calling 1930, formalize your complaint on cybercrime.gov.in within 24 hours."
+            "text": "Scammers rapidly split and move stolen funds across mule accounts. Calling 1930 immediately may improve the chance of stopping or tracing funds through I4C's CFCFRMS bank alert network. Retain the acknowledgement number received by SMS and complete full details on cybercrime.gov.in promptly as guided in the confirmation SMS."
           }
@@ -224,3 +224,3 @@
             <h3><a href="/guides/upi-fraud-action-plan/">UPI Fraud in India: First 60 Minutes Action Plan</a></h3>
-            <p>Exact golden-hour timeline for dialing 1930, formalizing on cybercrime.gov.in within 24 hours, and using RBI zero/limited liability rules.</p>
+            <p>Immediate action steps for dialing 1930, filing full evidence on cybercrime.gov.in, and using RBI zero/limited liability rules.</p>
           </article>
@@ -230,3 +230,3 @@
             <h3><a href="/guides/file-cybercrime-complaint-india/">How to File a Complaint on cybercrime.gov.in</a></h3>
-            <p>Walkthrough of the National Cyber Crime Reporting Portal, required evidence checklist, and tracking your 14-digit acknowledgement number.</p>
+            <p>Walkthrough of the National Cyber Crime Reporting Portal, required evidence checklist, and tracking your SMS acknowledgement number.</p>
           </article>
@@ -280,3 +280,3 @@
             <summary>Can CyberCityHelp.in reverse a fraudulent UPI transaction or recover stolen money?</summary>
-            <p>No. Only your bank, the receiving bank, and law enforcement via the official National Cyber Crime Helpline (1930) and cybercrime.gov.in can freeze funds or investigate fraud. Use our checklists to report through official channels within the first 60 minutes.</p>
+            <p>No. Only your bank, the receiving bank, and law enforcement via the official National Cyber Crime Helpline (1930) and cybercrime.gov.in can freeze funds or investigate fraud. Use our checklists to report through official channels immediately.</p>
           </details>
@@ -287,4 +287,4 @@
           <details class="faq-item">
-            <summary>Why is the first 60 minutes after UPI fraud called the &ldquo;golden hour&rdquo;?</summary>
-            <p>Scammers rapidly split and withdraw stolen funds across mule accounts. Reporting on 1930 within the first hour gives the I4C CFCFRMS platform and banks the best chance to place a lien on funds before they leave the banking trail. After calling 1930, formalize your complaint on cybercrime.gov.in within 24 hours.</p>
+            <summary>Why should I call 1930 immediately after UPI fraud?</summary>
+            <p>Scammers rapidly split and move stolen funds across mule accounts. Calling 1930 immediately may improve the chance of stopping or tracing funds through I4C&rsquo;s CFCFRMS bank alert network. Retain the acknowledgement number received by SMS and complete full details on cybercrime.gov.in promptly as guided in the confirmation SMS.</p>
           </details>

--- before/guides/index.html
+++ after/guides/index.html
@@ -101,3 +101,3 @@
             <h2><a href="/guides/upi-fraud-action-plan/">UPI Fraud in India: First 60 Minutes Action Plan (1930 & RBI Rules)</a></h2>
-            <p>Golden-hour checklist for dialing 1930, 24-hour cybercrime.gov.in formalization, NPCI URCS disputes, and full RBI liability caps.</p>
+            <p>Immediate checklist for dialing 1930, submitting full evidence on cybercrime.gov.in, NPCI URCS disputes, and full RBI liability caps.</p>
             <a href="/guides/upi-fraud-action-plan/" style="font-weight:700;font-size:0.9rem;">Read Guide &rarr;</a>
@@ -107,3 +107,3 @@
             <h2><a href="/guides/file-cybercrime-complaint-india/">How to File a Complaint on cybercrime.gov.in: Step-by-Step Guide</a></h2>
-            <p>Evidence checklist, 14-digit SMS acknowledgement rules, portal categories, and how to track your complaint with local cyber police.</p>
+            <p>Evidence checklist, 1930 SMS follow-up guidance, portal categories, and how to track your complaint with local cyber police.</p>
             <a href="/guides/file-cybercrime-complaint-india/" style="font-weight:700;font-size:0.9rem;">Read Guide &rarr;</a>
@@ -148,4 +148,4 @@
             <span class="tag ">Account Recovery</span>
-            <h2><a href="/guides/hacked-whatsapp-instagram-recovery/">Hacked WhatsApp or Instagram: Recovery, Jio *413 / ##002# & 2FA</a></h2>
-            <p>Kick out hackers, cancel call forwarding on Airtel/Vi (##002#) and Jio (*413), handle the 7-day 2FA lock, and secure accounts.</p>
+            <h2><a href="/guides/hacked-whatsapp-instagram-recovery/">Hacked WhatsApp or Instagram: Recovery, Call Forwarding &amp; 2FA</a></h2>
+            <p>Kick out hackers, disable unauthorized call forwarding via phone settings or carrier apps, handle the 7-day 2FA lock, and secure accounts.</p>
             <a href="/guides/hacked-whatsapp-instagram-recovery/" style="font-weight:700;font-size:0.9rem;">Read Guide &rarr;</a>

--- before/guides/upi-fraud-action-plan/index.html
+++ after/guides/upi-fraud-action-plan/index.html
@@ -6,3 +6,3 @@
   <title>UPI Fraud in India: 60-Minute Plan | CyberCityHelp.in</title>
-  <meta name="description" content="Lost money to a UPI scam in India? Follow this 60-minute plan to call 1930, formalize on cybercrime.gov.in within 24 hours, and use RBI liability rules.">
+  <meta name="description" content="Lost money to a UPI scam in India? Follow this immediate action plan to call 1930, file on cybercrime.gov.in, and use RBI liability rules.">
   <meta name="robots" content="index, follow">
@@ -15,3 +15,3 @@
   <meta property="og:title" content="UPI Fraud in India: 60-Minute Plan | CyberCityHelp.in">
-  <meta property="og:description" content="Lost money to a UPI scam in India? Follow this 60-minute plan to call 1930, formalize on cybercrime.gov.in within 24 hours, and use RBI liability rules.">
+  <meta property="og:description" content="Lost money to a UPI scam in India? Follow this immediate action plan to call 1930, file on cybercrime.gov.in, and use RBI liability rules.">
   <meta property="og:url" content="https://cybercityhelp.in/guides/upi-fraud-action-plan/">
@@ -22,3 +22,3 @@
   <meta name="twitter:title" content="UPI Fraud in India: 60-Minute Plan | CyberCityHelp.in">
-  <meta name="twitter:description" content="Lost money to a UPI scam in India? Follow this 60-minute plan to call 1930, formalize on cybercrime.gov.in within 24 hours, and use RBI liability rules.">
+  <meta name="twitter:description" content="Lost money to a UPI scam in India? Follow this immediate action plan to call 1930, file on cybercrime.gov.in, and use RBI liability rules.">
   <meta name="twitter:image" content="https://cybercityhelp.in/assets/img/og-image.png">
@@ -32,3 +32,3 @@
       "headline": "UPI Fraud in India: First 60 Minutes Action Plan (1930, NPCI & RBI Rules)",
-      "description": "Lost money to a UPI scam in India? Follow this 60-minute plan to call 1930, formalize on cybercrime.gov.in within 24 hours, and use RBI liability rules.",
+      "description": "Lost money to a UPI scam in India? Follow this immediate action plan to call 1930, file on cybercrime.gov.in, and use RBI liability rules.",
       "datePublished": "2026-12-12",
@@ -90,3 +90,3 @@
             "@type": "Answer",
-            "text": "When CFCFRMS successfully puts stolen funds on hold, track your 14-digit acknowledgement number on cybercrime.gov.in to contact the assigned Investigating Officer (IO) at your local cyber police station, who guides you on the magistrate/court release order required by the bank."
+            "text": "When CFCFRMS successfully puts stolen funds on hold, track the acknowledgement number received by SMS on cybercrime.gov.in to contact the assigned Investigating Officer (IO) at your local cyber police station, who guides you on the magistrate/court release order required by the bank."
           }
@@ -151,3 +151,3 @@
           </div>
-          <p>When money leaves your bank account through a fraudulent UPI transfer, phishing link, QR trick, or malware-stolen OTP, <strong>speed determines whether the receiving bank can freeze the funds before scammers cash out</strong>. Indian cybercrime investigators under I4C call the first 30 to 60 minutes the <strong>&ldquo;golden hour.&rdquo;</strong></p>
+          <p>When money leaves your bank account through a fraudulent UPI transfer, phishing link, QR trick, or malware-stolen OTP, <strong>reporting immediately may improve the chance of stopping or tracing the funds before scammers cash out</strong>. Call <strong>1930</strong> as soon as you notice an unauthorized debit—do not wait.</p>
 
@@ -158,6 +158,6 @@
 
-          <h2>Why the First 60 Minutes Matter: How CFCFRMS Works</h2>
+          <h2>Why Immediate Reporting Matters: How CFCFRMS Works</h2>
           <p>Fraud syndicates do not leave stolen rupees sitting in a single bank account. Within minutes of a fraudulent debit, automated mules split and move funds across multiple accounts, payment wallets, or ATM withdrawals. When you report via <strong>1930</strong> or <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a>, the <strong>Citizen Financial Cyber Fraud Reporting and Management System (CFCFRMS)</strong>—operated by the Indian Cyber Crime Coordination Centre (I4C, Ministry of Home Affairs)—transmits real-time alerts to participating banks and payment intermediaries so they can place a <strong>lien/hold</strong> on whatever balance remains along the transaction trail.</p>
 
-          <h2>Exact 60-Minute Golden-Hour Checklist</h2>
+          <h2>Immediate Action Checklist (First Hour)</h2>
 
@@ -171,3 +171,3 @@
           </ul>
-          <p>Once logged, you receive an SMS containing a <strong>14-digit acknowledgement number</strong> (typically beginning with the digit <code>3</code>). <strong>Crucial rule:</strong> Calling 1930 logs a provisional ticket—you must still log in to <code>cybercrime.gov.in</code> and <strong>complete/formalize the detailed complaint within 24 hours</strong> so tracking and investigation remain active.</p>
+          <p>Once logged, retain the <strong>acknowledgement number received by SMS</strong>. Under operational 1930 SMS and police guidance, calling 1930 logs an urgent provisional ticket—you should also log in to <code>cybercrime.gov.in</code> promptly (generally advised within 24 hours in the confirmation SMS) to upload full transaction details and screenshots so tracking and investigation remain active.</p>
 
@@ -181,4 +181,4 @@
 
-          <h3>Minutes 20&ndash;45: Formalize the Complaint on cybercrime.gov.in</h3>
-          <p>Sign in to <code>cybercrime.gov.in</code> under <strong>Financial Frauds</strong>, link or verify your 14-digit acknowledgement number, enter every fraudulent UTR accurately, and attach screenshots of your UPI receipt, bank debit SMS, call logs, and scammer chats.</p>
+          <h3>Minutes 20&ndash;45: Complete the Full Complaint on cybercrime.gov.in</h3>
+          <p>Sign in to <code>cybercrime.gov.in</code> under <strong>Financial Frauds</strong>, link or verify the acknowledgement number received by SMS, enter every fraudulent UTR accurately, and attach screenshots of your UPI receipt, bank debit SMS, call logs, and scammer chats.</p>
 
@@ -212,3 +212,3 @@
                   <td><strong>Third-party breach</strong> — reported within <strong>4 to 7 working days</strong></td>
-                  <td><strong>Limited liability</strong> (lower of transaction value or cap): <strong>₹5,000</strong> (BSBD account), <strong>₹10,000</strong> (Savings, PPIs, Credit Cards up to ₹5 lakh, MSME/individual current), or <strong>₹25,000</strong> (other Current/CC/OD accounts)</td>
+                  <td><strong>Limited liability</strong> (lower of transaction value or RBI Table 1 cap): <strong>₹5,000</strong> (BSBD account), <strong>₹10,000</strong> (all other Savings accounts, PPIs &amp; Gift Cards, Current/CC/OD accounts of MSMEs, Current/CC/OD accounts of Individuals with annual average balance or limit up to ₹25 lakh, and Credit Cards with limit up to ₹5 lakh), or <strong>₹25,000</strong> (all other Current/CC/OD accounts and Credit Cards with limit above ₹5 lakh)</td>
                 </tr>
@@ -238,3 +238,3 @@
           <h2>Frequently Asked Questions</h2>
-          <div class="faq-list"><details class="faq-item"><summary>What if 1930 is busy when I call after UPI fraud?</summary><p>Keep redialing 1930 while simultaneously opening cybercrime.gov.in on a laptop or second phone to submit a Financial Fraud complaint directly into the same CFCFRMS system.</p></details><details class="faq-item"><summary>How do I get money back once a lien is placed on the scammer's account?</summary><p>When CFCFRMS successfully puts stolen funds on hold, track your 14-digit acknowledgement number on cybercrime.gov.in to contact the assigned Investigating Officer (IO) at your local cyber police station, who guides you on the magistrate/court release order required by the bank.</p></details></div>
+          <div class="faq-list"><details class="faq-item"><summary>What if 1930 is busy when I call after UPI fraud?</summary><p>Keep redialing 1930 while simultaneously opening cybercrime.gov.in on a laptop or second phone to submit a Financial Fraud complaint directly into the same CFCFRMS system.</p></details><details class="faq-item"><summary>How do I get money back once a lien is placed on the scammer's account?</summary><p>When CFCFRMS successfully puts stolen funds on hold, track the acknowledgement number received by SMS on cybercrime.gov.in to contact the assigned Investigating Officer (IO) at your local cyber police station, who guides you on the magistrate/court release order required by the bank.</p></details></div>
           <div class="sources-box">
@@ -242,3 +242,3 @@
             <ul>
-              <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">I4C / MHA National Cyber Crime Reporting Portal (1930)</a></li><li><a href="https://www.rbi.org.in/commonman/English/Scripts/Notification.aspx?Id=2254" target="_blank" rel="noopener noreferrer">RBI Circular: Limiting Liability in Unauthorised Electronic Banking Transactions</a></li><li><a href="https://cms.rbi.org.in/" target="_blank" rel="noopener noreferrer">RBI Complaint Management System (Integrated Ombudsman)</a></li><li><a href="https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism" target="_blank" rel="noopener noreferrer">NPCI UPI Dispute Redressal Mechanism</a></li>
+              <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">I4C / MHA National Cyber Crime Reporting Portal (1930)</a></li><li><a href="https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11040&amp;Mode=0" target="_blank" rel="noopener noreferrer">RBI Circular RBI/2017-18/15 (DBR.No.Leg.BC.78/09.07.005/2017-18): Limiting Liability in Unauthorised Electronic Banking Transactions</a></li><li><a href="https://cms.rbi.org.in/" target="_blank" rel="noopener noreferrer">RBI Complaint Management System (Integrated Ombudsman)</a></li><li><a href="https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism" target="_blank" rel="noopener noreferrer">NPCI UPI Dispute Redressal Mechanism</a></li><li><a href="https://www.npci.org.in/what-we-do/upi/circulars" target="_blank" rel="noopener noreferrer">NPCI Official UPI Circulars Archive</a></li>
             </ul>

--- before/guides/file-cybercrime-complaint-india/index.html
+++ after/guides/file-cybercrime-complaint-india/index.html
@@ -6,3 +6,3 @@
   <title>File on cybercrime.gov.in: Guide | CyberCityHelp.in</title>
-  <meta name="description" content="Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence to prepare, 24-hour 1930 rule, and tracking status.">
+  <meta name="description" content="Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence checklist, 1930 follow-up, and tracking status.">
   <meta name="robots" content="index, follow">
@@ -15,3 +15,3 @@
   <meta property="og:title" content="File on cybercrime.gov.in: Guide | CyberCityHelp.in">
-  <meta property="og:description" content="Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence to prepare, 24-hour 1930 rule, and tracking status.">
+  <meta property="og:description" content="Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence checklist, 1930 follow-up, and tracking status.">
   <meta property="og:url" content="https://cybercityhelp.in/guides/file-cybercrime-complaint-india/">
@@ -22,3 +22,3 @@
   <meta name="twitter:title" content="File on cybercrime.gov.in: Guide | CyberCityHelp.in">
-  <meta name="twitter:description" content="Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence to prepare, 24-hour 1930 rule, and tracking status.">
+  <meta name="twitter:description" content="Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence checklist, 1930 follow-up, and tracking status.">
   <meta name="twitter:image" content="https://cybercityhelp.in/assets/img/og-image.png">
@@ -32,3 +32,3 @@
       "headline": "How to File a Complaint on cybercrime.gov.in: Step-by-Step & Evidence Checklist",
-      "description": "Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence to prepare, 24-hour 1930 rule, and tracking status.",
+      "description": "Step-by-step guide to India's National Cyber Crime Reporting Portal (cybercrime.gov.in): evidence checklist, 1930 follow-up, and tracking status.",
       "datePublished": "2026-12-12",
@@ -82,3 +82,3 @@
             "@type": "Answer",
-            "text": "Yes. Calling 1930 logs an urgent financial fraud ticket and sends a 14-digit acknowledgement SMS, but you should log in to cybercrime.gov.in within 24 hours to upload screenshots, suspect details, and complete the formal record."
+            "text": "Yes. Calling 1930 logs an urgent financial fraud ticket and sends an acknowledgement number by SMS; per operational 1930 SMS and police guidance, log in to cybercrime.gov.in promptly (generally advised within 24 hours) to upload screenshots, suspect details, and complete the full record."
           }
@@ -152,3 +152,3 @@
           <p>The <strong>National Cyber Crime Reporting Portal (<a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a>)</strong>—managed by the Indian Cyber Crime Coordination Centre (I4C) under the Ministry of Home Affairs (MHA)—is India&rsquo;s unified official portal for reporting online financial fraud, social media hijacking, phishing, identity theft, and cyber harassment.</p>
-          <p>If you dialed <strong>1930</strong> for financial fraud and received a <strong>14-digit acknowledgement SMS (typically starting with <code>3</code>)</strong>, remember that you must still complete and upload your full complaint details on <code>cybercrime.gov.in</code> <strong>within 24 hours</strong> so the case is formally tracked by your local cyber police station.</p>
+          <p>If you dialed <strong>1930</strong> for financial fraud, retain the <strong>acknowledgement number received by SMS</strong>. Under operational 1930 SMS and police guidance, you should also log in to <code>cybercrime.gov.in</code> promptly (generally advised within 24 hours in the SMS) to upload full complaint details and screenshots so your local cyber police station can track the case.</p>
 
@@ -199,3 +199,3 @@
             <li><strong>Add Suspect Details &amp; Upload Evidence:</strong> Enter all known suspect identifiers (mobile number, UPI ID, bank account, email, website URL, social handle) and attach your prepared files.</li>
-            <li><strong>Preview, Submit &amp; Save PDF:</strong> Download and print/save the confirmation PDF containing your <strong>14-digit Acknowledgement Number</strong>.</li>
+            <li><strong>Preview, Submit &amp; Save PDF:</strong> Download and print/save the confirmation PDF containing your official <strong>Acknowledgement Number</strong>.</li>
           </ol>
@@ -210,3 +210,3 @@
           <h2>Frequently Asked Questions</h2>
-          <div class="faq-list"><details class="faq-item"><summary>Do I still need to file on cybercrime.gov.in if I already called 1930?</summary><p>Yes. Calling 1930 logs an urgent financial fraud ticket and sends a 14-digit acknowledgement SMS, but you should log in to cybercrime.gov.in within 24 hours to upload screenshots, suspect details, and complete the formal record.</p></details><details class="faq-item"><summary>Is there any fee to file a complaint on cybercrime.gov.in?</summary><p>No. Filing on cybercrime.gov.in and calling 1930 are 100% free Government of India services. Any website or agent charging a filing or recovery fee is a scam.</p></details></div>
+          <div class="faq-list"><details class="faq-item"><summary>Do I still need to file on cybercrime.gov.in if I already called 1930?</summary><p>Yes. Calling 1930 logs an urgent financial fraud ticket and sends an acknowledgement number by SMS; per operational 1930 SMS and police guidance, log in to cybercrime.gov.in promptly (generally advised within 24 hours) to upload screenshots, suspect details, and complete the full record.</p></details><details class="faq-item"><summary>Is there any fee to file a complaint on cybercrime.gov.in?</summary><p>No. Filing on cybercrime.gov.in and calling 1930 are 100% free Government of India services. Any website or agent charging a filing or recovery fee is a scam.</p></details></div>
           <div class="sources-box">

--- before/guides/digital-arrest-scam-india/index.html
+++ after/guides/digital-arrest-scam-india/index.html
@@ -210,3 +210,3 @@
             <ul>
-              <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal — I4C / MHA Advisories</a></li><li><a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">DoT Sanchar Saathi — Report Suspected Fraud Communications (Chakshu)</a></li><li><a href="https://factcheck.pib.gov.in/" target="_blank" rel="noopener noreferrer">PIB Fact Check (Government of India Verification)</a></li>
+              <li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal — I4C / MHA Advisories</a></li><li><a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">DoT Sanchar Saathi — Report Suspected Fraud Communications (Chakshu)</a></li><li><a href="https://pib.gov.in/" target="_blank" rel="noopener noreferrer">Press Information Bureau (PIB), Government of India — Official Advisories</a></li>
             </ul>

--- before/guides/hacked-whatsapp-instagram-recovery/index.html
+++ after/guides/hacked-whatsapp-instagram-recovery/index.html
@@ -6,3 +6,3 @@
   <title>Hacked WhatsApp & Instagram Recovery | CyberCityHelp.in</title>
-  <meta name="description" content="Regain control of a hijacked WhatsApp or Instagram account, cancel hidden call forwarding on Airtel/Vi (##002#) and Jio (*413), and secure 2FA.">
+  <meta name="description" content="Regain control of a hijacked WhatsApp or Instagram account, check and disable call forwarding via phone settings or carrier apps, and enable 2FA.">
   <meta name="robots" content="index, follow">
@@ -15,3 +15,3 @@
   <meta property="og:title" content="Hacked WhatsApp & Instagram Recovery | CyberCityHelp.in">
-  <meta property="og:description" content="Regain control of a hijacked WhatsApp or Instagram account, cancel hidden call forwarding on Airtel/Vi (##002#) and Jio (*413), and secure 2FA.">
+  <meta property="og:description" content="Regain control of a hijacked WhatsApp or Instagram account, check and disable call forwarding via phone settings or carrier apps, and enable 2FA.">
   <meta property="og:url" content="https://cybercityhelp.in/guides/hacked-whatsapp-instagram-recovery/">
@@ -22,3 +22,3 @@
   <meta name="twitter:title" content="Hacked WhatsApp & Instagram Recovery | CyberCityHelp.in">
-  <meta name="twitter:description" content="Regain control of a hijacked WhatsApp or Instagram account, cancel hidden call forwarding on Airtel/Vi (##002#) and Jio (*413), and secure 2FA.">
+  <meta name="twitter:description" content="Regain control of a hijacked WhatsApp or Instagram account, check and disable call forwarding via phone settings or carrier apps, and enable 2FA.">
   <meta name="twitter:image" content="https://cybercityhelp.in/assets/img/og-image.png">
@@ -31,4 +31,4 @@
       "@type": "Article",
-      "headline": "Hacked WhatsApp or Instagram Account: Recovery, Jio *413 / ##002# & 2FA Checklist",
-      "description": "Regain control of a hijacked WhatsApp or Instagram account, cancel hidden call forwarding on Airtel/Vi (##002#) and Jio (*413), and secure 2FA.",
+      "headline": "Hacked WhatsApp or Instagram Account: Recovery, Call Forwarding & 2FA Checklist",
+      "description": "Regain control of a hijacked WhatsApp or Instagram account, check and disable call forwarding via phone settings or carrier apps, and enable 2FA.",
       "datePublished": "2026-12-12",
@@ -79,6 +79,6 @@
           "@type": "Question",
-          "name": "Why didn't ##002# work on my Jio SIM?",
+          "name": "How do I safely check or disable call forwarding on my Indian SIM?",
           "acceptedAnswer": {
             "@type": "Answer",
-            "text": "Reliance Jio operates a VoLTE-only network where standard GSM USSD codes like ##002# frequently fail. Jio users should dial *413 or disable Call Forwarding directly inside the MyJio app."
+            "text": "Because USSD short codes vary across Indian networks and DoT temporarily suspended USSD-based call forwarding (*401#) from April 15, 2024 until further notice, the most reliable method is checking your phone's native Call Forwarding settings or your official carrier app (such as MyJio or Airtel Thanks) and following carrier-specific support."
           }
@@ -134,3 +134,3 @@
         <span class="tag " style="margin-bottom:10px;">Account Recovery</span>
-        <h1>Hacked WhatsApp or Instagram Account: Recovery, Jio *413 / ##002# & 2FA Checklist</h1>
+        <h1>Hacked WhatsApp or Instagram Account: Recovery, Call Forwarding &amp; 2FA Checklist</h1>
         <div class="page-meta">
@@ -156,4 +156,4 @@
 
-          <h2>Step 2: Cancel Hidden Call Forwarding on Your Indian SIM</h2>
-          <p>A common Indian WhatsApp takeover trick convinces victims to dial a USSD code starting with <strong><code>*401*</code></strong>, <strong><code>*21*</code></strong>, or <strong><code>**67*</code></strong> (disguised as a &ldquo;courier delivery confirmation code&rdquo; or &ldquo;KYC code&rdquo;). That forwards your incoming calls to the scammer so they intercept WhatsApp&rsquo;s voice-call OTP!</p>
+          <h2>Step 2: Check &amp; Disable Unauthorized Call Forwarding on Your Indian SIM</h2>
+          <p>Scammers historically tricked Indian users into dialing USSD codes such as <strong><code>*401#</code> / <code>*401*</code></strong> (disguised as courier or KYC confirmation codes) to forward incoming voice OTPs to a scammer&rsquo;s number. To curb this fraud, the <strong>Department of Telecommunications (DoT)</strong> directed telecom operators to <strong>temporarily suspend USSD-based call forwarding (including <code>*401#</code>) from April 15, 2024 until further notice</strong>. Even so, you should still verify that no unauthorized call forwarding is active via your phone&rsquo;s native settings or official carrier app—avoid relying on a single USSD code across all Indian networks:</p>
           <div class="table-wrap">
@@ -162,4 +162,4 @@
                 <tr>
-                  <th>Indian Telecom Operator</th>
-                  <th>How to Cancel ALL Call Forwarding Immediately</th>
+                  <th>Method / Carrier</th>
+                  <th>How to Check &amp; Disable Call Forwarding Safely</th>
                 </tr>
@@ -168,4 +168,8 @@
                 <tr>
+                  <td><strong>Smartphone Native Settings (Recommended First)</strong></td>
+                  <td><strong>Android:</strong> Open <em>Phone app &rarr; Settings &rarr; Calling accounts / Supplementary services &rarr; Call forwarding</em> and turn all forwarding rules OFF. <strong>iPhone:</strong> Open <em>Settings &rarr; Phone &rarr; Call Forwarding</em> and verify it is OFF.</td>
+                </tr>
+                <tr>
                   <td><strong>Reliance Jio</strong></td>
-                  <td>Dial <strong><code>*413</code></strong> (note: standard GSM <code>##002#</code> often fails on Jio&rsquo;s VoLTE network), OR open <strong>MyJio App &rarr; Profile &rarr; Call Forwarding</strong> and disable all forwards.</td>
+                  <td>Open the official <strong>MyJio App &rarr; Profile &rarr; Mobile Settings &rarr; Service Settings &rarr; Call Forwarding</strong> and disable all Voice/Video forwarding (see <a href="https://www.jio.com/help/faq/" target="_blank" rel="noopener noreferrer">Jio Help &amp; Support</a>; standard GSM codes like <code>##002#</code> are not reliably supported on Jio).</td>
                 </tr>
@@ -173,3 +177,3 @@
                   <td><strong>Airtel, Vi (Vodafone Idea) &amp; BSNL</strong></td>
-                  <td>Open your phone dialer and dial <strong><code>##002#</code></strong> (press Call) to erase all unconditional and conditional call forwards.</td>
+                  <td>Check inside your official carrier app (e.g., <a href="https://www.airtel.in/airtel-thanks-app" target="_blank" rel="noopener noreferrer">Airtel Thanks</a> or Vi app) or your phone&rsquo;s Call Forwarding settings. Where supported by your carrier, dialing <code>##002#</code> may also clear GSM call forwards—confirm with your carrier&rsquo;s official support if unsure.</td>
                 </tr>
@@ -205,3 +209,3 @@
           <h2>Frequently Asked Questions</h2>
-          <div class="faq-list"><details class="faq-item"><summary>Why didn't ##002# work on my Jio SIM?</summary><p>Reliance Jio operates a VoLTE-only network where standard GSM USSD codes like ##002# frequently fail. Jio users should dial *413 or disable Call Forwarding directly inside the MyJio app.</p></details><details class="faq-item"><summary>Can the hacker still read my WhatsApp messages during the 7-day 2FA wait?</summary><p>No. Once you verify your mobile number via SMS OTP inside the official WhatsApp app, the attacker's active session is immediately disconnected—even while you wait out the 7-day PIN reset timer.</p></details></div>
+          <div class="faq-list"><details class="faq-item"><summary>How do I safely check or disable call forwarding on my Indian SIM?</summary><p>Because USSD short codes vary across Indian networks and DoT temporarily suspended USSD-based call forwarding (*401#) from April 15, 2024 until further notice, the most reliable method is checking your phone's native Call Forwarding settings or your official carrier app (such as MyJio or Airtel Thanks) and following carrier-specific support.</p></details><details class="faq-item"><summary>Can the hacker still read my WhatsApp messages during the 7-day 2FA wait?</summary><p>No. Once you verify your mobile number via SMS OTP inside the official WhatsApp app, the attacker's active session is immediately disconnected—even while you wait out the 7-day PIN reset timer.</p></details></div>
           <div class="sources-box">
@@ -209,3 +213,3 @@
             <ul>
-              <li><a href="https://faq.whatsapp.com/1131652970717250" target="_blank" rel="noopener noreferrer">WhatsApp Official Help Center: Stolen Accounts</a></li><li><a href="https://www.instagram.com/hacked/" target="_blank" rel="noopener noreferrer">Instagram Official Hacked Account Recovery</a></li><li><a href="https://myaccount.google.com/security" target="_blank" rel="noopener noreferrer">Google Account Security Checkup</a></li><li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal (I4C / MHA)</a></li>
+              <li><a href="https://faq.whatsapp.com/1131652970717250" target="_blank" rel="noopener noreferrer">WhatsApp Official Help Center: Stolen Accounts</a></li><li><a href="https://www.instagram.com/hacked/" target="_blank" rel="noopener noreferrer">Instagram Official Hacked Account Recovery</a></li><li><a href="https://www.jio.com/help/faq/" target="_blank" rel="noopener noreferrer">Reliance Jio Official Help &amp; FAQs (MyJio Call Forwarding)</a></li><li><a href="https://www.airtel.in/airtel-thanks-app" target="_blank" rel="noopener noreferrer">Airtel Thanks Official App &amp; Account Controls</a></li><li><a href="https://dot.gov.in/" target="_blank" rel="noopener noreferrer">Department of Telecommunications (DoT), Government of India</a></li><li><a href="https://myaccount.google.com/security" target="_blank" rel="noopener noreferrer">Google Account Security Checkup</a></li><li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal (I4C / MHA)</a></li>
             </ul>

--- before/guides/qr-code-payment-scams/index.html
+++ after/guides/qr-code-payment-scams/index.html
@@ -90,3 +90,3 @@
             "@type": "Answer",
-            "text": "Immediately note the 12-digit UTR number from your UPI app, dial 1930 within the first 60 minutes, alert your bank's official fraud helpline, and formalize your report on cybercrime.gov.in within 24 hours."
+            "text": "Immediately note the 12-digit UTR number from your UPI app, dial 1930 right away because early reporting may improve the chance of stopping or tracing funds, alert your bank's official fraud helpline, and complete your full report on cybercrime.gov.in promptly as guided by the 1930 SMS."
           }
@@ -211,3 +211,3 @@
           <h2>Frequently Asked Questions</h2>
-          <div class="faq-list"><details class="faq-item"><summary>Did NPCI completely stop UPI Collect requests in India?</summary><p>Under Circular NPCI/UPI/OC/220/2025-26, NPCI discontinued Person-to-Person (P2P) UPI Collect requests effective October 1, 2025. However, QR code push payments, payment links, and verified merchant (P2M) flows remain active—so the golden rule still applies: never enter your UPI PIN to receive money.</p></details><details class="faq-item"><summary>What if I already scanned a QR code and money was debited?</summary><p>Immediately note the 12-digit UTR number from your UPI app, dial 1930 within the first 60 minutes, alert your bank's official fraud helpline, and formalize your report on cybercrime.gov.in within 24 hours.</p></details></div>
+          <div class="faq-list"><details class="faq-item"><summary>Did NPCI completely stop UPI Collect requests in India?</summary><p>Under Circular NPCI/UPI/OC/220/2025-26, NPCI discontinued Person-to-Person (P2P) UPI Collect requests effective October 1, 2025. However, QR code push payments, payment links, and verified merchant (P2M) flows remain active—so the golden rule still applies: never enter your UPI PIN to receive money.</p></details><details class="faq-item"><summary>What if I already scanned a QR code and money was debited?</summary><p>Immediately note the 12-digit UTR number from your UPI app, dial 1930 right away because early reporting may improve the chance of stopping or tracing funds, alert your bank's official fraud helpline, and complete your full report on cybercrime.gov.in promptly as guided by the 1930 SMS.</p></details></div>
           <div class="sources-box">
@@ -215,3 +215,3 @@
             <ul>
-              <li><a href="https://www.npci.org.in/what-we-do/upi/product-overview" target="_blank" rel="noopener noreferrer">NPCI Official UPI Product & Circulars</a></li><li><a href="https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism" target="_blank" rel="noopener noreferrer">NPCI UPI Dispute Redressal Mechanism</a></li><li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal (1930)</a></li>
+              <li><a href="https://www.npci.org.in/what-we-do/upi/circulars" target="_blank" rel="noopener noreferrer">NPCI Official UPI Circulars Archive</a></li><li><a href="https://www.npci.org.in/what-we-do/upi/product-overview" target="_blank" rel="noopener noreferrer">NPCI Official UPI Product Overview</a></li><li><a href="https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism" target="_blank" rel="noopener noreferrer">NPCI UPI Dispute Redressal Mechanism</a></li><li><a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">National Cyber Crime Reporting Portal (1930)</a></li>
             </ul>

--- before/guides/telegram-task-job-scams/index.html
+++ after/guides/telegram-task-job-scams/index.html
@@ -182,4 +182,4 @@
             <li>Stop all transfers and do not pay any &ldquo;recovery agent&rdquo; who messages you afterward.</li>
-            <li>Dial <strong>1930</strong> immediately and formalize your Financial Fraud complaint on <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a> within 24 hours, listing every individual UTR.</li>
-            <li>Share your 14-digit acknowledgement number with your bank&rsquo;s official fraud desk and report the initial WhatsApp/SMS recruiter number on <a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">Sanchar Saathi (Chakshu)</a>.</li>
+            <li>Dial <strong>1930</strong> immediately and complete your Financial Fraud complaint on <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">cybercrime.gov.in</a> promptly (as guided in the 1930 confirmation SMS), listing every individual UTR.</li>
+            <li>Share the acknowledgement number received by SMS with your bank&rsquo;s official fraud desk and report the initial WhatsApp/SMS recruiter number on <a href="https://sancharsaathi.gov.in/" target="_blank" rel="noopener noreferrer">Sanchar Saathi (Chakshu)</a>.</li>
           </ol>
```

---

## 4. Exact Test Commands & Verbatim Outputs

```text
=== git diff --check ===
Command: git diff --check
Exit Code: 0
STDERR:
warning: in the working copy of 'README.md', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'assets/css/styles.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'assets/js/tools.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'robots.txt', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'sitemap.xml', LF will be replaced by CRLF the next time Git touches it

=== verify_remediation.py ===
Command: python ./scripts/verify_remediation.py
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
  guides/digital-arrest-scam-india/index.html              | words= 735 | title=47c | desc=148c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/file-cybercrime-complaint-india/index.html        | words= 808 | title=51c | desc=145c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/google-find-my-device-setup/index.html            | words= 872 | title=52c | desc=150c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/google-safe-browsing-transparency-report/index.html | words= 637 | title=59c | desc=144c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/hacked-whatsapp-instagram-recovery/index.html     | words= 938 | title=55c | desc=145c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/index.html                                        | words= 448 | title=54c | desc=155c | schema=['CollectionPage', 'BreadcrumbList']
  guides/qr-code-payment-scams/index.html                  | words= 813 | title=52c | desc=142c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/telegram-task-job-scams/index.html                | words= 761 | title=50c | desc=149c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/upi-banking-security-checklist/index.html         | words= 733 | title=51c | desc=147c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/upi-fraud-action-plan/index.html                  | words=1119 | title=53c | desc=138c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  guides/whatsapp-apk-scam-removal/index.html              | words= 733 | title=50c | desc=153c | schema=['Article', 'BreadcrumbList', 'FAQPage']
  index.html                                               | words= 855 | title=59c | desc=150c | schema=['WebSite', 'Organization', 'FAQPage']
  privacy-policy/index.html                                | words= 618 | title=33c | desc=149c | schema=['BreadcrumbList']
  terms/index.html                                         | words= 295 | title=31c | desc=140c | schema=['BreadcrumbList']
  tools/index.html                                         | words= 361 | title=52c | desc=145c | schema=['BreadcrumbList']
  tools/link-checker/index.html                            | words= 434 | title=53c | desc=149c | schema=['WebApplication', 'BreadcrumbList', 'FAQPage']
  tools/password-tool/index.html                           | words= 456 | title=56c | desc=132c | schema=['WebApplication', 'BreadcrumbList', 'FAQPage']
  tools/scam-quiz/index.html                               | words= 431 | title=47c | desc=143c | schema=['WebApplication', 'BreadcrumbList']

ALL AUTOMATED CHECKS PASSED: 0 errors across 24 HTML pages, sitemap.xml, and _redirects!

=== node --check assets/js/main.js ===
Command: node --check <repo>/assets\js\main.js
Exit Code: 0

=== node --check assets/js/tools.js ===
Command: node --check <repo>/assets\js\tools.js
Exit Code: 0

=== node --check functions/_middleware.js ===
Command: node --check <repo>/functions\_middleware.js
Exit Code: 0

=== test_middleware.mjs ===
Command: node ./scripts/test_middleware.mjs
Exit Code: 0
STDOUT:
ALL MIDDLEWARE UNIT TESTS PASSED (410 confirmed paths active, 8 INVESTIGATE posts held inactive, live paths untouched)

=== git status --short ===
Command: git status --short
Exit Code: 0
STDOUT:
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
```
