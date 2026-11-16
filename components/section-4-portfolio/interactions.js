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
      renderDesignGallery(grid);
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
      <figure ${hidden ? 'hidden' : ''} class="portfolio-item${hidden ? ' portfolio-item-extra' : ''}" tabindex="0" role="button" data-index="${index}">
        ${item.video
      ? `<video class="portfolio-video" autoplay muted loop playsinline preload="metadata" aria-label="${item.alt || item.title}"><source src="${item.video}" type="video/mp4"></video>`
      : `<img loading="lazy" src="${item.image}" alt="${item.alt || `${item.title} — ${tabName} portfolio reference`}">`}
        <figcaption>${item.title}</figcaption>
      </figure>
    `;
    const renderShoot = (name, entries, showTitle = false) => `
      <section class="portfolio-shoot" aria-label="${name} shoot">
        ${showTitle ? `<div class="portfolio-shoot-heading"><h4>${name}</h4></div>` : ''}
        <div class="portfolio-shoot-grid">
          ${entries.map(({ item, index }, entryIndex) => (
      renderItem(item, index, entryIndex >= PORTFOLIO_INITIAL_VISIBLE_COUNT)
    )).join('')}
        </div>
        ${entries.length > PORTFOLIO_INITIAL_VISIBLE_COUNT ? '<button type="button" class="portfolio-view-more" aria-expanded="false">View more</button>' : ''}
      </section>
    `;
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
        ? ['Master the Light Portrait Workshop', 'Cape Town International Jazz Festival', 'Sun Met 2026', 'Collaboration of Designer Claudia and the Tokara Wine Estate', 'Red Fits']
        : [];
      const orderedGroups = sectionOrder.length
        ? [...groups].sort((a, b) => sectionOrder.indexOf(a.name) - sectionOrder.indexOf(b.name))
        : groups;
      const showFolderNames = tabName === 'modelling';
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
      figure.addEventListener('click', () => {
        currentLightboxIndex = Number(figure.dataset.index);
        showLightbox(currentLightboxIndex);
      });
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
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  }
  function closeLightbox() {
    const lightbox = $('#lightbox');
    if (!lightbox) return;
    const video = $('#lbVideo');
    video.pause();
    video.removeAttribute('src');
    video.load();
    lightbox.classList.remove('open');
    lightbox.setAttribute('aria-hidden', 'true');
  }
  function initLightboxControls() {
    $('#lbClose')?.addEventListener('click', closeLightbox);
    $('#lbPrev')?.addEventListener('click', () => showLightbox(currentLightboxIndex - 1));
    $('#lbNext')?.addEventListener('click', () => showLightbox(currentLightboxIndex + 1));
    $('#lightbox')?.addEventListener('click', (event) => {
      if (event.target === $('#lightbox')) closeLightbox();
    });
  }

  window.LiDynasty.modules.portfolio = {
    init() {
      initPortfolioTabs();
      initLightboxControls();
    },
    closeLightbox
  };
})();
