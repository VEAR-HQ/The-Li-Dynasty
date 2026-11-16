/* Application loading, global reveal, and scroll effects. */
(() => {
  const { $, $$ } = window.LiDynasty;

  // Loading and clock
  function initLoader() {
    const bar = $('#loadbar');
    const num = $('#loadnum');
    const loader = $('#loader');
    if (!bar || !num || !loader) return;

    let progress = 0;
    document.body.classList.add('lock');
    const load = setInterval(() => {
      progress = Math.min(progress + Math.ceil((100 - progress) * 0.18), 100);
      bar.style.width = progress + '%';
      num.textContent = String(progress).padStart(3, '0');
      if (progress === 100) {
        clearInterval(load);
        setTimeout(() => {
          loader.classList.add('done');
          document.body.classList.remove('lock');
          setTimeout(() => loader.remove(), 850);
        }, 160);
      }
    }, 22);
  }
  function initClock() {
    const clock = $('#clock');
    if (!clock) return;
    const updateClock = () => {
      const time = new Intl.DateTimeFormat('en-ZA', {
        timeZone: 'Africa/Johannesburg',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(new Date());
      clock.textContent = 'CAPE TOWN · ' + time;
    };
    updateClock();
    setInterval(updateClock, 1000);
  }
  function initRevealAnimations() {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
          entry.target.querySelectorAll('[data-count]').forEach((el) => {
            const target = +el.dataset.count;
            const start = performance.now();
            function tick(now) {
              const p = Math.min((now - start) / 1400, 1);
              el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))) + '+';
              if (p < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
          });
        }
      });
    }, { threshold: 0.14 });

    $$('.reveal').forEach((el) => io.observe(el));
  }
  function initSmoothScroll() {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
    if (window.__liDynastyLenisInitialized) return;
    if (!window.gsap || !window.ScrollTrigger || !window.Lenis) {
      console.error('Smooth scrolling requires GSAP, ScrollTrigger and Lenis to load.');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    window.__liDynastyLenisInitialized = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const lenis = new window.Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__liDynastyLenis = lenis;
  }
  function initScrollEffects() {
    const scrollTargets = document.querySelectorAll('.hero-video, .hero-copy, .about-photo, .service-card, .portfolio-item, .calendar-panel, .event');

    scrollTargets.forEach((element, index) => {
      element.classList.add('scroll-lift');
      const speed = 0.14 + (index % 5) * 0.05;
      element.dataset.speed = String(speed);
    });

    let ticking = false;
    const updateScrollEffects = () => {
      const viewportHeight = window.innerHeight;

      scrollTargets.forEach((element) => {
        const rect = element.getBoundingClientRect();
        const distance = rect.top - viewportHeight * 0.25;
        const speed = Number(element.dataset.speed || 0.2);
        const offset = distance * speed * -0.14;
        const scale = element.matches('.hero-video') ? 1.08 + (Math.max(0, 1 - Math.abs(rect.top) / viewportHeight) * 0.06) : 1;
        const preservesMediaClarity = element.matches('.hero-video, .about-photo, .service-card, .portfolio-item');
        const opacity = preservesMediaClarity
          ? 1
          : Math.min(1, Math.max(0.92, 1 - Math.abs(rect.top) / (viewportHeight * 1.4)));

        if (element.matches('.hero-video')) {
          element.style.transform = `translate3d(0, ${offset}px, 0) scale(${scale})`;
        } else if (element.matches('.hero-copy')) {
          element.style.transform = `translate3d(0, ${offset * 0.7}px, 0)`;
        } else {
          element.style.transform = `translate3d(0, ${offset}px, 0)`;
        }

        element.style.opacity = opacity.toFixed(3);
      });

      ticking = false;
    };

    const requestTick = () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollEffects);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestTick, { passive: true });
    window.addEventListener('resize', requestTick);
    requestTick();
  }

  window.LiDynasty.modules.app = {
    init() {
      initLoader();
      initClock();
      initSmoothScroll();
      initRevealAnimations();
    },
    initScrollEffects
  };
})();
