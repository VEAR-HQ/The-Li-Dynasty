/* Review submission: sent to the house for approval, never published automatically. */
(() => {
  function initReviews() {
    const form = document.getElementById('reviewForm');
    const feedback = document.getElementById('reviewFeedback');
    const submit = document.getElementById('reviewSubmit');
    if (!form) return;
    const submitLabel = submit?.innerHTML;

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      if (form.elements._gotcha?.value) return; // spam honeypot
      const data = new FormData(form);
      const fields = {
        name: String(data.get('name') || '').trim(),
        occasion: String(data.get('context') || '').trim(),
        rating: `${Math.max(1, Math.min(5, Number(data.get('rating')) || 5))} / 5`,
        review: String(data.get('message') || '').trim()
      };
      if (!fields.name || !fields.review) {
        if (feedback) feedback.textContent = 'Please complete your name and review.';
        return;
      }
      if (submit) { submit.disabled = true; submit.textContent = 'Sending…'; }
      try {
        const mode = await window.LiDynasty.sendForm(`New review from ${fields.name}`, fields);
        form.reset();
        if (feedback) {
          feedback.textContent = mode === 'mailto'
            ? 'Your email app should now open with your review. Press send there — thank you.'
            : 'Thank you. Your review has been sent to the house and will appear once approved.';
        }
      } catch (error) {
        console.error(error);
        if (feedback) feedback.textContent = 'Sorry, your review could not be sent. Please try again.';
      } finally {
        if (submit) { submit.disabled = false; submit.innerHTML = submitLabel; }
      }
    });
  }

  window.LiDynasty.modules.reviews = { init: initReviews };
})();
