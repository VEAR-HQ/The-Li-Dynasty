window.components = window.components || {};
window.components.renderServices = function (services, portfolio = {}) {
    const portfolioKeys = ['performance', 'modelling', 'design'];
    const sampleImages = (images, count) => {
      const sampleCount = Math.min(images.length, count);
      if (sampleCount < 2) return images.slice(0, sampleCount);
      return Array.from({ length: sampleCount }, (_, index) => (
        images[Math.round(index * (images.length - 1) / (sampleCount - 1))]
      ));
    };
    const seenImageSources = new Set();
    const imageGroups = services.slice(0, 2).map((service, index) => {
      const portfolioImages = (portfolio[portfolioKeys[index]] || []).flatMap((item) => [
        item.image && { src: item.image, alt: item.alt },
        item.model && { src: item.model, alt: item.modelAlt }
      ]).filter(Boolean);
      return [
        { src: service.image, alt: service.alt },
        ...(service.galleryImages || []),
        ...portfolioImages
      ].filter((image) => {
        if (!image.src || seenImageSources.has(image.src)) return false;
        seenImageSources.add(image.src);
        return true;
      });
    });
    const offeringImages = [];
    const sampledGroups = imageGroups.map((images) => sampleImages(images, 8));
    while (offeringImages.length < 21 && sampledGroups.some((images) => images.length)) {
      sampledGroups.forEach((images) => {
        if (images.length && offeringImages.length < 21) offeringImages.push(images.shift());
      });
    }
    // Top up with photos not used yet, spread evenly through what is left, so no card repeats.
    const usedSources = new Set(offeringImages.map((image) => image.src));
    const unusedImages = imageGroups.flat().filter((image) => !usedSources.has(image.src));
    offeringImages.push(...sampleImages(unusedImages, 21 - offeringImages.length));
    const renderWords = (text) => text.split(/\s+/).map((word) => `<span class="offering-copy-word">${word}</span>`).join(' ');
    const renderServiceCopy = (service, index) => `
      <article class="offering-copy offering-service-copy" data-offering-index="${index}" aria-hidden="true">
        <p class="offering-service-meta" data-copy-piece><span>${service.number}</span><span>${service.label}</span></p>
        <h2 class="offering-title" data-copy-piece>${service.title}</h2>
        <p class="offering-subtext" data-copy-piece>${renderWords(service.description)}</p>
        <div class="offering-service-tags" data-copy-piece>
          ${service.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>
        ${index === 2
          ? `<button type="button" class="offering-cta" data-copy-piece data-book="Atelier designer">Enquire about a commission <span aria-hidden="true">&rarr;</span></button>`
          : `<a class="offering-cta" data-copy-piece href="#portfolio">See the work <span aria-hidden="true">&rarr;</span></a>`}
      </article>
    `;

    return `
      <section class="services section-champ" id="services">
        <div class="offering-track" id="offeringTrack">
          <div class="offering-stage" id="offeringStage">
            <p class="offering-fixed-label" id="offeringFixedLabel">02 / THE OFFERING</p>
            <div class="offering-copy-stack" id="offeringCopyStack" aria-live="polite">
              <article class="offering-copy offering-intro-copy" id="offeringIntroCopy" aria-hidden="false">
                <p class="offering-intro-eyebrow">Three crowns &middot; One house</p>
                <h2>Host. <em>Model.</em> Maker.</h2>
                <p class="offering-intro-line">The stage, the lens and the atelier, under one name.</p>
              </article>
              ${services.map(renderServiceCopy).join('')}
            </div>
            <div class="offering-fan" id="offeringFan" aria-hidden="true">
              ${offeringImages.map((image, index) => `
                <div class="offering-card" data-card-index="${index}" data-base-angle="${-45 + index * 8}">
                  <div class="offering-card-inner">
                    <img src="${image.src}" alt="" loading="eager">
                  </div>
                </div>
              `).join('')}
            </div>
            <div class="offering-expand-panel" id="offeringExpandPanel" aria-hidden="true">
              <div class="offering-product-wrap">
                <!-- Atelier collection hidden until launch; the gown and detail bubbles lived here. -->
                <div class="offering-product-gallery offering-teaser">
                  ${window.components.renderAtelierNotify('compact')}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };


// Atelier "coming soon" panel with a notify-me form. Shared by the Offering slide
// ('compact') and the Portfolio's Atelier tab ('wide').
window.components.renderAtelierNotify = function (variant = 'wide') {
  const settings = window.siteSettings || {};
  const social = settings.social || {};
  const icons = {
    instagram: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 2.6 2.3 4.3 5 4.5"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z"/><path d="M9 9.5c.3 2.2 2.3 4.2 4.5 4.6l1.2-1.1 1.8.9-.4 1.6c-3.6.4-7.6-3.6-7.2-7.2l1.6-.4.9 1.8z" fill="currentColor" stroke="none"/></svg>',
    email: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="1.5"/><path d="M3.5 6l8.5 7 8.5-7"/></svg>'
  };
  const links = [
    social.instagram && { href: social.instagram, label: 'Instagram', icon: icons.instagram },
    social.tiktok && { href: social.tiktok, label: 'TikTok', icon: icons.tiktok },
    social.whatsapp && { href: social.whatsapp, label: 'WhatsApp', icon: icons.whatsapp },
    settings.email && { href: `mailto:${settings.email}`, label: 'Email', icon: icons.email }
  ].filter(Boolean);
  const id = `atelierNotify-${variant}`;
  return `
    <div class="atelier-notify atelier-notify-${variant}">
      <span class="atelier-notify-star" aria-hidden="true">&#10022;</span>
      <h3 class="atelier-notify-title">Coming <em>soon</em></h3>
      <p class="atelier-notify-line">The first Atelier collection is in the making. Leave your email to see it first.</p>
      <form class="atelier-notify-form" novalidate>
        <label class="visually-hidden" for="${id}">Email address</label>
        <input id="${id}" name="email" type="email" placeholder="Email address" autocomplete="email" required>
        <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="form-honeypot">
        <button type="submit">Notify me</button>
      </form>
      <p class="atelier-notify-feedback" role="status"></p>
      ${links.length ? `<div class="atelier-notify-social">${links.map((link) => `<a href="${link.href}" aria-label="${link.label}"${link.href.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${link.icon}</a>`).join('')}</div>` : ''}
    </div>
  `;
};
