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
    const uniqueOfferingImages = imageGroups.flat();
    while (offeringImages.length < 21 && uniqueOfferingImages.length) {
      const nextImage = uniqueOfferingImages.find((image) => (
        image.src !== offeringImages[offeringImages.length - 1]?.src
      ));
      offeringImages.push(nextImage || uniqueOfferingImages[0]);
    }
    const renderWords = (text) => text.split(/\s+/).map((word) => `<span class="offering-copy-word">${word}</span>`).join(' ');
    const renderServiceCopy = (service, index) => `
      <article class="offering-copy offering-service-copy" data-offering-index="${index}" aria-hidden="true">
        <p class="offering-service-meta" data-copy-piece><span>${service.number}</span><span>${service.label}</span></p>
        <h2 class="offering-title" data-copy-piece>${service.title}</h2>
        <p class="offering-subtext" data-copy-piece>${renderWords(service.description)}</p>
        <div class="offering-service-tags" data-copy-piece>
          ${service.tags.map((tag) => `<span>${tag}</span>`).join('')}
        </div>
        <a class="offering-cta" data-copy-piece href="#portfolio">Explore The Archive <span aria-hidden="true">&rarr;</span></a>
      </article>
    `;

    return `
      <section class="services section-champ" id="services">
        <div class="offering-track" id="offeringTrack">
          <div class="offering-stage" id="offeringStage">
            <p class="offering-fixed-label" id="offeringFixedLabel">02 / THE OFFERING</p>
            <div class="offering-copy-stack" id="offeringCopyStack" aria-live="polite">
              <article class="offering-copy offering-intro-copy" id="offeringIntroCopy" aria-hidden="false">
                <h2>What The Li Dynasty has to offer</h2>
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
                <div class="offering-product-gallery">
                  <img class="offering-product" src="assets/design/portfolio/look-01-design.png" alt="One-shoulder crystal pearl evening gown">
                  <div class="offering-detail-bubble offering-detail-crystal">
                    <span class="offering-detail-image"><img src="assets/design/portfolio/look-01-design.png" alt=""></span>
                    <span>Pearl &amp; crystal bodice</span>
                  </div>
                  <div class="offering-detail-bubble offering-detail-bow">
                    <span class="offering-detail-image"><img src="assets/design/portfolio/look-01-design.png" alt=""></span>
                    <span>One-shoulder detail</span>
                  </div>
                  <div class="offering-detail-bubble offering-detail-drape">
                    <span class="offering-detail-image"><img src="assets/design/portfolio/look-01-design.png" alt=""></span>
                    <span>Draped ivory skirt</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };

