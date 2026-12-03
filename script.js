/**
 * MHTCET Unlocked 2027 - Site Configuration & Interactive Logic
 * Pure vanilla JavaScript (no frameworks, no build step).
 */

const CONFIG = {
  brandName: "MHTCET Unlocked 2027",
  phoneDisplay: "8805431896",
  phoneHref: "tel:+918805431896",
  whatsappNumber: "918805431896",
  whatsappUrl: "https://wa.me/918805431896",
  instagramHandle: "@mhtcetunlocked",
  instagramUrl: "https://www.instagram.com/mhtcetunlocked",

  // TODO: Replace with your YouTube channel URL when ready (e.g., "https://www.youtube.com/@mhtcetunlocked").
  // Leave empty ("") to automatically hide the YouTube button instead of showing a dead link.
  youtubeUrl: "",

  // MHT-CET 2027 PCM Group Exam Dates (IST +05:30)
  // Leave examDate empty ("") to show "Exam date to be announced by the CET Cell".
  examDate: "2027-04-16T09:00:00+05:30",
  examSecondAttemptDate: "2027-05-10T09:00:00+05:30",
  examScheduleNote: "PCM Group — Attempt 1: 16–26 Apr 2027 | Attempt 2: 10–15 May 2027"
};

document.addEventListener("DOMContentLoaded", () => {
  // Mark document as JS-enabled for progressive reveal animations
  document.documentElement.classList.add("js-enabled");

  initConfigBindings();
  initCopyrightYear();
  initMobileMenu();
  initSmoothScroll();
  initCountdown();
  initResourcesDetail();
  initBlogModal();
  initContactForm();
  initDocumentChecklist();
  initBackToTop();
  initScrollReveal();
});

/**
 * Populate links and text driven by CONFIG
 */
function initConfigBindings() {
  const phoneLinks = document.querySelectorAll("[data-config-phone]");
  phoneLinks.forEach((el) => {
    el.setAttribute("href", CONFIG.phoneHref);
  });

  const waLinks = document.querySelectorAll("[data-config-whatsapp]");
  waLinks.forEach((el) => {
    el.setAttribute("href", CONFIG.whatsappUrl);
  });

  const igLinks = document.querySelectorAll("[data-config-instagram]");
  igLinks.forEach((el) => {
    el.setAttribute("href", CONFIG.instagramUrl);
  });

  const ytBtn = document.getElementById("youtube-action-btn");
  const ytNote = document.getElementById("youtube-placeholder-note");
  const cleanYt = typeof CONFIG.youtubeUrl === "string" ? CONFIG.youtubeUrl.trim() : "";

  if (ytBtn) {
    if (cleanYt) {
      ytBtn.setAttribute("href", cleanYt);
      ytBtn.classList.remove("hidden");
      if (ytNote) ytNote.classList.add("hidden");
    } else {
      ytBtn.classList.add("hidden");
      ytBtn.removeAttribute("href");
      if (ytNote) ytNote.classList.remove("hidden");
    }
  }
}

/**
 * Set current copyright year in footer
 */
function initCopyrightYear() {
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Mobile hamburger menu: open/close, link tap, outside tap, Escape, body scroll lock
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav-drawer");
  const header = document.getElementById("site-header");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  if (!toggleBtn || !drawer) return;

  let isOpen = false;

  function setMenuState(open) {
    isOpen = open;
    toggleBtn.setAttribute("aria-expanded", String(open));
    if (open) {
      drawer.classList.remove("hidden");
      document.body.classList.add("scroll-locked");
      if (iconOpen) iconOpen.classList.add("hidden");
      if (iconClose) iconClose.classList.remove("hidden");
    } else {
      drawer.classList.add("hidden");
      document.body.classList.remove("scroll-locked");
      if (iconOpen) iconOpen.classList.remove("hidden");
      if (iconClose) iconClose.classList.add("hidden");
    }
  }

  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setMenuState(!isOpen);
  });

  // Close on link tap inside drawer
  const mobileLinks = drawer.querySelectorAll("a");
  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => {
      setMenuState(false);
    });
  });

  // Close on outside tap
  document.addEventListener("click", (e) => {
    if (!isOpen) return;
    const target = e.target;
    if (header && target instanceof Node && !header.contains(target)) {
      setMenuState(false);
    }
  });

  // Close on Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && isOpen) {
      setMenuState(false);
      toggleBtn.focus();
    }
  });
}

