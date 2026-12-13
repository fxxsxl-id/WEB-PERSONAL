/**
 * ============================================================================
 * PERSONAL PORTFOLIO INTERACTION ENGINE
 * Renders dynamic content from window.PORTFOLIO_CONFIG, manages smooth tabs,
 * cursor spotlight, theme persistence, live clock, modals, and keyboard nav.
 * ============================================================================
 */

(function () {
  "use strict";

  const config = window.PORTFOLIO_CONFIG;
  if (!config) return;

  // DOM References
  const dom = {
    html: document.documentElement,
    ambientBg: document.getElementById("ambientBg"),
    card: document.getElementById("portfolioCard"),
    statusPill: document.getElementById("statusPill"),
    statusLabel: document.getElementById("statusLabel"),
    statusLabelShort: document.getElementById("statusLabelShort"),
    liveClock: document.getElementById("liveClock"),
    langToggleBtn: document.getElementById("langToggleBtn"),
    langCode: document.getElementById("langCode"),
    shareBtn: document.getElementById("shareBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
    kbdHint: document.getElementById("kbdHint"),
    projectRolePrefix: document.getElementById("projectRolePrefix"),
    projectHighlightsHeading: document.getElementById("projectHighlightsHeading"),
    projectStackHeading: document.getElementById("projectStackHeading"),
    projectLiveLabel: document.getElementById("projectLiveLabel"),
    projectRepoLabel: document.getElementById("projectRepoLabel"),
    contactModalTitle: document.getElementById("contactModalTitle"),
    modalEmailLabel: document.getElementById("modalEmailLabel"),
    contactNameLabel: document.getElementById("contactNameLabel"),
    contactEmailLabel: document.getElementById("contactEmailLabel"),
    contactSubjectLabel: document.getElementById("contactSubjectLabel"),
    contactMessageLabel: document.getElementById("contactMessageLabel"),
    contactSubmitLabel: document.getElementById("contactSubmitLabel"),
    contactName: document.getElementById("contactName"),
    contactEmail: document.getElementById("contactEmail"),
    contactMessage: document.getElementById("contactMessage"),
    profileAvatar: document.getElementById("profileAvatar"),
    profileName: document.getElementById("profileName"),
    verifiedBadge: document.getElementById("verifiedBadge"),
    profileRole: document.getElementById("profileRole"),
    profileHandle: document.getElementById("profileHandle"),
    quickCopyEmailBtn: document.getElementById("quickCopyEmailBtn"),
    quickEmailText: document.getElementById("quickEmailText"),
    profileBio: document.getElementById("profileBio"),
    metricsRow: document.getElementById("metricsRow"),
    openContactBtn: document.getElementById("openContactBtn"),
    ctaBtnLabel: document.getElementById("ctaBtnLabel"),
    tabBar: document.getElementById("tabBar"),
    tabIndicator: document.getElementById("tabIndicator"),
    tabFadeRight: document.getElementById("tabFadeRight"),
    tabViewport: document.getElementById("tabViewport"),
    contentFadeBottom: document.getElementById("contentFadeBottom"),
    socialDock: document.getElementById("socialDock"),
    footerCopyright: document.getElementById("footerCopyright"),
    // Project Modal
    projectModal: document.getElementById("projectModal"),
    projectModalBanner: document.getElementById("projectModalBanner"),
    projectModalIcon: document.getElementById("projectModalIcon"),
    projectModalCategory: document.getElementById("projectModalCategory"),
    projectModalYear: document.getElementById("projectModalYear"),
    projectModalTitle: document.getElementById("projectModalTitle"),
    projectModalSubtitle: document.getElementById("projectModalSubtitle"),
    projectModalRole: document.getElementById("projectModalRole"),
    projectModalSummary: document.getElementById("projectModalSummary"),
    projectModalHighlights: document.getElementById("projectModalHighlights"),
    projectModalStack: document.getElementById("projectModalStack"),
    projectModalLive: document.getElementById("projectModalLive"),
    projectModalRepo: document.getElementById("projectModalRepo"),
    // Contact Modal
    contactModal: document.getElementById("contactModal"),
    contactResponseTime: document.getElementById("contactResponseTime"),
    modalCopyEmailBtn: document.getElementById("modalCopyEmailBtn"),
    modalEmailValue: document.getElementById("modalEmailValue"),
    modalWhatsappLink: document.getElementById("modalWhatsappLink"),
    modalWhatsappValue: document.getElementById("modalWhatsappValue"),
    contactForm: document.getElementById("contactForm"),
    contactSubject: document.getElementById("contactSubject"),
    // Toast
    toast: document.getElementById("toast"),
    toastMessage: document.getElementById("toastMessage"),
  };

  let activeTabId = config.tabs[0]?.id || "projects";
  let currentLang = config.defaultLang || "id";
  let toastTimer = null;

  const UI_STRINGS = {
    id: {
      kbdHint: "<kbd>1</kbd>–<kbd>5</kbd> pindah tab · <kbd>T</kbd> tema · <kbd>L</kbd> bahasa",
      openWebGis: "Buka WebGIS",
      viewDetail: "Lihat Detail",
      rolePrefix: "Peran",
      highlightsHeading: "Sorotan Utama",
      stackHeading: "Teknologi",
      liveLabel: "Lihat Peta / Demo",
      repoLabel: "Skrip / Repo",
      contactTitle: "Mari Berkolaborasi",
      directEmail: "Email Langsung",
      nameLabel: "Nama Anda",
      namePlaceholder: "Budi Santoso",
      emailLabel: "Email",
      emailPlaceholder: "budi@email.com",
      subjectLabel: "Topik / Layanan",
      subjectPlaceholder: "Pemetaan RDTR / Analisis Spasial / Urban Planning / WebGIS",
      messageLabel: "Pesan Singkat",
      messagePlaceholder: "Ceritakan singkat area kajian, jenis data spasial, atau kebutuhan pemetaan Anda...",
      submitLabel: "Kirim Pesan via Email",
      copyCoordsTitle: "Klik untuk salin koordinat",
      toastDark: "Mode gelap diaktifkan",
      toastLight: "Mode terang diaktifkan",
      toastLang: "Bahasa Indonesia diaktifkan",
      toastShareCopied: "Tautan portofolio berhasil disalin!",
      toastEmailCopied: (email) => `Email ${email} disalin!`,
      toastCoordsCopied: (coords) => `Koordinat ${coords} disalin!`,
      toastOpeningMail: "Membuka aplikasi email Anda...",
      toastCvHint: "Atur tautan file PDF CV Anda di js/config.js (cvUrl)",
      toastCopyFail: "Gagal menyalin ke clipboard",
      inquirePrefix: "Diskusi Proyek: ",
      consultTopic: "Konsultasi GIS & Urban Regional Planning",
      mailGreeting: (name) => `Halo ${name},`,
      mailName: "Nama",
    },
    en: {
      kbdHint: "<kbd>1</kbd>–<kbd>5</kbd> switch tab · <kbd>T</kbd> theme · <kbd>L</kbd> language",
      openWebGis: "Open WebGIS",
      viewDetail: "View Details",
      rolePrefix: "Role",
      highlightsHeading: "Key Highlights",
      stackHeading: "Tech Stack",
      liveLabel: "Open Map / Demo",
      repoLabel: "Scripts / Repo",
      contactTitle: "Let's Collaborate",
      directEmail: "Direct Email",
      nameLabel: "Your Name",
      namePlaceholder: "Alex Morgan",
      emailLabel: "Email",
      emailPlaceholder: "alex@email.com",
      subjectLabel: "Topic / Service",
      subjectPlaceholder: "Spatial Mapping / GIS Analysis / Urban Planning / WebGIS",
      messageLabel: "Short Message",
      messagePlaceholder: "Briefly describe your study area, spatial dataset, or mapping needs...",
      submitLabel: "Send Message via Email",
      copyCoordsTitle: "Click to copy coordinates",
      toastDark: "Dark mode enabled",
      toastLight: "Light mode enabled",
      toastLang: "Switched to English",
      toastShareCopied: "Portfolio link copied!",
      toastEmailCopied: (email) => `Copied ${email}!`,
      toastCoordsCopied: (coords) => `Coordinates ${coords} copied!`,
      toastOpeningMail: "Opening your email app...",
      toastCvHint: "Set your CV PDF link in js/config.js (cvUrl)",
      toastCopyFail: "Failed to copy to clipboard",
      inquirePrefix: "Project Inquiry: ",
      consultTopic: "GIS & Urban Regional Planning Consultation",
      mailGreeting: (name) => `Hi ${name},`,
      mailName: "Name",
    },
  };

  function t() {
    return UI_STRINGS[currentLang] || UI_STRINGS.id;
  }

  function isEn() {
    return currentLang === "en" && Boolean(config.en);
  }

  function getLocalizedProject(proj) {
    if (!isEn() || !config.en.projects || !config.en.projects[proj.id]) return proj;
    return { ...proj, ...config.en.projects[proj.id] };
  }

  // =========================================================================
  // Utilities
  // =========================================================================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    dom.toastMessage.textContent = message;
    dom.toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const temp = document.createElement("textarea");
        temp.value = text;
        temp.style.position = "fixed";
        temp.style.opacity = "0";
        document.body.appendChild(temp);
        temp.select();
        document.execCommand("copy");
        document.body.removeChild(temp);
      }
      showToast(successMsg);
    } catch {
      showToast(t().toastCopyFail);
    }
  }

  // =========================================================================
  // Theme & Ambient Controls
  // =========================================================================
  function applyTheme(theme) {
    dom.html.setAttribute("data-theme", theme);
    dom.themeIcon.className = theme === "dark" ? "ri-sun-line" : "ri-moon-clear-line";
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "dark" ? "#0d1117" : "#eef2f6");
    }
    try {
      localStorage.setItem("portfolio-theme-v2", theme);
    } catch {
      // Ignore storage restriction
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-theme-v2");
    } catch {
      saved = null;
    }
    applyTheme(saved || config.defaultTheme || "light");

    dom.themeToggleBtn.addEventListener("click", () => {
      const current = dom.html.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? t().toastDark : t().toastLight);
    });

    if (config.showAmbientAura === false && dom.ambientBg) {
      dom.ambientBg.style.display = "none";
    }
  }

  function applyStaticUiLanguage() {
    const ui = t();
    dom.html.setAttribute("lang", currentLang);
    if (dom.langCode) dom.langCode.textContent = currentLang.toUpperCase();
    if (dom.kbdHint) dom.kbdHint.innerHTML = ui.kbdHint;
    if (dom.projectRolePrefix) dom.projectRolePrefix.textContent = ui.rolePrefix;
    if (dom.projectHighlightsHeading) dom.projectHighlightsHeading.textContent = ui.highlightsHeading;
    if (dom.projectStackHeading) dom.projectStackHeading.textContent = ui.stackHeading;
    if (dom.projectLiveLabel) dom.projectLiveLabel.textContent = ui.liveLabel;
    if (dom.projectRepoLabel) dom.projectRepoLabel.textContent = ui.repoLabel;
    if (dom.contactModalTitle) dom.contactModalTitle.textContent = ui.contactTitle;
    if (dom.modalEmailLabel) dom.modalEmailLabel.textContent = ui.directEmail;
    if (dom.contactNameLabel) dom.contactNameLabel.textContent = ui.nameLabel;
    if (dom.contactName) dom.contactName.placeholder = ui.namePlaceholder;
    if (dom.contactEmailLabel) dom.contactEmailLabel.textContent = ui.emailLabel;
    if (dom.contactEmail) dom.contactEmail.placeholder = ui.emailPlaceholder;
    if (dom.contactSubjectLabel) dom.contactSubjectLabel.textContent = ui.subjectLabel;
    if (dom.contactSubject) dom.contactSubject.placeholder = ui.subjectPlaceholder;
    if (dom.contactMessageLabel) dom.contactMessageLabel.textContent = ui.messageLabel;
    if (dom.contactMessage) dom.contactMessage.placeholder = ui.messagePlaceholder;
    if (dom.contactSubmitLabel) dom.contactSubmitLabel.textContent = ui.submitLabel;
  }

  function setLanguage(lang, notify) {
    currentLang = lang === "en" ? "en" : "id";
    try {
      localStorage.setItem("portfolio-lang", currentLang);
    } catch {
      // Ignore storage restriction
    }
    applyStaticUiLanguage();
    renderProfile();
    renderTabButtons();
    renderActiveTabContent();
    if (notify) showToast(t().toastLang);
  }

  function initLanguage() {
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-lang");
    } catch {
      saved = null;
    }
    currentLang = saved === "en" || saved === "id" ? saved : config.defaultLang || "id";
    applyStaticUiLanguage();

    if (dom.langToggleBtn) {
      dom.langToggleBtn.addEventListener("click", () => {
        setLanguage(currentLang === "id" ? "en" : "id", true);
      });
    }
  }

  // =========================================================================
  // Live Local Clock
  // =========================================================================
  function initClock() {
    const tz = config.profile.timezone || "Asia/Jakarta";
    const tzLabel = config.profile.timezoneLabel || "WIB";

    function update() {
      try {
        const now = new Date();
        const formatted = new Intl.DateTimeFormat("id-ID", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
          timeZone: tz,
        }).format(now);
        dom.liveClock.textContent = `${formatted} ${tzLabel}`;
      } catch {
        const now = new Date();
        const hh = String(now.getHours()).padStart(2, "0");
        const mm = String(now.getMinutes()).padStart(2, "0");
        dom.liveClock.textContent = `${hh}:${mm}`;
      }
    }

    update();
    setInterval(update, 30000);
  }

  // =========================================================================
  // Cursor Spotlight Effect
  // =========================================================================
  function initSpotlight() {
    if (!config.enableSpotlight || !dom.card) return;
    dom.card.addEventListener("pointermove", (e) => {
      const rect = dom.card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      dom.card.style.setProperty("--mx", `${x}px`);
      dom.card.style.setProperty("--my", `${y}px`);
    });
  }

  // =========================================================================
  // Hydrate Profile, Metrics, Socials & Contact Info
  // =========================================================================
  function renderProfile() {
    const p = config.profile;
    const c = config.contact;
    const enP = isEn() ? config.en.profile : null;
    const enC = isEn() ? config.en.contact : null;

    const locationText = enP?.location || p.location;
    const availLabel = enP?.availabilityLabel || p.availability?.label;
    const availShortLabel = enP?.availabilityShortLabel || p.availability?.shortLabel || availLabel;
    const bioText = enP?.bio || p.bio;
    const geoPlace = enP?.geoPlace || p.geoSignature?.place;
    const ctaLabel = enC?.ctaLabel || c.ctaLabel || "Hubungi Saya";
    const responseTime = enC?.responseTime || c.responseTime || "";

    document.title = config.siteTitle || `${p.name} — Portfolio`;
    dom.profileAvatar.src = p.avatar;
    dom.profileAvatar.alt = `Foto profil ${p.name}`;
    dom.profileName.textContent = p.name;
    dom.verifiedBadge.hidden = !p.verified;

    dom.profileRole.innerHTML = `${escapeHtml(p.role)} — <em>${escapeHtml(locationText)}</em>`;
    dom.profileHandle.textContent = p.handle;
    dom.profileHandle.href = p.handleUrl;
    dom.quickEmailText.textContent = c.email;
    dom.profileBio.textContent = bioText;
    dom.ctaBtnLabel.textContent = ctaLabel;

    if (p.availability && p.availability.show) {
      dom.statusLabel.textContent = availLabel;
      if (dom.statusLabelShort) dom.statusLabelShort.textContent = availShortLabel;
      dom.statusPill.hidden = false;
    } else {
      dom.statusPill.hidden = true;
    }

    // Geospatial Signature (Coordinates + CRS)
    if (p.geoSignature) {
      const g = p.geoSignature;
      dom.metricsRow.className = "geo-signature";
      dom.metricsRow.innerHTML = `
        <button type="button" class="geo-item geo-item--copy" id="copyCoordsBtn" title="${escapeHtml(t().copyCoordsTitle)} (${escapeHtml(g.coordsDecimal)})">
          <span class="geo-icon"><i class="ri-crosshair-2-line" aria-hidden="true"></i></span>
          <span class="geo-text">
            <span class="geo-value">${escapeHtml(g.coordsDms)}</span>
            <span class="geo-label">${escapeHtml(geoPlace)}</span>
          </span>
        </button>
        <span class="geo-divider" aria-hidden="true"></span>
        <div class="geo-item">
          <span class="geo-icon geo-icon--crs"><i class="ri-compass-3-line" aria-hidden="true"></i></span>
          <span class="geo-text">
            <span class="geo-value">${escapeHtml(g.crsCode)}</span>
            <span class="geo-label">${escapeHtml(g.crsDetail)}</span>
          </span>
        </div>
      `;

      const copyCoordsBtn = document.getElementById("copyCoordsBtn");
      if (copyCoordsBtn) {
        copyCoordsBtn.addEventListener("click", () => {
          copyText(g.coordsDecimal, t().toastCoordsCopied(g.coordsDecimal));
        });
      }
    }

    // Contact Modal Info
    dom.contactResponseTime.textContent = responseTime;
    dom.modalEmailValue.textContent = c.email;
    dom.modalWhatsappValue.textContent = c.whatsappLabel || c.whatsapp;
    dom.modalWhatsappLink.href = c.whatsapp;

    // Social Dock
    dom.socialDock.innerHTML = (config.socials || [])
      .map((s) => {
        if (s.action === "contact") {
          return `
            <button type="button" class="social-btn" data-open-contact aria-label="${escapeHtml(s.name)}" title="${escapeHtml(s.name)}">
              <i class="${escapeHtml(s.icon)}" aria-hidden="true"></i>
            </button>
          `;
        }
        return `
          <a href="${escapeHtml(s.url)}" target="_blank" rel="noopener noreferrer" class="social-btn" aria-label="${escapeHtml(s.name)}" title="${escapeHtml(s.name)}">
            <i class="${escapeHtml(s.icon)}" aria-hidden="true"></i>
          </a>
        `;
      })
      .join("");

    // Footer Copyright
    const year = new Date().getFullYear();
    dom.footerCopyright.textContent = `© ${year} ${p.name}`;
  }

  // =========================================================================
  // Tabs Rendering & Smooth Sliding Indicator
  // =========================================================================
  function renderTabButtons() {
    const existingButtons = dom.tabBar.querySelectorAll(".tab-btn");
    existingButtons.forEach((btn) => btn.remove());

    config.tabs.forEach((tab) => {
      const label = (isEn() && config.en.tabs?.[tab.id]) || tab.label;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-btn${tab.id === activeTabId ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(tab.id === activeTabId));
      btn.dataset.tabId = tab.id;
      btn.innerHTML = `<i class="${escapeHtml(tab.icon)}" aria-hidden="true"></i><span>${escapeHtml(label)}</span>`;
      btn.addEventListener("click", () => selectTab(tab.id, true));
      dom.tabBar.appendChild(btn);
    });

    requestAnimationFrame(() => {
      updateTabIndicator();
      updateTabFade();
    });
  }

  function updateTabIndicator() {
    const activeBtn = dom.tabBar.querySelector(".tab-btn.is-active");
    if (!activeBtn || !dom.tabIndicator) return;
    requestAnimationFrame(() => {
      dom.tabIndicator.style.width = `${activeBtn.offsetWidth}px`;
      dom.tabIndicator.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
    });
  }

  function centerTabButton(btn) {
    if (!btn) return;
    const targetScroll = btn.offsetLeft - (dom.tabBar.clientWidth - btn.offsetWidth) / 2;
    dom.tabBar.scrollTo({
      left: Math.max(0, targetScroll),
      behavior: "smooth",
    });
  }

  function updateTabFade() {
    const { scrollLeft, scrollWidth, clientWidth } = dom.tabBar;
    const atEnd = scrollWidth - clientWidth - scrollLeft <= 8;
    dom.tabFadeRight.classList.toggle("is-hidden", atEnd);
  }

  function updateContentFade() {
    const { scrollTop, scrollHeight, clientHeight } = dom.tabViewport;
    const atBottom = scrollHeight - clientHeight - scrollTop <= 10;
    dom.contentFadeBottom.classList.toggle("is-hidden", atBottom);
  }

  function selectTab(tabId, shouldCenter) {
    if (!config.tabs.some((t) => t.id === tabId)) return;
    activeTabId = tabId;

    const buttons = dom.tabBar.querySelectorAll(".tab-btn");
    let activeBtn = null;
    buttons.forEach((btn) => {
      const isMatch = btn.dataset.tabId === tabId;
      btn.classList.toggle("is-active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
      if (isMatch) activeBtn = btn;
    });

    updateTabIndicator();
    if (shouldCenter && activeBtn) centerTabButton(activeBtn);

    renderActiveTabContent();
  }

  // =========================================================================
  // Tab Panel Renderers
  // =========================================================================
  function renderProjectsPanel() {
    const projects = (config.projects || []).map(getLocalizedProject);
    const ui = t();

    // Rich featured showcase card when displaying 1 flagship project
    if (projects.length === 1) {
      const proj = projects[0];
      return `
        <div class="featured-project panel-animate">
          <div class="featured-project-head">
            <div class="project-thumb project-thumb--lg" style="background: ${escapeHtml(proj.gradient)}">
              <i class="${escapeHtml(proj.icon)}" aria-hidden="true"></i>
            </div>
            <div class="featured-project-meta">
              <div class="project-top">
                <span class="featured-title">${escapeHtml(proj.title)}</span>
                <span class="mini-tag mini-tag--live">${escapeHtml(proj.category)}</span>
              </div>
              <p class="featured-sub">${escapeHtml(proj.subtitle)}</p>
            </div>
          </div>

          <p class="featured-desc">${escapeHtml(proj.summary)}</p>

          <div class="project-tags">
            ${(proj.stack || [])
              .map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`)
              .join("")}
          </div>

          <div class="featured-actions">
            <a href="${escapeHtml(proj.liveUrl || "#")}" target="_blank" rel="noopener noreferrer" class="btn-primary btn-sm">
              <span>${escapeHtml(ui.openWebGis)}</span>
              <i class="ri-arrow-right-up-line" aria-hidden="true"></i>
            </a>
            <button type="button" class="btn-secondary btn-sm" data-project-id="${escapeHtml(proj.id)}">
              <i class="ri-information-line" aria-hidden="true"></i>
              <span>${escapeHtml(ui.viewDetail)}</span>
            </button>
          </div>
        </div>
      `;
    }

    const html = projects
      .map((proj) => {
        const isLive = String(proj.category || "").toLowerCase().includes("live");
        return `
        <button type="button" class="project-card" data-project-id="${escapeHtml(proj.id)}">
          <div class="project-thumb" style="background: ${escapeHtml(proj.gradient)}">
            <i class="${escapeHtml(proj.icon)}" aria-hidden="true"></i>
          </div>
          <div class="project-body">
            <div class="project-top">
              <span class="project-title">${escapeHtml(proj.title)}</span>
              <span class="mini-tag${isLive ? " mini-tag--live" : ""}">${escapeHtml(proj.category)}</span>
            </div>
            <p class="project-sub">${escapeHtml(proj.subtitle)}</p>
            <div class="project-tags">
              ${(proj.stack || [])
                .slice(0, 4)
                .map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`)
                .join("")}
            </div>
          </div>
          <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
        </button>
      `;
      })
      .join("");

    return `<div class="item-stack panel-animate">${html}</div>`;
  }

  // Custom Brand SVG Icons for GIS & Spatial Software
  const BRAND_ICONS = {
    // QGIS: Green Q ring + lime/yellow diagonal arrow
    qgis: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7.2" stroke="#589632" stroke-width="3.2"/>
      <path d="M12.5 12.5L21 21" stroke="#93B023" stroke-width="3.2" stroke-linecap="round"/>
      <path d="M11.2 11.2L16.5 12.6L12.6 16.5L11.2 11.2Z" fill="#EE7913"/>
    </svg>`,
    // ArcGIS Pro / ArcMap: Cobalt blue layered globe & vector prism
    arcgis: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" fill="#0079C1" fill-opacity="0.16" stroke="#0079C1" stroke-width="1.8"/>
      <path d="M3.8 12H20.2M12 3.2C9.5 6 9.5 18 12 20.8M12 3.2C14.5 6 14.5 18 12 20.8" stroke="#00A9E0" stroke-width="1.4"/>
      <path d="M12 6.5L17.5 12L12 17.5L6.5 12L12 6.5Z" fill="#0079C1" stroke="#ffffff" stroke-width="0.9"/>
    </svg>`,
    // Google Earth Engine: Blue/teal striped globe
    gee: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9.2" fill="#4285F4"/>
      <path d="M4.2 8.2C7.8 6.4 13.8 6.8 19.6 9.8" stroke="#ffffff" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M3.2 12.5C8 10.6 14.2 11.2 20.6 14.2" stroke="#E8F0FE" stroke-width="2.1" stroke-linecap="round"/>
      <path d="M5.4 16.8C9.2 15.6 13.8 16 18.2 18.2" stroke="#34A853" stroke-width="2.2" stroke-linecap="round"/>
    </svg>`,
    // Agisoft Metashape: Teal/emerald 3D photogrammetry cube/mesh
    agisoft: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <polygon points="12,2.5 20.5,7.3 20.5,16.7 12,21.5 3.5,16.7 3.5,7.3" fill="#00A88F" fill-opacity="0.16" stroke="#00A88F" stroke-width="1.8" stroke-linejoin="round"/>
      <path d="M12 2.5V12M12 12L20.5 7.3M12 12L3.5 7.3M12 12V21.5" stroke="#10B981" stroke-width="1.5"/>
      <circle cx="12" cy="12" r="2.2" fill="#00A88F"/>
    </svg>`,
    // AutoCAD Map: Red stylized A ribbon
    autocad: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 3L4 20.5H8.2L9.8 16.8H14.2L15.8 20.5H20L12 3Z" fill="#E51937"/>
      <path d="M12 8.4L13.4 13.5H10.6L12 8.4Z" fill="#ffffff"/>
      <path d="M9.8 16.8L12 11.2L15.8 20.5H20L12 3" fill="#991B1B" fill-opacity="0.35"/>
    </svg>`,
    // Python: Classic blue & yellow dual snakes
    python: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M11.9 3C8.5 3 8.7 4.5 8.7 4.5V6.6H12.1V7.3H7.2C7.2 7.3 4.5 7 4.5 11.2C4.5 15.4 6.8 15.2 6.8 15.2H8.2V13.2C8.2 13.2 8.1 10.9 10.5 10.9H14.1C14.1 10.9 16.2 10.9 16.2 8.9V5.3C16.2 5.3 16.5 3 11.9 3Z" fill="#3776AB"/>
      <path d="M12.1 21C15.5 21 15.3 19.5 15.3 19.5V17.4H11.9V16.7H16.8C16.8 16.7 19.5 17 19.5 12.8C19.5 8.6 17.2 8.8 17.2 8.8H15.8V10.8C15.8 10.8 15.9 13.1 13.5 13.1H9.9C9.9 13.1 7.8 13.1 7.8 15.1V18.7C7.8 18.7 7.5 21 12.1 21Z" fill="#FFD43B"/>
      <circle cx="10.2" cy="5.2" r="0.9" fill="#ffffff"/>
      <circle cx="13.8" cy="18.8" r="0.9" fill="#ffffff"/>
    </svg>`,
    // PostgreSQL / PostGIS: Blue spatial database cylinder + pin
    postgis: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <ellipse cx="11" cy="6.5" rx="6.5" ry="2.8" fill="#336791" fill-opacity="0.25" stroke="#336791" stroke-width="1.8"/>
      <path d="M4.5 6.5V16.5C4.5 18 7.4 19.3 11 19.3C14.6 19.3 17.5 18 17.5 16.5V6.5" stroke="#336791" stroke-width="1.8"/>
      <path d="M4.5 11.5C4.5 13 7.4 14.2 11 14.2C14.6 14.2 17.5 13 17.5 11.5" stroke="#60A5FA" stroke-width="1.5"/>
      <circle cx="17.8" cy="16.2" r="3.4" fill="#2F81F7"/>
      <circle cx="17.8" cy="16.2" r="1.2" fill="#ffffff"/>
    </svg>`,
    // Leaflet / Mapbox: Fresh green Leaflet leaf
    leaflet: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M19.8 4.2C12.2 4.4 6.2 8.8 5.2 16.4C5 17.7 5.3 18.8 5.6 19.4C6.2 19.7 7.3 20 8.6 19.8C16.2 18.8 20.6 12.8 19.8 4.2Z" fill="#22C55E"/>
      <path d="M5.6 19.4L15.8 9.2" stroke="#ffffff" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M11.5 13.5V9.8M11.5 13.5H15.2" stroke="#ffffff" stroke-width="1.4" stroke-linecap="round"/>
    </svg>`,
    // CHCNAV (RTK-GNSS): Exact orange arched-A emblem with white map pin cutout from CHCNAV logo
    gnss: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M10.15 3.6C10.95 2.05 13.05 2.05 13.85 3.6L21.3 19.9C21.65 20.65 21.1 21.45 20.3 21.25C17.85 20.65 15.15 17.9 12 17.9C8.85 17.9 6.15 20.65 3.7 21.25C2.9 21.45 2.35 20.65 2.7 19.9L10.15 3.6Z" fill="#FF7920"/>
      <path d="M12 6.6C9.95 6.6 8.3 8.25 8.3 10.3C8.3 12.9 12 16.95 12 16.95C12 16.95 15.7 12.9 15.7 10.3C15.7 8.25 14.05 6.6 12 6.6Z" fill="#ffffff"/>
      <circle cx="12" cy="10.3" r="1.55" fill="#FF7920"/>
    </svg>`,
    // DJI (Drone Mapping UAV): Iconic italicized geometric "dji" wordmark
    drone: `<svg viewBox="0 0 32 20" fill="none" aria-hidden="true" style="width: 1.45rem; height: 1.05rem;">
      <!-- d -->
      <path d="M12.3 3.2H15.6L13.1 14.3C12.9 15.2 12.1 15.8 11.1 15.8H3.8C2.1 15.8 1.2 14.5 1.6 12.8L2.5 8.8C2.9 7.1 4.4 6 6.2 6H11.7L12.3 3.2ZM6.3 8.8C5.7 8.8 5.3 9.2 5.1 9.8L4.6 12.1C4.5 12.7 4.8 13.1 5.4 13.1H10.1L11 8.8H6.3Z" fill="currentColor"/>
      <!-- j -->
      <path d="M18.1 6H21.4L19.1 16.4C18.7 18.2 17.3 19.2 15.3 19.2H11.4L12.1 16.4H14.9C15.5 16.4 15.9 16 16.1 15.3L18.1 6Z" fill="currentColor"/>
      <!-- i -->
      <path d="M24.2 6H27.5L25.4 15.8H22.1L24.2 6Z" fill="currentColor"/>
    </svg>`,
  };

  function renderSkillIcon(item) {
    if (item.image) {
      return `<span class="skill-icon-box"><img src="${escapeHtml(item.image)}" alt="" loading="lazy" /></span>`;
    }
    if (item.brand && BRAND_ICONS[item.brand]) {
      return `<span class="skill-icon-box">${BRAND_ICONS[item.brand]}</span>`;
    }
    if (item.icon) {
      const style = item.color ? ` style="color: ${escapeHtml(item.color)}"` : "";
      return `<span class="skill-icon-box"${style}><i class="${escapeHtml(item.icon)}" aria-hidden="true"></i></span>`;
    }
    return "";
  }

  function renderSkillsPanel() {
    const html = (config.skills || [])
      .map((group, gIdx) => {
        const enGroup = isEn() ? config.en.skills?.[gIdx] : null;
        const groupTitle = enGroup?.group || group.group;
        return `
        <div class="skill-group">
          <div class="skill-group-head">
            <i class="${escapeHtml(group.icon)}" aria-hidden="true"></i>
            <span>${escapeHtml(groupTitle)}</span>
          </div>
          <div class="skill-pills">
            ${(group.items || [])
              .map((item, iIdx) => {
                const itemName = enGroup?.items?.[iIdx] || item.name;
                return `
                <span class="skill-pill">
                  ${renderSkillIcon(item)}
                  <span>${escapeHtml(itemName)}</span>
                </span>
              `;
              })
              .join("")}
          </div>
        </div>
      `;
      })
      .join("");

    return `<div class="skills-groups panel-animate">${html}</div>`;
  }

  function renderExperiencePanel() {
    const html = (config.experience || [])
      .map((exp, idx) => {
        const enExp = isEn() ? config.en.experience?.[idx] : null;
        const data = enExp ? { ...exp, ...enExp } : exp;
        return `
        <div class="timeline-item${data.current ? " is-current" : ""}">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-top">
            ${
              data.logo
                ? `<div class="timeline-logo"><img src="${escapeHtml(data.logo)}" alt="Logo instansi" loading="lazy" /></div>`
                : ""
            }
            <div class="timeline-main">
              <div class="timeline-head">
                <h3 class="timeline-role">${escapeHtml(data.role)}</h3>
                <span class="timeline-period">${escapeHtml(data.period)}</span>
              </div>
              <p class="timeline-company">${escapeHtml(data.company)}</p>
              ${data.location ? `<p class="timeline-loc"><i class="ri-map-pin-line" aria-hidden="true"></i><span>${escapeHtml(data.location)}</span></p>` : ""}
            </div>
          </div>
          <p class="timeline-desc">${escapeHtml(data.description)}</p>
        </div>
      `;
      })
      .join("");

    return `<div class="timeline panel-animate">${html}</div>`;
  }

  function renderServicesPanel() {
    const html = (config.services || [])
      .map((srv, idx) => {
        const enSrv = isEn() ? config.en.services?.[idx] : null;
        const data = enSrv ? { ...srv, ...enSrv } : srv;
        return `
        <button type="button" class="service-card" data-inquire-service="${escapeHtml(data.title)}">
          <div class="service-icon">
            <i class="${escapeHtml(data.icon)}" aria-hidden="true"></i>
          </div>
          <div class="service-body">
            <div class="service-top">
              <span class="service-title">${escapeHtml(data.title)}</span>
              ${data.badge ? `<span class="mini-tag">${escapeHtml(data.badge)}</span>` : ""}
            </div>
            <p class="service-desc">${escapeHtml(data.description)}</p>
            <div class="project-tags">
              ${(data.deliverables || [])
                .map((d) => `<span class="tech-chip">${escapeHtml(d)}</span>`)
                .join("")}
            </div>
          </div>
          <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
        </button>
      `;
      })
      .join("");

    return `<div class="item-stack panel-animate">${html}</div>`;
  }

  function renderLinksPanel() {
    const html = (config.links || [])
      .map((item, idx) => {
        const enLink = isEn() ? config.en.links?.[idx] : null;
        const data = enLink ? { ...item, ...enLink } : item;
        const isAction = data.action === "contact" || data.action === "cv";
        if (isAction) {
          return `
            <button type="button" class="link-row" data-link-action="${escapeHtml(data.action)}">
              <span class="link-icon"><i class="${escapeHtml(data.icon)}" aria-hidden="true"></i></span>
              <span class="link-text">
                <span class="link-title">${escapeHtml(data.title)}</span>
                <span class="link-sub">${escapeHtml(data.subtitle || "")}</span>
              </span>
              <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
            </button>
          `;
        }
        return `
          <a href="${escapeHtml(data.url)}" target="_blank" rel="noopener noreferrer" class="link-row">
            <span class="link-icon"><i class="${escapeHtml(data.icon)}" aria-hidden="true"></i></span>
            <span class="link-text">
              <span class="link-title">${escapeHtml(data.title)}</span>
              <span class="link-sub">${escapeHtml(data.subtitle || "")}</span>
            </span>
            <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
          </a>
        `;
      })
      .join("");

    return `<div class="item-stack panel-animate">${html}</div>`;
  }

  function renderActiveTabContent() {
    let markup = "";
    switch (activeTabId) {
      case "projects":
        markup = renderProjectsPanel();
        break;
      case "skills":
        markup = renderSkillsPanel();
        break;
      case "experience":
        markup = renderExperiencePanel();
        break;
      case "services":
        markup = renderServicesPanel();
        break;
      case "links":
        markup = renderLinksPanel();
        break;
      default:
        markup = renderProjectsPanel();
    }

    dom.tabViewport.innerHTML = markup;
    dom.tabViewport.scrollTop = 0;
    requestAnimationFrame(updateContentFade);
  }

  // =========================================================================
  // Modals: Project Detail & Contact
  // =========================================================================
  function openProjectModal(projectId) {
    const raw = (config.projects || []).find((p) => p.id === projectId);
    if (!raw) return;
    const proj = getLocalizedProject(raw);

    dom.projectModalBanner.style.background = proj.gradient;
    dom.projectModalIcon.innerHTML = `<i class="${escapeHtml(proj.icon)}" aria-hidden="true"></i>`;
    dom.projectModalCategory.textContent = proj.category;
    dom.projectModalYear.textContent = proj.year;
    dom.projectModalTitle.textContent = proj.title;
    dom.projectModalSubtitle.textContent = proj.subtitle;
    dom.projectModalRole.textContent = proj.role;
    dom.projectModalSummary.textContent = proj.summary;

    dom.projectModalHighlights.innerHTML = (proj.highlights || [])
      .map(
        (h) => `<li><i class="ri-checkbox-circle-fill" aria-hidden="true"></i><span>${escapeHtml(h)}</span></li>`
      )
      .join("");

    dom.projectModalStack.innerHTML = (proj.stack || [])
      .map((s) => `<span class="tech-chip">${escapeHtml(s)}</span>`)
      .join("");

    dom.projectModalLive.href = proj.liveUrl || "#";
    dom.projectModalRepo.href = proj.repoUrl || "#";

    dom.projectModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function openContactModal(prefillSubject) {
    if (prefillSubject && dom.contactSubject) {
      dom.contactSubject.value = `${t().inquirePrefix}${prefillSubject}`;
    }
    dom.contactModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeAllModals() {
    dom.projectModal.hidden = true;
    dom.contactModal.hidden = true;
    document.body.style.overflow = "";
  }

  // =========================================================================
  // Event Wiring
  // =========================================================================
  function bindEvents() {
    // Share button
    dom.shareBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      if (navigator.share) {
        try {
          await navigator.share({
            title: config.siteTitle,
            text: config.profile.bio,
            url: shareUrl,
          });
          return;
        } catch {
          // User cancelled or unsupported
        }
      }
      copyText(shareUrl, t().toastShareCopied);
    });

    // Quick copy email
    dom.quickCopyEmailBtn.addEventListener("click", () => {
      copyText(config.contact.email, t().toastEmailCopied(config.contact.email));
    });

    dom.modalCopyEmailBtn.addEventListener("click", () => {
      copyText(config.contact.email, t().toastEmailCopied(config.contact.email));
    });

    // Open Contact Modal
    dom.openContactBtn.addEventListener("click", () => openContactModal());

    // Delegated clicks inside social dock
    dom.socialDock.addEventListener("click", (e) => {
      if (e.target.closest("[data-open-contact]")) {
        openContactModal();
      }
    });

    // Delegated clicks inside Tab Viewport (Project cards, Service inquiry, Action links)
    dom.tabViewport.addEventListener("click", (e) => {
      const projectBtn = e.target.closest("[data-project-id]");
      if (projectBtn) {
        openProjectModal(projectBtn.dataset.projectId);
        return;
      }

      const serviceBtn = e.target.closest("[data-inquire-service]");
      if (serviceBtn) {
        openContactModal(serviceBtn.dataset.inquireService);
        return;
      }

      const actionBtn = e.target.closest("[data-link-action]");
      if (actionBtn) {
        const action = actionBtn.dataset.linkAction;
        if (action === "contact") {
          openContactModal(t().consultTopic);
        } else if (action === "cv") {
          if (config.contact.cvUrl && !config.contact.cvUrl.startsWith("#")) {
            window.open(config.contact.cvUrl, "_blank", "noopener,noreferrer");
          } else {
            showToast(t().toastCvHint);
          }
        }
      }
    });

    // Horizontal wheel scrolling on tab bar (matching reference UX!)
    dom.tabBar.addEventListener(
      "wheel",
      (e) => {
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          dom.tabBar.scrollLeft += e.deltaY;
        }
      },
      { passive: false }
    );

    dom.tabBar.addEventListener("scroll", updateTabFade);
    dom.tabViewport.addEventListener("scroll", updateContentFade);

    window.addEventListener("resize", () => {
      updateTabIndicator();
      updateTabFade();
      updateContentFade();
    });

    // Modal close handlers
    [dom.projectModal, dom.contactModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal || e.target.closest("[data-close-modal]")) {
          closeAllModals();
        }
      });
    });

    // Contact Form submission (opens pre-filled mailto + shows feedback)
    dom.contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!dom.contactForm.reportValidity()) return;

      const name = document.getElementById("contactName").value.trim();
      const email = document.getElementById("contactEmail").value.trim();
      const subject = dom.contactSubject.value.trim();
      const message = document.getElementById("contactMessage").value.trim();

      const mailtoBody = `${t().mailGreeting(config.profile.name)}\n\n${t().mailName}: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:${encodeURIComponent(config.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      window.location.href = mailtoHref;
      showToast(t().toastOpeningMail);
      dom.contactForm.reset();
      closeAllModals();
    });

    // Keyboard shortcuts: 1-5 switches tabs, T toggles theme, L switches language, Esc closes modal
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeAllModals();
        return;
      }

      // Skip shortcuts when typing inside inputs
      const tag = document.activeElement?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      if (e.key >= "1" && e.key <= "9") {
        const index = Number(e.key) - 1;
        if (config.tabs[index]) {
          selectTab(config.tabs[index].id, true);
        }
      } else if (e.key.toLowerCase() === "t") {
        dom.themeToggleBtn.click();
      } else if (e.key.toLowerCase() === "l" && dom.langToggleBtn) {
        dom.langToggleBtn.click();
      }
    });
  }

  // =========================================================================
  // Boot
  // =========================================================================
  initTheme();
  initLanguage();
  renderProfile();
  renderTabButtons();
  renderActiveTabContent();
  initClock();
  initSpotlight();
  bindEvents();

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      updateTabIndicator();
      updateTabFade();
    });
  }
})();
