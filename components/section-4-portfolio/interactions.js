/* Portfolio galleries, tabs, and lightbox behavior. */
(() => {
  const { $, $$ } = window.LiDynasty;
  let portfolioTab = 'performance';
  let currentLightboxIndex = 0;
  const PORTFOLIO_INITIAL_VISIBLE_COUNT = 8;
  const DESIGN_LOOKS = [
    {
      name: 'One-Shoulder Crystal Pearl Evening Gown',
      model: 'assets/design/portfolio/look-01-model.jpg',
      modelAlt: 'Model wearing the one-shoulder crystal pearl evening gown'
    },
    {
      name: 'Ivory Pearl-Embellished Haute Couture Gown',
      model: 'assets/design/portfolio/look-02-model.jpg',
      modelAlt: 'Model wearing the ivory pearl-embellished haute couture gown'
    },
    {
      name: 'Golden Bow Embellished Evening Gown',
      model: 'assets/design/portfolio/look-03-model.jpg',
      modelAlt: 'Model wearing the golden bow embellished evening gown'
    },
    {
      name: 'Magenta Satin Draped Halter Ensemble',
      model: 'assets/design/portfolio/look-04-model.jpg',
      modelAlt: 'Model wearing the magenta satin draped halter ensemble'
    },
    {
      name: 'Lavender Crystal Corset Gown Ensemble',
      model: 'assets/design/portfolio/look-05-model.jpg',
      modelAlt: 'Model wearing the lavender crystal corset gown ensemble'
    },
    {
      name: 'After Dark Crystal Couture',
      model: 'assets/design/portfolio/after-dark-couture.jpeg',
      modelAlt: 'Model in a crystal-embellished gown under purple and blue stage lighting'
    }
  ];

  // Portfolio rendering
  function renderPortfolioGrid(tabName = portfolioTab) {
    portfolioTab = tabName;
    const grid = $('#portfolioGrid');
    if (!grid) return;
    if (tabName === 'design') {
      renderAtelierComingSoon(grid);
      return;
    }

    const introCopy = {
      performance: {
        label: 'THE STAGE · ENTERTAINMENT',
        title: 'A show worth seeing.',
        subtitle: 'Polished hosting and live entertainment for venues, brands and private events.'
      },
      ballroom: {
        label: 'THE BALLROOM · RUNWAY & REALNESS',
        title: 'Own the runway.',
        subtitle: 'The Li Dynasty Hostess reigns as a Queen of Runway and Realness, with a signature sex-siren presence.'
      },
      modelling: {
        label: 'THE FRAME · MODELLING',
        title: 'Presence in the lens.',
        subtitle: 'Editorial, runway and campaign work shaped for the camera.'
      }
    };

    const items = window.__siteData.portfolio[tabName];
    const renderItem = (item, index, hidden = false) => `
      <figure ${hidden ? 'hidden' : ''} class="portfolio-item${hidden ? ' portfolio-item-extra' : ''}${item.video ? ' is-video' : ''}" tabindex="0" role="button" data-index="${index}">
        ${item.video
      ? `<video class="portfolio-video" muted loop playsinline preload="none"${item.poster ? ` poster="${item.poster}"` : ''} aria-label="${item.alt || item.title}"><source src="${item.video}" type="video/mp4"></video>`
      : `<img loading="lazy" src="${item.image}" alt="${item.alt || `${item.title} — ${tabName} portfolio reference`}">`}
        <figcaption>${item.title}</figcaption>
      </figure>
    `;
    // Shoots with 9+ pieces open on a large feature tile; 9 visible fills three rows exactly.
    const renderShoot = (name, entries, showTitle = false) => {
      const featured = entries.length >= 9;
      // An item marked feature: true leads its set (and takes the large tile).
      entries = [...entries].sort((a, b) => Number(Boolean(b.item.feature)) - Number(Boolean(a.item.feature)));
      const visible = featured ? 9 : PORTFOLIO_INITIAL_VISIBLE_COUNT;
      return `
      <section class="portfolio-shoot" aria-label="${name} shoot">
        ${showTitle ? `<div class="portfolio-shoot-heading"><h4>${name}</h4><span class="portfolio-shoot-count">${String(entries.length).padStart(2, '0')} ${entries.length === 1 ? 'piece' : 'pieces'}</span></div>` : ''}
        <div class="portfolio-shoot-grid${featured ? ' has-feature' : ''}">
          ${entries.map(({ item, index }, entryIndex) => (
      renderItem(item, index, entryIndex >= visible)
    )).join('')}
        </div>
        ${entries.length > visible ? '<button type="button" class="portfolio-view-more" aria-expanded="false">View more</button>' : ''}
      </section>
    `;
    };
    const groups = [];
    const groupMap = new Map();
    items.forEach((item, index) => {
      const name = item.collection || item.shoot;
      if (!name) return;
      const key = `${item.collection ? 'collection' : 'shoot'}:${name}`;
      let group = groupMap.get(key);
      if (!group) {
        group = { name, isCollection: Boolean(item.collection), items: [] };
        groupMap.set(key, group);
        groups.push(group);
      }
      group.items.push({ item, index });
    });

    const introMarkup = introCopy[tabName]
      ? `
        <div class="portfolio-gallery-intro">
          <p>${introCopy[tabName].label}</p>
          <h3>${introCopy[tabName].title}</h3>
          <span>${introCopy[tabName].subtitle}</span>
        </div>
      `
      : '';

    if (groups.length) {
      const sectionOrder = tabName === 'modelling'
        ? ['DAF Fashion Show 2026', 'ATTITUDE × Roch J Swimwear × G_StudioZA', 'Elegance, With an Edge', 'Master the Light Portrait Workshop', 'SA Menswear Week 2025', 'Cape Town International Jazz Festival', 'Sun Met 2026', 'Collaboration of Designer Claudia and the Tokara Wine Estate', 'Red Fits', 'Runway']
        : tabName === 'performance'
          ? ['On Stage', 'Brunch Shows', 'Stage Portraits']
          : [];
      const orderedGroups = sectionOrder.length
        ? [...groups].sort((a, b) => sectionOrder.indexOf(a.name) - sectionOrder.indexOf(b.name))
        : groups;
      const showFolderNames = ['modelling', 'performance', 'ballroom'].includes(tabName);
      const renderGroup = (group) => {
        if (!group.isCollection) return renderShoot(group.name, group.items, showFolderNames);
        const subgroups = new Map();
        group.items.forEach((entry) => {
          const name = entry.item.shoot || group.name;
          if (!subgroups.has(name)) subgroups.set(name, []);
          subgroups.get(name).push(entry);
        });
        const subsectionOrder = tabName === 'modelling'
          ? ['Master the Light Portrait Workshop', 'At the Office', 'Black & White', 'See-Through Dress']
          : [];
        const orderedSubgroups = [...subgroups];
        if (subsectionOrder.length) {
          orderedSubgroups.sort(([a], [b]) => subsectionOrder.indexOf(a) - subsectionOrder.indexOf(b));
        }
        return `
          <section class="portfolio-category" aria-label="${group.name} collection">
            ${showFolderNames ? `<div class="portfolio-category-heading"><h3>${group.name}</h3></div>` : ''}
            ${orderedSubgroups.map(([name, entries]) => (
      renderShoot(name, entries, showFolderNames && name !== group.name)
    )).join('')}
          </section>
        `;
      };
      const hasUngroupedItems = items.some((item) => !item.collection && !item.shoot);
      if (hasUngroupedItems && !sectionOrder.length) {
        const renderedGroups = new Set();
        const content = items.map((item, index) => {
          const name = item.collection || item.shoot;
          if (!name) return renderItem(item, index);
          const key = `${item.collection ? 'collection' : 'shoot'}:${name}`;
          if (renderedGroups.has(key)) return '';
          renderedGroups.add(key);
          return renderGroup(groupMap.get(key));
        }).join('');
        grid.innerHTML = `${introMarkup}${content}`;
      } else {
        const ungroupedItems = items
          .map((item, index) => ({ item, index }))
          .filter(({ item }) => !item.collection && !item.shoot);
        grid.innerHTML = `${introMarkup}${orderedGroups.map(renderGroup).join('')}${ungroupedItems
          .map(({ item, index }) => renderItem(item, index))
          .join('')}`;
      }
    } else {
      grid.innerHTML = `${introMarkup}${items.map((item, index) => renderItem(item, index)).join('')}`;
    }

    grid.querySelectorAll('.portfolio-view-more').forEach((button) => {
      button.addEventListener('click', () => {
        const expanded = button.getAttribute('aria-expanded') !== 'true';
        button.closest('.portfolio-shoot').querySelectorAll('.portfolio-item-extra').forEach((figure) => {
          figure.hidden = !expanded;
        });
        button.setAttribute('aria-expanded', String(expanded));
        button.textContent = expanded ? 'View less' : 'View more';
      });
    });

    grid.querySelectorAll('figure').forEach((figure) => {
      const open = () => {
        currentLightboxIndex = Number(figure.dataset.index);
        showLightbox(currentLightboxIndex);
      };
      figure.addEventListener('click', open);
      figure.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(); }
      });
    });

    observePortfolioVideos(grid);
  }

  // Only play gallery videos while they are on screen; load nothing until then.
  let videoObserver;
  function observePortfolioVideos(grid) {
    videoObserver?.disconnect();
    const videos = grid.querySelectorAll('.portfolio-video');
    if (!videos.length) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!('IntersectionObserver' in window)) {
      videos.forEach((video) => { video.preload = 'metadata'; });
      return;
    }
    videoObserver = new IntersectionObserver((entries) => {
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting && !reduceMotion) {
          target.preload = 'auto';
          target.play().catch(() => {});
        } else {
          target.pause();
        }
      });
    }, { threshold: 0.35 });
    videos.forEach((video) => videoObserver.observe(video));
  }
  // The Atelier collection is hidden until it's ready. To bring it back,
  // call renderDesignGallery instead of renderAtelierComingSoon in renderPortfolioGrid.
  function renderAtelierComingSoon(grid) {
    grid.innerHTML = `
      <div class="atelier-coming-soon">
        ${window.components.renderAtelierNotify('wide')}
        <button type="button" class="atelier-coming-cta">Or enquire about a private commission <span aria-hidden="true">&rarr;</span></button>
      </div>
    `;
    grid.querySelector('.atelier-coming-cta')?.addEventListener('click', () => {
      window.LiDynasty.modules.modals?.openBooking('Atelier designer');
    });
  }
  function renderDesignGallery(grid) {
    grid.innerHTML = `
      <div class="design-gallery-intro">
        <p>THE ATELIER · COLLECTION</p>
        <h3>Atelier designer looks, made to be worn.</h3>
        <span>The collection, shown on the model.</span>
      </div>
      <div class="design-gallery">
        ${DESIGN_LOOKS.map((outfit) => `
          <figure class="design-look">
            <div class="design-look-visual">
              <img class="design-look-model" src="${outfit.model}" alt="${outfit.modelAlt}" loading="lazy">
            </div>
            <figcaption class="design-look-caption">
              <span class="design-look-title">${outfit.name}</span>
            </figcaption>
          </figure>
        `).join('')}
      </div>
    `;
  }
  function initPortfolioTabs() {
    $$('.tabs button').forEach((button) => {
      button.addEventListener('click', () => {
        $$('.tabs button').forEach((tab) => {
          const isActive = tab === button;
          tab.classList.toggle('active', isActive);
          tab.setAttribute('aria-selected', String(isActive));
        });
        renderPortfolioGrid(button.dataset.tab);
      });
    });

    renderPortfolioGrid();
  }

  // Portfolio lightbox
  function showLightbox(index) {
    const lightbox = $('#lightbox');
    const items = window.__siteData.portfolio[portfolioTab];
    if (!lightbox || !items.length) return;
    currentLightboxIndex = (index + items.length) % items.length;
    const activeItem = items[currentLightboxIndex];
    const image = $('#lbImage');
    const video = $('#lbVideo');
    if (activeItem.video) {
      image.hidden = true;
      video.hidden = false;
      video.src = activeItem.video;
      video.load();
    } else {
      video.pause();
      video.removeAttribute('src');
      video.load();
      video.hidden = true;
      image.hidden = false;
      image.src = activeItem.image;
      image.alt = activeItem.alt || activeItem.title;
    }
    $('#lbCaption').textContent = activeItem.title;
    const tabLabels = { performance: 'Entertainment', modelling: 'Modelling', ballroom: 'Ballroom', design: 'Atelier' };
    $('#lbSet').textContent = activeItem.shoot || activeItem.collection || tabLabels[portfolioTab] || '';
    const pad = (n) => String(n).padStart(2, '0');
    $('#lbCount').textContent = `${pad(currentLightboxIndex + 1)} / ${pad(items.length)}`;
    lightbox.classList.toggle('is-video', Boolean(activeItem.video));
    if (!lightbox.classList.contains('open')) {
      lightboxReturnFocus = document.activeElement;
      lightbox.classList.add('open');
      lightbox.setAttribute('aria-hidden', 'false');
      document.body.classList.add('lock');
      document.documentElement.classList.add('lock');
      window.__liDynastyLenis?.stop();
      $('#lbClose')?.focus();
    }
    if (activeItem.video) video.play().catch(() => {});
  }
  let lightboxReturnFocus;
  function closeLightbox(handOff = false) {
    const lightbox = $('#lightbox');
    if (!lightbox || !lightbox.classList.contains('open')) return;
    document.documentElement.classList.remove('lock');
    if (!handOff) {
      document.body.classList.remove('lock');
      window.__liDynastyLenis?.start();
    }
    lightboxReturnFocus?.focus?.();
    const video = $('#lbVideo');
    video.pause();
    video.removeAttribute('src');
    video.load();
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  function initLightboxControls() {
    $('#lbClose')?.addEventListener('click', () => closeLightbox());
    // Book from the viewer: hand over to the booking form without restarting page scroll in between.
    $('#lbBook')?.addEventListener('click', () => {
      const service = { performance: 'Entertainment & hosting', ballroom: 'Entertainment & hosting', modelling: 'Modelling', design: 'Atelier designer' }[portfolioTab] || '';
      closeLightbox(true);
      window.LiDynasty.modules.modals?.openBooking(service);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeLightbox();
    });
    $('#lbPrev')?.addEventListener('click', () => showLightbox(currentLightboxIndex - 1));
    $('#lbNext')?.addEventListener('click', () => showLightbox(currentLightboxIndex + 1));
    $('#lightbox')?.addEventListener('click', (event) => {
      if (event.target === $('#lightbox') || event.target.classList.contains('lb-stage')) closeLightbox();
    });

    // Arrow keys step through the open gallery.
    document.addEventListener('keydown', (event) => {
      if (!$('#lightbox')?.classList.contains('open')) return;
      if (event.key === 'ArrowLeft') showLightbox(currentLightboxIndex - 1);
      if (event.key === 'ArrowRight') showLightbox(currentLightboxIndex + 1);
    });

    // Horizontal swipe on touch screens.
    let touchStartX = null;
    let touchStartY = null;
    $('#lightbox')?.addEventListener('touchstart', (event) => {
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    }, { passive: true });
    $('#lightbox')?.addEventListener('touchend', (event) => {
      if (touchStartX === null) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      touchStartX = null;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
        showLightbox(currentLightboxIndex + (dx < 0 ? 1 : -1));
      }
    }, { passive: true });
  }

  window.LiDynasty.modules.portfolio = {
    init() {
      initPortfolioTabs();
      initLightboxControls();
    },
    closeLightbox
  };
})();
