window.components = window.components || {};
window.components.renderApp = function (data) {
    return `
      <div class="loader" id="loader">
        <div class="loader-brand">THE LI DYNASTY</div>
        <p>The court is in session.</p>
        <div class="loadline"><i id="loadbar"></i></div>
        <span id="loadnum">000</span>
      </div>
      ${this.renderHeader(data.navLinks)}
      ${this.renderMobileMenu()}
      <main>
        ${this.renderHero(data.hero)}
        ${this.renderTicker()}
        ${this.renderAbout(data.stats)}
        ${this.renderPillBand(data.pillBand)}
        ${this.renderServices(data.services, data.portfolio)}
        ${this.renderWardrobe(data.wardrobe)}
        ${this.renderPortfolio(data.portfolioTabs)}
        ${this.renderSchedule()}
        ${this.renderReviews()}
      </main>
      ${this.renderReviews()}
      ${this.renderFooter(data.footer)}
      ${this.renderBookingModal()}
      ${this.renderLightbox()}
    `;
  };
