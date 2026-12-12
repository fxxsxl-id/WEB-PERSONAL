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
    liveClock: document.getElementById("liveClock"),
    shareBtn: document.getElementById("shareBtn"),
    themeToggleBtn: document.getElementById("themeToggleBtn"),
    themeIcon: document.getElementById("themeIcon"),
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
  let toastTimer = null;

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
      showToast("Gagal menyalin ke clipboard");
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
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Ignore storage restriction
    }
  }

  function initTheme() {
    let saved = null;
    try {
      saved = localStorage.getItem("portfolio-theme");
    } catch {
      saved = null;
    }
    applyTheme(saved || config.defaultTheme || "dark");

    dom.themeToggleBtn.addEventListener("click", () => {
      const current = dom.html.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      applyTheme(next);
      showToast(next === "dark" ? "Mode gelap diaktifkan" : "Mode terang diaktifkan");
    });

    if (config.showAmbientAura === false && dom.ambientBg) {
      dom.ambientBg.style.display = "none";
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

    document.title = config.siteTitle || `${p.name} — Portfolio`;
    dom.profileAvatar.src = p.avatar;
    dom.profileAvatar.alt = `Foto profil ${p.name}`;
    dom.profileName.textContent = p.name;
    dom.verifiedBadge.hidden = !p.verified;

    dom.profileRole.innerHTML = `${escapeHtml(p.role)} — <em>${escapeHtml(p.location)}</em>`;
    dom.profileHandle.textContent = p.handle;
    dom.profileHandle.href = p.handleUrl;
    dom.quickEmailText.textContent = c.email;
    dom.profileBio.textContent = p.bio;
    dom.ctaBtnLabel.textContent = c.ctaLabel || "Hubungi Saya";

    if (p.availability && p.availability.show) {
      dom.statusLabel.textContent = p.availability.label;
      dom.statusPill.hidden = false;
    } else {
      dom.statusPill.hidden = true;
    }

    // Metrics
    dom.metricsRow.innerHTML = (p.highlights || [])
      .map(
        (m) => `
        <div class="metric-item">
          <span class="metric-value">${escapeHtml(m.value)}</span>
          <span class="metric-label">${escapeHtml(m.label)}</span>
        </div>
      `
      )
      .join("");

    // Contact Modal Info
    dom.contactResponseTime.textContent = c.responseTime || "";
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
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `tab-btn${tab.id === activeTabId ? " is-active" : ""}`;
      btn.setAttribute("role", "tab");
      btn.setAttribute("aria-selected", String(tab.id === activeTabId));
      btn.dataset.tabId = tab.id;
      btn.innerHTML = `<i class="${escapeHtml(tab.icon)}" aria-hidden="true"></i><span>${escapeHtml(tab.label)}</span>`;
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
    const html = (config.projects || [])
      .map(
        (proj) => `
        <button type="button" class="project-card" data-project-id="${escapeHtml(proj.id)}">
          <div class="project-thumb" style="background: ${escapeHtml(proj.gradient)}">
            <i class="${escapeHtml(proj.icon)}" aria-hidden="true"></i>
          </div>
          <div class="project-body">
            <div class="project-top">
              <span class="project-title">${escapeHtml(proj.title)}</span>
              <span class="mini-tag">${escapeHtml(proj.category)}</span>
            </div>
            <p class="project-sub">${escapeHtml(proj.subtitle)}</p>
            <div class="project-tags">
              ${(proj.stack || [])
                .slice(0, 3)
                .map((tech) => `<span class="tech-chip">${escapeHtml(tech)}</span>`)
                .join("")}
            </div>
          </div>
          <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
        </button>
      `
      )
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
    // RTK-GNSS & KoboToolbox: Blue satellite signal pin
    gnss: `<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M12 21C12 21 17.8 15.6 17.8 10.8C17.8 7.6 15.2 5 12 5C8.8 5 6.2 7.6 6.2 10.8C6.2 15.6 12 21 12 21Z" fill="#0EA5E9" fill-opacity="0.2" stroke="#0284C7" stroke-width="1.8"/>
      <circle cx="12" cy="10.8" r="2.3" fill="#0284C7"/>
      <path d="M7.5 3.6C9 2.6 10.4 2.2 12 2.2C13.6 2.2 15 2.6 16.5 3.6" stroke="#38BDF8" stroke-width="1.7" stroke-linecap="round"/>
    </svg>`,
  };

  function renderSkillIcon(item) {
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
      .map(
        (group) => `
        <div class="skill-group">
          <div class="skill-group-head">
            <i class="${escapeHtml(group.icon)}" aria-hidden="true"></i>
            <span>${escapeHtml(group.group)}</span>
          </div>
          <div class="skill-pills">
            ${(group.items || [])
              .map(
                (item) => `
                <span class="skill-pill">
                  ${renderSkillIcon(item)}
                  <span>${escapeHtml(item.name)}</span>
                </span>
              `
              )
              .join("")}
          </div>
        </div>
      `
      )
      .join("");

    return `<div class="skills-groups panel-animate">${html}</div>`;
  }

  function renderExperiencePanel() {
    const html = (config.experience || [])
      .map(
        (exp) => `
        <div class="timeline-item${exp.current ? " is-current" : ""}">
          <span class="timeline-dot" aria-hidden="true"></span>
          <div class="timeline-head">
            <h3 class="timeline-role">${escapeHtml(exp.role)}</h3>
            <span class="timeline-period">${escapeHtml(exp.period)}</span>
          </div>
          <p class="timeline-company">${escapeHtml(exp.company)}</p>
          ${exp.location ? `<p class="timeline-loc"><i class="ri-map-pin-line" aria-hidden="true"></i><span>${escapeHtml(exp.location)}</span></p>` : ""}
          <p class="timeline-desc">${escapeHtml(exp.description)}</p>
        </div>
      `
      )
      .join("");

    return `<div class="timeline panel-animate">${html}</div>`;
  }

  function renderServicesPanel() {
    const html = (config.services || [])
      .map(
        (srv) => `
        <button type="button" class="service-card" data-inquire-service="${escapeHtml(srv.title)}">
          <div class="service-icon">
            <i class="${escapeHtml(srv.icon)}" aria-hidden="true"></i>
          </div>
          <div class="service-body">
            <div class="service-top">
              <span class="service-title">${escapeHtml(srv.title)}</span>
              ${srv.badge ? `<span class="mini-tag">${escapeHtml(srv.badge)}</span>` : ""}
            </div>
            <p class="service-desc">${escapeHtml(srv.description)}</p>
            <div class="project-tags">
              ${(srv.deliverables || [])
                .map((d) => `<span class="tech-chip">${escapeHtml(d)}</span>`)
                .join("")}
            </div>
          </div>
          <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
        </button>
      `
      )
      .join("");

    return `<div class="item-stack panel-animate">${html}</div>`;
  }

  function renderLinksPanel() {
    const html = (config.links || [])
      .map((item) => {
        const isAction = item.action === "contact" || item.action === "cv";
        if (isAction) {
          return `
            <button type="button" class="link-row" data-link-action="${escapeHtml(item.action)}">
              <span class="link-icon"><i class="${escapeHtml(item.icon)}" aria-hidden="true"></i></span>
              <span class="link-text">
                <span class="link-title">${escapeHtml(item.title)}</span>
                <span class="link-sub">${escapeHtml(item.subtitle || "")}</span>
              </span>
              <i class="ri-arrow-right-up-line arrow-icon" aria-hidden="true"></i>
            </button>
          `;
        }
        return `
          <a href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer" class="link-row">
            <span class="link-icon"><i class="${escapeHtml(item.icon)}" aria-hidden="true"></i></span>
            <span class="link-text">
              <span class="link-title">${escapeHtml(item.title)}</span>
              <span class="link-sub">${escapeHtml(item.subtitle || "")}</span>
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
    const proj = (config.projects || []).find((p) => p.id === projectId);
    if (!proj) return;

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
      dom.contactSubject.value = `Diskusi Proyek: ${prefillSubject}`;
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
      copyText(shareUrl, "Tautan portofolio berhasil disalin!");
    });

    // Quick copy email
    dom.quickCopyEmailBtn.addEventListener("click", () => {
      copyText(config.contact.email, `Email ${config.contact.email} disalin!`);
    });

    dom.modalCopyEmailBtn.addEventListener("click", () => {
      copyText(config.contact.email, `Email ${config.contact.email} disalin!`);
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
          openContactModal("Konsultasi GIS & Urban Regional Planning");
        } else if (action === "cv") {
          if (config.contact.cvUrl && !config.contact.cvUrl.startsWith("#")) {
            window.open(config.contact.cvUrl, "_blank", "noopener,noreferrer");
          } else {
            showToast("Atur tautan file PDF CV Anda di js/config.js (cvUrl)");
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

      const mailtoBody = `Halo ${config.profile.name},\n\nNama: ${name}\nEmail: ${email}\n\n${message}`;
      const mailtoHref = `mailto:${encodeURIComponent(config.contact.email)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(mailtoBody)}`;

      window.location.href = mailtoHref;
      showToast("Membuka aplikasi email Anda...");
      dom.contactForm.reset();
      closeAllModals();
    });

    // Keyboard shortcuts: 1-5 switches tabs, T toggles theme, Esc closes modal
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
      }
    });
  }

  // =========================================================================
  // Boot
  // =========================================================================
  initTheme();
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
