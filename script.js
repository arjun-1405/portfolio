/* =========================================================
   ARJUN A — ENGINEERING PORTFOLIO SCRIPT
   Vanilla JavaScript. Guarded DOM access and reduced-motion
   support are applied to all motion-driven interactions.
   ========================================================= */

const CERT_DATA = Object.freeze({
  matlab: {
    label: "MathWorks MATLAB",
    certs: [
      { title: "Make and Manipulate Matrices", file: "assets/certificates/matlab/matlab-certificate-01.pdf" },
      { title: "MATLAB Desktop Tools and Troubleshooting Scripts", file: "assets/certificates/matlab/matlab-certificate-02.pdf" },
      { title: "Explore Data with MATLAB Plots", file: "assets/certificates/matlab/matlab-certificate-03.pdf" },
      { title: "Signal Segmentation with Deep Learning", file: "assets/certificates/matlab/matlab-certificate-04.pdf" },
      { title: "Introduction to Finite Element Analysis with MATLAB", file: "assets/certificates/matlab/matlab-certificate-05.pdf" },
      { title: "Core MATLAB Skills (Learning Path)", file: "assets/certificates/matlab/matlab-certificate-06.pdf" },
      { title: "MATLAB Onramp", file: "assets/certificates/matlab/matlab-certificate-07.pdf" },
      { title: "Simulink Onramp", file: "assets/certificates/matlab/matlab-certificate-08.pdf" },
      { title: "Machine Learning Onramp", file: "assets/certificates/matlab/matlab-certificate-09.pdf" },
      { title: "Calculations with Vectors and Matrices", file: "assets/certificates/matlab/matlab-certificate-10.pdf" }
    ]
  },
  hplife: {
    label: "HP LIFE",
    certs: [
      { title: "AI for Beginners", file: "assets/certificates/hplife/hplife-certificate-01.pdf" },
      { title: "Business Email", file: "assets/certificates/hplife/hplife-certificate-02.pdf" },
      { title: "Customer Experience (CX) for Business Success", file: "assets/certificates/hplife/hplife-certificate-03.pdf" },
      { title: "Resume Writing and Job Interviewing", file: "assets/certificates/hplife/hplife-certificate-04.pdf" },
      { title: "Agile Project Management", file: "assets/certificates/hplife/hplife-certificate-05.pdf" },
      { title: "Introduction to Cybersecurity Awareness", file: "assets/certificates/hplife/hplife-certificate-06.pdf" },
      { title: "Effective Leadership", file: "assets/certificates/hplife/hplife-certificate-07.pdf" },
      { title: "Data Science & Analytics", file: "assets/certificates/hplife/hplife-certificate-08.pdf" },
      { title: "Introduction to Digital Business Skills", file: "assets/certificates/hplife/hplife-certificate-09.pdf" },
      { title: "Unique Value Proposition", file: "assets/certificates/hplife/hplife-certificate-10.pdf" },
      { title: "Your Target Audience", file: "assets/certificates/hplife/hplife-certificate-11.pdf" }
    ]
  },
  coursera: {
    label: "Coursera",
    certs: [
      { title: "Build a Free Website with WordPress", file: "assets/certificates/coursera/coursera-certificate-01.pdf" },
      { title: "Getting Started with Microsoft Excel", file: "assets/certificates/coursera/coursera-certificate-02.pdf" },
      { title: "Investment Risk Management", file: "assets/certificates/coursera/coursera-certificate-03.pdf" }
    ]
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  initPageLoader(reducedMotion);
  initRoleRotator(reducedMotion);
  initScrollReveal(reducedMotion);
  initCounters(reducedMotion);
  initProjectTilt(reducedMotion);
  initMpptWorkflow();
  initCertificateGallery();
  initMobileNavigation();
  initActiveNavigation();
  initScrollUtilities(reducedMotion);
});

/* ---------- LIGHTWEIGHT PAGE LOADER ---------- */

function initPageLoader(reducedMotion) {
  const loader = document.getElementById("pageLoader");
  if (!loader || reducedMotion) return;

  loader.hidden = false;

  let finished = false;
  const finish = () => {
    if (finished) return;
    finished = true;
    loader.classList.add("is-hidden");
    window.setTimeout(() => {
      loader.hidden = true;
    }, 280);
  };

  window.addEventListener("load", () => window.setTimeout(finish, 120), { once: true });
  window.setTimeout(finish, 1100);
}

/* ---------- ROTATING HERO SPECIALTY ---------- */

function initRoleRotator(reducedMotion) {
  const roleText = document.getElementById("roleText");
  if (!roleText || reducedMotion) return;

  const roles = [
    "Renewable Energy",
    "Embedded Systems",
    "Intelligent Control",
    "Internet of Things"
  ];

  let index = 0;
  const rotate = () => {
    roleText.classList.add("is-changing");
    window.setTimeout(() => {
      index = (index + 1) % roles.length;
      roleText.textContent = roles[index];
      roleText.classList.remove("is-changing");
    }, 190);
  };

  window.setInterval(rotate, 2600);
}

/* ---------- SCROLL REVEAL ---------- */

function initScrollReveal(reducedMotion) {
  const targets = document.querySelectorAll(".reveal");
  if (!targets.length) return;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  document.body.classList.add("js-ready");

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      activeObserver.unobserve(entry.target);
    });
  }, {
    threshold: 0.12,
    rootMargin: "0px 0px -45px 0px"
  });

  targets.forEach((target) => observer.observe(target));
}

