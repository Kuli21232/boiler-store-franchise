/* ============================================================
   Beershop Franchise — Animation System
   Modular structure, all inside DOMContentLoaded
   Bidirectional: elements animate IN on scroll down,
   animate OUT (reverse) on scroll up
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isMobile = window.innerWidth <= 900;

  /* ── Helpers ── */
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (val, min, max) => Math.min(Math.max(val, min), max);

  /* ============================================================
     Module 1: Custom Cursor (desktop only)
     ============================================================ */
  if (!isMobile && !prefersReducedMotion) {
    const dot = document.querySelector(".cursor-dot");
    const ring = document.querySelector(".cursor-ring");
    const cursorText = document.querySelector(".cursor-text");

    if (dot && ring) {
      let mouseX = -100, mouseY = -100;
      let ringX = -100, ringY = -100;

      document.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
      });

      const updateRing = () => {
        ringX = lerp(ringX, mouseX, 0.12);
        ringY = lerp(ringY, mouseY, 0.12);
        ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
        requestAnimationFrame(updateRing);
      };
      requestAnimationFrame(updateRing);

      document.querySelectorAll(".btn, button").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          ring.classList.add("cursor-hover-btn");
          cursorText.textContent = "НАЖМИ";
        });
        el.addEventListener("mouseleave", () => {
          ring.classList.remove("cursor-hover-btn");
          cursorText.textContent = "";
        });
      });

      document.querySelectorAll(".photo-tile, .gallery-item, img").forEach((el) => {
        el.addEventListener("mouseenter", () => {
          ring.classList.add("cursor-hover-img");
          cursorText.textContent = "СМОТРЕТЬ";
        });
        el.addEventListener("mouseleave", () => {
          ring.classList.remove("cursor-hover-img");
          cursorText.textContent = "";
        });
      });

      document.addEventListener("mousedown", () => {
        dot.style.transition = "transform 0.1s ease";
        dot.style.width = "4px";
        dot.style.height = "4px";
      });
      document.addEventListener("mouseup", () => {
        dot.style.width = "8px";
        dot.style.height = "8px";
        setTimeout(() => { dot.style.transition = ""; }, 100);
      });
    }
  }

  /* ============================================================
     Module 2: Mobile Menu Toggle
     ============================================================ */
  const menuToggle = document.getElementById("menu-toggle");
  const mainNav = document.getElementById("main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
      menuToggle.textContent = isOpen ? "\u2715" : "\u2630";
    });

    mainNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "\u2630";
      });
    });
  }

  /* ============================================================
     Module 3: IntersectionObserver — Reveal System (bidirectional)
     Elements animate IN when entering viewport,
     animate OUT (reverse) when leaving viewport.
     ============================================================ */
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" }
    );
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  /* ============================================================
     Module 4: Text Reveal — Hero H1 (bidirectional)
     ============================================================ */
  const lineWraps = document.querySelectorAll(".line-wrap");

  if (lineWraps.length && "IntersectionObserver" in window) {
    const textRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const allWraps = Array.from(lineWraps);
          const idx = allWraps.indexOf(entry.target);

          if (entry.isIntersecting) {
            setTimeout(() => {
              entry.target.classList.add("is-visible");
            }, idx * 80);
          } else {
            entry.target.classList.remove("is-visible");
          }
        });
      },
      { threshold: 0.3 }
    );
    lineWraps.forEach((wrap) => textRevealObserver.observe(wrap));
  } else {
    lineWraps.forEach((wrap) => wrap.classList.add("is-visible"));
  }

  /* ============================================================
     Module 5: Hero Parallax (scroll-driven)
     ============================================================ */
  if (!prefersReducedMotion) {
    const hero = document.querySelector(".hero");
    const heroH1 = document.querySelector(".hero-copy h1");
    const floatingBadge = document.querySelector(".floating-badge");

    let ticking = false;

    const updateParallax = () => {
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const heroHeight = hero.offsetHeight;
      const progress = clamp(-rect.top / heroHeight, 0, 1);

      if (heroH1) {
        heroH1.style.transform = `scale(${1 - progress * 0.15})`;
        heroH1.style.opacity = `${1 - progress}`;
      }

      if (floatingBadge) {
        floatingBadge.style.transform = `translateY(${-rect.top * 0.15}px)`;
      }

      ticking = false;
    };

    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
  }

  /* ============================================================
     Module 6: Ticker Enhancements
     ============================================================ */
  const marqueeTrack = document.querySelector(".marquee-track");

  if (marqueeTrack) {
    const marqueeSection = document.querySelector(".marquee-section");
    if (marqueeSection) {
      marqueeSection.addEventListener("mouseenter", () => {
        marqueeTrack.style.animationDuration = "40s";
      });
      marqueeSection.addEventListener("mouseleave", () => {
        marqueeTrack.style.animationDuration = "18s";
      });
    }
  }

  /* ============================================================
     Module 7: 3D Tilt + Shine on Cards
     ============================================================ */
  if (!isMobile && !prefersReducedMotion) {
    const tiltCards = document.querySelectorAll(
      ".advantage-card, .support-card, .format-card"
    );

    tiltCards.forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -8;
        const rotateY = ((x - centerX) / centerX) * 8;

        card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;

        const shineX = ((x / rect.width) * 100).toFixed(1);
        const shineY = ((y / rect.height) * 100).toFixed(1);
        card.style.setProperty("--shine-x", `${shineX}%`);
        card.style.setProperty("--shine-y", `${shineY}%`);
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
        card.style.transition = "transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)";
        setTimeout(() => {
          card.style.transition = "";
        }, 500);
      });
    });
  }

  /* ============================================================
     Module 8: Counter Animation — Advantage Values (bidirectional)
     Counts up when entering viewport, resets when leaving
     ============================================================ */
  const advantageValues = document.querySelectorAll(".advantage-value[data-count]");
  const easeOutExpo = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

  // Store running animation frames so we can cancel on reverse
  const counterAnimFrames = new Map();

  const animateAdvantageCount = (el) => {
    // Cancel any running animation
    if (counterAnimFrames.has(el)) {
      cancelAnimationFrame(counterAnimFrames.get(el));
      counterAnimFrames.delete(el);
    }

    const target = parseFloat(el.dataset.count || "0");
    const suffix = el.dataset.suffix || "";
    const smallEl = el.querySelector("small");
    const smallText = smallEl ? smallEl.textContent : "";
    const duration = 1800;
    const startTime = performance.now();

    if (target === 0) {
      el.textContent = "0" + suffix;
      if (smallEl) {
        smallEl.textContent = smallText;
        el.appendChild(smallEl);
      }
      return;
    }

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = clamp(elapsed / duration, 0, 1);
      const easedProgress = easeOutExpo(progress);
      const current = Math.round(target * easedProgress);

      el.textContent = current + suffix;
      if (smallEl) {
        smallEl.textContent = smallText;
        el.appendChild(smallEl);
      }

      const scalePulse = progress < 0.5
        ? lerp(0.85, 1.05, progress * 2)
        : lerp(1.05, 1, (progress - 0.5) * 2);
      el.style.transform = `scale(${scalePulse})`;

      if (progress < 1) {
        counterAnimFrames.set(el, requestAnimationFrame(step));
      } else {
        counterAnimFrames.delete(el);
        el.style.transform = "";
        el.style.textShadow = "0 0 20px rgba(228, 188, 32, 0.6)";
        setTimeout(() => { el.style.textShadow = ""; }, 600);
      }
    };

    counterAnimFrames.set(el, requestAnimationFrame(step));
  };

  const resetAdvantageCount = (el) => {
    // Cancel any running animation
    if (counterAnimFrames.has(el)) {
      cancelAnimationFrame(counterAnimFrames.get(el));
      counterAnimFrames.delete(el);
    }

    const suffix = el.dataset.suffix || "";
    const smallEl = el.querySelector("small");
    const smallText = smallEl ? smallEl.textContent : "";

    el.style.transform = "";
    el.style.textShadow = "";
    el.textContent = "0" + suffix;
    if (smallEl) {
      smallEl.textContent = smallText;
      el.appendChild(smallEl);
    }
  };

  if (advantageValues.length && "IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateAdvantageCount(entry.target);
          } else {
            resetAdvantageCount(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    advantageValues.forEach((el) => countObserver.observe(el));
  }

  /* ============================================================
     Module 8b: Count-Up for Stats Section (bidirectional)
     ============================================================ */
  const countItems = document.querySelectorAll(".count-up");
  const statsAnimFrames = new Map();

  const formatCount = (value, decimals) => {
    if (decimals === 0) return Math.round(value).toString();
    return value.toFixed(decimals);
  };

  const animateCount = (el) => {
    if (statsAnimFrames.has(el)) {
      cancelAnimationFrame(statsAnimFrames.get(el));
      statsAnimFrames.delete(el);
    }

    const target = parseFloat(el.dataset.count || "0");
    const decimals = Number.isInteger(target) ? 0 : 1;
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const startTime = performance.now();
    const duration = 1200;

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = target * easeOutExpo(progress);
      el.textContent = `${prefix}${formatCount(value, decimals)}${suffix}`;
      if (progress < 1) {
        statsAnimFrames.set(el, requestAnimationFrame(step));
      } else {
        statsAnimFrames.delete(el);
      }
    };

    statsAnimFrames.set(el, requestAnimationFrame(step));
  };

  const resetCount = (el) => {
    if (statsAnimFrames.has(el)) {
      cancelAnimationFrame(statsAnimFrames.get(el));
      statsAnimFrames.delete(el);
    }
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    el.textContent = `${prefix}0${suffix}`;
  };

  if (countItems.length && "IntersectionObserver" in window) {
    const statsObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
          } else {
            resetCount(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );
    countItems.forEach((item) => statsObserver.observe(item));
  } else {
    countItems.forEach((item) => {
      const target = parseFloat(item.dataset.count || "0");
      const prefix = item.dataset.prefix || "";
      const suffix = item.dataset.suffix || "";
      const decimals = Number.isInteger(target) ? 0 : 1;
      item.textContent = `${prefix}${formatCount(target, decimals)}${suffix}`;
    });
  }

  /* ============================================================
     Module 9: Canvas Particles (Hero)
     ============================================================ */
  if (!prefersReducedMotion && !isMobile) {
    const canvas = document.querySelector(".hero-particles");
    const hero = document.querySelector(".hero");

    if (canvas && hero) {
      const ctx = canvas.getContext("2d");
      let particlesAnimId = null;
      let particles = [];
      const PARTICLE_COUNT = 50;

      const resizeCanvas = () => {
        canvas.width = hero.offsetWidth;
        canvas.height = hero.offsetHeight;
      };
      resizeCanvas();
      window.addEventListener("resize", resizeCanvas);

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          radius: 2 + Math.random() * 6,
          opacity: 0.03 + Math.random() * 0.05,
          speedY: -(0.2 + Math.random() * 0.5),
          wobbleSpeed: 0.01 + Math.random() * 0.02,
          wobbleAmp: 20 + Math.random() * 30,
          phase: Math.random() * Math.PI * 2,
        });
      }

      const drawParticles = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((p) => {
          p.y += p.speedY;
          p.phase += p.wobbleSpeed;
          const wobbleX = Math.sin(p.phase) * p.wobbleAmp;

          if (p.y + p.radius < 0) {
            p.y = canvas.height + p.radius;
            p.x = Math.random() * canvas.width;
          }

          ctx.beginPath();
          ctx.arc(p.x + wobbleX, p.y, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(228, 188, 32, ${p.opacity})`;
          ctx.fill();
        });

        particlesAnimId = requestAnimationFrame(drawParticles);
      };

      const heroParticlesObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              if (!particlesAnimId) particlesAnimId = requestAnimationFrame(drawParticles);
            } else {
              if (particlesAnimId) {
                cancelAnimationFrame(particlesAnimId);
                particlesAnimId = null;
              }
            }
          });
        },
        { threshold: 0 }
      );
      heroParticlesObserver.observe(hero);
    }
  }

  /* ============================================================
     Module 10: Magnetic Buttons + Ripple
     ============================================================ */
  const allButtons = document.querySelectorAll(".btn");

  allButtons.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const ripple = document.createElement("span");
      ripple.classList.add("ripple");
      const size = Math.max(rect.width, rect.height) * 2;
      ripple.style.width = ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
      btn.appendChild(ripple);
      ripple.addEventListener("animationend", () => ripple.remove());
    });
  });

  if (!isMobile && !prefersReducedMotion) {
    allButtons.forEach((btn) => {
      btn.addEventListener("mousemove", (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
      });

      btn.addEventListener("mouseleave", () => {
        btn.style.transition = "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)";
        btn.style.transform = "";
        setTimeout(() => {
          btn.style.transition = "";
        }, 400);
      });
    });
  }

  /* ============================================================
     Module 11: Nav Shrink + Active Section
     ============================================================ */
  const topbar = document.querySelector(".topbar");

  if (topbar) {
    const updateNavShrink = () => {
      if (window.scrollY > 80) {
        topbar.classList.add("scrolled");
      } else {
        topbar.classList.remove("scrolled");
      }
    };

    window.addEventListener("scroll", updateNavShrink, { passive: true });
    updateNavShrink();

    const navLinks = document.querySelectorAll(".nav a[href^='#']");
    const sections = [];

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      if (href && href.startsWith("#")) {
        const section = document.querySelector(href);
        if (section) sections.push({ el: section, link });
      }
    });

    if (sections.length && "IntersectionObserver" in window) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const match = sections.find((s) => s.el === entry.target);
            if (match) {
              if (entry.isIntersecting) {
                navLinks.forEach((l) => l.classList.remove("active"));
                match.link.classList.add("active");
              }
            }
          });
        },
        { threshold: 0.3, rootMargin: "-20% 0px -50% 0px" }
      );
      sections.forEach((s) => sectionObserver.observe(s.el));
    }
  }

});
