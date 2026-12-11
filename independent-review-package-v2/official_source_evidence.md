# Official Regulatory, Carrier & AdSense Source Evidence — CyberCityHelp.in (v2)

**Compiled:** December 12, 2026 (Read-only verification dossier)

---

## 1. Reserve Bank of India (RBI) — Customer Liability Circular

- **Circular Reference:** `RBI/2017-18/15` (`DBR.No.Leg.BC.78/09.07.005/2017-18`), dated **July 6, 2017**
- **Title:** *Customer Protection – Limiting Liability of Customers in Unauthorised Electronic Banking Transactions*
- **Verified Live Official URL (HTTP 200):** `https://www.rbi.org.in/Scripts/NotificationUser.aspx?Id=11040&Mode=0`
- **RBI Integrated Ombudsman Portal (HTTP 200):** `https://cms.rbi.org.in/`

### Verbatim Extracted Clauses from Live RBI Circular (`Id=11040`)
> 

### Verified Table 1 & Table 2 Mapping in `guides/upi-fraud-action-plan/index.html`
- **Bank negligence / fraud:** Zero liability (Para 6(a)).
- **Third-party breach reported within 3 working days:** Zero liability (Para 6(b), Table 2).
- **Third-party breach reported within 4 to 7 working days:** Lower of transaction value or Table 1 cap:
  - **₹5,000:** Basic Savings Bank Deposit (BSBD) Accounts
  - **₹10,000:** All other Savings Bank accounts; Pre-paid Payment Instruments (PPIs) and Gift Cards; Current/Cash Credit/Overdraft accounts of MSMEs; Current/Cash Credit/Overdraft accounts of Individuals with annual average balance (or limit) up to ₹25 lakh; Credit Cards with limit up to ₹5 lakh
  - **₹25,000:** All other Current/Cash Credit/Overdraft accounts; Credit Cards with limit above ₹5 lakh
- **Third-party breach reported beyond 7 working days:** Bank's Board-approved policy (Table 2).
- **Customer negligence (e.g., sharing OTP/PIN):** Customer bears loss until reporting to the bank; post-reporting unauthorized loss borne by bank (Para 7(a)).
- **Reversal & Resolution Timelines:** Shadow reversal within **10 working days** (Para 9); full complaint resolution within **90 days** (Para 10); escalation to RBI Integrated Ombudsman (`cms.rbi.org.in`) if rejected or unresolved within **30 days**.

---

## 2. Department of Telecommunications (DoT) — Call-Forwarding Suspension & Sanchar Saathi

- **Official DoT Website (HTTP 200):** `https://dot.gov.in/`
- **Sanchar Saathi Main Portal (HTTP 200):** `https://sancharsaathi.gov.in/`
- **TAFCOP Portal (HTTP 200):** `https://tafcop.sancharsaathi.gov.in/telecomUser/`
- **CEIR Portal (HTTP 200):** `https://ceir.sancharsaathi.gov.in/Home/index.jsp`
- **Chakshu Portal (HTTP 200):** `https://sancharsaathi.gov.in/sfc/`

### Verified DoT Facts Supported
1. **USSD Call-Forwarding Temporary Suspension (`*401#`):** By directive dated **28 March 2024**, DoT instructed telecom service providers to **temporarily suspend USSD-based call forwarding (including `*401#`) effective 15 April 2024 until further notice** to curb call-forwarding OTP fraud, advising legitimate users to use alternative operator-provided methods (device settings or carrier apps).
2. **TAFCOP SIM Card Limits:** Maximum **9 mobile connections** per individual nationwide, strictly reduced to **6 connections** in **Jammu & Kashmir, Assam, and the North-Eastern states** (`sancharsaathi.gov.in`).
3. **CEIR IMEI Blocking & Unblocking:** Nationwide IMEI blacklisting across Indian telecom networks with police e-FIR/Lost Report + duplicate SIM OTP, plus **Un-Block Found Mobile** on recovery.
4. **Chakshu:** Citizen portal (`sancharsaathi.gov.in/sfc/`) for reporting suspected fraud calls, SMS, and WhatsApp communications.

---

## 3. NPCI — UPI P2P Collect Discontinuation & Dispute Redressal