/* ---------- COUNT-UP HIGHLIGHTS ---------- */

function initCounters(reducedMotion) {
  const counters = document.querySelectorAll(".counter[data-target]");
  if (!counters.length) return;

  const renderFinal = (counter) => {
    const target = Number(counter.dataset.target);
    const decimals = Number(counter.dataset.decimals || 0);
    if (Number.isFinite(target)) counter.textContent = target.toFixed(decimals);
  };

  if (reducedMotion || !("IntersectionObserver" in window)) {
    counters.forEach(renderFinal);
    return;
  }

  const animate = (counter) => {
    const target = Number(counter.dataset.target);
    const decimals = Number(counter.dataset.decimals || 0);
    if (!Number.isFinite(target)) return;

    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = (target * eased).toFixed(decimals);

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        renderFinal(counter);
      }
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver((entries, activeObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      animate(entry.target);
      activeObserver.unobserve(entry.target);
    });
  }, { threshold: 0.55 });

  counters.forEach((counter) => observer.observe(counter));
}

/* ---------- PROJECT CARD POINTER TILT ---------- */

function initProjectTilt(reducedMotion) {
  if (reducedMotion || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  const cards = document.querySelectorAll("[data-tilt]");
  if (!cards.length) return;

  cards.forEach((card) => {
    let frame = 0;

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) return;

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 3.5;
      const rotateX = (0.5 - y) * 3.5;

      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        card.style.setProperty("--tilt-x", rotateX.toFixed(2) + "deg");
        card.style.setProperty("--tilt-y", rotateY.toFixed(2) + "deg");
      });
    });

    card.addEventListener("pointerleave", () => {
      cancelAnimationFrame(frame);
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}

/* ---------- INTERACTIVE MPPT WORKFLOW ---------- */

function initMpptWorkflow() {
  const controls = document.querySelectorAll("[data-flow-step]");
  const detail = document.getElementById("flowDetail");
  if (!controls.length || !detail) return;

  const stages = {
    pv: {
      index: "STAGE 01",
      title: "Photovoltaic arrays",
      description: "Three PV modules are modelled under changing irradiance and partial-shading conditions, with bypass diodes included in the project system."
    },
    measure: {
      index: "STAGE 02",
      title: "Electrical measurements",
      description: "The submitted conference method uses PV voltage, PV current, change in PV voltage and change in PV power as the ANFIS inputs. Irradiance and temperature are not direct decision inputs."
    },
    anfis: {
      index: "STAGE 03",
      title: "Adaptive neuro-fuzzy inference",
      description: "A 16-rule zero-order Sugeno ANFIS model recommends the direction of the voltage perturbation using the measured electrical parameters."
    },
    validate: {
      index: "STAGE 04",
      title: "Power-based validation",
      description: "A supervisory check compares power before and after a proposed perturbation. The new operating point is retained only when the acceptance conditions are satisfied."
    },
    converter: {
      index: "STAGE 05",
      title: "Power conversion and control",
      description: "The project model includes a DC-DC boost converter and PWM-based control. The conference abstract describes an averaged boost-converter plant."
    }
  };

  const showStage = (key) => {
    const stage = stages[key];
    if (!stage) return;

    controls.forEach((control) => {
      const active = control.dataset.flowStep === key;
      control.classList.toggle("is-active", active);
      control.setAttribute("aria-pressed", String(active));
    });

    const index = document.createElement("span");
    index.className = "flow-detail-index";
    index.textContent = stage.index;

    const heading = document.createElement("h4");
    heading.textContent = stage.title;

    const paragraph = document.createElement("p");
    paragraph.textContent = stage.description;

    detail.replaceChildren(index, heading, paragraph);
  };

  controls.forEach((control) => {
    control.addEventListener("click", () => showStage(control.dataset.flowStep));
  });
}

/* ---------- CERTIFICATE GALLERY ---------- */

function initCertificateGallery() {
  const cards = document.querySelectorAll(".cert-category[data-category]");
  const overlay = document.getElementById("certModalOverlay");
  const siteShell = document.getElementById("siteShell");
  const closeButton = document.getElementById("certModalClose");
  const title = document.getElementById("certModalTitle");
  const count = document.getElementById("certModalCount");
  const grid = document.getElementById("certModalGrid");
  const downloadAll = document.getElementById("certDownloadAll");

  if (!cards.length || !overlay || !siteShell || !closeButton || !title || !count || !grid || !downloadAll) return;

  let activeCategory = null;
  let lastFocusedElement = null;
  let previousBodyOverflow = "";

  const isImageFile = (path) => /\.(jpe?g|png|webp|gif)$/i.test(path);

  const makeThumbnail = (certificate, index) => {
    const wrapper = document.createElement("div");
    wrapper.className = "cert-thumb";

    if (isImageFile(certificate.file)) {
      const image = document.createElement("img");
      image.src = certificate.file;
      image.alt = certificate.title + " certificate preview";
      image.loading = "lazy";
      wrapper.appendChild(image);
      return wrapper;
    }

    const documentMark = document.createElement("div");
    documentMark.className = "cert-doc";

    const mark = document.createElement("span");
    mark.className = "cert-doc-mark";
    mark.textContent = "PDF";

    const number = document.createElement("span");
    number.textContent = "DOCUMENT " + String(index + 1).padStart(2, "0");

    documentMark.append(mark, number);
    wrapper.appendChild(documentMark);
    return wrapper;
  };

  const renderGallery = (categoryKey) => {
    const category = CERT_DATA[categoryKey];
    if (!category) return false;

    activeCategory = categoryKey;
    title.textContent = category.label;
    count.textContent = category.certs.length + " certificate" + (category.certs.length === 1 ? "" : "s");
    grid.replaceChildren();

    category.certs.forEach((certificate, index) => {
      const item = document.createElement("article");
      item.className = "cert-item";

      const thumbnail = makeThumbnail(certificate, index);
      const name = document.createElement("p");
      name.className = "cert-item-title";
      name.textContent = certificate.title;

      const actions = document.createElement("div");
      actions.className = "cert-item-actions";

      const view = document.createElement("a");
      view.className = "cert-item-btn";
      view.href = certificate.file;
      view.target = "_blank";
      view.rel = "noopener";
      view.textContent = "View PDF";
      view.setAttribute("aria-label", "View " + certificate.title);

      const download = document.createElement("a");
      download.className = "cert-item-btn cert-item-btn-outline";
      download.href = certificate.file;
      download.download = "";
      download.textContent = "Download";
      download.setAttribute("aria-label", "Download " + certificate.title);

      actions.append(view, download);
      item.append(thumbnail, name, actions);
      grid.appendChild(item);
    });

    return true;
  };

  const getFocusableElements = () => Array.from(
    overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
  ).filter((element) => !element.hasAttribute("hidden") && element.getClientRects().length > 0);

  const openModal = (categoryKey, trigger) => {
    if (!renderGallery(categoryKey)) return;

    lastFocusedElement = trigger || document.activeElement;
    previousBodyOverflow = document.body.style.overflow;
    siteShell.inert = true;
    siteShell.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "hidden";
    overlay.hidden = false;

    requestAnimationFrame(() => {
      overlay.classList.add("is-open");
      closeButton.focus();
    });
  };

  const closeModal = () => {
    if (overlay.hidden) return;

    overlay.classList.remove("is-open");
    siteShell.inert = false;
    siteShell.removeAttribute("aria-hidden");
    document.body.style.overflow = previousBodyOverflow;
    activeCategory = null;

    window.setTimeout(() => {
      overlay.hidden = true;
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }, 190);
  };

  cards.forEach((card) => {
    card.addEventListener("click", () => openModal(card.dataset.category, card));
  });

  closeButton.addEventListener("click", closeModal);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  overlay.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
      return;
    }

    if (event.key !== "Tab") return;
    const focusable = getFocusableElements();
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  downloadAll.addEventListener("click", () => {
    if (!activeCategory) return;
    const certificates = CERT_DATA[activeCategory].certs;

    certificates.forEach((certificate, index) => {
      window.setTimeout(() => {
        const link = document.createElement("a");
        link.href = certificate.file;
        link.download = "";
        link.rel = "noopener";
        document.body.appendChild(link);
        link.click();
        link.remove();
      }, index * 350);
    });
  });
}

