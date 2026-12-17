/* Booking dialog behavior and enquiry submission. */
(() => {
  const { $, $$ } = window.LiDynasty;
  let modal;
  let bookingForm;
  let lastFocus;

  const SUBMIT_LABEL = 'Send enquiry <b aria-hidden="true">&rarr;</b>';

  // Booking dialog
  function openBooking(service = '', date = '') {
    if (!modal) return;
    lastFocus = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lock');
    document.documentElement.classList.add('lock');
    window.__liDynastyLenis?.stop();
    $('#formView').hidden = false;
    $('#successView').hidden = true;
    $('#bookingError').textContent = '';
    if (service) $('#serviceSelect').value = service;
    if (date) bookingForm.elements.date.value = date;
    $('#modalClose')?.focus();
  }
  function closeBooking() {
    if (!modal || !modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lock');
    document.documentElement.classList.remove('lock');
    window.__liDynastyLenis?.start();
    lastFocus?.focus?.();
  }

  function showSuccess(mode) {
    const successCopy = $('#successCopy');
    if (successCopy) {
      successCopy.textContent = mode === 'mailto'
        ? 'Your email app should now open with your enquiry filled in. Press send there and the court will be in touch within 48 hours.'
        : 'Request received. The court will be in touch within 48 hours.';
    }
    $('#formView').hidden = true;
    $('#successView').hidden = false;
    $('#successClose')?.focus();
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

    // Keep keyboard focus inside the open dialog.
    modal?.addEventListener('keydown', (event) => {
      if (event.key !== 'Tab') return;
      const focusable = [...modal.querySelectorAll('button, input:not(.form-honeypot), select, textarea, a[href]')]
        .filter((el) => !el.disabled && el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    });

    bookingForm?.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (bookingForm.elements._gotcha?.value) return; // spam honeypot
      const submitBtn = $('#submitBtn');
      const errorEl = $('#bookingError');
      const data = new FormData(bookingForm);
      const fields = {
        name: String(data.get('name') || '').trim(),
        email: String(data.get('email') || '').trim(),
        service: data.get('service'),
        date: data.get('date'),
        message: String(data.get('message') || '').trim()
      };
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending…';
      errorEl.textContent = '';
      try {
        const mode = await window.LiDynasty.sendForm(`Booking enquiry: ${fields.service} — ${fields.name}`, fields);
        bookingForm.reset();
        showSuccess(mode);
      } catch (error) {
        console.error(error);
        const email = window.siteSettings?.email;
        errorEl.innerHTML = `Sorry, the enquiry could not be sent. Please try again${email ? `, or email <a href="mailto:${email}">${email}</a>` : ''}.`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.innerHTML = SUBMIT_LABEL;
      }
    });
  }

  window.LiDynasty.modules.modals = { init: initBookingModal, openBooking, closeBooking };
})();