/**
 * Smooth scroll with sticky navbar offset for all internal anchor links
 */
function initSmoothScroll() {
  const header = document.getElementById("site-header");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const headerHeight = header ? header.offsetHeight : 76;
      const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight - 8;

      window.scrollTo({
        top: Math.max(0, targetTop),
        behavior: prefersReducedMotion ? "auto" : "smooth"
      });
    });
  });
}

/**
 * Countdown to MHT-CET 2027
 * Never shows NaN or negative numbers. Clears interval properly.
 */
function initCountdown() {
  const grid = document.getElementById("countdown-grid");
  const fallbackMsg = document.getElementById("countdown-fallback");
  const dateBadge = document.getElementById("countdown-date-badge");
  const scheduleSubtitle = document.getElementById("countdown-schedule-subtitle");
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  if (!grid || !fallbackMsg) return;

  const rawDate = typeof CONFIG.examDate === "string" ? CONFIG.examDate.trim() : "";
  const rawSecondDate = typeof CONFIG.examSecondAttemptDate === "string" ? CONFIG.examSecondAttemptDate.trim() : "";

  let targetTime = rawDate ? Date.parse(rawDate) : NaN;
  let activeAttemptLabel = "16–26 Apr 2027 (PCM Attempt 1)";

  // If Attempt 1 is empty or passed, check Attempt 2 only when Attempt 1 was set & passed
  if (rawDate && !Number.isNaN(targetTime) && targetTime <= Date.now() && rawSecondDate) {
    const secondTime = Date.parse(rawSecondDate);
    if (!Number.isNaN(secondTime) && secondTime > Date.now()) {
      targetTime = secondTime;
      activeAttemptLabel = "10–15 May 2027 (PCM Attempt 2)";
    }
  }

  let intervalId = null;

  function showFallback() {
    if (intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
    grid.classList.add("hidden");
    fallbackMsg.classList.remove("hidden");
    if (dateBadge) {
      dateBadge.textContent = "Awaiting CET Cell Schedule";
    }
  }

  if (!rawDate || Number.isNaN(targetTime) || targetTime <= Date.now()) {
    showFallback();
    return;
  }

  // Valid future date
  fallbackMsg.classList.add("hidden");
  grid.classList.remove("hidden");

  if (dateBadge) {
    dateBadge.textContent = activeAttemptLabel;
  }
  if (scheduleSubtitle && CONFIG.examScheduleNote) {
    scheduleSubtitle.textContent = CONFIG.examScheduleNote;
  }

  function pad(num) {
    return String(Math.max(0, num)).padStart(2, "0");
  }

  function updateTick() {
    const now = Date.now();
    const diff = targetTime - now;

    if (Number.isNaN(diff) || diff <= 0) {
      showFallback();
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins = Math.floor((totalSeconds % 3600) / 60);
    const secs = totalSeconds % 60;

    if (daysEl) daysEl.textContent = String(days);
    if (hoursEl) hoursEl.textContent = pad(hours);
    if (minsEl) minsEl.textContent = pad(mins);
    if (secsEl) secsEl.textContent = pad(secs);
  }

  updateTick();
  intervalId = setInterval(updateTick, 1000);
}

/**
 * Resources section: each card opens its own detail section on the same page
 */
function initResourcesDetail() {
  const triggers = document.querySelectorAll("[data-resource-target]");
  const panel = document.getElementById("resource-detail-panel");
  const closeBtn = document.getElementById("close-resource-detail");
  const detailBlocks = document.querySelectorAll("[data-resource-content]");
  const header = document.getElementById("site-header");

  if (!panel || triggers.length === 0) return;

  function openResource(key) {
    let found = false;
    detailBlocks.forEach((block) => {
      if (block.getAttribute("data-resource-content") === key) {
        block.classList.remove("hidden");
        found = true;
      } else {
        block.classList.add("hidden");
      }
    });

    if (!found) return;

    triggers.forEach((btn) => {
      const isMatch = btn.getAttribute("data-resource-target") === key;
      btn.setAttribute("aria-expanded", String(isMatch));
    });

    panel.classList.remove("hidden");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerHeight = header ? header.offsetHeight : 76;
    const top = panel.getBoundingClientRect().top + window.scrollY - headerHeight - 12;
    window.scrollTo({
      top: Math.max(0, top),
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  }

  function closeResource() {
    panel.classList.add("hidden");
    detailBlocks.forEach((block) => block.classList.add("hidden"));
    triggers.forEach((btn) => btn.setAttribute("aria-expanded", "false"));
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-resource-target");
      if (key) openResource(key);
    });
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeResource);
  }
}

/**
 * Blog Modal: two original full articles with working close button, backdrop & Escape
 */
function initBlogModal() {
  const modal = document.getElementById("blog-modal");
  const closeBtn = document.getElementById("close-blog-modal");
  const backdrop = document.getElementById("blog-modal-backdrop");
  const titleEl = document.getElementById("blog-modal-title");
  const tagEl = document.getElementById("blog-modal-tag");
  const bodyEl = document.getElementById("blog-modal-body");
  const openButtons = document.querySelectorAll("[data-blog-id]");

  if (!modal || !titleEl || !bodyEl) return;

  const ARTICLES = {
    "cap-roadmap": {
      tag: "Admission Counselling",
      title: "Roadmap to Admission: From Registration to College Admission",
      content: `
        <p class="text-white/90 leading-relaxed">Securing a good MHT-CET score is only half the journey. Every year, many Maharashtra students miss out on stronger colleges simply because they misunderstand the Centralized Admission Process (CAP) sequence or rush their option form. Here is a clear, step-by-step walkthrough from registration to reporting.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">1. Online Registration &amp; Document Upload</h4>
        <p class="text-white/85 leading-relaxed">After MHT-CET results are declared, the State CET Cell opens the CAP registration portal. Fill in your personal details, HSC marks, and category/reservation details carefully. Keep scanned copies ready: SSC &amp; HSC marksheets, MHT-CET scorecard, School Leaving Certificate, Domicile/Nationality certificate, and category/non-creamy layer/EWS/income certificates if applicable.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">2. Document Verification (E-Scrutiny or Physical Scrutiny)</h4>
        <p class="text-white/85 leading-relaxed">Your uploaded documents are verified by a Facilitation Center (FC) either online (E-Scrutiny) or in person (Physical Scrutiny). Do not wait until the last day—if a document has a mismatch or is blurred, early submission gives you time to fix and re-verify before the deadline.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">3. Provisional &amp; Final Merit List</h4>
        <p class="text-white/85 leading-relaxed">The CET Cell publishes a Provisional Merit List first. Check your rank, percentile, category, and HSC marks immediately. If there is any error, raise a grievance within the stipulated window. Once grievances are resolved, the Final Merit List is released—this is the list used for seat allotment.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">4. Filling the CAP Option Form</h4>
        <p class="text-white/85 leading-relaxed">This is the most critical step. You can list college-branch choices in order of your genuine preference (Choice 1 being your highest priority). Never put a college you would not want to join above a college you do want. Group your list into three realistic bands: ambitious (slightly above your rank), target (matching previous cutoffs), and safe backups.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">5. Seat Allotment, Freeze / Betterment</h4>
        <p class="text-white/85 leading-relaxed">If you are allotted your <strong>First Choice</strong>, it is auto-frozen—you must accept and report to that college. If you are allotted Choice 2 or lower, you can choose <strong>Freeze</strong> (lock the seat and exit further CAP rounds) or <strong>Not Freeze / Betterment</strong> (accept the current seat by paying the seat acceptance fee online and still try for a higher preference in the next round).</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">6. College Reporting &amp; Admission Confirmation</h4>
        <p class="text-white/85 leading-relaxed">Once you freeze a seat (or after the final CAP round), visit the allotted institute in person with all original documents, photocopies, and admission fees within the announced dates to confirm your admission.</p>

        <p class="mt-5 p-3 rounded-lg bg-[#1F2A3C] border border-[#2EC4D6]/40 text-sm text-[#2EC4D6]">Note: Always verify dates and rules on the official MHT-CET Cell website (cetcell.mahacet.org).</p>
      `
    },
    "last-2-months": {
      tag: "Exam Strategy",
      title: "How to Prepare for MHT-CET in the Last 2 Months",
      content: `
        <p class="text-white/90 leading-relaxed">The final 60 days after your 12th HSC Board exams are the biggest rank-deciding window for MHT-CET. Since roughly 80% of the MHT-CET syllabus comes from Class 12 and 20% from Class 11, you already have a strong foundation right after Boards—now your focus must shift from descriptive writing to speed, accuracy, and MCQ pattern mastery.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">Weeks 1–2: Lock In Class 12 &amp; Bridge Class 11</h4>
        <p class="text-white/85 leading-relaxed">Start by converting your fresh Class 12 Board knowledge into formula sheets and short reaction/concept summaries. Simultaneously, cover the high-weightage Class 11 chapters specified in the CET syllabus rather than trying to read every Class 11 page from scratch. Keep Maharashtra State Board textbooks as your primary reference.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">Weeks 3–5: Chapter-Wise PYQs &amp; Timed Practice</h4>
        <p class="text-white/85 leading-relaxed">Solve previous years' MHT-CET questions (PYQs) from recent shifts chapter by chapter. MHT-CET has <strong>no negative marking</strong>, which means smart time management and attempting every question are essential. Practice solving 45–50 Physics/Chemistry questions in 45 minutes each, and 50 Mathematics questions in 90 minutes (for PCM).</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">Weeks 6–7: Full-Length Mock Tests &amp; Error Logs</h4>
        <p class="text-white/85 leading-relaxed">Take 2 to 3 full-length computer-based mock tests per week in the exact exam slot timing. Spend just as much time analyzing each mock as taking it. Maintain a simple error notebook divided into three buckets: silly calculation mistakes, forgotten formulas, and weak concepts. Fix those specific gaps before the next mock.</p>

        <h4 class="text-lg font-bold text-[#2EC4D6] mt-5 mb-2">Final Week: Light Revision &amp; Calm Execution</h4>
        <p class="text-white/85 leading-relaxed">Avoid starting brand-new tough topics in the final 5–7 days. Revise your formula notebook, named organic chemistry reactions, and Physics constants daily. Sleep well, verify your admit card and exam center in advance, and enter the exam hall with a clear question-selection order.</p>

        <p class="mt-5 p-3 rounded-lg bg-[#1F2A3C] border border-[#2EC4D6]/40 text-sm text-[#2EC4D6]">Note: Always verify dates and rules on the official MHT-CET Cell website (cetcell.mahacet.org).</p>
      `
    }
  };

  let lastFocusedEl = null;

  function openModal(articleId) {
    const article = ARTICLES[articleId];
    if (!article) return;

    lastFocusedEl = document.activeElement;
    if (tagEl) tagEl.textContent = article.tag;
    titleEl.textContent = article.title;
    bodyEl.innerHTML = article.content;

    modal.classList.remove("hidden");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("scroll-locked");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    modal.classList.add("hidden");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("scroll-locked");
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  openButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.getAttribute("data-blog-id");
      if (id) openModal(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener("click", closeModal);
  if (backdrop) backdrop.addEventListener("click", closeModal);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeModal();
    }
  });
}

