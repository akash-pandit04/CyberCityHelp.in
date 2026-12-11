# CyberCityHelp.in — Static Cyber Safety Toolkit

Pure static HTML, CSS, and vanilla JavaScript site built for `https://cybercityhelp.in` with zero build step and zero server-side dependencies.

## Included Pages (21 URLs + 404)
- **Homepage (`/`)**: Interactive Scam Emergency Action Wizard + Official Indian Helplines + Tools & Guides overview + FAQs.
- **Safety Tools (`/tools/`)**:
  - `/tools/link-checker/` — Client-side Suspicious Link & Phishing Pattern Checker
  - `/tools/scam-quiz/` — "Is This a Scam?" 8-point Risk Assessment Quiz
  - `/tools/password-tool/` — Password Strength Checker & Secure Random Generator
- **10 Cyber Safety Guides (`/guides/`)**: UPI Fraud 60-Minute Plan, `cybercrime.gov.in` Filing Walkthrough, Sanchar Saathi CEIR Phone Block, Digital Arrest Scams, WhatsApp APK Removal, QR Code Payment Scams, Hacked WhatsApp/Instagram Recovery, Aadhaar SIM Check (TAFCOP), Telegram Task Scams, and UPI/Banking Security Checklist.
- **5 Trust & Policy Pages**: `/about/`, `/contact/`, `/privacy-policy/`, `/terms/`, `/disclaimer/`.
- **SEO & Hosting Config**: `robots.txt`, `sitemap.xml`, `404.html`, and Cloudflare Pages `_headers`.

## Deploy Free on Cloudflare Pages (5 Minutes)
1. Go to [dash.cloudflare.com](https://dash.cloudflare.com/) → **Workers & Pages** → **Create** → **Pages**.
2. Choose **Upload assets** (drag-and-drop this entire `cybercityhelp-in` folder) or connect a GitHub repository (leave **Build command** empty and **Build output directory** as `/`).
3. Once deployed, open **Custom domains** → add `cybercityhelp.in` and `www.cybercityhelp.in`.
4. Under **Security → Bots**, enable **Bot Fight Mode** to protect your site from automated invalid traffic.
5. Add a working email alias for `contact@cybercityhelp.in` (Cloudflare **Email Routing** lets you forward `contact@cybercityhelp.in` to your Gmail for free).

## Pre-AdSense Launch Steps
1. Verify `cybercityhelp.in` in **Google Search Console** (Domain property) and submit `https://cybercityhelp.in/sitemap.xml`.
2. Confirm pages are indexing cleanly and wait ~2–3 weeks for natural organic impressions.
3. When ready to apply for AdSense:
   - Add the AdSense verification `<script>` tag to `<head>` across your HTML files.
   - Add your `ads.txt` file to the root of this folder and re-deploy.
   - Keep all traffic 100% organic and never test-click your own ads.
