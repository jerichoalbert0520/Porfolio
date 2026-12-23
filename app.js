(function () {
  "use strict";

  const data = window.PORTFOLIO_DATA;
  if (!data) {
    console.error("PORTFOLIO_DATA not found. Check portfolio-data.js.");
    return;
  }

  /* ------------------------------------------------------------------------
     Helpers
     ------------------------------------------------------------------------ */
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function usableProjectUrl(url) {
    return typeof url === "string" && /^https:\/\//i.test(url) && !/example\.com|github\.com\/?$/i.test(url);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  const ICONS = {
    github:
      '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a12 12 0 0 0-3.79 23.39c.6.11.82-.26.82-.58v-2.02c-3.34.73-4.04-1.61-4.04-1.61-.55-1.39-1.33-1.76-1.33-1.76-1.09-.74.08-.73.08-.73 1.2.09 1.84 1.23 1.84 1.23 1.07 1.83 2.81 1.3 3.49 1 .11-.78.42-1.3.76-1.6-2.66-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.12-.3-.54-1.52.12-3.18 0 0 1.01-.32 3.3 1.23a11.5 11.5 0 0 1 6.02 0c2.29-1.55 3.3-1.23 3.3-1.23.66 1.66.24 2.88.12 3.18.77.84 1.24 1.91 1.24 3.22 0 4.61-2.81 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.29c0 .32.21.7.82.58A12 12 0 0 0 12 .5z"/></svg>',
    linkedin:
      '<svg class="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.05c.53-1 1.83-2.06 3.77-2.06C20.65 8.58 21 11.2 21 14.6V21h-4v-5.67c0-1.35-.03-3.09-1.88-3.09-1.89 0-2.18 1.47-2.18 2.99V21H9V9z"/></svg>',
    mail:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/></svg>',
    external:
      '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>'
  };

  let toastTimer = null;
  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2800);
  }

  async function copyToClipboard(text, successMsg) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        document.body.removeChild(ta);
      }
      showToast(successMsg);
    } catch {
      showToast("Email: " + text);
    }
  }

  /* ------------------------------------------------------------------------
     Render: Profile & Hero
     ------------------------------------------------------------------------ */
  function renderProfile() {
    const p = data.profile;
    document.title = `${p.name} — Student Portfolio`;

    $("#nav-monogram").textContent = p.initials;
    $("#nav-name").textContent = p.name;
    $("#hero-availability-text").textContent = p.availability;
    $("#hero-title").innerHTML = `${escapeHtml(p.headlinePrefix)}<em>${escapeHtml(p.headlineAccent)}</em>${escapeHtml(p.headlineSuffix)}`;
    $("#hero-bio").textContent = p.bio;

    $("#hero-stats").innerHTML = p.stats
      .map(
        (stat) => `
        <div>
          <span class="stat-value">${escapeHtml(stat.value)}</span>
          <span class="stat-label">${escapeHtml(stat.label)}</span>
        </div>`
      )
      .join("");

    $("#dossier-initials").textContent = p.initials;
    $("#dossier-name").textContent = p.name;
    $("#dossier-role").textContent = `${p.degree} · ${p.graduation}`;

    const dossierFields = [
      { label: "University", value: p.university },
      { label: "GPA", value: p.gpa },
      { label: "Focus", value: p.currentFocus },
      { label: "Honors", value: p.honorsShort },
      { label: "Location", value: p.location }
    ];

    $("#dossier-list").innerHTML = dossierFields
      .map(
        (item) => `
        <div class="dossier-item">
          <dt>${escapeHtml(item.label)}</dt>
          <dd>${escapeHtml(item.value)}</dd>
        </div>`
      )
      .join("");

    const socialHtml = p.socials
      .map((s) => {
        const external = s.url.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
        return `
          <a href="${escapeHtml(s.url)}" class="social-pill"${external}>
            ${ICONS[s.icon] || ""}
            <span>${escapeHtml(s.label)}</span>
          </a>`;
      })
      .join("");

    $("#dossier-socials").innerHTML = socialHtml;
    $("#contact-socials").innerHTML = socialHtml;

    const emailLink = $("#contact-email-link");
    emailLink.href = `mailto:${p.email}`;
    emailLink.textContent = p.email;
    $("#contact-location").textContent = `${p.location} · Open to Relocation`;

    const year = new Date().getFullYear();
    $("#footer-copy").textContent = `© ${year} ${p.name} · Built for ${p.university} Student Portfolio`;
  }

  /* ------------------------------------------------------------------------
     Render: Projects & Filtering
     ------------------------------------------------------------------------ */
  let activeProjectCategory = "All";

  function renderProjectFilters() {
    const categories = ["All", ...new Set(data.projects.map((p) => p.category))];
    const container = $("#project-filters");

    container.innerHTML = categories
      .map((cat) => {
        const count = cat === "All" ? data.projects.length : data.projects.filter((p) => p.category === cat).length;
        const active = cat === activeProjectCategory;
        return `
          <button
            type="button"
            class="filter-pill${active ? " is-active" : ""}"
            data-project-filter="${escapeHtml(cat)}"
            role="tab"
            aria-selected="${active}"
          >
            ${escapeHtml(cat)} <span style="opacity:0.65;font-weight:500;">(${count})</span>
          </button>`;
      })
      .join("");
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    const items =
      activeProjectCategory === "All"
        ? data.projects
        : data.projects.filter((p) => p.category === activeProjectCategory);

    grid.innerHTML = items
      .map(
        (proj) => `
        <article class="project-card" data-project-id="${escapeHtml(proj.id)}">
          <div class="project-media">
            <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.imageAlt)}" loading="lazy" />
            <span class="project-badge-overlay">${escapeHtml(proj.badge)}</span>
          </div>
          <div class="project-content">
            <div class="project-meta">
              <span class="project-category">${escapeHtml(proj.category)}</span>
              <span class="project-year">${escapeHtml(proj.year)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-subtitle">${escapeHtml(proj.subtitle)}</p>
            <p class="project-summary">${escapeHtml(proj.summary)}</p>
            <div class="tag-list">
              ${proj.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
            </div>
            <div class="project-footer">
              <button type="button" class="project-cta" data-open-project="${escapeHtml(proj.id)}">
                <span>Read Case Study</span>
                <span aria-hidden="true">→</span>
              </button>
              <div class="project-quick-links">
                ${usableProjectUrl(proj.links.github) ? `<a href="${escapeHtml(proj.links.github)}" target="_blank" rel="noopener noreferrer" class="inline-link">Code</a>` : ""}
                ${usableProjectUrl(proj.links.demo) ? `<a href="${escapeHtml(proj.links.demo)}" target="_blank" rel="noopener noreferrer" class="inline-link">Live Demo</a>` : ""}
              </div>
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render: Education, Interactive Coursework & Awards
     ------------------------------------------------------------------------ */
  let selectedCourseIndex = 0;

  function renderEducation() {
    const edu = data.education;
    $("#edu-card").innerHTML = `
      <div class="edu-school-row">
        <h3 class="edu-school">${escapeHtml(edu.school)}</h3>
        <span class="mono-badge">${escapeHtml(edu.location)}</span>
      </div>
      <p class="edu-degree">${escapeHtml(edu.degree)}</p>
      <p class="edu-minor">${escapeHtml(edu.minor)} · ${escapeHtml(edu.period)}</p>

      <div class="edu-metrics">
        <div class="edu-metric-box">
          <span class="edu-metric-label">Cumulative GPA</span>
          <span class="edu-metric-value">${escapeHtml(edu.gpa)}</span>
        </div>
        <div class="edu-metric-box">
          <span class="edu-metric-label">Standing</span>
          <span class="edu-metric-value">Junior · Honors</span>
        </div>
      </div>

      <h4 class="edu-subhead">Honors &amp; Scholarships</h4>
      <ul class="clean-list">
        ${edu.honors.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <h4 class="edu-subhead">Campus Involvement</h4>
      <ul class="clean-list">
        ${edu.activities.map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
      </ul>
    `;

    $("#course-count-badge").textContent = `${edu.coursework.length} Courses`;
    renderCourseChips();
    renderCourseDetail(selectedCourseIndex);

    $("#awards-grid").innerHTML = data.awards
      .map(
        (award) => `
        <article class="award-card">
          <span class="award-year">${escapeHtml(award.year)}</span>
          <h4 class="award-title">${escapeHtml(award.title)}</h4>
          <p class="award-detail">${escapeHtml(award.detail)}</p>
        </article>`
      )
      .join("");
  }

  function renderCourseChips() {
    const courses = data.education.coursework;
    $("#course-chips").innerHTML = courses
      .map((c, idx) => {
        const selected = idx === selectedCourseIndex;
        return `
          <button
            type="button"
            class="course-chip${selected ? " is-selected" : ""}"
            role="option"
            aria-selected="${selected}"
            data-course-index="${idx}"
          >
            <span class="course-chip-code">${escapeHtml(c.code)}</span>
            <span>${escapeHtml(c.title)}</span>
          </button>`;
      })
      .join("");
  }

  function renderCourseDetail(idx) {
    const c = data.education.coursework[idx];
    if (!c) return;
    $("#course-detail-code").textContent = c.code;
    $("#course-detail-area").textContent = c.area;
    $("#course-detail-title").textContent = c.title;
    $("#course-detail-note").textContent = c.note;
  }

  /* ------------------------------------------------------------------------
     Render: Experience Timeline
     ------------------------------------------------------------------------ */
  let activeExpFilter = "all";

  function renderExperience() {
    const items =
      activeExpFilter === "all"
        ? data.experience
        : data.experience.filter((e) => e.type === activeExpFilter);

    $("#experience-timeline").innerHTML = items
      .map(
        (item) => `
        <article class="timeline-item">
          <div class="timeline-top">
            <div>
              <h3 class="timeline-role">${escapeHtml(item.role)}</h3>
              <p class="timeline-org">${escapeHtml(item.organization)} · ${escapeHtml(item.location)}</p>
            </div>
            <div class="timeline-meta">
              <span class="badge-soft">${escapeHtml(item.typeLabel)}</span>
              <span class="timeline-period">${escapeHtml(item.period)}</span>
            </div>
          </div>
          <p class="timeline-summary">${escapeHtml(item.summary)}</p>
          <ul class="timeline-bullets">
            ${item.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
          </ul>
          <div class="tag-list" style="margin-bottom:0;">
            ${item.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render: Skills
     ------------------------------------------------------------------------ */
  function renderSkills() {
    $("#skills-grid").innerHTML = data.skills
      .map(
        (group) => `
        <article class="skill-card reveal">
          <h3 class="skill-card-title">${escapeHtml(group.category)}</h3>
          <p class="skill-card-desc">${escapeHtml(group.description)}</p>
          <div class="skill-pills">
            ${group.items
              .map(
                (item) =>
                  `<span class="skill-pill${item.core ? " is-core" : ""}">${escapeHtml(item.name)}</span>`
              )
              .join("")}
          </div>
        </article>`
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     Render: Printable 1-Page Resume Sheet (Synced with PORTFOLIO_DATA)
     ------------------------------------------------------------------------ */
  function renderResumeSheet() {
    const p = data.profile;
    const edu = data.education;

    $("#resume-sheet").innerHTML = `
      <header class="resume-header">
        <h1 class="resume-name">${escapeHtml(p.name)}</h1>
        <p class="resume-contact-line">
          ${escapeHtml(p.location)} · ${escapeHtml(p.email)} · ${escapeHtml(p.website)} · ${escapeHtml(
      p.socials
        .filter((s) => s.icon !== "mail")
        .map((s) => s.handle)
        .join(" · ")
    )}
        </p>
      </header>

      <section class="resume-section">
        <h2 class="resume-sec-title">Education</h2>
        <div class="resume-entry">
          <div class="resume-row">
            <strong>${escapeHtml(edu.school)}</strong>
            <span class="resume-muted">${escapeHtml(edu.period)}</span>
          </div>
          <div class="resume-row">
            <span>${escapeHtml(edu.degree)} (${escapeHtml(edu.minor)})</span>
            <span class="resume-muted">GPA: ${escapeHtml(edu.gpa)}</span>
          </div>
          <p class="resume-muted" style="margin:4px 0 0;">
            <strong>Coursework:</strong> ${edu.coursework.map((c) => escapeHtml(c.title)).join(", ")}
          </p>
        </div>
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">Experience &amp; Leadership</h2>
        ${data.experience
          .map(
            (exp) => `
          <div class="resume-entry">
            <div class="resume-row">
              <strong>${escapeHtml(exp.role)} — ${escapeHtml(exp.organization)}</strong>
              <span class="resume-muted">${escapeHtml(exp.period)}</span>
            </div>
            <ul class="resume-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </div>`
          )
          .join("")}
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">Selected Projects</h2>
        ${data.projects
          .slice(0, 3)
          .map(
            (proj) => `
          <div class="resume-entry">
            <div class="resume-row">
              <strong>${escapeHtml(proj.title)} — ${escapeHtml(proj.subtitle)}</strong>
              <span class="resume-muted">${escapeHtml(proj.tech.slice(0, 4).join(", "))} · ${escapeHtml(proj.year)}</span>
            </div>
            <ul class="resume-bullets">
              <li>${escapeHtml(proj.highlights[0])}</li>
              <li>${escapeHtml(proj.highlights[1])}</li>
            </ul>
          </div>`
          )
          .join("")}
      </section>

      <section class="resume-section">
        <h2 class="resume-sec-title">Technical Skills &amp; Honors</h2>
        ${data.skills
          .map(
            (g) => `
          <p style="margin:3px 0;">
            <strong>${escapeHtml(g.category)}:</strong>
            <span class="resume-muted">${g.items.map((i) => escapeHtml(i.name)).join(", ")}</span>
          </p>`
          )
          .join("")}
        <p style="margin:6px 0 0;">
          <strong>Honors:</strong>
          <span class="resume-muted">${data.awards.map((a) => `${escapeHtml(a.title)} (${escapeHtml(a.year)})`).join(" · ")}</span>
        </p>
      </section>
    `;
  }

  /* ------------------------------------------------------------------------
     Modals: Project Case Study & Resume
     ------------------------------------------------------------------------ */
  let lastFocusedEl = null;

  function openModal(modalEl) {
    lastFocusedEl = document.activeElement;
    modalEl.hidden = false;
    document.body.style.overflow = "hidden";
    const closeBtn = modalEl.querySelector("button[aria-label^='Close']");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal(modalEl) {
    modalEl.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function openProjectModal(projectId) {
    const proj = data.projects.find((p) => p.id === projectId);
    if (!proj) return;

    $("#modal-project-year").textContent = `${proj.category} · ${proj.year}`;
    $("#modal-project-badge").textContent = proj.badge;

    $("#project-modal-body").innerHTML = `
      <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.imageAlt)}" class="case-cover" />
      <h2 class="case-title" id="modal-project-title">${escapeHtml(proj.title)}</h2>
      <p class="case-subtitle">${escapeHtml(proj.subtitle)}</p>

      <div class="case-outcomes">
        ${proj.outcomes
          .map(
            (o) => `
          <div class="case-outcome-card">
            <span class="case-outcome-metric">${escapeHtml(o.metric)}</span>
            <span class="case-outcome-label">${escapeHtml(o.label)}</span>
          </div>`
          )
          .join("")}
      </div>

      <div class="case-two-col">
        <div>
          <h3 class="case-section-label">Problem</h3>
          <p class="case-text">${escapeHtml(proj.problem)}</p>
        </div>
        <div>
          <h3 class="case-section-label">Approach</h3>
          <p class="case-text">${escapeHtml(proj.solution)}</p>
        </div>
      </div>

      <h3 class="case-section-label">Engineering Highlights</h3>
      <ul class="case-highlights">
        ${proj.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join("")}
      </ul>

      <div class="tag-list" style="margin-bottom:22px;">
        ${proj.tech.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join("")}
      </div>

      <div class="case-actions${usableProjectUrl(proj.links.demo) || usableProjectUrl(proj.links.github) ? "" : " is-empty"}">
        ${usableProjectUrl(proj.links.demo) ? `<a href="${escapeHtml(proj.links.demo)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
          <span>View Live Demo</span>
          ${ICONS.external}
        </a>` : ""}
        ${usableProjectUrl(proj.links.github) ? `<a href="${escapeHtml(proj.links.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
          ${ICONS.github}
          <span>Inspect Source on GitHub</span>
        </a>` : ""}
      </div>
    `;

    openModal($("#project-modal"));
  }

  /* ------------------------------------------------------------------------
     Interactions & Observers
     ------------------------------------------------------------------------ */
  function setupInteractions() {
    // Theme Toggle
    $("#theme-toggle").addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("portfolio-theme", next);
      } catch {}
      showToast(next === "dark" ? "Dark theme enabled" : "Light theme enabled");
    });

    // Mobile Navigation Drawer
    const mobileToggle = $("#mobile-menu-toggle");
    const mobileNav = $("#mobile-nav");
    mobileToggle.addEventListener("click", () => {
      const expanded = mobileToggle.getAttribute("aria-expanded") === "true";
      mobileToggle.setAttribute("aria-expanded", String(!expanded));
      mobileNav.hidden = expanded;
    });

    $$(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
      });
    });

    // Project Category Filter
    $("#project-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-project-filter]");
      if (!btn) return;
      activeProjectCategory = btn.getAttribute("data-project-filter");
      renderProjectFilters();
      renderProjects();
    });

    // Open Project Case Study Modal (click CTA or card image)
    $("#projects-grid").addEventListener("click", (e) => {
      if (e.target.closest("a")) return;
      const btn = e.target.closest("[data-open-project]");
      if (btn) {
        openProjectModal(btn.getAttribute("data-open-project"));
        return;
      }
      const media = e.target.closest(".project-media");
      if (media) {
        const card = media.closest("[data-project-id]");
        if (card) openProjectModal(card.getAttribute("data-project-id"));
      }
    });

    // Coursework Chips
    $("#course-chips").addEventListener("click", (e) => {
      const chip = e.target.closest("[data-course-index]");
      if (!chip) return;
      selectedCourseIndex = Number(chip.getAttribute("data-course-index"));
      renderCourseChips();
      renderCourseDetail(selectedCourseIndex);
    });

    // Experience Filters
    $("#experience-filters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-exp-filter]");
      if (!btn) return;
      activeExpFilter = btn.getAttribute("data-exp-filter");
      $$("#experience-filters .filter-pill").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", String(active));
      });
      renderExperience();
    });

    // Resume Modal Openers
    ["#open-resume-nav", "#open-resume-hero", "#open-resume-footer", "#open-resume-mobile"].forEach(
      (sel) => {
        const el = $(sel);
        if (el) {
          el.addEventListener("click", () => {
            mobileToggle.setAttribute("aria-expanded", "false");
            mobileNav.hidden = true;
            openModal($("#resume-modal"));
          });
        }
      }
    );

    $("#print-resume-btn").addEventListener("click", () => {
      window.print();
    });

    // Modal Close Buttons & Backdrop Click
    const projectModal = $("#project-modal");
    const resumeModal = $("#resume-modal");

    $("#close-project-modal").addEventListener("click", () => closeModal(projectModal));
    $("#close-resume-modal").addEventListener("click", () => closeModal(resumeModal));

    [projectModal, resumeModal].forEach((modal) => {
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal(modal);
      });
    });

    document.addEventListener("keydown", (e) => {
      const openModalEl = !projectModal.hidden ? projectModal : !resumeModal.hidden ? resumeModal : null;
      if (e.key === "Tab" && openModalEl) {
        const focusable = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', openModalEl)
          .filter((el) => el.getClientRects().length > 0);
        if (focusable.length) {
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && (document.activeElement === first || !openModalEl.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !openModalEl.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      if (e.key === "Escape") {
        if (!projectModal.hidden) closeModal(projectModal);
        if (!resumeModal.hidden) closeModal(resumeModal);
      }
    });

    // Copy Email Buttons
    const copyEmail = () =>
      copyToClipboard(data.profile.email, `Copied ${data.profile.email} to clipboard`);
    $("#copy-email-hero").addEventListener("click", copyEmail);
    $("#copy-email-contact").addEventListener("click", copyEmail);

    // Contact Form
    $("#contact-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = $("#contact-name").value.trim();
      const email = $("#contact-email").value.trim();
      const topic = $("#contact-topic").value;
      const message = $("#contact-message").value.trim();
      const feedback = $("#form-feedback");

      if (!name || !email || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        feedback.textContent = "Please fill in your name, a valid email address, and a brief message.";
        feedback.className = "form-note is-error";
        return;
      }

      const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
      const body = encodeURIComponent(`Hi ${data.profile.name.split(" ")[0]},\n\n${message}\n\n— ${name}\n${email}`);
      const mailto = `mailto:${data.profile.email}?subject=${subject}&body=${body}`;

      copyToClipboard(
        `To: ${data.profile.email}\nSubject: [Portfolio] ${topic} — ${name}\n\n${message}\n\n— ${name} (${email})`,
        "Draft copied & opening your mail app!"
      );

      feedback.textContent = `Message prepared for ${data.profile.email}! Your mail client should open momentarily.`;
      feedback.className = "form-note is-success";

      window.location.href = mailto;
      e.target.reset();
    });

    // Scroll Progress & Active Section Highlighting
    const progressEl = $("#scroll-progress");
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0;
      progressEl.style.transform = `scaleX(${ratio})`;
    };
    window.addEventListener("scroll", updateScroll, { passive: true });
    updateScroll();

    const navLinks = $$(".site-nav .nav-link");
    const sections = navLinks
      .map((l) => $(l.getAttribute("href")))
      .filter(Boolean);

    if ("IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((s) => sectionObserver.observe(s));

      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1 }
      );
      $$(".reveal").forEach((el) => revealObserver.observe(el));
    } else {
      $$(".reveal").forEach((el) => el.classList.add("is-visible"));
    }
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  renderProfile();
  renderProjectFilters();
  renderProjects();
  renderEducation();
  renderExperience();
  renderSkills();
  renderResumeSheet();
  setupInteractions();
})();