- **Official NPCI UPI Circulars Archive:** `https://www.npci.org.in/what-we-do/upi/circulars`
- **Official NPCI UPI Dispute Redressal Mechanism:** `https://www.npci.org.in/what-we-do/upi/dispute-redressal-mechanism`
- **Official NPCI UPI Product Overview:** `https://www.npci.org.in/what-we-do/upi/product-overview`
- *(Note on HTTP access: `npci.org.in` returns HTTP `403` to automated non-browser HTTP clients due to WAF bot protection, while opening normally in standard web browsers. Reviewers should retain an offline copy of the circular PDF from NPCI's archive for permanent compliance records.)*

### Verified NPCI Circulars Referenced
1. **Circular `NPCI/UPI/OC/220/2025-26` (issued July 29, 2025; effective October 1, 2025):** Discontinued **Person-to-Person (P2P) UPI Collect requests** across member banks, PSPs, and TPAPs to curb pull-request scams. Payer-initiated QR push payments and merchant (P2M) collect flows remain operational.
2. **Circulars `NPCI/UPI/OC No. 240/2026-27` & `241/2026-27`:** Updated URCS dispute reason codes (*"Wrong Payment – Reversal Request"*) and revised P2M dispute routing to Payee PSPs.

---

## 4. Indian Telecom Carrier Call-Forwarding Sources

- **Reliance Jio Official Help & FAQs (HTTP 200):** `https://www.jio.com/help/faq/` — directs subscribers to manage Voice/Video Call Forwarding via **MyJio App → Profile → Mobile Settings → Service Settings → Call Forwarding** or native handset Call Settings (standard GSM codes such as `##002#` are not reliably supported on Jio's VoLTE network).
- **Airtel Official App & Controls (HTTP 200):** `https://www.airtel.in/airtel-thanks-app` — Airtel Thanks app / phone Call Forwarding settings; GSM deactivation codes (`##002#`) supported on GSM carriers where enabled by the operator.
- **Editorial Safeguard Applied in v2:** `*#21#` is **not** presented as universally reliable across Indian carriers; smartphone native Call Forwarding settings and official carrier apps are recommended first.

---

## 5. I4C / MHA, PIB, UIDAI & CERT-In Official Sources

- **I4C / MHA National Cyber Crime Reporting Portal (HTTP 200):** `https://cybercrime.gov.in/` (Helpline **1930**, CFCFRMS). Operational SMS/police guidance advises retaining the acknowledgement number received by SMS and completing full complaint details promptly on `cybercrime.gov.in` (generally advised within 24 hours; presented as operational guidance rather than a statutory deadline, with no guaranteed digit count or fixed 30–60 min recovery window).
- **Press Information Bureau (PIB) Public Portal (HTTP 200):** `https://pib.gov.in/` (replaced internal login URL `factcheck.pib.gov.in`).
- **UIDAI myAadhaar Portal (HTTP 200):** `https://myaadhaar.uidai.gov.in/` (Masked Aadhaar hiding first 8 digits; Biometric Lock blocking fingerprint/iris/face authentication while OTP authentication continues to work).
- **CERT-In (HTTP 200):** `https://www.cert-in.org.in/`

---

## 6. AdSense Invalid-Traffic Limit Evidence (Account/Product-Level Scope)

- **Visual Evidence Included:** `./screenshots/evidence_adsense_policy_center_dec2.png` (cropped Policy Center notification with zero account IDs, emails, or personal data).
- **Observed Policy Center Text:** *"The number of ads you can show has been limited for one or more of your AdSense products"* / *"Limited ad serving started on Dec 2, 2026"* / *"Invalid traffic concerns: Ad serving on your product is currently limited because of invalid traffic."*
- **Official Google AdSense Help Scope:** Invalid-traffic ad serving limits apply at the **account / AdSense product level** (affecting sites under the same publisher account), not strictly isolated to a single site.
- **Distinction Between Observed Metrics & Causation Hypothesis:** Earlier read-only GA4 inspection of `drivesalerts.com` observed oscillating `google / organic` bursts, clustered `form_submit` events, and low-engagement Direct/Singapore bursts, which are suspicious patterns warranting server-log/GSC investigation — **not** independent proof of bot causation.
