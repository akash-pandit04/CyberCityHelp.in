/* CyberCityHelp.in — 100% Client-Side Interactive Cyber Safety Tools */
(function () {
  "use strict";

  /* =========================================================
     1. HOMEPAGE: SCAM EMERGENCY WIZARD
     ========================================================= */
  var wizardRoot = document.getElementById("scam-wizard");
  if (wizardRoot) {
    var SCENARIOS = {
      upi: {
        title: "UPI or Bank Account Fraud — Immediate Action Plan",
        summary: "Act within the first 30–60 minutes (the 'golden hour') so banks can place a lien/hold on the receiving account before money is withdrawn.",
        guideHref: "/guides/upi-fraud-action-plan/",
        guideLabel: "Read full UPI Fraud Action Plan",
        steps: [
          { time: "First 5 mins", cls: "", text: "Call India's National Cyber Crime Helpline 1930 immediately. Keep the UTR / Transaction ID, amount, exact time, and scammer's UPI ID or mobile number ready." },
          { time: "First 10 mins", cls: "", text: "Call your bank's official 24x7 fraud helpline (printed on the back of your debit card or inside your official bank app—never search Google for customer care numbers) and request an immediate block on compromised cards/net banking." },
          { time: "Within 30 mins", cls: "soon", text: "File a formal financial fraud complaint at cybercrime.gov.in under 'Report Financial Fraud'. Save the 14-digit acknowledgement number." },
          { time: "Within 1 hour", cls: "soon", text: "Take screenshots of the UPI transaction receipt, SMS alerts, WhatsApp/SMS chats, call logs, and the scammer's profile or QR code." },
          { time: "Within 24 hrs", cls: "later", text: "Submit a written dispute to your bank branch or official grievance email with your 1930 / cybercrime.gov.in acknowledgement number. Under RBI guidelines, prompt reporting protects your dispute rights." },
          { time: "Within 24 hrs", cls: "later", text: "Change your UPI PIN, net banking password, and linked email password from a clean, uninfected device." }
        ]
      },
      apk: {
        title: "Installed a Fake APK File (RTO Challan / Wedding Invite / Bank KYC)",
        summary: "Malicious APKs typically read SMS OTPs silently in the background. Cut network access first so the app cannot forward your OTPs.",
        guideHref: "/guides/whatsapp-apk-scam-removal/",
        guideLabel: "Read full WhatsApp APK Removal Guide",
        steps: [
          { time: "First 2 mins", cls: "", text: "Turn on Airplane Mode immediately (disable Mobile Data and Wi-Fi) so the malicious APK cannot send your SMS OTPs or receive remote commands." },
          { time: "First 10 mins", cls: "", text: "Check if money was already debited using another trusted phone or by calling your bank's official helpline. If money was lost, call 1930 right away." },
          { time: "Within 20 mins", cls: "soon", text: "While still offline, go to Settings → Apps → Special App Access → Device Admin Apps and revoke permissions for any unknown app. Also check Accessibility Services and Notification Access." },
          { time: "Within 30 mins", cls: "soon", text: "Uninstall the suspicious APK app from Settings → Apps. If it refuses to uninstall, restart in Android Safe Mode and remove it there." },
          { time: "Within 2 hours", cls: "later", text: "For complete peace of mind after banking/SMS-stealing malware, back up only personal photos/documents (not app APKs) and perform a Factory Reset." },
          { time: "After cleanup", cls: "later", text: "Change banking passwords, UPI PINs, Google account password, and warn contacts if the malware sent the APK file from your WhatsApp." }
        ]
      },
      account: {
        title: "Hacked WhatsApp, Instagram, or Gmail Account",
        summary: "Act fast to kick out the attacker's session and warn friends before the hacker asks your contacts for emergency money.",
        guideHref: "/guides/hacked-whatsapp-instagram-recovery/",
        guideLabel: "Read full Account Recovery Guide",
        steps: [
          { time: "First 5 mins", cls: "", text: "Warn close family and friends via phone call or another channel NOT to transfer money or click links sent from your compromised account." },
          { time: "First 10 mins", cls: "", text: "For WhatsApp: Re-register your phone number inside the official WhatsApp app and enter the 6-digit SMS code. This immediately logs out the attacker. Also check Linked Devices and log out all unknown sessions." },
          { time: "First 15 mins", cls: "", text: "For Gmail / Instagram: Use official recovery (accounts.google.com/signin/recovery or instagram.com/hacked) and revoke all active sessions and unknown recovery emails/phones." },
          { time: "Within 30 mins", cls: "soon", text: "Enable Two-Step Verification (PIN on WhatsApp; Authenticator App 2FA on Gmail & Instagram) and set a strong unique password." },
          { time: "Within 24 hrs", cls: "later", text: "Check if call forwarding was tricked onto your SIM by dialing ##002# on your phone dialer to cancel all conditional call forwards." },
          { time: "Within 24 hrs", cls: "later", text: "If anyone sent money to the hacker pretending to be you, report the incident at cybercrime.gov.in and dial 1930." }
        ]
      },
      phone: {
        title: "Lost or Stolen Smartphone in India",
        summary: "Lock the SIM first to stop OTP theft, then block the IMEI nationwide via the Government of India's Sanchar Saathi (CEIR) portal.",
        guideHref: "/guides/block-lost-stolen-phone-ceir/",
        guideLabel: "Read full Sanchar Saathi (CEIR) Guide",
        steps: [
          { time: "First 10 mins", cls: "", text: "Call your telecom operator (Jio, Airtel, Vi, BSNL) from another phone and immediately block/suspend your SIM card so nobody can receive banking OTPs." },
          { time: "First 15 mins", cls: "", text: "Use Google Find My Device (android.com/find) or Apple Find My (icloud.com/find) to remotely lock the screen and, if stolen, erase sensitive data." },
          { time: "Within 1 hour", cls: "soon", text: "File a Lost Article / Police complaint (e-FIR or local police station) and keep a digital copy of the FIR/complaint number." },
          { time: "Within 2 hours", cls: "soon", text: "Get a duplicate SIM issued with the same mobile number from your telecom store (needed to receive the OTP for CEIR blocking)." },
          { time: "Same day", cls: "later", text: "Visit sancharsaathi.gov.in → 'Block Your Lost/Stolen Mobile' (CEIR) and submit your IMEI number(s), police complaint copy, and ID proof." },
          { time: "Same day", cls: "later", text: "Sign out of your Google/Apple account from that device and update your UPI PIN and banking passwords." }
        ]
      },
      arrest: {
        title: "'Digital Arrest' or Fake Police / CBI / Customs Video Call",
        summary: "No Indian police agency, CBI, ED, RBI, or court conducts 'digital arrests' over WhatsApp/Skype or demands money to 'verify' your bank account.",
        guideHref: "/guides/digital-arrest-scam-india/",
        guideLabel: "Read full Digital Arrest Scam Guide",
        steps: [
          { time: "Right now", cls: "", text: "Disconnect the video/voice call immediately. Scammers rely on keeping you isolated and terrified on camera so you cannot think clearly or talk to family." },
          { time: "Right now", cls: "", text: "Do NOT transfer any money to any 'RBI verification account', 'safe custody account', or 'bail account'—those do not exist." },
          { time: "First 10 mins", cls: "", text: "Call a trusted family member or friend and tell them what happened. Hearing a calm voice immediately breaks the scammer's psychological pressure." },
          { time: "Within 30 mins", cls: "soon", text: "Take screenshots of the caller's phone number, WhatsApp profile, fake warrant/FIR PDFs, and Skype/Zoom ID before blocking them." },
          { time: "Within 1 hour", cls: "soon", text: "Report the suspect phone number on Sanchar Saathi's Chakshu portal (sancharsaathi.gov.in) and file a report on cybercrime.gov.in." },
          { time: "If you paid", cls: "later", text: "If you already transferred any money, call 1930 immediately and contact your bank to freeze the beneficiary transfer." }
        ]
      }
    };

    var tabButtons = wizardRoot.querySelectorAll("[data-scenario]");
    var panelTitle = wizardRoot.querySelector("[data-wizard-title]");
    var panelSummary = wizardRoot.querySelector("[data-wizard-summary]");
    var panelList = wizardRoot.querySelector("[data-wizard-list]");
    var panelProgress = wizardRoot.querySelector("[data-wizard-progress]");
    var panelCount = wizardRoot.querySelector("[data-wizard-count]");
    var panelGuide = wizardRoot.querySelector("[data-wizard-guide]");

    function updateProgress() {
      var boxes = panelList.querySelectorAll('input[type="checkbox"]');
      var checked = panelList.querySelectorAll('input[type="checkbox"]:checked').length;
      var pct = boxes.length ? Math.round((checked / boxes.length) * 100) : 0;
      panelProgress.style.width = pct + "%";
      panelCount.textContent = checked + " of " + boxes.length + " completed";
    }

    function renderScenario(key) {
      var data = SCENARIOS[key] || SCENARIOS.upi;
      tabButtons.forEach(function (b) {
        var isActive = b.getAttribute("data-scenario") === key;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      panelTitle.textContent = data.title;
      panelSummary.textContent = data.summary;
      panelGuide.setAttribute("href", data.guideHref);
      panelGuide.textContent = data.guideLabel + " →";

      panelList.innerHTML = "";
      data.steps.forEach(function (step, idx) {
        var li = document.createElement("li");
        var id = "wiz-" + key + "-" + idx;
        var cb = document.createElement("input");
        cb.type = "checkbox";
        cb.id = id;
        cb.addEventListener("change", function () {
          li.classList.toggle("checked", cb.checked);
          updateProgress();
        });
        var label = document.createElement("label");
        label.setAttribute("for", id);
        var badge = document.createElement("span");
        badge.className = "step-time" + (step.cls ? " " + step.cls : "");
        badge.textContent = step.time;
        label.appendChild(badge);
        label.appendChild(document.createTextNode(step.text));
        li.appendChild(cb);
        li.appendChild(label);
        panelList.appendChild(li);
      });
      updateProgress();
    }

    tabButtons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        renderScenario(btn.getAttribute("data-scenario"));
      });
    });
    renderScenario("upi");
  }

  /* =========================================================
     2. TOOL: SUSPICIOUS LINK & PHISHING PATTERN CHECKER
     ========================================================= */
  var linkForm = document.getElementById("link-checker-form");
  if (linkForm) {
    var linkInput = document.getElementById("link-input");
    var linkOutput = document.getElementById("link-result");

    var SHORTENERS = ["bit.ly", "tinyurl.com", "t.co", "rb.gy", "cutt.ly", "shorturl.at", "is.gd", "ow.ly", "rebrand.ly", "tiny.cc"];
    var SUSPICIOUS_TLDS = [".xyz", ".top", ".click", ".buzz", ".tk", ".ml", ".ga", ".cf", ".gq", ".icu", ".vip", ".loan", ".work", ".shop", ".online", ".site", ".live"];
    var OFFICIAL_IN_DOMAINS = [
      "cybercrime.gov.in", "sancharsaathi.gov.in", "rbi.org.in", "npci.org.in",
      "uidai.gov.in", "incometax.gov.in", "parivahan.gov.in", "indiapost.gov.in",
      "onlinesbi.sbi", "sbi.co.in", "hdfcbank.com", "icicibank.com", "axisbank.com"
    ];
    var SCAM_KEYWORDS = [
      "kyc", "verify", "update-pan", "pan-update", "challan", "rto", "reward",
      "cashback", "lottery", "refund", "electricity", "bill-due", "blocked",
      "suspend", "sbi", "hdfc", "icici", "paytm", "phonepe", "gpay", "indiapost",
      "aadhaar", "epfo", "pm-kisan", "pmkisan", "wedding", "invite", "login", "secure"
    ];

    function analyzeUrl(raw) {
      var trimmed = (raw || "").trim();
      if (!trimmed) {
        return { error: "Please paste a URL or link to check (for example: https://example.com)." };
      }
      var normalized = /^https?:\/\//i.test(trimmed) ? trimmed : "http://" + trimmed;
      var parsed;
      try {
        parsed = new URL(normalized);
      } catch (e) {
        return { error: "That doesn't look like a valid web URL. Make sure you pasted a full link." };
      }

      var host = parsed.hostname.toLowerCase();
      var fullLower = parsed.href.toLowerCase();
      var score = 0;
      var flags = [];
      var notes = [];

      var isOfficial = OFFICIAL_IN_DOMAINS.some(function (d) {
        return host === d || host.endsWith("." + d);
      });
      var isGovIn = host.endsWith(".gov.in") || host.endsWith(".nic.in");

      if (isOfficial || isGovIn) {
        notes.push("Domain belongs to an official Indian government or well-known institutional domain (" + host + "). Still double-check the exact spelling in your browser bar.");
      }

      if (parsed.protocol !== "https:") {
        score += 20;
        flags.push("Uses unencrypted HTTP instead of HTTPS. Legitimate banks and government portals always use HTTPS.");
      } else {
        notes.push("Uses HTTPS encryption (note: scammers also use HTTPS, so HTTPS alone does not guarantee safety).");
      }

      if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) {
        score += 45;
        flags.push("Uses a raw IP address (" + host + ") instead of a real domain name — very common in phishing and malware hosting.");
      }

      if (host.indexOf("xn--") !== -1) {
        score += 45;
        flags.push("Contains Punycode ('xn--'), which can be used in lookalike/homograph domain attacks to imitate trusted brands.");
      }

      if (trimmed.indexOf("@") !== -1) {
        score += 40;
        flags.push("Contains an '@' symbol in the URL, a classic trick to disguise the real destination host.");
      }

      if (/\.apk(\?|$|#)/i.test(parsed.pathname + parsed.search)) {
        score += 55;
        flags.push("Points directly to an Android '.apk' file download. Never install APK files received via SMS, WhatsApp, or unknown websites.");
      }

      if (SHORTENERS.indexOf(host) !== -1) {
        score += 30;
        flags.push("Uses a URL shortener (" + host + "), hiding the true destination website. Avoid entering personal or banking details after clicking shortened links.");
      }

      var matchedTld = SUSPICIOUS_TLDS.find(function (t) { return host.endsWith(t); });
      if (matchedTld && !isOfficial) {
        score += 25;
        flags.push("Uses a high-abuse / low-cost TLD ('" + matchedTld + "') frequently seen in disposable scam campaigns.");
      }

      var parts = host.split(".");
      if (parts.length >= 4 && !isGovIn && !isOfficial) {
        score += 20;
        flags.push("Contains many subdomains (" + parts.length + " levels). Scammers often put a trusted brand name in a subdomain while hosting on an unrelated domain.");
      }

      if (host.indexOf("-") !== -1 && (host.match(/-/g) || []).length >= 2 && !isOfficial) {
        score += 15;
        flags.push("Domain contains multiple hyphens, which is common in lookalike scam domains (e.g., 'bank-kyc-update-india').");
      }

      var matchedKeywords = [];
      if (!isOfficial && !isGovIn) {
        SCAM_KEYWORDS.forEach(function (kw) {
          if (fullLower.indexOf(kw) !== -1) matchedKeywords.push(kw);
        });
        if (matchedKeywords.length >= 2) {
          score += 35;
          flags.push("Non-official domain contains multiple high-risk phishing keywords (" + matchedKeywords.slice(0, 5).join(", ") + "). Official Indian banks and government portals do not ask for KYC/challans on unrelated domains.");
        } else if (matchedKeywords.length === 1) {
          score += 15;
          flags.push("Contains a sensitive keyword ('" + matchedKeywords[0] + "') on a non-official domain (" + host + "). Verify independently before logging in.");
        }
      }

      if (parsed.href.length > 120) {
        score += 10;
        flags.push("Unusually long URL (" + parsed.href.length + " characters), sometimes used to hide tracking parameters or obscure the true domain.");
      }

      var level = "ok";
      var label = "Low Risk (No Major Structural Red Flags)";
      var advice = "No obvious phishing patterns were detected in the URL structure. However, always verify the sender and never share OTPs, UPI PINs, or card CVVs.";
      if (score >= 45) {
        level = "danger";
        label = "High Risk — Likely Phishing or Scam Link";
        advice = "Do NOT open this link, download any file, or enter personal/banking details. If you received it by SMS or WhatsApp, report the number on Sanchar Saathi (Chakshu) and delete the message.";
      } else if (score >= 20) {
        level = "warn";
        label = "Caution — Suspicious Signals Detected";
        advice = "Treat this link carefully. Instead of clicking it, open your official bank/government app or type the official website directly into your browser.";
      }

      return { host: host, score: Math.min(score, 100), level: level, label: label, advice: advice, flags: flags, notes: notes };
    }

    function renderLinkResult(res) {
      if (res.error) {
        linkOutput.innerHTML = '<div class="result-box result-warn"><p class="result-title">Check Input</p><p>' + res.error + "</p></div>";
        return;
      }
      var cls = res.level === "danger" ? "result-danger" : (res.level === "warn" ? "result-warn" : "result-ok");
      var html = '<div class="result-box ' + cls + '">';
      html += '<p class="result-title">' + res.label + " (Risk Score: " + res.score + "/100)</p>";
      html += "<p><strong>Detected Host:</strong> <code>" + escapeHtml(res.host) + "</code></p>";
      html += "<p>" + escapeHtml(res.advice) + "</p>";
      if (res.flags.length) {
        html += "<strong>Red flags found:</strong><ul class='flag-list'>";
        res.flags.forEach(function (f) { html += "<li>" + escapeHtml(f) + "</li>"; });
        html += "</ul>";
      }
      if (res.notes.length) {
        html += "<strong>Additional observations:</strong><ul class='flag-list'>";
        res.notes.forEach(function (n) { html += "<li>" + escapeHtml(n) + "</li>"; });
        html += "</ul>";
      }
      html += "<p style='margin-top:12px;font-size:0.86rem;color:#475569;'><em>Note: This check runs 100% inside your browser using URL pattern analysis. It does not visit the link or guarantee a site is safe.</em></p>";
      html += "</div>";
      linkOutput.innerHTML = html;
    }

    linkForm.addEventListener("submit", function (e) {
      e.preventDefault();
      renderLinkResult(analyzeUrl(linkInput.value));
    });

    document.querySelectorAll("[data-sample-url]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        linkInput.value = btn.getAttribute("data-sample-url");
        renderLinkResult(analyzeUrl(linkInput.value));
      });
    });
  }

  /* =========================================================
     3. TOOL: "IS THIS A SCAM?" INTERACTIVE RISK QUIZ
     ========================================================= */
  var quizForm = document.getElementById("scam-quiz-form");
  if (quizForm) {
    var quizOut = document.getElementById("scam-quiz-result");
    var REASONS = {
      otp: "Asking for an OTP, UPI PIN, ATM PIN, or CVV is an automatic red flag—no genuine bank, merchant, or government official ever needs it.",
      qr: "You NEVER need to scan a QR code or enter your UPI PIN to receive money. Entering your PIN always debits money from your account.",
      apk: "Sending an '.apk' file on WhatsApp or Telegram (disguised as an RTO challan, wedding invite, or KYC app) is a major Android banking malware scam.",
      arrest: "No Indian police force, CBI, ED, Customs, or court conducts 'digital arrests' on video calls or asks for money transfers to clear your name.",
      remote: "Installing screen-sharing apps (AnyDesk, TeamViewer, QuickSupport, RustDesk) lets scammers see your OTPs and control your banking apps.",
      urgency: "Artificial urgency ('account blocked in 2 hours', 'do not tell anyone') is used to stop you from verifying calmly.",
      tasks: "Part-time job offers paying quick money for liking YouTube videos/Google reviews—then asking for 'prepaid task deposits'—are classic Telegram task scams.",
      link: "Unsolicited KYC, refund, electricity bill, or courier links from random mobile numbers are nearly always phishing sites."
    };

    quizForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var checked = Array.prototype.slice.call(quizForm.querySelectorAll('input[type="checkbox"]:checked'));
      var total = 0;
      var highTrigger = false;
      var matched = [];

      checked.forEach(function (box) {
        var pts = parseInt(box.getAttribute("data-points") || "15", 10);
        var key = box.value;
        total += pts;
        if (pts >= 35) highTrigger = true;
        if (REASONS[key]) matched.push(REASONS[key]);
      });

      var cls = "result-ok";
      var title = "Low Risk Based on Selected Answers";
      var guidance = "None of the classic scam warning signs were checked. Still verify the person or company through an official website or app before paying or sharing personal IDs.";

      if (highTrigger || total >= 45) {
        cls = "result-danger";
        title = "CRITICAL RISK — Very Likely a Scam";
        guidance = "Stop interacting immediately. Do not send money, do not share OTPs/PINs, and do not install any app. Block the sender and report the number on Sanchar Saathi (Chakshu) or cybercrime.gov.in. If you already lost money, call 1930 now.";
      } else if (total >= 20) {
        cls = "result-warn";
        title = "Elevated Risk — Verify Independently Before Acting";
        guidance = "One or more common scam tactics are present. End the conversation and verify independently using the organization's official website or helpline.";
      }

      var html = '<div class="result-box ' + cls + '">';
      html += '<p class="result-title">' + title + "</p>";
      html += "<p>" + guidance + "</p>";
      if (matched.length) {
        html += "<strong>Why this is risky:</strong><ul class='flag-list'>";
        matched.forEach(function (m) { html += "<li>" + escapeHtml(m) + "</li>"; });
        html += "</ul>";
      }
      html += '<p style="margin-top:12px;"><a href="/">Open the Emergency Action Wizard →</a></p>';
      html += "</div>";
      quizOut.innerHTML = html;
    });
  }

  /* =========================================================
     4. TOOL: PASSWORD STRENGTH CHECKER & SECURE GENERATOR
     ========================================================= */
  var pwInput = document.getElementById("pw-check-input");
  if (pwInput) {
    var pwToggle = document.getElementById("pw-toggle-vis");
    var pwMeter = document.getElementById("pw-meter-fill");
    var pwLabel = document.getElementById("pw-strength-label");
    var pwEntropyEl = document.getElementById("pw-entropy");
    var pwLenEl = document.getElementById("pw-length-stat");
    var pwCrackEl = document.getElementById("pw-crack-time");
    var pwTipsEl = document.getElementById("pw-tips");

    var COMMON_WEAK = ["password", "123456", "12345678", "qwerty", "india", "admin", "welcome", "iloveyou", "abc123", "pass123", "111111", "000000"];

    function formatCrackTime(bits) {
      if (bits <= 0) return "—";
      // Conservative offline fast hash estimate: 10^10 guesses/sec
      var seconds = Math.pow(2, bits - 1) / 1e10;
      if (seconds < 1) return "Instant";
      if (seconds < 60) return Math.round(seconds) + " seconds";
      if (seconds < 3600) return Math.round(seconds / 60) + " minutes";
      if (seconds < 86400) return Math.round(seconds / 3600) + " hours";
      if (seconds < 31536000) return Math.round(seconds / 86400) + " days";
      var years = seconds / 31536000;
      if (years < 1000) return Math.round(years) + " years";
      if (years < 1e6) return Math.round(years / 1000) + "K+ years";
      return "Centuries+";
    }

    function evaluatePassword(pw) {
      var len = pw.length;
      pwLenEl.textContent = len + " chars";
      if (!len) {
        pwMeter.style.width = "0%";
        pwLabel.textContent = "Type a password above to test its strength";
        pwEntropyEl.textContent = "0 bits";
        pwCrackEl.textContent = "—";
        pwTipsEl.innerHTML = "";
        return;
      }

      var hasLower = /[a-z]/.test(pw);
      var hasUpper = /[A-Z]/.test(pw);
      var hasDigit = /[0-9]/.test(pw);
      var hasSym = /[^a-zA-Z0-9]/.test(pw);

      var pool = 0;
      if (hasLower) pool += 26;
      if (hasUpper) pool += 26;
      if (hasDigit) pool += 10;
      if (hasSym) pool += 32;

      var entropy = pool ? Math.round(len * (Math.log(pool) / Math.LN2)) : 0;
      var tips = [];

      var lowerPw = pw.toLowerCase();
      var hasCommon = COMMON_WEAK.some(function (w) { return lowerPw.indexOf(w) !== -1; });
      if (hasCommon) {
        entropy = Math.max(8, entropy - 28);
        tips.push("Contains a very common word or sequence that password-cracking dictionaries test first.");
      }
      if (/(.)\1{2,}/.test(pw)) {
        entropy = Math.max(8, entropy - 12);
        tips.push("Avoid repeating the same character 3+ times in a row.");
      }
      if (/^(19|20)\d{2}$/.test(pw) || /(19|20)\d{2}/.test(pw)) {
        tips.push("Avoid predictable birth years or recent years—hackers guess them quickly.");
      }
      if (len < 12) tips.push("Use at least 12–16 characters (length matters more than tricky substitutions).");
      if (!hasUpper || !hasLower) tips.push("Mix uppercase and lowercase letters.");
      if (!hasDigit) tips.push("Add numbers.");
      if (!hasSym) tips.push("Add symbols (e.g., ! @ # $ % _ -) or use a 4-word random passphrase.");

      var pct = Math.min(100, Math.round((entropy / 85) * 100));
      var color = "#dc2626";
      var verdict = "Very Weak — Easy to crack";
      if (entropy >= 75) {
        color = "#15803d";
        verdict = "Very Strong — Great for banking & primary email";
      } else if (entropy >= 55) {
        color = "#0d9488";
        verdict = "Strong — Good everyday protection";
      } else if (entropy >= 38) {
        color = "#d97706";
        verdict = "Moderate — Make it longer for important accounts";
      }

      pwMeter.style.width = pct + "%";
      pwMeter.style.background = color;
      pwLabel.textContent = verdict;
      pwLabel.style.color = color;
      pwEntropyEl.textContent = entropy + " bits";
      pwCrackEl.textContent = formatCrackTime(entropy);

      if (tips.length) {
        pwTipsEl.innerHTML = "<strong>Suggestions to strengthen it:</strong><ul class='flag-list'>" +
          tips.map(function (t) { return "<li>" + escapeHtml(t) + "</li>"; }).join("") + "</ul>";
      } else {
        pwTipsEl.innerHTML = "<p style='color:#15803d;font-weight:600;margin-top:10px;'>Great job! Just make sure you never reuse this password on another site, and enable 2FA.</p>";
      }
    }

    pwInput.addEventListener("input", function () { evaluatePassword(pwInput.value); });
    if (pwToggle) {
      pwToggle.addEventListener("click", function () {
        var isPw = pwInput.type === "password";
        pwInput.type = isPw ? "text" : "password";
        pwToggle.textContent = isPw ? "Hide" : "Show";
      });
    }

    // Secure Generator
    var genBtn = document.getElementById("pw-generate-btn");
    var genOut = document.getElementById("pw-generated-output");
    var genCopy = document.getElementById("pw-copy-btn");
    var genLen = document.getElementById("pw-gen-len");
    var genLenVal = document.getElementById("pw-gen-len-val");

    function randomInt(max) {
      var arr = new Uint32Array(1);
      var limit = Math.floor(4294967296 / max) * max;
      do {
        window.crypto.getRandomValues(arr);
      } while (arr[0] >= limit);
      return arr[0] % max;
    }

    function generateSecurePassword() {
      var length = parseInt(genLen.value || "16", 10);
      var useUpper = document.getElementById("gen-upper").checked;
      var useLower = document.getElementById("gen-lower").checked;
      var useDigits = document.getElementById("gen-digits").checked;
      var useSymbols = document.getElementById("gen-symbols").checked;

      var sets = [];
      if (useUpper) sets.push("ABCDEFGHJKLMNPQRSTUVWXYZ");
      if (useLower) sets.push("abcdefghijkmnopqrstuvwxyz");
      if (useDigits) sets.push("23456789");
      if (useSymbols) sets.push("!@#$%^&*()-_=+");
      if (!sets.length) sets.push("abcdefghijkmnopqrstuvwxyz23456789");

      var all = sets.join("");
      var chars = [];
      sets.forEach(function (s) { chars.push(s[randomInt(s.length)]); });
      while (chars.length < length) {
        chars.push(all[randomInt(all.length)]);
      }
      // Fisher-Yates shuffle
      for (var i = chars.length - 1; i > 0; i--) {
        var j = randomInt(i + 1);
        var tmp = chars[i];
        chars[i] = chars[j];
        chars[j] = tmp;
      }
      var result = chars.join("");
      genOut.value = result;
      pwInput.value = result;
      pwInput.type = "text";
      if (pwToggle) pwToggle.textContent = "Hide";
      evaluatePassword(result);
    }

    if (genLen && genLenVal) {
      genLen.addEventListener("input", function () { genLenVal.textContent = genLen.value; });
    }
    if (genBtn) {
      genBtn.addEventListener("click", generateSecurePassword);
      generateSecurePassword();
    }
    if (genCopy) {
      genCopy.addEventListener("click", function () {
        if (!genOut.value || !navigator.clipboard) return;
        navigator.clipboard.writeText(genOut.value).then(function () {
          var prev = genCopy.textContent;
          genCopy.textContent = "Copied!";
          setTimeout(function () { genCopy.textContent = prev; }, 1600);
        });
      });
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }
})();
