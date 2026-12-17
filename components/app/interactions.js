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

    // Weighted, glassy scroll: a low lerp gives the long, settled glide used on editorial sites.
    const lenis = new window.Lenis({ autoRaf: false, smoothWheel: true, syncTouch: false, lerp: 0.085, wheelMultiplier: 0.9 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
    window.__liDynastyLenis = lenis;
  }
  // Scroll-linked effects now live in components/app/motion.js (GSAP ScrollTrigger + Lenis).
  function initScrollEffects() {
    window.LiDynasty.modules.motion?.init();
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
