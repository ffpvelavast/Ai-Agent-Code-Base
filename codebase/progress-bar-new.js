<!-- ============================================================
     ASAP AI - REALTIME CRAWL & TRAINING ANIMATION SCREEN
     Synced with Cloudflare Worker & GHL Chat Widget
     ============================================================ -->

<div id="dynamic-progress-wrapper" class="asap-anim-screen-wrapper">

  <!-- Top Bar -->
  <div class="asap-anim-topbar">
    <div class="asap-anim-brand"><span class="asap-brand-red">asap</span><span class="asap-brand-white">ai</span></div>
    <div class="asap-anim-topbar-note">Free demo - about a minute</div>
  </div>

  <div class="asap-anim-screen-container">

    <!-- Top Floating Logo: Dark Chrome 'a' with Orbiting Red Sphere -->
    <div class="asap-anim-logo-wrap">
      <div class="asap-anim-orbit-ring-outer"></div>
      <div class="asap-anim-orbit-ring">
        <span class="asap-anim-orbit-sphere"></span>
      </div>
      <div class="asap-anim-chrome-disk">
        <span class="asap-anim-chrome-letter">a</span>
      </div>
    </div>

    <!-- Dynamic Business Sub-heading -->
    <div id="asap-anim-kicker" class="asap-anim-kicker">
      BUILDING THE AI EMPLOYEE FOR <span class="asap-kicker-company">YOUR BUSINESS</span>
    </div>

    <!-- Bold Sans-Serif Main Headline -->
    <div class="asap-anim-headlines-carousel">
      <div id="asap-headline-top" style="display:none;"></div>
      <div id="asap-headline-main" class="asap-anim-headline-main">Learning your hours and contacts...</div>
      <div id="asap-headline-bot" style="display:none;"></div>
    </div>

    <!-- Realtime Red Progress Bar Track + Meta -->
    <div class="asap-anim-bar-wrap">
      <div class="asap-anim-bar-track">
        <div id="dynamic-progress-bar" class="asap-anim-bar-fill" style="width: 0%;"></div>
      </div>
      <div class="asap-anim-bar-meta">
        <span id="asap-step-counter">Step 1 of 5</span>
        <span>About a minute</span>
      </div>
    </div>

    <!-- 5 Activity Steps (2-Column Grid) -->
    <div class="asap-anim-steps-list" id="asap-anim-steps-list">

      <!-- Step 1 -->
      <div class="asap-anim-step-item" id="asap-step-0" data-threshold="15">
        <div class="asap-step-status-icon">
          <svg class="asap-icon-pending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/></svg>
          <svg class="asap-icon-active" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round"/></svg>
          <svg class="asap-icon-done" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </div>
        <span class="asap-step-label">Reading your website</span>
      </div>

      <!-- Step 2 -->
      <div class="asap-anim-step-item" id="asap-step-1" data-threshold="35">
        <div class="asap-step-status-icon">
          <svg class="asap-icon-pending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/></svg>
          <svg class="asap-icon-active" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round"/></svg>
          <svg class="asap-icon-done" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </div>
        <span class="asap-step-label">Finding your services</span>
      </div>

      <!-- Step 3 -->
      <div class="asap-anim-step-item" id="asap-step-2" data-threshold="58">
        <div class="asap-step-status-icon">
          <svg class="asap-icon-pending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/></svg>
          <svg class="asap-icon-active" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round"/></svg>
          <svg class="asap-icon-done" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </div>
        <span class="asap-step-label">Learning your hours and contacts</span>
      </div>

      <!-- Step 4 -->
      <div class="asap-anim-step-item" id="asap-step-3" data-threshold="78">
        <div class="asap-step-status-icon">
          <svg class="asap-icon-pending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/></svg>
          <svg class="asap-icon-active" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round"/></svg>
          <svg class="asap-icon-done" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </div>
        <span class="asap-step-label">Writing its greeting</span>
      </div>

      <!-- Step 5 -->
      <div class="asap-anim-step-item" id="asap-step-4" data-threshold="92">
        <div class="asap-step-status-icon">
          <svg class="asap-icon-pending" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="9"/></svg>
          <svg class="asap-icon-active" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 3a9 9 0 1 0 9 9" stroke-linecap="round"/></svg>
          <svg class="asap-icon-done" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/></svg>
        </div>
        <span class="asap-step-label">Giving it your brand voice</span>
      </div>

    </div>

    <!-- Inline WhatsApp Demo Notice -->
    <div class="asap-anim-whatsapp-card" id="asap-anim-whatsapp-card">
      <svg class="asap-anim-wa-icon" viewBox="0 0 24 24" fill="none" stroke="#e52e2e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/>
      </svg>
      <div class="asap-anim-wa-text" id="asap-anim-wa-text">
        Hang tight — your AI Employee is being trained on your website. Please keep this tab open.
      </div>
    </div>

    <!-- Hidden element to keep setProgress text interface intact for script logs -->
    <span id="dynamic-progress-text" style="display:none;">Initializing...</span>

  </div>

</div>

