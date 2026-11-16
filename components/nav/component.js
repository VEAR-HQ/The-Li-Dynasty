window.components = window.components || {};
window.components.renderMobileMenu = function () {
    return `
      <div class="menu-overlay" id="menuOverlay" role="dialog" aria-modal="true" aria-label="Site navigation" aria-hidden="true">
        <div class="menu-top">
          <button type="button" id="menuClose" class="menu-close-cta" aria-label="Close menu">
            Close <span aria-hidden="true">&times;</span>
          </button>
          <a class="menu-brand" href="#home">THE LI DYNASTY</a>
        </div>
        <div class="menu-content">
          <nav class="menu-links" aria-label="Site navigation">
            <p class="menu-section-label">Navigation</p>
            <a href="#home">Home</a>
            <a href="#about">The House</a>
            <a href="#services">Services</a>
            <a href="#wardrobe">Highlights</a>
            <a href="#portfolio">Portfolio</a>
            <a href="#schedule">Schedule</a>
            <a href="#reviews">Reviews</a>
          </nav>
          <aside class="menu-aside" aria-label="More information">
            <section class="menu-aside-group">
              <p>THE HOUSE</p>
              <a href="#services">Entertainment</a>
              <a href="#services">Modelling</a>
              <a href="#services">Atelier designer</a>
            </section>
            <section class="menu-aside-group">
              <p>CONNECT</p>
              <a href="mailto:hello@thelidynasty.co.za">hello@thelidynasty.co.za</a>
              <button type="button" data-book>Enquire now <span aria-hidden="true">&rarr;</span></button>
            </section>
            <p class="menu-location">CAPE TOWN · SOUTH AFRICA</p>
          </aside>
        </div>
      </div>
    `;
  };

