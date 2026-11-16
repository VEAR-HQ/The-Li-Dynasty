/* Booking dialog behavior and form feedback. */
(() => {
  const { $, $$ } = window.LiDynasty;
  let modal;
  let bookingForm;

  // Booking dialog
  function openBooking(service = '') {
    if (!modal) return;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    $('#formView').hidden = false;
    $('#successView').hidden = true;
    if (service) $('#serviceSelect').value = service;
    $('#modalClose')?.focus();
  }
  function closeBooking() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
  }
  function initBookingModal() {
    modal = $('#bookingModal');
    bookingForm = $('#bookingForm');
    $$('[data-book]').forEach((button) => {
      button.addEventListener('click', () => openBooking(button.dataset.book || ''));
    });

    $$('.service-card[data-service]').forEach((card) => {
      card.addEventListener('click', (event) => {
        if (event.target.closest('button')) return;
        openBooking(card.dataset.service || '');
      });
    });

    $('#modalClose')?.addEventListener('click', closeBooking);
    $('#successClose')?.addEventListener('click', closeBooking);
    modal?.addEventListener('click', (event) => {
      if (event.target === modal) closeBooking();
    });

    bookingForm?.addEventListener('submit', async (event) => {
      event.preventDefault();
      const submitBtn = $('#submitBtn');
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending…';
      await new Promise((resolve) => setTimeout(resolve, 650));
      $('#formView').hidden = true;
      $('#successView').hidden = false;
      submitBtn.disabled = false;
      submitBtn.innerHTML = 'Send enquiry <b aria-hidden="true">&rarr;</b>';
      bookingForm.reset();
    });
  }

  window.LiDynasty.modules.modals = { init: initBookingModal, closeBooking };
})();
