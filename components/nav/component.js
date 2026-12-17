window.components = window.components || {};
window.components.renderMobileMenu = function () {
    const links = [
      ['#home', 'Home'],
      ['#about', 'The House'],
      ['#services', 'Services'],
      ['#wardrobe', 'Highlights'],
      ['#portfolio', 'Portfolio'],
      ['#schedule', 'Schedule'],
      ['#reviews', 'Reviews']
    ];
    const email = window.siteSettings.email;
    return `
      <div class="menu-overlay" id="menuOverlay" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true" data-lenis-prevent>
        <div class="menu-portrait" aria-hidden="true">
          <img src="assets/house/menu-portrait-hoodie.webp" alt="" loading="lazy" decoding="async">
        </div>
        <div class="menu-top">
          <button type="button" id="menuClose" class="menu-close-cta" aria-label="Close menu">
            Close <span aria-hidden="true">&times;</span>
          </button>
          <a class="menu-brand" href="#home">THE LI DYNASTY</a>
        </div>
        <div class="menu-content">
          <nav class="menu-links" aria-label="Site navigation">
            ${links.map(([href, label], index) => `
              <a href="${href}" style="--i:${index}">
                <span class="menu-num" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
                <span class="menu-label">${label}</span>
              </a>`).join('')}
          </nav>
          <div class="menu-aside">
            <section class="menu-aside-group" aria-label="Services">
              <p>The House</p>
              <a href="#services">Entertainment</a>
              <a href="#services">Modelling</a>
              <a href="#services">Atelier designer</a>
            </section>
            <section class="menu-aside-group" aria-label="Contact">
              <p>Connect</p>
              ${email ? `<a href="mailto:${email}">${email}</a>` : ''}
              <button type="button" data-book>Enquire now <span aria-hidden="true">&rarr;</span></button>
            </section>
          </div>
          <p class="menu-location">Cape Town · South Africa</p>
        </div>
      </div>
    `;
  };
