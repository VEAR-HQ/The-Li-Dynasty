/* Scroll-driven highlight card stack. */
(() => {
  const { $, $$ } = window.LiDynasty;

  // Highlight card progression
  function initHighlightStack() {
    const track = $('#highlightTrack');
    const stack = $('#highlightStack');
    const details = $('#highlightDetails');
    const titles = $('#highlightTitles');
    if (!track || !stack || !details || !titles) return;

    const cards = [...stack.querySelectorAll('.highlight-card')];
    const panels = [...details.querySelectorAll('.highlight-detail')];
    const titlePanels = [...titles.querySelectorAll('.highlight-title')];
    const stage = track.querySelector('.highlight-sticky');
    if (!cards.length || cards.length !== panels.length || cards.length !== titlePanels.length || !stage) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      cards.forEach((card) => card.setAttribute('aria-hidden', 'false'));
      panels.forEach((panel) => panel.setAttribute('aria-hidden', 'false'));
      titlePanels.forEach((panel) => panel.setAttribute('aria-hidden', 'false'));
      track.classList.add('reduced-motion');
      return;
    }

    let activeIndex = -1;
    let ticking = false;
    let isAnimating = false;
    let lastDirection = 0;
    let animationTimer;
    let wheelGestureHandled = false;
    let wheelGestureContinuous = false;
    let wheelGestureTimer;
    let touchStartY = null;
    const wheelGestureStartDelay = 140;
    const wheelGestureContinuousDelay = 220;
    const stickyTop = () => Number.parseFloat(getComputedStyle(stage).top) || 0;
    const getScrollTargets = () => {
      const start = track.getBoundingClientRect().top + window.scrollY - stickyTop();
      const step = (track.offsetHeight - stage.offsetHeight) / (cards.length - 1 || 1);
      return cards.map((_, index) => start + step * index);
    };
    const getCurrentStep = (targets) => targets.reduce((closest, target, index) =>
      Math.abs(target - window.scrollY) < Math.abs(targets[closest] - window.scrollY) ? index : closest, 0);

    const canAdvance = (direction) => {
      if (isAnimating) return true;
      const targets = getScrollTargets();
      const currentY = window.scrollY;
      const start = targets[0];
      const end = targets[targets.length - 1];
      const currentStep = getCurrentStep(targets);
      if (direction > 0 && (currentY > end + 24 || (currentStep >= cards.length - 1 && currentY >= end - 24))) return false;
      if (direction < 0 && (currentY < start - 24 || (currentStep <= 0 && currentY <= start + 24))) return false;
      return true;
    };

    const advanceHighlight = (direction) => {
      if (!canAdvance(direction)) return false;
      if (isAnimating && direction === lastDirection) return true;
      if (isAnimating) {
        clearTimeout(animationTimer);
        isAnimating = false;
      }
      const targets = getScrollTargets();
      const currentY = window.scrollY;
      const start = targets[0];
      const currentStep = getCurrentStep(targets);
      const targetIndex = currentY < start - 24
        ? 0
        : Math.max(0, Math.min(cards.length - 1, currentStep + direction));
      const targetY = targets[targetIndex];
      if (Math.abs(currentY - targetY) < 8 && targetIndex === currentStep) return false;

      isAnimating = true;
      lastDirection = direction;
      const scrollUp = direction < 0;
      if (scrollUp) {
        window.scrollTo({ top: targetY, behavior: 'smooth' });
        clearTimeout(animationTimer);
        animationTimer = setTimeout(() => {
          isAnimating = false;
        }, 850);
      } else {
        clearTimeout(animationTimer);
        document.scrollingElement.scrollTop = targetY;
        isAnimating = false;
      }
      return true;
    };

    window.addEventListener('wheel', (event) => {
      if (event.deltaY === 0) return;
      const rect = track.getBoundingClientRect();
      const top = stickyTop();
      const withinTrack = rect.bottom > top && rect.top < window.innerHeight;
      if (!withinTrack) return;
      if (wheelGestureHandled) {
        wheelGestureContinuous = true;
        event.preventDefault();
      } else if (advanceHighlight(event.deltaY > 0 ? 1 : -1)) {
        wheelGestureHandled = true;
        wheelGestureContinuous = false;
        event.preventDefault();
      } else {
        return;
      }

      clearTimeout(wheelGestureTimer);
      wheelGestureTimer = setTimeout(() => {
        wheelGestureHandled = false;
        wheelGestureContinuous = false;
      }, wheelGestureContinuous ? wheelGestureContinuousDelay : wheelGestureStartDelay);
    }, { passive: false });

    stage.addEventListener('touchstart', (event) => {
      touchStartY = event.touches[0]?.clientY ?? null;
    }, { passive: true });
    stage.addEventListener('touchmove', (event) => {
      const rect = track.getBoundingClientRect();
      const touchY = event.touches[0]?.clientY;
      const direction = typeof touchY === 'number' && touchStartY !== null
        ? Math.sign(touchStartY - touchY)
        : 0;
      if (rect.bottom > stickyTop() && rect.top < window.innerHeight &&
        (isAnimating || (direction !== 0 && canAdvance(direction)))) event.preventDefault();
    }, { passive: false });
    stage.addEventListener('touchend', (event) => {
      if (touchStartY === null) return;
      const endY = event.changedTouches[0]?.clientY;
      const delta = typeof endY === 'number' ? touchStartY - endY : 0;
      if (Math.abs(delta) > 35) advanceHighlight(delta > 0 ? 1 : -1);
      touchStartY = null;
    }, { passive: true });
    stage.addEventListener('touchcancel', () => {
      touchStartY = null;
    }, { passive: true });

    const updateHighlightStack = () => {
      const trackRect = track.getBoundingClientRect();
      const scrollDistance = Math.max(1, track.offsetHeight - stage.offsetHeight);
      const progress = Math.min(cards.length - 1, Math.max(0,
        (stickyTop() - trackRect.top) / scrollDistance * (cards.length - 1)
      ));
      const nextActiveIndex = Math.min(cards.length - 1, Math.floor(progress + 0.5));

      cards.forEach((card, index) => {
        const offset = index - progress;
        const visible = Math.abs(offset) < 0.6 || (offset > 0 && offset < 2.5);
        card.style.zIndex = String(cards.length - index);
        card.style.opacity = visible ? String(Math.min(1, Math.max(0, 1 + offset * 0.9))) : '0';
        card.style.transform = `translate3d(${offset * 30}px, ${Math.abs(offset) * 14}px, 0) rotate(${offset * 3.5}deg) scale(${1 - Math.min(Math.abs(offset), 2) * 0.055})`;
        card.setAttribute('aria-hidden', index === nextActiveIndex ? 'false' : 'true');
      });

      if (activeIndex !== nextActiveIndex) {
        panels.forEach((panel, index) => {
          const active = index === nextActiveIndex;
          panel.classList.toggle('active', active);
          panel.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        titlePanels.forEach((panel, index) => {
          const active = index === nextActiveIndex;
          panel.classList.toggle('active', active);
          panel.setAttribute('aria-hidden', active ? 'false' : 'true');
        });
        activeIndex = nextActiveIndex;
      }

      ticking = false;
    };

    const requestUpdate = () => {
      if (!ticking) {
        requestAnimationFrame(updateHighlightStack);
        ticking = true;
      }
    };

    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    requestUpdate();
  }

  window.LiDynasty.modules.highlights = { init: initHighlightStack };
})();
