window.components = window.components || {};
window.components.renderHeader = function (navLinks) {
    return `
      <header class="header" id="siteHeader">
        <a class="wordmark" href="#home" aria-label="The Li Dynasty home">
          <img class="nav-logo" src="assets/brand/li-dynasty-logo-navy.png" alt="">
          <span>THE LI DYNASTY</span>
        </a>
        <nav class="desktop-nav" aria-label="Main navigation">
          ${navLinks.map((link) => `<a href="${link.href}">${link.label}</a>`).join('')}
        </nav>
        <div class="header-right">
          <span class="clock" id="clock">CAPE TOWN · --:--</span>
          <button type="button" class="menu-trigger" id="menuOpen" aria-label="Open navigation" aria-expanded="false" aria-controls="menuOverlay">
            Menu <span class="menu-icon" aria-hidden="true"><i></i><i></i><i></i></span>
          </button>
        </div>
      </header>
    `;
  };

