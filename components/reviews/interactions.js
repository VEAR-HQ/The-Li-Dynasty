/* Session-only review preview submission. */
(() => {
  const { $, $$ } = window.LiDynasty;

  // Review preview form
  function initReviews() {
    const form = document.getElementById('reviewForm');
    const list = document.getElementById('reviewsList');
    const feedback = document.getElementById('reviewFeedback');
    if (!form || !list) return;
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get('name') || '').trim();
      const message = String(data.get('message') || '').trim();
      const rating = Math.max(1, Math.min(5, Number(data.get('rating')) || 5));
      if (!name || !message) {
        if (feedback) feedback.textContent = 'Please complete your name and review.';
        return;
      }
      document.getElementById('reviewEmpty')?.remove();
      const card = document.createElement('article');
      card.className = 'review-card';
      const stars = document.createElement('span');
      stars.className = 'review-stars';
      stars.textContent = '★'.repeat(rating) + '☆'.repeat(5 - rating);
      const copy = document.createElement('p');
      copy.textContent = '“' + message + '”';
      const meta = document.createElement('small');
      meta.className = 'review-meta';
      meta.textContent = name;
      card.append(stars, copy, meta);
      list.prepend(card);
      form.reset();
      if (feedback) feedback.textContent = 'Preview added for this session. Connect a review backend to publish it.';
    });
  }

  window.LiDynasty.modules.reviews = { init: initReviews };
})();
