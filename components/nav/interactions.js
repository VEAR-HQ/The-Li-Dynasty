/* Mobile navigation state and keyboard controls. */
(() => {
  const { $, $$ } = window.LiDynasty;

  // Navigation state
  function openMenu() {
    const menu = $('#menuOverlay');
    const trigger = $('#menuOpen');
    if (!menu) return;
    if (menu.classList.contains('open')) {
      closeMenu();
      return;
    }
    menu.classList.add('open');
    menu.setAttribute('aria-hidden', 'false');
    trigger?.setAttribute('aria-expanded', 'true');
    trigger?.setAttribute('aria-label', 'Close navigation');
    document.body.classList.add('lock');
    document.body.classList.add('menu-open');
    $('#menuClose')?.focus();
  }
  function closeMenu() {
    const menu = $('#menuOverlay');
    const trigger = $('#menuOpen');
    if (!menu) return;
    menu.classList.remove('open');
    menu.setAttribute('aria-hidden', 'true');
    trigger?.setAttribute('aria-expanded', 'false');
    trigger?.setAttribute('aria-label', 'Open navigation');
    document.body.classList.remove('lock');
    document.body.classList.remove('menu-open');
    trigger?.focus();
  }
  function initMenu() {
    $('#menuOpen')?.addEventListener('click', openMenu);
    $('#menuClose')?.addEventListener('click', closeMenu);
    $$('#menuOverlay a').forEach((link) => link.addEventListener('click', closeMenu));
    $$('#menuOverlay [data-book]').forEach((button) => button.addEventListener('click', closeMenu));
    document.addEventListener('pointerdown', (event) => {
      const menu = $('#menuOverlay');
      const trigger = $('#menuOpen');
      if (
        menu?.classList.contains('open') &&
        $('#siteHeader')?.classList.contains('scrolled') &&
        !menu.contains(event.target) &&
        !trigger?.contains(event.target)
      ) {
        closeMenu();
      }
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
        window.LiDynasty.modules.modals.closeBooking();
        window.LiDynasty.modules.portfolio.closeLightbox();
      }
    });
  }

  window.LiDynasty.modules.navigation = { init: initMenu };
})();
