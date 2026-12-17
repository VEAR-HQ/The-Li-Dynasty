/* Hero showreel: opens the full reel, with sound, in an overlay. */
(function () {
  window.LiDynasty = window.LiDynasty || {};
  window.LiDynasty.modules = window.LiDynasty.modules || {};

  function initReel() {
    const modal = document.getElementById('reelModal');
    const video = document.getElementById('reelVideo');
    if (!modal || !video) return;
    // Lift the overlay out of <main> so it layers above the fixed header.
    (document.getElementById('app') || document.body).appendChild(modal);
    let returnFocus = null;

    const open = () => {
      returnFocus = document.activeElement;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      window.__liDynastyLenis?.stop?.();
      video.currentTime = 0;
      video.play().catch(() => {});
      document.getElementById('reelClose')?.focus();
    };
    const close = (handOff = false) => {
      if (!modal.classList.contains('open')) return;
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      video.pause();
      // When handing off to the booking form, it keeps the page locked and owns focus.
      if (handOff) return;
      window.__liDynastyLenis?.start?.();
      returnFocus?.focus?.();
    };

    document.querySelectorAll('[data-reel]').forEach((button) => button.addEventListener('click', open));
    document.getElementById('reelClose')?.addEventListener('click', () => close());
    modal.addEventListener('click', (event) => { if (event.target === modal) close(); });
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });
    // The overlay's "Book" button opens the enquiry form: close the reel first.
    modal.querySelectorAll('[data-book]').forEach((button) => button.addEventListener('click', () => close(true)));
  }

  window.LiDynasty.modules.reel = { init: initReel };
}());
