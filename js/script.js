/* =============================================
   Joseph Vijay - Portfolio JavaScript
   ============================================= */

(function () {
  "use strict";

  // ---- Loader ----
  const loader = document.getElementById("loader");
  window.addEventListener("load", () => {
    setTimeout(() => {
      loader.classList.add("loaded");
      document.body.classList.add("loaded");
      initAnimations();
    }, 800);
  });

  // ---- Theme Toggle ----
  const themeToggle = document.getElementById("themeToggle");
  const html = document.documentElement;

  const savedTheme = localStorage.getItem("theme") || "dark";
  html.setAttribute("data-theme", savedTheme);

  themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
  });

  // ---- Mobile Navigation ----
  const navMenuBtn = document.getElementById("navMenuBtn");
  const navLinks = document.getElementById("navLinks");
  const navbar = document.getElementById("navbar");

  navMenuBtn.addEventListener("click", () => {
    navMenuBtn.classList.toggle("active");
    navLinks.classList.toggle("active");
  });

  navLinks.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      navMenuBtn.classList.remove("active");
      navLinks.classList.remove("active");
    });
  });

  // ---- Navbar scroll effect ----
  let lastScroll = 0;
  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;
    navbar.classList.toggle("scrolled", scrollY > 50);
    navbar.classList.toggle("hidden", scrollY > lastScroll && scrollY > 300);
    lastScroll = scrollY;
  });

  // ---- Active nav link ----
  const sections = document.querySelectorAll("section[id]");
  const navLinkEls = document.querySelectorAll(".nav-link");

  function updateActiveLink() {
    const scrollY = window.scrollY + 200;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");
      if (scrollY >= top && scrollY < top + height) {
        navLinkEls.forEach((l) => l.classList.remove("active"));
        const active = document.querySelector(`.nav-link[href="#${id}"]`);
        if (active) active.classList.add("active");
      }
    });
  }
  window.addEventListener("scroll", updateActiveLink);

  // ---- Cursor glow (desktop only) ----
  const cursorGlow = document.getElementById("cursorGlow");
  if (window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (e) => {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
      cursorGlow.style.opacity = "1";
    });
  }

  // ---- Typed text effect ----
  const typedEl = document.getElementById("typedText");
  const phrases = [
    "Senior Android Developer",
    "Flutter Developer",
    "Jetpack Compose Expert",
    "Mobile Architect",
    "Clean Code Advocate",
  ];
  let phraseIdx = 0;
  let charIdx = 0;
  let deleting = false;

  function typeEffect() {
    const current = phrases[phraseIdx];
    if (deleting) {
      typedEl.textContent = current.substring(0, charIdx--);
      if (charIdx < 0) {
        deleting = false;
        phraseIdx = (phraseIdx + 1) % phrases.length;
        setTimeout(typeEffect, 400);
        return;
      }
      setTimeout(typeEffect, 40);
    } else {
      typedEl.textContent = current.substring(0, charIdx++);
      if (charIdx > current.length) {
        deleting = true;
        setTimeout(typeEffect, 1800);
        return;
      }
      setTimeout(typeEffect, 80);
    }
  }
  typeEffect();

  // ---- Counter animation ----
  function animateCounters() {
    document.querySelectorAll("[data-count]").forEach((el) => {
      const target = +el.dataset.count;
      const duration = 1500;
      const start = performance.now();

      function update(now) {
        const progress = Math.min((now - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.floor(target * ease);
        if (progress < 1) requestAnimationFrame(update);
      }
      requestAnimationFrame(update);
    });
  }

  // ---- Scroll animations (IntersectionObserver) ----
  function initAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");

            // Trigger counter animation on hero
            if (entry.target.closest(".hero")) {
              animateCounters();
            }

            // Animate skill bars
            entry.target
              .querySelectorAll(".skill-bar-fill")
              .forEach((bar, i) => {
                setTimeout(() => {
                  bar.style.width = bar.dataset.width + "%";
                }, i * 100);
              });
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    document
      .querySelectorAll(
        ".animate-in, .glass-card, .skill-category, .project-card, .timeline-item, .repo-card, .contact-card, .contact-form, .github-profile, .section-header, .phone-frame"
      )
      .forEach((el) => observer.observe(el));
  }

  // ---- Hero particles ----
  const particleContainer = document.getElementById("heroParticles");
  function createParticles() {
    for (let i = 0; i < 30; i++) {
      const p = document.createElement("div");
      p.className = "particle";
      p.style.left = Math.random() * 100 + "%";
      p.style.top = Math.random() * 100 + "%";
      p.style.width = p.style.height = Math.random() * 4 + 2 + "px";
      p.style.animationDuration = Math.random() * 8 + 4 + "s";
      p.style.animationDelay = Math.random() * 4 + "s";
      particleContainer.appendChild(p);
    }
  }
  createParticles();

  // ---- Showcase carousel ----
  const track = document.getElementById("showcaseTrack");
  const phones = track.querySelectorAll(".phone-frame");
  const dotsContainer = document.getElementById("showcaseDots");
  const prevBtn = document.getElementById("showcasePrev");
  const nextBtn = document.getElementById("showcaseNext");
  let currentSlide = 0;

  // Create dots
  phones.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Slide ${i + 1}`);
    dot.addEventListener("click", () => goToSlide(i));
    dotsContainer.appendChild(dot);
  });

  function goToSlide(idx) {
    currentSlide = idx;
    updateCarousel();
  }

  function updateCarousel() {
    const phoneWidth = phones[0].offsetWidth;
    const gap = 32;
    const containerWidth = track.parentElement.offsetWidth;
    const offset =
      containerWidth / 2 - phoneWidth / 2 - currentSlide * (phoneWidth + gap);
    track.style.transform = `translateX(${offset}px)`;

    phones.forEach((p, i) => {
      p.classList.toggle("active", i === currentSlide);
    });

    dotsContainer.querySelectorAll(".dot").forEach((d, i) => {
      d.classList.toggle("active", i === currentSlide);
    });
  }

  prevBtn.addEventListener("click", () => {
    currentSlide = (currentSlide - 1 + phones.length) % phones.length;
    updateCarousel();
  });

  nextBtn.addEventListener("click", () => {
    currentSlide = (currentSlide + 1) % phones.length;
    updateCarousel();
  });

  // Init carousel position
  window.addEventListener("load", () => {
    setTimeout(updateCarousel, 100);
  });
  window.addEventListener("resize", updateCarousel);

  // Auto-advance carousel
  setInterval(() => {
    currentSlide = (currentSlide + 1) % phones.length;
    updateCarousel();
  }, 5000);

  // ---- Touch/swipe for carousel ----
  let touchStartX = 0;
  track.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  });
  track.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) {
      if (diff > 0)
        currentSlide = (currentSlide + 1) % phones.length;
      else
        currentSlide = (currentSlide - 1 + phones.length) % phones.length;
      updateCarousel();
    }
  });

  // ---- Contact form ----
  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const btn = contactForm.querySelector("button[type='submit']");
    const originalText = btn.innerHTML;
    btn.innerHTML =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18"><polyline points="20 6 9 17 4 12"></polyline></svg> Message Sent!';
    btn.disabled = true;
    btn.classList.add("btn-success");

    setTimeout(() => {
      btn.innerHTML = originalText;
      btn.disabled = false;
      btn.classList.remove("btn-success");
      contactForm.reset();
    }, 3000);
  });

  // ---- Smooth scroll for anchors ----
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(anchor.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();
