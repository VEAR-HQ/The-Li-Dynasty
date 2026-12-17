window.components = window.components || {};
window.components.renderReviews = function (testimonials = []) {
  const esc = window.LiDynasty.escapeHtml;
  const stars = (rating = 5) => {
    const value = Math.max(1, Math.min(5, Number(rating) || 5));
    return '★'.repeat(value) + '☆'.repeat(5 - value);
  };
  const cards = testimonials.map((item) => `
    <article class="review-card">
      <span class="review-stars" aria-label="${Math.max(1, Math.min(5, Number(item.rating) || 5))} out of 5 stars">${stars(item.rating)}</span>
      <p>“${esc(item.quote)}”</p>
      <small class="review-meta">${esc(item.name)}${item.context ? ` · ${esc(item.context)}` : ''}</small>
    </article>
  `).join('');

  return `
    <section class="reviews-section section-cream" id="reviews">
      <div class="container">
        <div class="reviews-heading">
          <p class="eyebrow">A NOTE FROM THE HOUSE</p>
          <h2>Words that <em>remain.</em></h2>
          <p class="reviews-intro">Hosted a night with The Li Dynasty? Leave a few words for the house.</p>
        </div>
        <div class="reviews-layout">
          <div class="reviews-list" id="reviewsList">
            ${cards || `
            <article class="review-empty" id="reviewEmpty">
              <span class="review-empty-mark" aria-hidden="true">&ldquo;</span>
              <p>Every show leaves a story. <em>Tell yours.</em></p>
              <small>Notes are read by the house before they appear here.</small>
            </article>`}
          </div>
          <form class="review-form" id="reviewForm">
            <p class="eyebrow">LEAVE A REVIEW</p>
            <label for="reviewName">Your name</label>
            <input id="reviewName" name="name" type="text" maxlength="60" placeholder="Name" autocomplete="name" required>
            <label for="reviewContext">Occasion <span class="review-optional">(optional)</span></label>
            <input id="reviewContext" name="context" type="text" maxlength="80" placeholder="e.g. Birthday brunch, Cape Town">
            <label for="reviewRating">Your rating</label>
            <select id="reviewRating" name="rating" required>
              <option value="5">★★★★★ — Excellent</option>
              <option value="4">★★★★☆ — Very good</option>
              <option value="3">★★★☆☆ — Good</option>
              <option value="2">★★☆☆☆ — Could be better</option>
              <option value="1">★☆☆☆☆ — Needs improvement</option>
            </select>
            <label for="reviewMessage">Your experience</label>
            <textarea id="reviewMessage" name="message" rows="4" maxlength="600" placeholder="Write your note..." required></textarea>
            <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="form-honeypot">
            <button class="pill-btn dark" type="submit" id="reviewSubmit">Submit your review <b aria-hidden="true">→</b></button>
                        <p class="review-feedback" id="reviewFeedback" role="status"></p>
          </form>
        </div>
      </div>
    </section>`;
};
