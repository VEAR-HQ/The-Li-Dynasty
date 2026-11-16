window.components = window.components || {};
window.components.renderWardrobe = function (items) {
    return `
      <section class="wardrobe section-navy" id="wardrobe">
        <div class="container">
          <p class="eyebrow reveal">03 / HIGHLIGHTS</p>
          <h2 class="reveal">House moments,<br><em>in focus.</em></h2>
          <p class="section-intro reveal">A snapshot of the textures, entrances and signature details that define the house — the moments that linger long after the final pose.</p>
          <div class="highlight-track" id="highlightTrack" style="--highlight-count:${items.length}">
            <div class="highlight-sticky">
              <div class="highlight-stack" id="highlightStack">
                ${items.map((item, index) => `
                  <article class="highlight-card" aria-hidden="${index === 0 ? 'false' : 'true'}">
                    <div class="highlight-media">
                      ${item.video ? `
                        <video src="${window.liDynastyImages[item.video]}" poster="${window.liDynastyImages[item.primary]}" autoplay muted loop controls preload="auto" playsinline aria-label="${item.name} video highlight"></video>
                      ` : `
                        <img src="${window.liDynastyImages[item.primary]}" alt="${item.name} highlight image">
                      `}
                    </div>
                  </article>
                `).join('')}
              </div>
              <div class="highlight-details" id="highlightDetails" aria-live="polite">
                ${items.map((item, index) => `
                  <article class="highlight-detail${index === 0 ? ' active' : ''}" aria-hidden="${index === 0 ? 'false' : 'true'}">
                    <p class="service-meta"><span>${item.number}</span><span>${item.label}</span></p>
                    <p>${item.description}</p>
                    <span class="highlight-scroll-cue">SCROLL TO EXPLORE <span aria-hidden="true">&darr;</span></span>
                  </article>
                `).join('')}
              </div>
              <div class="highlight-titles" id="highlightTitles" aria-live="polite">
                ${items.map((item, index) => `
                  <h3 class="highlight-title${index === 0 ? ' active' : ''}" aria-hidden="${index === 0 ? 'false' : 'true'}">${item.name}</h3>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </section>
    `;
  };

