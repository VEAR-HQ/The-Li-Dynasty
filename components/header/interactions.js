/* Header contrast and optional liquid-glass treatment. */
(() => {
  const { $, $$ } = window.LiDynasty;

  // Scroll-aware header styling
  function initStickyHeader() {
    const header = $('#siteHeader');
    const main = $('main');
    const footer = $('.footer');
    if (!header || !main || !footer) return;

    const surfaceSelectors = '.section-navy, .footer, .pill-band, .hero, .section-cream, .section-ivory, .section-champ, .ticker';
    let frame = 0;
    const updateHeader = () => {
      frame = 0;
      const headerRect = header.getBoundingClientRect();
      // Probe just below the transparent header, then resolve the actual section
      // rather than accidentally reading the header or one of its own children.
      const probeY = Math.min(window.innerHeight - 1, Math.max(0, headerRect.bottom + 3));
      const probeX = Math.round(window.innerWidth * 0.5);
      let surface = null;
      for (const element of document.elementsFromPoint(probeX, probeY)) {
        if (element === header || header.contains(element)) continue;
        surface = element.closest?.(surfaceSelectors);
        if (surface) break;
      }
      // Fallback for decorative overlays that intercept hit testing.
      if (!surface) {
        surface = [...document.querySelectorAll(`main ${surfaceSelectors}, ${surfaceSelectors}`)]
          .find((element) => {
            const rect = element.getBoundingClientRect();
            return rect.top <= probeY && rect.bottom > probeY;
          }) || null;
      }
      const isDark = !!surface?.matches('.section-navy, .footer, .pill-band, .hero');
      header.classList.toggle('on-dark', isDark);
      header.classList.toggle('on-light', !isDark);
      header.classList.toggle('scrolled', window.scrollY > 24);
      // Never hide or morph the header over the footer; it remains transparent.
      header.classList.remove('footer-overlap');
      footer.classList.toggle('is-taking-over', false);
    };
    const requestUpdate = () => {
      if (!frame) frame = requestAnimationFrame(updateHeader);
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    window.addEventListener('load', requestUpdate, { once: true });
    requestUpdate();
  }
  function initLiquidGlassNav() {
    const header = $('#siteHeader');
    const supportsSvgBackdropFilter = window.CSS && (
      CSS.supports('backdrop-filter', 'url("#liquid-glass-test")') ||
      CSS.supports('-webkit-backdrop-filter', 'url("#liquid-glass-test")')
    );
    if (!header || !window.ResizeObserver || !window.MutationObserver || !supportsSvgBackdropFilter) return;

    const namespace = 'http://www.w3.org/2000/svg';
    const config = {
      glassThickness: 4,
      bezelWidth: 1.5,
      ior: 1.14,
      scaleRatio: 0.22,
      blur: 0.2,
      specularOpacity: 0.06,
      specularSat: 1,
      balancedSpecular: true
    };
    const refract = document.createElement('div');
    refract.className = 'nav-glass-refract';
    refract.setAttribute('aria-hidden', 'true');
    refract.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;visibility:hidden;';
    const tint = document.createElement('div');
    tint.className = 'nav-glass-tint';
    tint.setAttribute('aria-hidden', 'true');
    tint.style.cssText = 'position:absolute;inset:0;z-index:0;pointer-events:none;visibility:hidden;background:rgba(255,255,255,.25);box-shadow:inset 0 1px 1px rgba(255,255,255,.72),inset 0 -1px 1px rgba(255,255,255,.38);';
    header.prepend(tint);
    header.prepend(refract);

    const svg = document.createElementNS(namespace, 'svg');
    svg.setAttribute('width', '0');
    svg.setAttribute('height', '0');
    svg.setAttribute('aria-hidden', 'true');
    svg.style.cssText = 'position:fixed;top:0;left:0;width:0;height:0;pointer-events:none;z-index:-1;';
    const defs = document.createElementNS(namespace, 'defs');
    svg.append(defs);
    document.documentElement.append(svg);

    let filterNode = null;
    let filterId = 0;
    let resizeTimer = 0;
    let lastSize = '';

    const svgElement = (tag, attributes) => {
      const element = document.createElementNS(namespace, tag);
      Object.entries(attributes).forEach(([name, value]) => element.setAttribute(name, String(value)));
      return element;
    };
    const surfaceProfile = (x) => Math.pow(1 - Math.pow(1 - x, 4), 0.25);
    const refractionProfile = (bezel, samples = 128) => {
      const eta = 1 / config.ior;
      const profile = new Float64Array(samples);
      for (let i = 0; i < samples; i++) {
        const x = i / samples;
        const y = surfaceProfile(x);
        const delta = 0.0001;
        const derivative = (surfaceProfile(x + delta) - y) / delta;
        const magnitude = Math.hypot(derivative, 1);
        const nx = -derivative / magnitude;
        const ny = -1 / magnitude;
        const dot = ny;
        const k = 1 - eta * eta * (1 - dot * dot);
        if (k < 0) continue;
        const root = Math.sqrt(k);
        const refractedX = -(eta * dot + root) * nx;
        const refractedY = eta - (eta * dot + root) * ny;
        profile[i] = refractedY ? refractedX * ((y * bezel + config.glassThickness) / refractedY) : 0;
      }
      return profile;
    };
    const displacementMap = (width, height, radius, bezel, profile, maxDisplacement) => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) {
        console.error('Unable to create the liquid-glass displacement map.');
        return '';
      }
      const image = context.createImageData(width, height);
      const data = image.data;
      for (let i = 0; i < data.length; i += 4) {
        data[i] = 128;
        data[i + 1] = 128;
        data[i + 3] = 255;
      }

      const r2 = radius * radius;
      const outerR2 = (radius + 1) ** 2;
      const innerR2 = Math.max(radius - bezel, 0) ** 2;
      const middleWidth = width - radius * 2;
      const middleHeight = height - radius * 2;
      const sampleCount = profile.length;
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const dx = x < radius ? x - radius : x >= width - radius ? x - radius - middleWidth : 0;
          const dy = y < radius ? y - radius : y >= height - radius ? y - radius - middleHeight : 0;
          const distance2 = dx * dx + dy * dy;
          if (distance2 > outerR2 || distance2 < innerR2) continue;
          const distance = Math.sqrt(distance2);
          if (!distance) continue;
          const fromEdge = radius - distance;
          const opacity = distance2 < r2 ? 1 : 1 - (distance - radius) / (Math.sqrt(outerR2) - radius);
          if (opacity <= 0) continue;
          const sample = Math.min(Math.floor((fromEdge / bezel) * sampleCount), sampleCount - 1);
          const displacement = profile[sample] || 0;
          const index = (y * width + x) * 4;
          data[index] = 128 - (dx / distance) * displacement / maxDisplacement * 127 * opacity;
          data[index + 1] = 128 - (dy / distance) * displacement / maxDisplacement * 127 * opacity;
        }
      }
      context.putImageData(image, 0, 0);
      return canvas.toDataURL();
    };
    const specularMap = (width, height, radius, bezel) => {
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const context = canvas.getContext('2d');
      if (!context) {
        console.error('Unable to create the liquid-glass highlight map.');
        return '';
      }
      const image = context.createImageData(width, height);
      const data = image.data;
      const r2 = radius * radius;
      const outerR2 = (radius + 1) ** 2;
      const innerR2 = Math.max(radius - bezel, 0) ** 2;
      const middleWidth = width - radius * 2;
      const middleHeight = height - radius * 2;
      const lightX = Math.cos(Math.PI / 3);
      const lightY = Math.sin(Math.PI / 3);
      for (let y = 0; y < height; y++) {
        for (let x = 0; x < width; x++) {
          const dx = x < radius ? x - radius : x >= width - radius ? x - radius - middleWidth : 0;
          const dy = y < radius ? y - radius : y >= height - radius ? y - radius - middleHeight : 0;
          const distance2 = dx * dx + dy * dy;
          if (distance2 > outerR2 || distance2 < innerR2) continue;
          const distance = Math.sqrt(distance2);
          if (!distance) continue;
          const fromEdge = radius - distance;
          const opacity = distance2 < r2 ? 1 : 1 - (distance - radius) / (Math.sqrt(outerR2) - radius);
          if (opacity <= 0) continue;
          const normalX = dx / distance;
          const normalY = -dy / distance;
          const dot = config.balancedSpecular ? 1 : Math.abs(normalX * lightX + normalY * lightY);
          const edge = Math.sqrt(Math.max(0, 1 - (1 - fromEdge) ** 2));
          const brightness = Math.floor(255 * dot * edge);
          const index = (y * width + x) * 4;
          data[index] = brightness;
          data[index + 1] = brightness;
          data[index + 2] = brightness;
          data[index + 3] = Math.floor(brightness * dot * edge * opacity);
        }
      }
      context.putImageData(image, 0, 0);
      return canvas.toDataURL();
    };
    const buildFilter = (id, width, height, radius, bezel) => {
      const profile = refractionProfile(bezel);
      const maxDisplacement = Math.max(...Array.from(profile, Math.abs)) || 1;
      const displacement = displacementMap(width, height, radius, bezel, profile, maxDisplacement);
      const specular = specularMap(width, height, radius, bezel);
      if (!displacement || !specular) return null;

      const filter = svgElement('filter', {
        id,
        x: -Math.round(width * 0.36),
        y: -Math.round(height * 0.36),
        width: Math.round(width * 1.72),
        height: Math.round(height * 1.72),
        filterUnits: 'userSpaceOnUse',
        primitiveUnits: 'userSpaceOnUse',
        'color-interpolation-filters': 'sRGB'
      });
      const blur = svgElement('feGaussianBlur', { in: 'SourceGraphic', stdDeviation: config.blur, result: 'blurred' });
      const displacementImage = svgElement('feImage', { href: displacement, x: 0, y: 0, width, height, result: 'displacement' });
      const displacementFilter = svgElement('feDisplacementMap', {
        in: 'blurred',
        in2: 'displacement',
        scale: maxDisplacement * config.scaleRatio,
        xChannelSelector: 'R',
        yChannelSelector: 'G',
        result: 'refracted'
      });
      const saturation = svgElement('feColorMatrix', { in: 'refracted', type: 'saturate', values: config.specularSat, result: 'saturated' });
      const specularImage = svgElement('feImage', { href: specular, x: 0, y: 0, width, height, result: 'specular' });
      const mask = svgElement('feComposite', { in: 'saturated', in2: 'specular', operator: 'in', result: 'highlight-mask' });
      const transfer = svgElement('feComponentTransfer', { in: 'specular', result: 'highlight' });
      transfer.append(svgElement('feFuncA', { type: 'linear', slope: config.specularOpacity }));
      const blend = svgElement('feBlend', { in: 'highlight-mask', in2: 'refracted', mode: 'normal', result: 'surface' });
      const finalBlend = svgElement('feBlend', { in: 'highlight', in2: 'surface', mode: 'normal' });
      filter.append(blur, displacementImage, displacementFilter, saturation, specularImage, mask, transfer, blend, finalBlend);
      return filter;
    };
    const rebuild = () => {
      if (!header.classList.contains('scrolled')) {
        refract.style.visibility = 'hidden';
        tint.style.visibility = 'hidden';
        return;
      }
      const width = Math.round(header.clientWidth);
      const height = Math.round(header.clientHeight);
      if (width < 4 || height < 4) return;
      const size = `${width}x${height}`;
      if (size === lastSize) {
        refract.style.visibility = 'visible';
        tint.style.visibility = 'visible';
        return;
      }
      const headerStyle = getComputedStyle(header);
      const computedRadius = Math.max(
        parseFloat(headerStyle.borderTopLeftRadius) || 0,
        parseFloat(headerStyle.borderTopRightRadius) || 0,
        parseFloat(headerStyle.borderBottomLeftRadius) || 0,
        parseFloat(headerStyle.borderBottomRightRadius) || 0
      );
      const radius = Math.max(2, Math.min(computedRadius, width / 2, height / 2));
      const bezel = Math.max(1, Math.min(config.bezelWidth, radius - 1, height / 2 - 1));
      const id = `liquid-nav-filter-${++filterId}`;
      const nextFilter = buildFilter(id, width, height, radius, bezel);
      if (!nextFilter) return;

      defs.append(nextFilter);
      refract.style.borderRadius = `${radius}px`;
      refract.style.backdropFilter = `url(#${id})`;
      refract.style.webkitBackdropFilter = `url(#${id})`;
      refract.style.visibility = 'visible';
      tint.style.borderRadius = `${radius}px`;
      tint.style.visibility = 'visible';
      header.classList.add('liquid-glass-ready');
      if (filterNode) filterNode.remove();
      filterNode = nextFilter;
      lastSize = size;
    };
    const scheduleRebuild = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(rebuild, 80);
    };
    const resizeObserver = new ResizeObserver(scheduleRebuild);
    resizeObserver.observe(header);
    const classObserver = new MutationObserver(scheduleRebuild);
    classObserver.observe(header, { attributes: true, attributeFilter: ['class'] });
    scheduleRebuild();
  }

  window.LiDynasty.modules.header = { init: initStickyHeader };
})();