<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap">
<style>

  /* ============================================================
     HIDE ALL GHL PAGE SECTIONS WHILE CRAWLING IS IN PROGRESS (LIVE ONLY)
     Only active when body has 'asap-crawl-active' class (set via JS on live site).
     In GoHighLevel Builder/Editor, sections remain fully visible & editable!
     ============================================================ */
  body.asap-crawl-active:not(.asap-crawl-complete) .c-section:not(#dynamic-progress-wrapper):not(:has(#dynamic-progress-wrapper)),
  body.asap-crawl-active:not(.asap-crawl-complete) section:not(#dynamic-progress-wrapper):not(:has(#dynamic-progress-wrapper)),
  body.asap-crawl-active:not(.asap-crawl-complete) div[id^="section-"]:not(:has(#dynamic-progress-wrapper)) {
    display: none !important;
    visibility: hidden !important;
    opacity: 0 !important;
  }

  /* Full Screen Container with Subtle Bottom-Right Red Glow */
  .asap-anim-screen-wrapper {
    width: 100%;
    min-height: 100vh;
    background-color: #0d0d0f;
    background-image: radial-gradient(circle at 90% 95%, rgba(165, 22, 22, 0.35) 0%, rgba(13, 13, 15, 0) 55%);
    color: #ffffff;
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 80px 24px 48px;
    box-sizing: border-box;
    position: relative;
  }

  /* Top Bar */
  .asap-anim-topbar {
    position: absolute;
    top: 24px;
    left: 36px;
    right: 36px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    z-index: 10;
  }

  .asap-anim-brand {
    font-size: 20px;
    font-weight: 800;
    letter-spacing: -0.03em;
  }
  .asap-brand-red { color: #e52e2e; }
  .asap-brand-white { color: #ffffff; }

  .asap-anim-topbar-note {
    font-size: 12.5px;
    color: #8e8e93;
    font-weight: 500;
  }

  .asap-anim-screen-container {
    width: 100%;
    max-width: 720px;
    margin: 0 auto;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    box-sizing: border-box;
  }

  /* ----------------------------------------------------
     TOP 3D LOGO: DARK CHROME 'a' WITH ORBITING RED SPHERE
     ---------------------------------------------------- */
  .asap-anim-logo-wrap {
    position: relative;
    width: 170px;
    height: 170px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-bottom: 24px;
  }

  .asap-anim-orbit-ring-outer {
    position: absolute;
    width: 168px;
    height: 168px;
    border-radius: 50%;
    border: 1px solid rgba(255, 255, 255, 0.08);
  }

  .asap-anim-orbit-ring {
    position: absolute;
    width: 132px;
    height: 132px;
    border-radius: 50%;
    border: 1px solid rgba(229, 46, 46, 0.25);
    animation: asapOrbitSpin 12s linear infinite;
  }

  .asap-anim-orbit-sphere {
    position: absolute;
    top: -10px;
    right: 12px;
    width: 24px;
    height: 24px;
    border-radius: 50%;
    background: radial-gradient(circle at 32% 28%, #ff7b7b 0%, #e52e2e 50%, #7a0606 100%);
    box-shadow: 0 4px 18px rgba(229, 46, 46, 0.75);
  }

  @keyframes asapOrbitSpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .asap-anim-chrome-disk {
    width: 104px;
    height: 104px;
    border-radius: 50%;
    background: radial-gradient(circle at 35% 30%, #48484e 0%, #232328 55%, #0c0c0e 100%);
    box-shadow: 0 24px 48px rgba(0, 0, 0, 0.85), inset 0 2px 5px rgba(255, 255, 255, 0.35);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 2;
  }

  .asap-anim-chrome-letter {
    font-size: 76px;
    font-weight: 900;
    line-height: 1;
    background: linear-gradient(145deg, #ffffff 0%, #9a9aa2 45%, #2a2a30 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    transform: translateY(-4px);
    user-select: none;
  }

  /* Business Name Kicker */
  .asap-anim-kicker {
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.16em;
    text-transform: uppercase;
    color: #8e8e93;
    margin-bottom: 10px;
    line-height: 1.4;
  }
  .asap-kicker-company {
    color: #ffffff;
    font-weight: 800;
  }

  /* ----------------------------------------------------
     BOLD SANS-SERIF HEADLINE
     ---------------------------------------------------- */
  .asap-anim-headlines-carousel {
    margin-bottom: 24px;
  }

  .asap-anim-headline-main {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    font-size: 40px;
    font-weight: 800;
    color: #ffffff;
    letter-spacing: -0.03em;
    line-height: 1.15;
    transition: opacity 0.4s ease;
  }

  /* ----------------------------------------------------
     RED PROGRESS BAR & META
     ---------------------------------------------------- */
  .asap-anim-bar-wrap {
    width: 100%;
    max-width: 540px;
    margin-bottom: 32px;
  }

  .asap-anim-bar-track {
    width: 100%;
    height: 4px;
    background-color: #2c2c2e;
    border-radius: 9999px;
    overflow: hidden;
    margin-bottom: 10px;
  }

  .asap-anim-bar-fill {
    height: 100%;
    width: 0%;
    background-color: #e52e2e;
    border-radius: 9999px;
    transition: width 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
    box-shadow: 0 0 12px rgba(229, 46, 46, 0.7);
  }

  .asap-anim-bar-meta {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    color: #8e8e93;
    font-weight: 500;
  }

  /* ----------------------------------------------------
     5 ACTIVITY CHECKLIST STEPS (2-COLUMN GRID)
     ---------------------------------------------------- */
  .asap-anim-steps-list {
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: 36px;
    row-gap: 16px;
    width: 100%;
    max-width: 540px;
    margin-bottom: 40px;
    text-align: left;
  }

  .asap-anim-step-item {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 13.5px;
    line-height: 1.35;
    color: #636366;
    transition: color 0.4s ease;
  }

  .asap-step-status-icon {
    width: 18px;
    height: 18px;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .asap-step-status-icon svg {
    width: 17px;
    height: 17px;
  }

  .asap-icon-pending { display: block; stroke: #48484a; }
  .asap-icon-active { display: none; stroke: #e52e2e; animation: asapSpin 1.1s linear infinite; }
  .asap-icon-done { display: none; color: #e52e2e; }

  @keyframes asapSpin {
    0% { transform: rotate(0deg); }
    100% { transform: rotate(360deg); }
  }

  .asap-anim-step-item.active {
    color: #ffffff;
    font-weight: 600;
  }
  .asap-anim-step-item.active .asap-icon-pending { display: none; }
  .asap-anim-step-item.active .asap-icon-active { display: block; }
  .asap-anim-step-item.active .asap-icon-done { display: none; }

  .asap-anim-step-item.completed {
    color: #e5e5ea;
    font-weight: 500;
  }
  .asap-anim-step-item.completed .asap-icon-pending { display: none; }
  .asap-anim-step-item.completed .asap-icon-active { display: none; }
  .asap-anim-step-item.completed .asap-icon-done { display: block; }

  /* ----------------------------------------------------
     INLINE WHATSAPP NOTICE
     ---------------------------------------------------- */
  .asap-anim-whatsapp-card {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: 100%;
    text-align: center;
  }

  .asap-anim-wa-icon {
    width: 17px;
    height: 17px;
    flex-shrink: 0;
  }

  .asap-anim-wa-text {
    font-size: 12.5px;
    line-height: 1.5;
    color: #8e8e93;
  }

  .asap-wa-phone-highlight {
    color: #ffffff;
    font-weight: 700;
  }

  .asap-wa-change-link {
    color: #c94a4a;
    text-decoration: underline;
    margin-left: 4px;
    font-weight: 500;
  }

  /* Responsive Mobile Tweaks */
  @media (max-width: 640px) {
    .asap-anim-topbar {
      left: 18px;
      right: 18px;
      top: 18px;
    }
    .asap-anim-screen-wrapper {
      padding: 72px 18px 36px;
    }
    .asap-anim-logo-wrap {
      transform: scale(0.88);
      margin-bottom: 16px;
    }
    .asap-anim-headline-main {
      font-size: 26px;
    }
    .asap-anim-steps-list {
      grid-template-columns: 1fr;
      row-gap: 12px;
    }
    .asap-anim-whatsapp-card {
      flex-direction: column;
      gap: 6px;
    }
  }
</style>

<script>
(function () {
  "use strict";

  /* ============================================================
     CONFIG
     ============================================================ */
  const STATUS_API = "https://mobile-iframe-proxy.ffp-digimarketing.workers.dev/crawl-status";
  const STANDALONE_STATUS_API = "https://standalone-app-rysk.onrender.com/api/webhook/status";
  const LOCATION_ID = "VU1vYA2ZpTbrXSZ2wwtg";
  const KNOWLEDGE_BASE_ID = "d8z7iwOimrS9bbpGE6Kw";
  const POLL_INTERVAL = 2500;

  const SECTION_IDS = [
    "section-vMgeo5IkgS",
    "section-0cPjDbWDKr",
    "section-dpLuXJjcp5",
    "section-W5PRTMET50",
    "section-ax382MOCkt",
    "section-jkLGeDhLg2"
  ];

  let crawlCompleted = false;
  let widgetCompleted = false;
  let finalCompleted = false;
  let pollTimer = null;
  let observer = null;
  let pollCount = 0;

  let currentVisualProgress = 0;
  let simulatedMaxProgress = 25;
  let simulationTimer = null;

  /* Headline Carousel Phrases */
  const headlineTriplets = [
    { top: "Building your AI Employee...", main: "Reading your website...", bot: "Discovering services & pages..." },
    { top: "Reading your website...", main: "Training it on your business...", bot: "Giving it your brand voice..." },
    { top: "Training it on your business...", main: "Learning your hours & services...", bot: "Preparing live appointment booking..." },
    { top: "Learning your hours & services...", main: "Writing its greeting...", bot: "Finalising conversational tone..." },
    { top: "Writing its greeting...", main: "Giving it your brand voice...", bot: "Almost ready to test live..." }
  ];
  let headlineIndex = 0;
  let headlineTimer = null;

  /* ============================================================
     DOM HELPERS
     ============================================================ */
  function getElement(id) {
    return document.getElementById(id);
  }

  function hideElement(el) {
    if (!el) return;
    const progressWrapper = getElement("dynamic-progress-wrapper");
    if (progressWrapper && (el === progressWrapper || el.contains(progressWrapper) || progressWrapper.contains(el))) {
      return;
    }
    el.style.setProperty("display", "none", "important");
    el.style.setProperty("visibility", "hidden", "important");
    el.style.setProperty("opacity", "0", "important");
    el.setAttribute("data-crawl-hidden", "true");
  }

  function showElement(el) {
    if (!el) return;
    el.style.removeProperty("display");
    el.style.removeProperty("visibility");
    el.style.removeProperty("opacity");
    el.removeAttribute("data-crawl-hidden");
  }

  function hideSections() {
    SECTION_IDS.forEach(function (id) {
      const el = getElement(id);
      if (el) hideElement(el);
    });

    const progressWrapper = getElement("dynamic-progress-wrapper");
    const allSections = document.querySelectorAll('.c-section, div[id^="section-"], section');
    allSections.forEach(function (sec) {
      if (progressWrapper && (sec === progressWrapper || sec.contains(progressWrapper) || progressWrapper.contains(sec))) {
        return;
      }
      hideElement(sec);
    });
  }

  function showSections() {
    console.log("Showing all sections...");
    document.body.classList.add("asap-crawl-complete");

    SECTION_IDS.forEach(function (id) {
      const el = getElement(id);
      if (el) {
        showElement(el);
        console.log("Section revealed:", id);
      }
    });

    const hiddenElements = document.querySelectorAll('[data-crawl-hidden="true"]');
    hiddenElements.forEach(function (el) {
      showElement(el);
    });
    console.log("SUCCESS: All sections revealed.");
  }

  function startSectionObserver() {
    if (observer) return;
    observer = new MutationObserver(function () {
      if (finalCompleted) return;
      hideSections();
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  /* ============================================================
     PROGRESS & STEP ANIMATION LOGIC
     ============================================================ */
  function updateStepStates(percentage) {
    const steps = [
      { id: "asap-step-0", threshold: 18 },
      { id: "asap-step-1", threshold: 38 },
      { id: "asap-step-2", threshold: 60 },
      { id: "asap-step-3", threshold: 80 },
      { id: "asap-step-4", threshold: 92 }
    ];

    let activeSet = false;
    let currentStepNum = 5;

    steps.forEach((step, idx) => {
      const el = document.getElementById(step.id);
      if (!el) return;

      if (percentage >= step.threshold) {
        el.classList.remove("active");
        el.classList.add("completed");
      } else if (!activeSet && percentage < step.threshold) {
        el.classList.remove("completed");
        el.classList.add("active");
        activeSet = true;
        currentStepNum = idx + 1;
      } else {
        el.classList.remove("active", "completed");
      }
    });

    const counterEl = getElement("asap-step-counter");
    if (counterEl) {
      counterEl.textContent = "Step " + currentStepNum + " of 5";
    }
  }

  function setProgress(percentage, message) {
    const bar = getElement("dynamic-progress-bar");
    const text = getElement("dynamic-progress-text");

    percentage = Math.max(0, Math.min(100, percentage));
    currentVisualProgress = percentage;

    if (bar) {
      bar.style.width = percentage + "%";
    }

    if (text) {
      text.textContent = message || (percentage + "%");
    }

    updateStepStates(percentage);
  }

  /* Smooth incremental progress simulation so the bar moves smoothly between API polls */
  function startProgressSimulation() {
    if (simulationTimer) clearInterval(simulationTimer);
    simulationTimer = setInterval(function() {
      if (currentVisualProgress < simulatedMaxProgress) {
        setProgress(currentVisualProgress + 1);
      }
    }, 450);
  }

  /* Carousel loop for editorial headline titles */
  function cycleHeadlines() {
    headlineIndex = (headlineIndex + 1) % headlineTriplets.length;
    const item = headlineTriplets[headlineIndex];
    const topEl = getElement("asap-headline-top");
    const mainEl = getElement("asap-headline-main");
    const botEl = getElement("asap-headline-bot");

    if (topEl) {
      topEl.style.opacity = "0";
      if (mainEl) mainEl.style.opacity = "0";
      if (botEl) botEl.style.opacity = "0";

      setTimeout(() => {
        if (topEl) { topEl.textContent = item.top; topEl.style.opacity = "1"; }
        if (mainEl) { mainEl.textContent = item.main; mainEl.style.opacity = "1"; }
        if (botEl) { botEl.textContent = item.bot; botEl.style.opacity = "1"; }
      }, 300);
    }
  }

  function startHeadlineLoop() {
    if (headlineTimer) clearInterval(headlineTimer);
    headlineTimer = setInterval(cycleHeadlines, 3800);
  }

  /* Inject Website / Business Name / Phone dynamically from URL */
  function injectUserContext() {
    const params = new URLSearchParams(window.location.search);
    const company = params.get("company") || params.get("business_name") || params.get("company_name");
    const website = getTargetWebsite();
    const phone = params.get("phone") || params.get("contact.phone");

    const kickerEl = getElement("asap-anim-kicker");
    if (kickerEl) {
      if (company) {
        kickerEl.textContent = "BUILDING " + company.toUpperCase() + "'S AI EMPLOYEE";
      } else if (website) {
        let clean = website.replace(/^https?:\/\//i, '').replace(/^www\./i, '').split('/')[0];
        kickerEl.textContent = "BUILDING " + clean.toUpperCase() + "'S AI EMPLOYEE";
      }
    }

    const phoneEl = getElement("asap-wa-phone");
    if (phoneEl && phone) {
      phoneEl.textContent = phone;
    }
  }

  /* ============================================================
     OPERATION ID
     ============================================================ */
  function getTargetWebsite() {
    const params = new URLSearchParams(window.location.search);
    return params.get("website") || 
           params.get("company_website") || 
           params.get("contact.website") || 
           params.get("url") || 
           localStorage.getItem("user_submitted_website") || 
           sessionStorage.getItem("user_submitted_website") || 
           "https://www.asapai.ai/";
  }

  function getOperationId() {
    const params = new URLSearchParams(window.location.search);
    const urlOpId = params.get("operationId") || params.get("opId");
    if (urlOpId) return urlOpId;

    const cachedWebsite = sessionStorage.getItem("crawl_website");
    const currentWebsite = getTargetWebsite();
    
    if (currentWebsite && cachedWebsite && currentWebsite !== cachedWebsite) {
      console.log("Website changed, clearing old operation ID.");
      sessionStorage.removeItem("crawl_operation_id");
      sessionStorage.setItem("crawl_website", currentWebsite);
      return null;
    }

    return sessionStorage.getItem("crawl_operation_id");
  }

  function saveOperationId(id) {
    if (!id) return;
    sessionStorage.setItem("crawl_operation_id", id);
    const currentWebsite = getTargetWebsite();
    if (currentWebsite) {
      sessionStorage.setItem("crawl_website", currentWebsite);
    }
  }

  /* ============================================================
     CHECK CRAWL (Synchronized with Standalone App Core Pages)
     ============================================================ */
  async function checkCrawl() {
    if (crawlCompleted) return;
    pollCount++;

    const website = getTargetWebsite();

    try {
      // 1. First priority: Check the Standalone App to verify the Core 3 Pages (Early Bird) are ready
      if (website) {
        try {
          const saUrl = `${STANDALONE_STATUS_API}?site=${encodeURIComponent(website)}`;
          const saRes = await fetch(saUrl, { method: "GET", cache: "no-store" });
          if (saRes.ok) {
            const saData = await saRes.json();
            console.log("Standalone App crawl status:", saData);

            if (saData.found) {
              const pagesCount = Number(saData.pagesScraped) || 0;
              const isEarlyBird = Boolean(saData.earlyBirdReady);
              const isFullyCompleted = saData.status === "COMPLETED";

              // ❌ EXPLICIT FAILED CRAWL HANDLING (Broken URL / Dead Domain / Scraping Block):
              // If the crawler finished but couldn't scrape any valid content, don't keep polling for 90 seconds!
              if (saData.status === "FAILED") {
                console.warn("⚠️ Website crawl failed on backend.");
                if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
                if (simulationTimer) { clearInterval(simulationTimer); simulationTimer = null; }
                setProgress(82, "Could not scrape website content. Please verify your URL and try again.");
                return;
              }

              // ⚡ 4-SCENARIO DUAL-TRACK TIMING & SESSION DETECTION:
              // 1. Same Contact + Same Site -> Fast-track 1.5s, preserve ongoing chat!
              // 2. Switched / Different Site -> 12.5s buffer so GHL vector index switches cleanly.
              // 3. New Contact on same computer -> Clean session purge, fast-track if site was scraped.
              if (isFullyCompleted && pagesCount > 0) {
                const urlParams = new URLSearchParams(window.location.search);
                const currentContact = (urlParams.get('phone') || urlParams.get('email') || sessionStorage.getItem('user_phone') || sessionStorage.getItem('user_email') || '').trim();
                const previousContact = (sessionStorage.getItem("last_active_contact") || '').trim();
                const previousWebsite = (sessionStorage.getItem("last_active_website") || '').trim();

                const isSameContact = !previousContact || (currentContact && currentContact === previousContact);
                const isSameWebsite = previousWebsite && previousWebsite === website;
                const isSameSession = isSameContact && isSameWebsite;

                sessionStorage.setItem("last_active_website", website);
                if (currentContact) sessionStorage.setItem("last_active_contact", currentContact);

                if (isSameSession) {
                  console.log("⚡ SCENARIO 2 (Same User + Same Website): Fast-tracking in 1.5s while preserving chat history!");
                  if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
                  if (simulationTimer) { clearInterval(simulationTimer); simulationTimer = null; }
                  setProgress(100, "Knowledge verified! Resuming conversation...");
                  setTimeout(function () {
                    crawlCompleted = true;
                    loadAgentWidget(true);
                  }, 1500);
                  return;
                } else if (!isSameWebsite) {
                  console.log("🔄 SCENARIOS 1 & 4 (Switched / New Website): Starting fresh & routing through 12.5s GHL indexing buffer...");
                  if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
                  simulatedMaxProgress = Math.max(simulatedMaxProgress, 86);
                  setProgress(Math.max(currentVisualProgress, 86), "Knowledge verified! Syncing AI Employee with latest data...");
                  startGhlIndexingBuffer();
                  return;
                } else {
                  console.log("👤 SCENARIO 3 (New Contact on Cached Site): Opening cleanly in 1.5s!");
                  if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
                  if (simulationTimer) { clearInterval(simulationTimer); simulationTimer = null; }
                  setProgress(100, "Knowledge ready for your session! Opening AI Employee...");
                  setTimeout(function () {
                    crawlCompleted = true;
                    loadAgentWidget(false);
                  }, 1500);
                  return;
                }
              }

              // Smoothly map real page counts to visual milestones for FRESH crawls
              let dynamicTarget = 18;
              let msg = "Reading your website...";

              if (pagesCount === 1) {
                dynamicTarget = 42;
                msg = "Homepage analyzed. Finding contact & location...";
              } else if (pagesCount === 2) {
                dynamicTarget = 68;
                msg = "Contact details found. Processing services...";
              } else if (pagesCount >= 3 || isEarlyBird) {
                dynamicTarget = 94;
                msg = "Core details ready. Loading AI Employee...";
              }

              simulatedMaxProgress = Math.max(simulatedMaxProgress, dynamicTarget);
              setProgress(Math.max(currentVisualProgress, dynamicTarget), msg);

              // STAGE 2: Fresh crawl Early Bird reached! Wait for GHL to finish vector indexing (~8-10s)
              if (isEarlyBird) {
                if (pollTimer) {
                  clearInterval(pollTimer);
                  pollTimer = null;
                }
                startGhlIndexingBuffer();
                return;
              }
            } else if (!saData.found && pollCount === 4) {
              // 🛡️ SELF-HEALING FALLBACK:
              // If 10 seconds passed and the backend has no job registered for this site (e.g. GHL webhook was delayed),
              // trigger the backend scrape directly from the frontend so the progress bar never freezes!
              console.log("⚠️ Self-healing fallback: Triggering backend crawl directly...");
              fetch(STANDALONE_STATUS_API.replace('/status', '/start-job'), {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ websiteUrl: website })
              }).catch(err => console.warn("Self-healing trigger attempt:", err));
            }
          }
        } catch (saErr) {
          console.warn("Could not check standalone status:", saErr);
        }
      }

      // Smooth simulation while waiting for early bird (caps at 82% until verified)
      if (currentVisualProgress < 82) {
        let simulatedStep = Math.min(82, currentVisualProgress + 4);
        let msg = "Reading your website...";
        if (simulatedStep > 35 && simulatedStep <= 55) msg = "Finding your services & treatments...";
        else if (simulatedStep > 55) msg = "Learning your hours and contact details...";
        setProgress(simulatedStep, msg);
      } else if (currentVisualProgress >= 82 && !crawlCompleted) {
        if (pollCount >= 24) {
          // Safety timeout (~60s): reveal demo gracefully instead of hanging at 82%
          console.warn("⚠️ Crawl safety timeout reached (60s): opening AI Agent Widget gracefully.");
          if (pollTimer) { clearInterval(pollTimer); pollTimer = null; }
          if (simulationTimer) { clearInterval(simulationTimer); simulationTimer = null; }
          crawlCompleted = true;
          setProgress(100, "AI Employee ready! Opening live demo...");
          loadAgentWidget(false);
        } else {
          setProgress(82, "Analyzing clinic services and location...");
        }
      }

    } catch (error) {
      console.error("Crawl polling error:", error);
    }
  }

  /* ============================================================
     STAGE 2: GHL VECTOR INDEXING BUFFER (~8-10 seconds)
     Ensures GoHighLevel finishes embedding the core 3 pages before
     the widget opens, guaranteeing Turn 1 questions are answered!
     ============================================================ */
  function startGhlIndexingBuffer() {
    console.log("EARLY BIRD SCRAPED: Waiting ~12s for GoHighLevel vector indexing...");
    if (simulationTimer) {
      clearInterval(simulationTimer);
      simulationTimer = null;
    }

    let bufferProgress = Math.max(50, currentVisualProgress);
    const target = 100;
    const durationMs = 18000; // 18 seconds optimal buffer for GHL vector embedding
    const intervalMs = 500;
    const increment = (target - bufferProgress) / (durationMs / intervalMs);

    const bufferTimer = setInterval(function () {
      bufferProgress = Math.min(target, bufferProgress + increment);
      
      let syncMsg = "Connecting AI Employee to clinic knowledge base...";
      if (bufferProgress >= 90 && bufferProgress < 95) {
        syncMsg = "Learning treatments, doctors, hours & contact...";
      } else if (bufferProgress >= 95 && bufferProgress < 99) {
        syncMsg = "Finalizing AI clinic knowledge index...";
      } else if (bufferProgress >= 99) {
        syncMsg = "AI Employee ready! Opening live demo...";
      }

      setProgress(Math.round(bufferProgress), syncMsg);

      if (bufferProgress >= target) {
        clearInterval(bufferTimer);
        crawlCompleted = true;
        console.log("GHL INDEXING COMPLETE: Opening AI Agent Widget with fresh session.");
        loadAgentWidget(false);
      }
    }, intervalMs);
  }

  /* Clean stale GHL chat & voice session tokens ONLY when a REAL new form submission or contact/site change happens */
  function clearGhlVoiceSession() {
    const isNewSubmission = sessionStorage.getItem("is_new_form_submission") === "true";
    const urlParams = new URLSearchParams(window.location.search);
    const hasUrlParams = !!(urlParams.get('phone') || urlParams.get('email') || urlParams.get('first_name'));
    const currentContact = (urlParams.get('phone') || urlParams.get('email') || sessionStorage.getItem('user_phone') || sessionStorage.getItem('user_email') || '').trim();
    const previousContact = (sessionStorage.getItem("last_active_contact") || '').trim();
    const isDifferentContact = previousContact && currentContact && previousContact !== currentContact;

    if (!isNewSubmission && !(hasUrlParams && isDifferentContact)) {
      console.log("Existing browsing session detected: preserving in-progress chat history.");
      return;
    }

    console.log("New submission/contact detected: performing clean GHL session reset...");
    sessionStorage.removeItem("is_new_form_submission");

    try {
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key && (key.includes('voice') || key.includes('_lc_') || key.includes('call_session') || key.includes('live_call') || key.includes('msgsndr') || key.includes('leadconnector') || key.includes('lead-connecter') || key.includes('contact_session') || key.includes('session_history') || key.startsWith('v2_') || key.startsWith('v3_') || key.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach(k => localStorage.removeItem(k));

      const sessionKeysToRemove = [];
      for (let i = 0; i < sessionStorage.length; i++) {
        const key = sessionStorage.key(i);
        if (key && (key.includes('voice') || key.includes('_lc_') || key.includes('call_session') || key.includes('live_call') || key.includes('msgsndr') || key.includes('leadconnector') || key.includes('lead-connecter') || key.includes('contact_session') || key.startsWith('v2_') || key.startsWith('v3_') || key.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
          sessionKeysToRemove.push(key);
        }
      }
      sessionKeysToRemove.forEach(k => sessionStorage.removeItem(k));

      document.cookie.split(";").forEach(c => {
        const name = c.trim().split("=")[0];
        if (name && (name.includes("_lc_") || name.includes("leadconnector") || name.includes("lead-connecter") || name.includes("msgsndr") || name.includes("contact_session") || name.startsWith("v2_") || name.startsWith("v3_"))) {
          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/";
          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=" + window.location.hostname;
          document.cookie = name + "=;expires=Thu, 01 Jan 1970 00:00:00 GMT;path=/;domain=." + window.location.hostname;
        }
      });

      if (window.indexedDB && window.indexedDB.databases) {
        window.indexedDB.databases().then(dbs => {
          dbs.forEach(db => {
            if (db.name && (db.name.includes('leadconnector') || db.name.includes('localforage') || db.name.includes('firebase') || db.name.includes('voice') || db.name.includes('ghl') || db.name.includes('VU1vYA2ZpTbrXSZ2wwtg'))) {
              window.indexedDB.deleteDatabase(db.name);
            }
          });
        }).catch(() => {});
      }
    } catch (e) {
      console.warn("Could not clear voice session:", e);
    }
  }

  /* ============================================================
     LOAD AGENT WIDGET
     ============================================================ */
  function loadAgentWidget(keepHistory = false) {
    if (!keepHistory) {
      clearGhlVoiceSession();
    }
    if (widgetCompleted) return;

    if (window.agentWidgetLoaded) {
      console.log("Agent widget already loaded.");
      waitForWidget();
      return;
    }

    const container = getElement("agent-widget-loader");
    if (!container) {
      console.error("Agent widget container not found.");
      setTimeout(function() { loadAgentWidget(keepHistory); }, 1000);
      return;
    }

    console.log("Loading AI agent widget (keepHistory =", keepHistory, ")...");
    const script = document.createElement("script");
    script.src = "https://widgets.leadconnectorhq.com/loader.js?t=" + Date.now();
    script.setAttribute("data-resources-url", "https://widgets.leadconnectorhq.com/chat-widget/loader.js");
    script.setAttribute("data-widget-id", "6aaccce19d58142ef9ac2d87");

    const urlParams = new URLSearchParams(window.location.search);
    const firstName = urlParams.get('first_name') || urlParams.get('name') || sessionStorage.getItem('user_first_name') || localStorage.getItem('user_first_name') || '';
    const email = urlParams.get('email') || sessionStorage.getItem('user_email') || localStorage.getItem('user_email') || '';
    const phone = urlParams.get('phone') || sessionStorage.getItem('user_phone') || localStorage.getItem('user_phone') || '';
    const company = urlParams.get('company') || sessionStorage.getItem('user_company') || localStorage.getItem('user_company') || '';

    if (firstName) {
      sessionStorage.setItem('user_first_name', firstName);
      localStorage.setItem('user_first_name', firstName);
      script.setAttribute("data-first-name", firstName);
    }
    if (email) {
      sessionStorage.setItem('user_email', email);
      localStorage.setItem('user_email', email);
      script.setAttribute("data-email", email);
    }
    if (phone) {
      sessionStorage.setItem('user_phone', phone);
      localStorage.setItem('user_phone', phone);
      script.setAttribute("data-phone", phone);
    }
    if (company) {
      sessionStorage.setItem('user_company', company);
      localStorage.setItem('user_company', company);
      script.setAttribute("data-company", company);
    }

    window.chatWidgetConfig = {
      name: firstName || "",
      email: email || "",
      phone: phone || ""
    };
    window.chatWidgetData = window.chatWidgetConfig;

    script.onload = function () {
      console.log("Agent widget loader script loaded.");
      window.agentWidgetLoaded = true;
      waitForWidget();
      startVoiceAutofillWatcher();
    };

    script.onerror = function () {
      console.error("Failed to load AI agent widget.");
      setTimeout(function() { loadAgentWidget(keepHistory); }, 2000);
    };

    container.appendChild(script);
  }

  function startVoiceAutofillWatcher() {
    const urlParams = new URLSearchParams(window.location.search);
    const firstName = urlParams.get('first_name') || urlParams.get('name') || sessionStorage.getItem('user_first_name') || localStorage.getItem('user_first_name') || '';
    const email = urlParams.get('email') || sessionStorage.getItem('user_email') || localStorage.getItem('user_email') || '';
    const phone = urlParams.get('phone') || sessionStorage.getItem('user_phone') || localStorage.getItem('user_phone') || '';

    if (!firstName && !email && !phone) return;

    const setReactValue = (input, value) => {
      if (!input || !value) return;
      const nativeSetter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
      if (nativeSetter) {
        nativeSetter.call(input, value);
      } else {
        input.value = value;
      }
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
    };

    function findAllInputsDeep(node, found = []) {
      if (!node) return found;
      if (node.tagName === 'INPUT') found.push(node);
      if (node.shadowRoot) findAllInputsDeep(node.shadowRoot, found);
      let child = node.firstChild;
      while (child) {
        findAllInputsDeep(child, found);
        child = child.nextSibling;
      }
      return found;
    }

    let attempts = 0;
    const interval = setInterval(() => {
      attempts++;
      const chatWidget = document.querySelector("chat-widget");
      if (!chatWidget) {
        if (attempts > 300) clearInterval(interval);
        return;
      }

      const allInputs = findAllInputsDeep(chatWidget);
      if (allInputs.length > 0) {
        const nameInput = allInputs.find(i => i.name === 'name' || i.id === 'msgsndr_1' || (i.placeholder && i.placeholder.toLowerCase().includes('name')));
        const emailInput = allInputs.find(i => i.name === 'email' || i.id === 'msgsndr_3' || (i.placeholder && i.placeholder.toLowerCase().includes('email')));
        const phoneInput = allInputs.find(i => i.type === 'tel' || i.name === 'phone' || i.id === 'msgsndr_2' || (i.placeholder && i.placeholder.toLowerCase().includes('phone')));

        if (nameInput && firstName && (!nameInput.value || nameInput.value !== firstName)) {
          setReactValue(nameInput, firstName);
        }
        if (emailInput && email && (!emailInput.value || emailInput.value !== email)) {
          setReactValue(emailInput, email);
        }
        if (phoneInput && phone && (!phoneInput.value || phoneInput.value !== phone)) {
          setReactValue(phoneInput, phone);
        }
      }

      if (attempts > 600) clearInterval(interval);
    }, 400);
  }

  /* ============================================================
     WAIT FOR ACTUAL WIDGET
     ============================================================ */
  function waitForWidget() {
    console.log("Waiting for AI widget to actually appear...");
    let attempts = 0;
    const maxAttempts = 60;

    const widgetTimer = setInterval(function () {
      attempts++;
      const widget = document.querySelector("chat-widget");
      const iframe = document.querySelector("chat-widget iframe");
      const widgetShadow = document.querySelector("[data-widget-id='6aaccce19d58142ef9ac2d87']");

      if (widget || iframe || widgetShadow) {
        console.log("AI widget detected.");
        clearInterval(widgetTimer);
        widgetCompleted = true;
        finishEverything();
        return;
      }

      if (attempts >= maxAttempts) {
        clearInterval(widgetTimer);
        console.warn("Widget element was not detected after waiting.");
        widgetCompleted = true;
        finishEverything();
      }
    }, 500);
  }

  /* ============================================================
     EVERYTHING COMPLETE
     ============================================================ */
  function finishEverything() {
    if (finalCompleted) return;
    if (!crawlCompleted || !widgetCompleted) return;

    finalCompleted = true;
    console.log("CRAWL + WIDGET COMPLETE. Revealing dashboard.");

    if (simulationTimer) clearInterval(simulationTimer);
    if (headlineTimer) clearInterval(headlineTimer);

    setProgress(100, "AI Agent Ready! Loading dashboard...");

    // Mark all steps as complete
    const steps = document.querySelectorAll(".asap-anim-step-item");
    steps.forEach(s => {
      s.classList.remove("active");
      s.classList.add("completed");
    });

    if (observer) {
      observer.disconnect();
      observer = null;
    }

    setTimeout(function () {
      const wrapper = getElement("dynamic-progress-wrapper");
      if (wrapper) wrapper.style.display = "none";
      showSections();
      console.log("SUCCESS: Sections revealed.");
    }, 1200);
  }

  /* ============================================================
     BUILDER / EDITOR CANVAS DETECTION
     Ensures sections are NOT hidden ONLY while actively editing inside
     the GoHighLevel Builder canvas.
     In PREVIEW mode and on the LIVE site, hiding logic works 100%!
     ============================================================ */
  function isEditorMode() {
    try {
      const href = window.location.href.toLowerCase();
      const path = window.location.pathname.toLowerCase();
      const search = window.location.search.toLowerCase();

      // Explicit PREVIEW mode: Preview tab must run the full crawl hiding logic!
      const isPreview = (
        search.includes("preview=true") ||
        search.includes("preview_token") ||
        path.includes("/preview/") ||
        search.includes("preview=1")
      );
      if (isPreview) {
        return false;
      }

      // 1. Check if embedded inside the GHL editor authoring iframe
      // (The drag-and-drop editor canvas is ALWAYS inside an iframe in GHL)
      if (window.self !== window.top) {
        return true;
      }

      // 2. Check for active editing path (e.g. /funnel-builder/..., /page-builder/..., /editor/...)
      // only when NOT in preview
      if (
        path.includes("/builder/") ||
        path.includes("/funnel-builder") ||
        path.includes("/website-builder") ||
        path.includes("/page-builder") ||
        path.includes("/editor/") ||
        search.includes("builder=true") ||
        search.includes("mode=edit")
      ) {
        return true;
      }

      // 3. Check for active builder canvas DOM toolbars/handles
      if (
        document.querySelector(".hl-builder") ||
        document.querySelector(".is-builder") ||
        document.querySelector("#builder-container") ||
        document.querySelector(".gl-builder-editor") ||
        document.querySelector(".hl-builder-edit-mode") ||
        document.body.classList.contains("builder-mode") ||
        document.body.classList.contains("in-builder")
      ) {
        return true;
      }
    } catch (e) {
      // Safety fallback
      return false;
    }

    return false;
  }

  /* ============================================================
     INITIALIZE
     ============================================================ */
  function initialize() {
    if (isEditorMode()) {
      console.log("GoHighLevel Builder/Editor detected: Bypassing section hiding so elements remain editable.");
      const wrapper = getElement("dynamic-progress-wrapper");
      if (wrapper) {
        // Keep wrapper visible or previewable in builder without hiding other sections
        wrapper.style.display = "block";
      }
      return;
    }

    console.log("Live environment detected: Activating crawl screen...");
    document.body.classList.add("asap-crawl-active");
    console.log("Initializing synchronized crawl UI with animated design...");
    hideSections();
    startSectionObserver();
    injectUserContext();
    setProgress(5, "Initializing crawler...");
    startProgressSimulation();
    startHeadlineLoop();

    checkCrawl();
    pollTimer = setInterval(checkCrawl, POLL_INTERVAL);

    // In GHL Preview without a ?website= param, smoothly animate through all 5 steps so preview never gets stuck
    const previewParams = new URLSearchParams(window.location.search);
    const isGhlPreview = window.location.href.toLowerCase().includes("/preview/") && !previewParams.get("website");
    if (isGhlPreview) {
      console.log("GHL Preview mode detected (no ?website= param): running smooth 5-second preview animation...");
      clearInterval(pollTimer);
      pollTimer = null;
      let previewPct = 5;
      const previewTimer = setInterval(function () {
        previewPct = Math.min(100, previewPct + 5);
        setProgress(previewPct, "Previewing AI Employee setup...");
        if (previewPct >= 100) {
          clearInterval(previewTimer);
          crawlCompleted = true;
          loadAgentWidget(true);
        }
      }, 250);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initialize);
  } else {
    initialize();
  }

})();
</script>