/**
 * Contact Form validation + WhatsApp prefilled message fallback
 */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const nameInput = document.getElementById("contact-name");
  const phoneInput = document.getElementById("contact-phone");
  const messageInput = document.getElementById("contact-message");
  const statusBox = document.getElementById("contact-form-status");

  if (!form || !nameInput || !phoneInput || !messageInput || !statusBox) return;

  function showStatus(type, htmlContent) {
    statusBox.classList.remove("hidden", "bg-[#263143]", "border-[#2EC4D6]", "border-[#F26B21]", "text-white");
    if (type === "error") {
      statusBox.classList.add("bg-[#263143]", "border-[#F26B21]", "text-white");
    } else {
      statusBox.classList.add("bg-[#263143]", "border-[#2EC4D6]", "text-white");
    }
    statusBox.innerHTML = htmlContent;
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = nameInput.value.trim();
    const rawPhone = phoneInput.value.replace(/[\s\-+]/g, "");
    const normalizedPhone = rawPhone.startsWith("91") && rawPhone.length === 12 ? rawPhone.slice(2) : rawPhone;
    const message = messageInput.value.trim();

    if (name.length < 2) {
      showStatus("error", "Please enter your full name (at least 2 characters).");
      nameInput.focus();
      return;
    }

    if (!/^[6-9]\d{9}$/.test(normalizedPhone)) {
      showStatus("error", "Please enter a valid 10-digit Indian mobile number.");
      phoneInput.focus();
      return;
    }

    if (message.length < 5) {
      showStatus("error", "Please enter a short message (at least 5 characters) about how we can help.");
      messageInput.focus();
      return;
    }

    const prefilledText = `Hello Team MHTCET Unlocked 2027,\nName: ${name}\nPhone: ${normalizedPhone}\nMessage: ${message}`;
    const waHref = `${CONFIG.whatsappUrl}?text=${encodeURIComponent(prefilledText)}`;

    showStatus(
      "success",
      `<p class="font-semibold text-[#2EC4D6]">Details validated! Opening WhatsApp with your prefilled message.</p>
       <p class="text-sm text-white/80 mt-1">If WhatsApp did not open automatically, <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="underline text-[#F26B21] font-semibold">click here to send on WhatsApp</a> or call <a href="${CONFIG.phoneHref}" class="underline text-[#2EC4D6] font-semibold">${CONFIG.phoneDisplay}</a>.</p>`
    );

    window.open(waHref, "_blank", "noopener,noreferrer");
    form.reset();
  });
}

/**
 * Back-to-top button visibility and action
 */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function toggleVisibility() {
    if (window.scrollY > 400) {
      btn.classList.remove("hidden");
    } else {
      btn.classList.add("hidden");
    }
  }

  window.addEventListener("scroll", toggleVisibility, { passive: true });
  toggleVisibility();

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth"
    });
  });
}

/**
 * Light IntersectionObserver scroll reveal (respects prefers-reduced-motion)
 */
function initScrollReveal() {
  const elements = document.querySelectorAll(".reveal-on-scroll");
  if (elements.length === 0) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    elements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -32px 0px" }
  );

  elements.forEach((el) => observer.observe(el));
}

/**
 * Interactive CAP Document Checklist (on counselling.html)
 */
function initDocumentChecklist() {
  const checkboxes = document.querySelectorAll("[data-doc-check]");
  const counterEl = document.getElementById("doc-check-counter");
  if (checkboxes.length === 0 || !counterEl) return;

  function updateCount() {
    const checked = Array.from(checkboxes).filter((cb) => cb.checked).length;
    counterEl.textContent = `${checked} of ${checkboxes.length} ready`;
  }

  checkboxes.forEach((cb) => cb.addEventListener("change", updateCount));
  updateCount();
}
