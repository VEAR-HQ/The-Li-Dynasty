/* Pinned offering sequence and product reveal. */
(() => {
  const { $, $$ } = window.LiDynasty;

  // Pinned offering sequence
  function initOfferingJourney() {
    const track = $('#offeringTrack');
    const stage = $('#offeringStage');
    const copyStack = $('#offeringCopyStack');
    const introCopy = $('#offeringIntroCopy');
    const fan = $('#offeringFan');
    const panel = $('#offeringExpandPanel');
    const serviceCopies = [...document.querySelectorAll('.offering-service-copy')];
    const modellingTitle = serviceCopies[1]?.querySelector('.offering-title');
    const productGallery = panel?.querySelector('.offering-product-gallery');
    const productDetails = panel ? [...panel.querySelectorAll('.offering-detail-bubble')] : [];
    if (!track || !stage || !copyStack || !introCopy || !fan || !panel || !modellingTitle || !productGallery || serviceCopies.length !== 3) return;
    if (!window.gsap || !window.ScrollTrigger) {
      console.error('Offering animation requires GSAP and ScrollTrigger to load.');
      return;
    }

    gsap.registerPlugin(ScrollTrigger);
    const allCards = [...fan.querySelectorAll('.offering-card')];
    const framePositions = [
      [10, 12, -8], [26, 10, 5], [74, 10, -5], [90, 12, 8],
      [6, 38, -6], [12, 62, 7], [5, 85, -9],
      [94, 38, 6], [88, 62, -7], [95, 85, 9],
      [24, 88, -6], [38, 90, 4], [62, 90, -4], [76, 88, 6]
    ];
    const navHeight = () => 0;
    const matchMedia = gsap.matchMedia();

    const context = gsap.context(() => {
      matchMedia.add({
        isMobile: '(max-width: 700px)',
        isDesktop: '(min-width: 701px)',
        reduceMotion: '(prefers-reduced-motion: reduce)'
      }, (mediaContext) => {
        const { isMobile, reduceMotion } = mediaContext.conditions;
        const cardCount = isMobile ? 12 : 21;
        const cards = allCards.slice(0, cardCount);
        const cardInners = cards.map((card) => card.querySelector('.offering-card-inner'));
        const angleStep = isMobile ? 160 / (cardCount - 1) : 8;
        const baseAngles = cards.map((card, index) => (
          isMobile ? -45 + index * angleStep : Number(card.dataset.baseAngle)
        ));
        const setOpacity = cards.map((card) => gsap.quickSetter(card, 'opacity'));
        const setScale = cardInners.map((inner) => gsap.quickSetter(inner, 'scale'));
        const copyRevealTargets = serviceCopies.map((copy) => [
          copy.querySelector('.offering-service-meta'),
          copy.querySelector('.offering-title'),
          ...copy.querySelectorAll('.offering-copy-word'),
          copy.querySelector('.offering-service-tags'),
          copy.querySelector('.offering-cta')
        ].filter(Boolean));
        const getFanMetrics = () => {
          const cardWidth = cards[0].offsetWidth;
          const cardHeight = cards[0].offsetHeight;
          const radius = (cardWidth + (isMobile ? 5 : 8)) / (2 * Math.sin(angleStep * Math.PI / 360));
          const stageTop = stage.getBoundingClientRect().top;
          const modellingCopy = serviceCopies[1];
          const buttonBottom = modellingCopy.querySelector('.offering-cta').getBoundingClientRect().bottom
            - stageTop
            - (Number(gsap.getProperty(modellingCopy, 'y')) || 0);
          const pivotY = buttonBottom + 30 + cardHeight / 2 + radius;
          return { radius, pivotY };
        };
        const getFramePosition = (index) => {
          const [xPercent, yPercent, rotation] = framePositions[index] || [
            index % 2 ? -14 : 114,
            18 + ((index - 14) % 4) * 22,
            index % 2 ? -8 : 8
          ];
          return {
            x: stage.clientWidth * (xPercent / 100 - 0.5),
            y: stage.clientHeight * (yPercent / 100 - 0.5),
            rotation,
            scale: 0.8 + (index % 5) * 0.05
          };
        };
        const getFanPosition = (index) => {
          const angle = baseAngles[index] * Math.PI / 180;
          const { radius, pivotY } = getFanMetrics();
          return {
            x: Math.sin(angle) * radius,
            y: pivotY - stage.clientHeight / 2 - Math.cos(angle) * radius,
            rotation: baseAngles[index],
            scale: 1
          };
        };
        const setFanGeometry = () => {
          const { pivotY } = getFanMetrics();
          gsap.set(fan, { transformOrigin: `50% ${pivotY}px` });
        };
        const updateCardAppearance = (time) => {
          if (time < 1.3) {
            cards.forEach((card, index) => {
              setOpacity[index](1);
              setScale[index](1);
              card.style.pointerEvents = '';
            });
            return;
          }
          if (time >= 2.8) {
            cards.forEach((card, index) => {
              setOpacity[index](0);
              card.style.pointerEvents = 'none';
            });
            return;
          }
          const containerRotation = Number(gsap.getProperty(fan, 'rotation')) || 0;
          cards.forEach((card, index) => {
            const angle = Math.abs(baseAngles[index] + containerRotation);
            const progress = gsap.utils.clamp(0, 1, (angle - 28) / 27);
            const smoothstep = progress * progress * (3 - 2 * progress);
            const opacity = angle <= 28 ? 1 : angle >= 55 ? 0 : 1 - smoothstep;
            setOpacity[index](opacity);
            setScale[index](1 - smoothstep * 0.1);
            card.style.pointerEvents = opacity < 0.05 ? 'none' : '';
          });
        };
        const updateAccessibleCopy = (time) => {
          const activeIndex = time < 0.38 ? -1
            : time < 1.52 ? 0
              : time < 2.98 ? 1
                : time < 3 ? -2
                  : 2;
          introCopy.setAttribute('aria-hidden', activeIndex === -1 ? 'false' : 'true');
          introCopy.style.pointerEvents = activeIndex === -1 ? 'auto' : 'none';
          serviceCopies.forEach((copy, index) => {
            const active = index === activeIndex;
            copy.setAttribute('aria-hidden', active ? 'false' : 'true');
            copy.style.pointerEvents = active ? 'auto' : 'none';
          });
          panel.setAttribute('aria-hidden', time < 2.8 ? 'true' : 'false');
          track.classList.toggle('offering-expanded', time >= 3);
        };

        gsap.set(track, { '--offering-nav-height': `${navHeight()}px` });
        if (cardCount < allCards.length) gsap.set(allCards.slice(cardCount), { display: 'none' });
        gsap.set(introCopy, { autoAlpha: 1, y: 0 });
        gsap.set(serviceCopies, { autoAlpha: 0, y: 0 });
        gsap.set(copyRevealTargets.flat(), { autoAlpha: 0, y: 14 });
        gsap.set(panel, {
          autoAlpha: 0,
          x: 0,
          y: 0,
          scaleX: 1,
          scaleY: 1,
          borderRadius: 24,
          transformOrigin: '0 0'
        });
        gsap.set(productGallery, { xPercent: 0, rotationY: 0, rotationX: 0 });
        gsap.set(productDetails, { autoAlpha: 0, scale: 0.6 });
        gsap.set(fan, { rotation: 0, y: 0, autoAlpha: 1 });
        cards.forEach((card, index) => {
          const stackRotation = Math.sin(index * 12.9898) * 8;
          gsap.set(card, {
            xPercent: -50,
            yPercent: -50,
            x: 0,
            y: stage.clientHeight * 0.58,
            rotation: stackRotation,
            scale: 0.85,
            zIndex: cards.length - index,
            opacity: 1
          });
          card.style.pointerEvents = '';
        });
        cardInners.forEach((inner) => gsap.set(inner, { scale: 1 }));
        setFanGeometry();
        track.classList.remove('offering-reduced', 'offering-expanded');
        updateAccessibleCopy(0);

        if (reduceMotion) {
          track.classList.add('offering-reduced', 'offering-expanded');
          gsap.set(introCopy, { autoAlpha: 0 });
          gsap.set(serviceCopies, { autoAlpha: 0, y: 0 });
          gsap.set(serviceCopies[2], { autoAlpha: 1, y: 0 });
          gsap.set(copyRevealTargets[2], { autoAlpha: 1, y: 0 });
          gsap.set(cards, { autoAlpha: 0 });
          gsap.set(panel, { x: 0, y: 0, scaleX: 1, scaleY: 1, autoAlpha: 1 });
          gsap.set(productGallery, { rotationY: 0, rotationX: 0 });
          gsap.set(productDetails, { autoAlpha: 1, scale: 1 });
          updateAccessibleCopy(4);
          return;
        }

        let timeline;
        timeline = gsap.timeline({
          onUpdate: () => {
            const time = timeline.time();
            updateCardAppearance(time);
            updateAccessibleCopy(time);
          },
          scrollTrigger: {
            trigger: stage,
            start: () => `top ${navHeight()}`,
            end: () => `+=${window.innerHeight * 6.5}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onRefresh: () => {
              gsap.set(track, { '--offering-nav-height': `${navHeight()}px` });
              setFanGeometry();
              if (timeline.time() < 0.001) {
                cards.forEach((card) => gsap.set(card, { y: stage.clientHeight * 0.58 }));
              }
              updateCardAppearance(timeline.time());
            },
            onEnter: () => cards.forEach((card) => { card.style.willChange = 'transform'; }),
            onEnterBack: () => cards.forEach((card) => { card.style.willChange = 'transform'; }),
            onLeave: () => cards.forEach((card) => { card.style.removeProperty('will-change'); }),
            onLeaveBack: () => cards.forEach((card) => { card.style.removeProperty('will-change'); })
          }
        });
        const addCopyIn = (index, position) => {
          timeline
            .set(serviceCopies[index], { y: 0, autoAlpha: 1 }, position)
            .fromTo(copyRevealTargets[index], {
              y: 14,
              autoAlpha: 0
            }, {
              y: 0,
              autoAlpha: 1,
              duration: 0.16,
              stagger: 0.008,
              ease: 'power2.out',
              immediateRender: false
            }, position);
        };

        timeline
          .to(cards, {
            x: (index) => getFramePosition(index).x,
            y: (index) => getFramePosition(index).y,
            rotation: (index) => getFramePosition(index).rotation,
            scale: (index) => getFramePosition(index).scale,
            duration: 0.3,
            stagger: 0.04,
            ease: 'power3.out'
          }, 0)
          .to(introCopy, {
            y: -30,
            autoAlpha: 0,
            duration: 0.17,
            ease: 'power2.inOut'
          }, 0.15)
          .addLabel('offering1', 0.38);
        addCopyIn(0, 'offering1');
        timeline
          .addLabel('offering2', 1.3)
          .fromTo(cards, {
            x: (index) => getFramePosition(index).x,
            y: (index) => getFramePosition(index).y,
            rotation: (index) => getFramePosition(index).rotation,
            scale: (index) => getFramePosition(index).scale
          }, {
            x: (index) => getFanPosition(index).x,
            y: (index) => getFanPosition(index).y,
            rotation: (index) => getFanPosition(index).rotation,
            scale: (index) => getFanPosition(index).scale,
            duration: 0.24,
            stagger: 0.022,
            ease: 'power2.inOut',
            immediateRender: false
          }, 1.3)
          .fromTo(serviceCopies[0], {
            y: 0,
            autoAlpha: 1
          }, {
            y: -14,
            autoAlpha: 0,
            duration: 0.2,
            ease: 'power2.inOut',
            immediateRender: false
          }, 1.38);
        addCopyIn(1, 1.6);
        timeline
          .to(serviceCopies[1], {
            y: -45,
            duration: 0.22,
            ease: 'power2.inOut'
          }, 1.68)
          .addLabel('carousel', 1.9)
          .fromTo(fan, {
            rotation: 0
          }, {
            rotation: -70,
            duration: 0.8,
            ease: 'none',
            immediateRender: false
          }, 'carousel')
          .addLabel('open', 2.8)
          .fromTo(panel, {
            x: () => modellingTitle.getBoundingClientRect().left - stage.getBoundingClientRect().left,
            y: () => modellingTitle.getBoundingClientRect().top - stage.getBoundingClientRect().top,
            scaleX: () => modellingTitle.getBoundingClientRect().width / stage.clientWidth,
            scaleY: () => modellingTitle.getBoundingClientRect().height / stage.clientHeight,
            autoAlpha: 0
          }, {
            x: 0,
            y: 0,
            scaleX: 1,
            scaleY: 1,
            autoAlpha: 1,
            duration: 0.5,
            ease: 'power2.inOut',
            immediateRender: false
          }, 2.8)
          .fromTo(serviceCopies[1], {
            y: -45,
            autoAlpha: 1
          }, {
            y: -59,
            autoAlpha: 0,
            duration: 0.16,
            ease: 'power2.in',
            immediateRender: false
          }, 2.82)
          .addLabel('offering3', 3);
        addCopyIn(2, 'offering3');
        timeline
          .fromTo(productDetails, {
            autoAlpha: 0,
            scale: 0.6
          }, {
            autoAlpha: 1,
            scale: 1,
            duration: 0.3,
            stagger: 0.08,
            ease: 'power3.out',
            immediateRender: false
          }, 3.2)
          .to(fan, {
            y: -60,
            autoAlpha: 0,
            duration: 0.4,
            ease: 'power2.inOut'
          }, 2.8)
          .to(panel, { autoAlpha: 1, duration: 0.2 }, 3.8);

        const cleanup = () => {
          allCards.forEach((card) => {
            card.style.removeProperty('will-change');
            card.style.removeProperty('pointer-events');
            card.style.removeProperty('display');
          });
          track.classList.remove('offering-expanded');
          track.classList.remove('offering-reduced');
        };
        return cleanup;
      });
    }, track);

    const refreshAfterAssets = async () => {
      const images = [...track.querySelectorAll('img')];
      await Promise.all(images.map((image) => {
        if (image.complete) {
          if (image.naturalWidth === 0) console.error(`Offering image failed to load: ${image.currentSrc || image.src}`);
          return Promise.resolve();
        }
        return new Promise((resolve) => {
          image.addEventListener('load', resolve, { once: true });
          image.addEventListener('error', () => {
            console.error(`Offering image failed to load: ${image.currentSrc || image.src}`);
            resolve();
          }, { once: true });
        });
      }));
      await (document.fonts?.ready || Promise.resolve());
      ScrollTrigger.refresh();
    };
    refreshAfterAssets();
    return () => context.revert();
  }

  window.LiDynasty.modules.offering = { init: initOfferingJourney };
})();

/* Atelier notify-me form (both copies; the Portfolio one is re-rendered, so listen on the document). */
document.addEventListener('submit', async (event) => {
  const form = event.target.closest?.('.atelier-notify-form');
  if (!form) return;
  event.preventDefault();
  const feedback = form.parentElement.querySelector('.atelier-notify-feedback');
  const button = form.querySelector('button');
  const email = String(new FormData(form).get('email') || '').trim();
  if (new FormData(form).get('_gotcha')) return;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = 'Please enter a valid email address.';
    return;
  }
  button.disabled = true;
  button.textContent = 'Sending…';
  try {
    const mode = await window.LiDynasty.sendForm('Atelier collection: notify me', { email, interest: 'Atelier collection launch' });
    form.reset();
    feedback.textContent = mode === 'mailto'
      ? 'Your email app should now open. Press send there and you are on the list.'
      : 'You are on the list. We will let you know first.';
  } catch (error) {
    console.error(error);
    feedback.textContent = 'Sorry, that did not go through. Please try again.';
  } finally {
    button.disabled = false;
    button.textContent = 'Notify me';
  }
});
