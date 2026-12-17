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
          <h1><span>${hero.title[0]}</span><em>${hero.title[1]}</em></h1>
          <p class="hero-tagline">${hero.tagline}</p>
          <div class="hero-actions">
            <button type="button" class="pill-btn light" data-book>${hero.buttonPrimary} <b aria-hidden="true">&rarr;</b></button>
            <button type="button" class="pill-btn ghost" data-reel><b class="reel-play" aria-hidden="true">&#9654;</b> Watch the reel</button>
          </div>
        </div>
        <div class="hero-booking"><i></i> NOW BOOKING 2027 <span>CAPE TOWN, ZA</span></div>
        <div class="hero-bottom"><span>AN INVITATION TO A ROYAL NIGHT OUT</span><span>SCROLL TO ENTER &darr;</span></div>
      </section>
      <div class="reel-modal" id="reelModal" aria-hidden="true" role="dialog" aria-modal="true" aria-label="The Li Dynasty showreel">
        <button type="button" class="reel-close" id="reelClose" aria-label="Close the showreel">&times;</button>
        <div class="reel-stage">
          <video id="reelVideo" controls playsinline preload="none" poster="assets/reel/showreel-poster.jpg"><source src="assets/reel/showreel.mp4" type="video/mp4"></video>
          <div class="reel-aside">
            <p>The Li Dynasty &middot; Showreel</p>
            <h3>Stage, runway <em>&amp; ballroom.</em></h3>
            <button type="button" class="pill-btn light" data-book>Book the Dynasty <b aria-hidden="true">&rarr;</b></button>
          </div>
        </div>
      </div>
    `;
  };

window.components.renderTicker = function () {
    return `
      <div class="ticker ticker-royal ticker-credits" aria-label="As seen at: DAF Fashion Show 2026, Sun Met 2026, Cape Town International Jazz Festival, ATTITUDE × Roch J Swimwear, Tokara Wine Estate, Master the Light, The Ballroom">
        <div class="ticker-track">
          <span class="ticker-content" aria-hidden="true"><i>As seen at</i> DAF Fashion Show 2026 <b aria-hidden="true">✦</b> Sun Met 2026 <b aria-hidden="true">✦</b> Cape Town International Jazz Festival <b aria-hidden="true">✦</b> ATTITUDE × Roch J Swimwear <b aria-hidden="true">✦</b> Tokara Wine Estate <b aria-hidden="true">✦</b> Master the Light <b aria-hidden="true">✦</b> The Ballroom <b aria-hidden="true">✦</b></span>
          <span class="ticker-content" aria-hidden="true"><i>As seen at</i> DAF Fashion Show 2026 <b aria-hidden="true">✦</b> Sun Met 2026 <b aria-hidden="true">✦</b> Cape Town International Jazz Festival <b aria-hidden="true">✦</b> ATTITUDE × Roch J Swimwear <b aria-hidden="true">✦</b> Tokara Wine Estate <b aria-hidden="true">✦</b> Master the Light <b aria-hidden="true">✦</b> The Ballroom <b aria-hidden="true">✦</b></span>
        </div>
      </div>
    `;
  };

