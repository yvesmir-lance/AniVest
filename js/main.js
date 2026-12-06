(() => {
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const header = document.querySelector("[data-header]");
  const progressBar = document.querySelector("[data-scroll-progress]");
  const heroBackdrop = document.querySelector(".hero-backdrop");
  const toggle = document.querySelector("[data-nav-toggle]");
  const nav = document.querySelector("[data-nav]");

  // Header scroll state + top progress bar + subtle hero parallax
  let scrollTicking = false;
  const updateScrollUI = () => {
    scrollTicking = false;
    const y = window.scrollY || window.pageYOffset;

    if (header) {
      header.classList.toggle("is-scrolled", y > 8);
    }

    if (progressBar) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0;
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    if (heroBackdrop && !prefersReducedMotion && y < 900) {
      heroBackdrop.style.transform = `translate3d(0, ${(y * 0.14).toFixed(1)}px, 0)`;
    }
  };

  updateScrollUI();
  window.addEventListener(
    "scroll",
    () => {
      if (!scrollTicking) {
        scrollTicking = true;
        window.requestAnimationFrame(updateScrollUI);
      }
    },
    { passive: true }
  );

  // Mobile navigation
  if (toggle && nav) {
    const closeNav = () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Open menu");
    };

    const openNav = () => {
      nav.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      toggle.setAttribute("aria-label", "Close menu");
    };

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeNav();
      } else {
        openNav();
      }
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        closeNav();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        closeNav();
        toggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        toggle.getAttribute("aria-expanded") === "true" &&
        !nav.contains(event.target) &&
        !toggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        closeNav();
      }
    });
  }

  // Active nav link highlight on scroll
  const navLinks = Array.from(document.querySelectorAll("[data-nav-link]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.navLink))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.dataset.navLink === id);
            });
          }
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Scroll-triggered reveal animations
  const revealTargets = document.querySelectorAll("[data-reveal]");
  if (revealTargets.length) {
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealTargets.forEach((el) => el.classList.add("is-visible"));
    } else {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.12 }
      );

      revealTargets.forEach((el) => revealObserver.observe(el));
    }
  }

  // Animated numeric counters
  const countElements = document.querySelectorAll("[data-count]");
  const animateCount = (el) => {
    const target = parseFloat(el.dataset.count);
    if (Number.isNaN(target)) return;

    const decimals = parseInt(el.dataset.decimals || "0", 10);
    const prefix = el.dataset.prefix || "";
    const suffix = el.dataset.suffix || "";
    const duration = 1050;
    const start = performance.now();

    const frame = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = (target * eased).toFixed(decimals);
      el.textContent = `${prefix}${value}${suffix}`;
      if (progress < 1) {
        window.requestAnimationFrame(frame);
      } else {
        el.textContent = `${prefix}${target.toFixed(decimals)}${suffix}`;
      }
    };

    window.requestAnimationFrame(frame);
  };

  if (countElements.length && !prefersReducedMotion && "IntersectionObserver" in window) {
    const countObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );

    countElements.forEach((el) => countObserver.observe(el));
  }

  // Pointer spotlight on dark solution cards
  if (hasFinePointer && !prefersReducedMotion) {
    document.querySelectorAll("[data-spotlight]").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        card.style.setProperty("--spot-x", `${x}px`);
        card.style.setProperty("--spot-y", `${y}px`);
      });
    });
  }

  // Interactive 3-step workflow preview
  const stepTabs = Array.from(document.querySelectorAll("[data-step-tab]"));
  const stepPanels = Array.from(document.querySelectorAll("[data-step-panel]"));
  const stageBadge = document.querySelector("[data-stage-badge]");
  const howSection = document.getElementById("how");

  if (stepTabs.length && stepPanels.length) {
    let activeStep = 1;
    let userInteracted = false;
    let autoTimer = null;

    const activateStep = (stepNumber) => {
      activeStep = stepNumber;

      stepTabs.forEach((tab) => {
        const isCurrent = Number(tab.dataset.stepTab) === stepNumber;
        tab.classList.toggle("is-active", isCurrent);
        tab.setAttribute("aria-selected", String(isCurrent));
      });

      stepPanels.forEach((panel) => {
        const isCurrent = Number(panel.dataset.stepPanel) === stepNumber;
        panel.classList.toggle("is-active", isCurrent);
        panel.hidden = !isCurrent;
      });

      if (stageBadge) {
        stageBadge.textContent = `Step ${stepNumber} of ${stepTabs.length}`;
      }
    };

    const stopAutoCycle = () => {
      userInteracted = true;
      if (autoTimer) {
        window.clearInterval(autoTimer);
        autoTimer = null;
      }
    };

    stepTabs.forEach((tab, index) => {
      tab.addEventListener("click", () => {
        stopAutoCycle();
        activateStep(Number(tab.dataset.stepTab));
      });

      tab.addEventListener("keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowRight") {
          event.preventDefault();
          stopAutoCycle();
          const next = stepTabs[(index + 1) % stepTabs.length];
          next.focus();
          activateStep(Number(next.dataset.stepTab));
        } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
          event.preventDefault();
          stopAutoCycle();
          const prev = stepTabs[(index - 1 + stepTabs.length) % stepTabs.length];
          prev.focus();
          activateStep(Number(prev.dataset.stepTab));
        }
      });
    });

    if (!prefersReducedMotion && howSection && "IntersectionObserver" in window) {
      const howObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !userInteracted && !autoTimer) {
              autoTimer = window.setInterval(() => {
                const nextStep = (activeStep % stepTabs.length) + 1;
                activateStep(nextStep);
              }, 5200);
            } else if (!entry.isIntersecting && autoTimer) {
              window.clearInterval(autoTimer);
              autoTimer = null;
            }
          });
        },
        { threshold: 0.3 }
      );

      howObserver.observe(howSection);
    }
  }

  // Dynamic footer year
  document.querySelectorAll("[data-year]").forEach((element) => {
    element.textContent = String(new Date().getFullYear());
  });
})();
