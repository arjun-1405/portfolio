/* =========================================================
   ARJUN A — PORTFOLIO SCRIPT
   Single entry point, no duplicate listeners.
   ========================================================= */

/* ---------- CERTIFICATE DATA ----------
   Edit this object to match your real certificate files.
   - "title": shown under the thumbnail in the gallery
   - "file":  relative path to the certificate (PDF, JPG or PNG)
     Image files (.jpg/.jpeg/.png/.webp) render as real thumbnails.
     PDF files render as a styled document icon instead, since
     browsers can't generate a PDF preview image without an
     extra library — View/Download still work normally either way.
------------------------------------------------------------- */

const CERT_DATA = {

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

};

document.addEventListener("DOMContentLoaded", () => {

    initLoader();
    initHeroIntro();
    initTypewriter();
    initPointerEffects();
    initCounters();
    initSkillBars();
    initRevealOnScroll();
    initProjectTilt();
    initCertCardEffects();
    initCertModal();
    initHamburgerMenu();
    initActiveNavHighlight();
    initScrollProgress();
    initBackToTop();

});

/* ---------- COMIC LOADER (with progress bar) ---------- */

function initLoader(){

    const loader = document.getElementById("loader");
    const barFill = document.getElementById("loaderBarFill");
    const percentLabel = document.getElementById("loaderPercent");

    if(!loader) return;

    const DURATION = 1800;
    const startTime = performance.now();
    let finished = false;

    function tick(now){
        const progress = Math.min((now - startTime) / DURATION, 1);
        const percent = Math.floor(progress * 100);

        if(barFill) barFill.style.width = percent + "%";
        if(percentLabel) percentLabel.textContent = percent + "%";

        if(progress < 1){
            requestAnimationFrame(tick);
        } else if(!finished){
            finished = true;
            hideLoader();
        }
    }

    function hideLoader(){
        if(barFill) barFill.style.width = "100%";
        if(percentLabel) percentLabel.textContent = "100%";

        setTimeout(() => {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 700);
        }, 300);
    }

    requestAnimationFrame(tick);

    // Safety net: never let the loader block the page if something
    // (slow assets, etc.) delays load beyond the animated duration.
    window.addEventListener("load", () => {
        if(!finished){
            finished = true;
            hideLoader();
        }
    });

}

/* ---------- HERO FADE-IN ---------- */

function initHeroIntro(){

    const hero = document.querySelector(".hero");
    if(!hero) return;

    hero.style.opacity = "0";
    hero.style.transform = "translateY(50px)";

    window.addEventListener("load", () => {
        setTimeout(() => {
            hero.style.transition = "all 1s ease";
            hero.style.opacity = "1";
            hero.style.transform = "translateY(0px)";
        }, 300);
    });

}

/* ---------- TYPEWRITER ---------- */

function initTypewriter(){

    const typing = document.getElementById("typing");
    if(!typing) return;

    const roles = [
        "IoT Developer",
        "Embedded Systems Enthusiast",
        "Aspiring Software Engineer",
        "EEE Student"
    ];

    let roleIndex = 0;
    let charIndex = 0;

    function type(){
        if(charIndex < roles[roleIndex].length){
            typing.textContent += roles[roleIndex].charAt(charIndex);
            charIndex++;
            setTimeout(type, 80);
        } else {
            setTimeout(erase, 1500);
        }
    }

    function erase(){
        if(charIndex > 0){
            typing.textContent = roles[roleIndex].substring(0, charIndex - 1);
            charIndex--;
            setTimeout(erase, 40);
        } else {
            roleIndex = (roleIndex + 1) % roles.length;
            setTimeout(type, 300);
        }
    }

    type();

}

/* ---------- CURSOR GLOW + SPOTLIGHT (rAF throttled) ---------- */

function initPointerEffects(){

    const cursor = document.querySelector(".cursor-glow");
    const spotlight = document.querySelector(".spotlight");

    if(!cursor && !spotlight) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let scheduled = false;

    function applyPosition(){
        if(cursor){
            cursor.style.left = targetX + "px";
            cursor.style.top = targetY + "px";
        }
        if(spotlight){
            spotlight.style.left = targetX + "px";
            spotlight.style.top = targetY + "px";
        }
        scheduled = false;
    }

    document.addEventListener("mousemove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;

        if(!scheduled){
            scheduled = true;
            requestAnimationFrame(applyPosition);
        }
    });

}

