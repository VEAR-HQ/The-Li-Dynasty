window.components = window.components || {};
window.components.renderAbout = function (stats) {
    return `
      <section class="about section-cream" id="about">
        <div class="container about-grid">
          <div class="about-photo reveal">
            <img src="assets/house/house-portrait-tulle.jpg" alt="Studio portrait in a black couture gown, its tulle train swept in a wide circle between two studio lights">
            <span class="photo-caption">THE HOUSE · CAPE TOWN</span>
          </div>
          <div class="about-copy reveal">
            <p class="eyebrow">01 / THE HOUSE</p>
            <h2>An invitation to<br><em>a royal night out.</em></h2>
            <div class="gold-rule"></div>
            <p class="lead">Polished, produced entertainment nights and hosting for venues, brands and private events. Plus modelling and atelier couture, all under one crown.</p>
            <p class="body-copy">One creative house. Three distinct talents. From commanding a room to commanding the frame, The Li Dynasty brings a considered point of view to every stage, shoot and silhouette.</p>
            <div class="stats">
              ${stats.map((item) => `<div><strong data-count="${item.count}">0</strong><span>${item.label}</span></div>`).join('')}
            </div>
            <blockquote>“The court is in session. Bring your best tiara.”</blockquote>
            <small class="placeholder-note">${window.siteSettings?.performerName ? `${window.siteSettings.performerName} · ` : ''}Founder &amp; Creative Director</small>
          </div>
        </div>
      </section>
    `;
  };

window.components.renderPillBand = function (items) {
    return `
      <section class="pill-band">
        <div class="container band-grid">
          ${items.map((item) => `<a href="${item.href}">${item.label}</a>`).join('')}
        </div>
      </section>
    `;
  };

