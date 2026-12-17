window.components = window.components || {};
window.components.renderPortfolio = function (tabs) {
    return `
      <section class="portfolio section-champ" id="portfolio">
        <div class="container">
          <p class="eyebrow reveal">04 / THE ARCHIVE</p>
          <h2 class="reveal">A royal <em>portfolio.</em></h2>
          <div class="tabs" role="tablist" aria-label="Portfolio sections">
            ${tabs.map((tab, index) => `<button type="button" class="${index === 0 ? 'active' : ''}" data-tab="${tab.id}" role="tab" aria-selected="${index === 0 ? 'true' : 'false'}">${tab.label}${(window.__siteData?.portfolio?.[tab.id] || []).length && tab.id !== 'design' ? `<sup>${window.__siteData.portfolio[tab.id].length}</sup>` : ''}</button>`).join('')}
          </div>
          <div class="portfolio-grid" id="portfolioGrid"></div>
        </div>
      </section>
    `;
  };