/* ---------- MOBILE NAVIGATION ---------- */

function initMobileNavigation() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("navMenu");
  if (!toggle || !menu) return;

  const closeMenu = (restoreFocus = false) => {
    toggle.classList.remove("is-open");
    menu.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    if (restoreFocus) toggle.focus();
  };

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.classList.toggle("is-open", open);
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });

  menu.querySelectorAll("a[href^='#']").forEach((link) => {
    link.addEventListener("click", () => closeMenu(false));
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menu.classList.contains("is-open")) {
      closeMenu(true);
    }
  });

  document.addEventListener("click", (event) => {
    if (!menu.classList.contains("is-open")) return;
    if (menu.contains(event.target) || toggle.contains(event.target)) return;
    closeMenu(false);
  });
}

/* ---------- ACTIVE NAVIGATION ---------- */

function initActiveNavigation() {
  const links = Array.from(document.querySelectorAll(".nav-link[href^='#']"));
  if (!links.length || !("IntersectionObserver" in window)) return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const id = entry.target.id;
      links.forEach((link) => {
        const active = link.getAttribute("href") === "#" + id;
        link.classList.toggle("active", active);
        if (active) {
          link.setAttribute("aria-current", "location");
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, {
    rootMargin: "-35% 0px -55% 0px",
    threshold: 0
  });

  sections.forEach((section) => observer.observe(section));
}

/* ---------- SHARED SCROLL UTILITIES ---------- */

function initScrollUtilities(reducedMotion) {
  const progress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");
  if (!progress && !backToTop) return;

  let scheduled = false;

  const update = () => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollableHeight > 0
      ? Math.min(100, Math.max(0, (window.scrollY / scrollableHeight) * 100))
      : 0;

    if (progress) {
      progress.style.width = percentage.toFixed(2) + "%";
      progress.setAttribute("aria-valuenow", String(Math.round(percentage)));
    }

    if (backToTop) {
      backToTop.classList.toggle("is-visible", window.scrollY > 500);
    }

    scheduled = false;
  };

  const onScroll = () => {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: reducedMotion ? "auto" : "smooth"
      });
    });
  }
}
