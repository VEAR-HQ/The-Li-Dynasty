window.components = window.components || {};
window.components.renderHero = function (hero) {
    return `
      <section class="hero hero-editorial" id="home">
        <div class="hero-media" aria-hidden="true">
          <video class="hero-video" id="heroVideo" autoplay muted loop playsinline preload="auto">
            <source src="assets/performance/hero-background.mp4" type="video/mp4">
            <source src="assets/performance/hero.mov" type="video/quicktime">
          </video>
        </div>
        <div class="hero-shade"></div>
        <div class="hero-frame"></div>
        <div class="hero-copy">
          <p class="eyebrow">${hero.eyebrow}</p>
          <h1><span>${hero.title[0]}</span> <em>${hero.title[1]}</em></h1>
          <p class="hero-tagline">${hero.tagline}</p>
          <div class="hero-actions">
            <button type="button" class="pill-btn light" data-book>${hero.buttonPrimary} <b aria-hidden="true">&rarr;</b></button>
            <a class="pill-btn ghost" href="#portfolio">${hero.buttonSecondary} <b aria-hidden="true">&darr;</b></a>
          </div>
        </div>
        <div class="hero-booking"><i></i> NOW BOOKING 2026 <span>CAPE TOWN, ZA</span></div>
        <div class="hero-bottom"><span>AN INVITATION TO A ROYAL NIGHT OUT</span><span>SCROLL TO ENTER &darr;</span></div>
      </section>
    `;
  };

window.components.renderTicker = function () {
    return `
      <div class="ticker ticker-royal" aria-label="The Li Dynasty: entertainment, modelling, atelier designer, Cape Town">
        <div class="ticker-track">
          <span class="ticker-content">ENTERTAINMENT <b aria-hidden="true">✦</b> MODELLING <b aria-hidden="true">✦</b> ATELIER DESIGNER <b aria-hidden="true">✦</b> CAPE TOWN <b aria-hidden="true">✦</b> BOOK THE DYNASTY <b aria-hidden="true">✦</b></span>
          <span class="ticker-content" aria-hidden="true">ENTERTAINMENT <b aria-hidden="true">✦</b> MODELLING <b aria-hidden="true">✦</b> ATELIER DESIGNER <b aria-hidden="true">✦</b> CAPE TOWN <b aria-hidden="true">✦</b> BOOK THE DYNASTY <b aria-hidden="true">✦</b></span>
        </div>
      </div>
    `;
  };

