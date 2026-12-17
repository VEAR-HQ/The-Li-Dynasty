/*
 * Editorial motion system.
 * - Masked word-by-word heading reveals
 * - Image "unveil" (clip + settle) as media enters the viewport
 * - Scrubbed hero exit and gentle image parallax (GSAP ScrollTrigger, driven by Lenis)
 * - Smooth anchor navigation and a hairline scroll-progress indicator
 * Everything is skipped under prefers-reduced-motion.
 */
(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const EASE_OUT = (t) => 1 - Math.pow(1 - t, 4);

  // Headings owned by other animation systems are left alone.
  const HEADING_SELECTOR = '#app main h2, #app .hero h1';
  const HEADING_EXCLUDE = '#offeringStage, .highlight-sticky, .modal, .footer';
  const MEDIA_SELECTOR = '.about-photo, .portfolio-item, .design-look, .review-form, .calendar-panel';

  // Wrap each word in a mask so it can rise into view, preserving <em>, <br> and spans.
  function splitWords(root) {
    if (root.dataset.split) return;
    root.dataset.split = 'true';
    let index = 0;
    const walk = (node) => {
      [...node.childNodes].forEach((child) => {
        if (child.nodeType === Node.TEXT_NODE) {
          const parts = child.textContent.split(/(\s+)/);
          if (!child.textContent.trim()) return;
          const fragment = document.createDocumentFragment();
          parts.forEach((part) => {
            if (!part) return;
            if (/^\s+$/.test(part)) { fragment.append(document.createTextNode(' ')); return; }
            const mask = document.createElement('span');
            mask.className = 'sw';
            const inner = document.createElement('span');
            inner.className = 'sw-i';
            inner.style.setProperty('--i', index++);
            inner.textContent = part;
            mask.append(inner);
            fragment.append(mask);
          });
          child.replaceWith(fragment);
        } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== 'BR') {
          walk(child);
        }
      });
    };
    walk(root);
    root.classList.add('split-ready');
    root.setAttribute('aria-label', root.textContent.replace(/\s+/g, ' ').trim());
  }

  const revealObserver = 'IntersectionObserver' in window
    ? new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' })
    : null;

  function observeHeadings(scope = document) {
    scope.querySelectorAll(HEADING_SELECTOR).forEach((heading) => {
      if (heading.closest(HEADING_EXCLUDE)) return;
      splitWords(heading);
      revealObserver?.observe(heading);
    });
  }

  function observeMedia(scope = document) {
    scope.querySelectorAll(MEDIA_SELECTOR).forEach((el) => {
      if (el.dataset.unveil) return;
      el.dataset.unveil = 'true';
      el.classList.add('unveil');
      revealObserver?.observe(el);
    });
  }

  // Scrubbed effects, tied to the scroll position rather than to time.
  function initScrubbedEffects() {
    if (!window.gsap || !window.ScrollTrigger) return;
    const hero = document.querySelector('.hero');
    if (hero) {
      gsap.to('.hero-media', {
        yPercent: 18,
        scale: 1.08,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true }
      });
      gsap.to('.hero-copy', {
        yPercent: -22,
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: '75% top', scrub: true }
      });
      gsap.to('.hero-bottom, .hero-booking', {
        opacity: 0,
        ease: 'none',
        scrollTrigger: { trigger: hero, start: 'top top', end: '30% top', scrub: true }
      });
    }

    const aboutImage = document.querySelector('.about-photo img');
    if (aboutImage) {
      gsap.fromTo(aboutImage, { yPercent: -6 }, {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: { trigger: '.about-photo', start: 'top bottom', end: 'bottom top', scrub: true }
      });
    }

    // Large section headings drift slightly slower than the page for depth.
    document.querySelectorAll('.portfolio > .container > h2, .schedule > .container > h2, .reviews-heading h2').forEach((heading) => {
      gsap.fromTo(heading, { yPercent: 12 }, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: { trigger: heading, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
  }

  // Anchor links glide with Lenis and land below the fixed header.
  function initAnchors() {
    document.addEventListener('click', (event) => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const id = link.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      event.preventDefault();
      const lenis = window.__liDynastyLenis;
      if (lenis) {
        lenis.scrollTo(target, { offset: id === '#home' ? 0 : -8, duration: 1.6, easing: EASE_OUT });
      } else {
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' });
      }
      history.replaceState(null, '', id);
    });
  }

  function initProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.append(bar);
    let ticking = false;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;
      ticking = false;
    };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  function init() {
    initAnchors();
    if (reduceMotion || !revealObserver) {
      document.documentElement.classList.add('motion-off');
      return;
    }
    document.documentElement.classList.add('motion-on');
    observeHeadings();
    observeMedia();
    initScrubbedEffects();
    initProgress();

    // Portfolio tabs re-render their grid; pick up the new items.
    const grid = document.getElementById('portfolioGrid');
    if (grid) {
      new MutationObserver(() => observeMedia(grid)).observe(grid, { childList: true });
    }
    // Layout settles after fonts and media load; keep scroll positions accurate.
    document.fonts?.ready.then(() => window.ScrollTrigger?.refresh());
    window.addEventListener('load', () => window.ScrollTrigger?.refresh());
  }

  window.LiDynasty.modules.motion = { init };
})();