/* ---------- ANIMATED COUNTERS ---------- */

function initCounters(){

    const counters = document.querySelectorAll(".counter");
    if(!counters.length) return;

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.4 });

    counters.forEach(counter => counterObserver.observe(counter));

    function animateCounter(counter){
        const target = +counter.getAttribute("data-target");
        const duration = 1200;
        const startTime = performance.now();

        function step(now){
            const progress = Math.min((now - startTime) / duration, 1);
            counter.textContent = Math.ceil(progress * target);

            if(progress < 1){
                requestAnimationFrame(step);
            } else {
                counter.textContent = target;
            }
        }

        requestAnimationFrame(step);
    }

}

/* ---------- SKILL BARS ---------- */

function initSkillBars(){

    const skillBars = document.querySelectorAll(".skill-fill");
    if(!skillBars.length) return;

    const skillObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                entry.target.style.width = entry.target.dataset.width;
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.3 });

    skillBars.forEach(bar => skillObserver.observe(bar));

}

/* ---------- SCROLL REVEAL (sections, timeline cards, certs) ---------- */

function initRevealOnScroll(){

    const liftTargets = document.querySelectorAll(".reveal");
    const fadeTargets = document.querySelectorAll(".timeline-card, .cert-category");

    fadeTargets.forEach(target => target.classList.add("fade-in"));

    const allTargets = [...liftTargets, ...fadeTargets];
    if(!allTargets.length) return;

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, i) => {
            if(entry.isIntersecting){
                setTimeout(() => {
                    entry.target.classList.add("active");
                }, i * 60);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    allTargets.forEach(target => revealObserver.observe(target));

}

/* ---------- PROJECT CARD TILT ---------- */

function initProjectTilt(){

    const projectCards = document.querySelectorAll(".project-card");
    if(!projectCards.length) return;

    projectCards.forEach(card => {

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = (x / rect.width - 0.5) * 10;
            const rotateX = (y / rect.height - 0.5) * -10;

            card.style.transform =
                `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "perspective(1000px) rotateX(0deg) rotateY(0deg)";
        });

    });

}

/* ---------- CERTIFICATE CARD TILT + FLOAT ----------
   Cards float continuously via a CSS animation. While the user
   is actively hovering, the float animation is paused and an
   inline tilt transform takes over, so the two never fight over
   the same `transform` property at the same time.
------------------------------------------------------------- */

function initCertCardEffects(){

    const cards = document.querySelectorAll(".cert-category");
    if(!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {
            card.style.animationPlayState = "paused";
        });

        card.addEventListener("mousemove", (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const rotateY = (x / rect.width - 0.5) * 8;
            const rotateX = (y / rect.height - 0.5) * -8;

            card.style.transform =
                `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener("mouseleave", () => {
            card.style.transform = "";
            card.style.animationPlayState = "running";
        });

    });

}

/* ---------- CERTIFICATE GALLERY MODAL ---------- */

function initCertModal(){

    const cards = document.querySelectorAll(".cert-category");
    const overlay = document.getElementById("certModalOverlay");
    const closeBtn = document.getElementById("certModalClose");
    const titleEl = document.getElementById("certModalTitle");
    const countEl = document.getElementById("certModalCount");
    const gridEl = document.getElementById("certModalGrid");
    const downloadAllBtn = document.getElementById("certDownloadAll");

    if(!cards.length || !overlay || !gridEl) return;

    let activeCategory = null;
    let lastFocusedElement = null;

    function isImageFile(path){
        return /\.(jpe?g|png|webp|gif)$/i.test(path);
    }

    function buildThumb(cert, index){
        if(isImageFile(cert.file)){
            return `<div class="cert-thumb"><img src="${cert.file}" alt="${cert.title}" loading="lazy"></div>`;
        }
        return `
            <div class="cert-thumb">
                <div class="cert-thumb-icon">
                    <span class="doc-glyph">📄</span>
                    <span class="doc-num">#${index + 1}</span>
                </div>
            </div>
        `;
    }

    function renderGallery(categoryKey){

        const category = CERT_DATA[categoryKey];
        if(!category) return;

        activeCategory = categoryKey;
        titleEl.textContent = category.label;
        countEl.textContent = `${category.certs.length} Certificate${category.certs.length === 1 ? "" : "s"}`;

        if(!category.certs.length){
            gridEl.innerHTML = `<p class="cert-modal-empty">No certificates added yet for this category.</p>`;
            return;
        }

        gridEl.innerHTML = category.certs.map((cert, i) => `
            <div class="cert-item">
                ${buildThumb(cert, i)}
                <p class="cert-item-title">${cert.title}</p>
                <div class="cert-item-actions">
                    <a href="${cert.file}" target="_blank" rel="noopener" class="cert-item-btn">View</a>
                    <a href="${cert.file}" download class="cert-item-btn cert-item-btn-outline">Get</a>
                </div>
            </div>
        `).join("");

    }

    function openModal(categoryKey, triggerEl){
        lastFocusedElement = triggerEl || document.activeElement;
        renderGallery(categoryKey);
        overlay.classList.add("open");
        document.body.style.overflow = "hidden";
        closeBtn.focus();
    }

    function closeModal(){
        overlay.classList.remove("open");
        document.body.style.overflow = "";
        activeCategory = null;
        if(lastFocusedElement) lastFocusedElement.focus();
    }

    cards.forEach(card => {

        const category = card.dataset.category;

        card.addEventListener("click", () => openModal(category, card));

        card.addEventListener("keydown", (e) => {
            if(e.key === "Enter" || e.key === " "){
                e.preventDefault();
                openModal(category, card);
            }
        });

    });

    closeBtn.addEventListener("click", closeModal);

    overlay.addEventListener("click", (e) => {
        if(e.target === overlay) closeModal();
    });

    document.addEventListener("keydown", (e) => {
        if(e.key === "Escape" && overlay.classList.contains("open")){
            closeModal();
        }
    });

    downloadAllBtn.addEventListener("click", () => {
        if(!activeCategory) return;

        const certs = CERT_DATA[activeCategory].certs;

        certs.forEach((cert, i) => {
            setTimeout(() => {
                const link = document.createElement("a");
                link.href = cert.file;
                link.download = "";
                document.body.appendChild(link);
                link.click();
                link.remove();
            }, i * 450);
        });
    });

}

/* ---------- MOBILE HAMBURGER MENU ---------- */

function initHamburgerMenu(){

    const hamburger = document.getElementById("hamburger");
    const navMenu = document.getElementById("navMenu");

    if(!hamburger || !navMenu) return;

    function closeMenu(){
        hamburger.classList.remove("open");
        navMenu.classList.remove("open");
        hamburger.setAttribute("aria-expanded", "false");
    }

    hamburger.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("open");
        hamburger.classList.toggle("open", isOpen);
        hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach(link => {
        link.addEventListener("click", closeMenu);
    });

}

/* ---------- ACTIVE NAV LINK ON SCROLL ---------- */

function initActiveNavHighlight(){

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if(!sections.length || !navLinks.length) return;

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting){
                const id = entry.target.getAttribute("id");

                navLinks.forEach(link => {
                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${id}`
                    );
                });
            }
        });
    }, { rootMargin: "-45% 0px -45% 0px" });

    sections.forEach(section => navObserver.observe(section));

}

/* ---------- SCROLL PROGRESS BAR ---------- */

function initScrollProgress(){

    const bar = document.getElementById("scrollProgress");
    if(!bar) return;

    let scheduled = false;

    function update(){
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

        bar.style.width = progress + "%";
        scheduled = false;
    }

    window.addEventListener("scroll", () => {
        if(!scheduled){
            scheduled = true;
            requestAnimationFrame(update);
        }
    });

    update();

}

/* ---------- BACK TO TOP BUTTON ---------- */

function initBackToTop(){

    const button = document.getElementById("backToTop");
    if(!button) return;

    window.addEventListener("scroll", () => {
        button.classList.toggle("visible", window.scrollY > 500);
    });

    button.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

}
