window.components = window.components || {};
window.components.renderReviews = function () {
  return `
    <section class="reviews-section section-cream" id="reviews">
      <div class="container">
        <div class="reviews-heading">
          <p class="eyebrow">A NOTE FROM THE HOUSE</p>
          <h2>Words that <em>remain.</em></h2>
          <p class="reviews-intro">Have you experienced The Li Dynasty? Share a few words about your experience.</p>
        </div>
        <div class="reviews-layout">
          <div class="reviews-list" id="reviewsList" aria-live="polite">
            <article class="review-empty" id="reviewEmpty">
              <span class="review-stars" aria-label="Five stars">★★★★★</span>
              <p>Your words could be featured here.</p>
              <small>Be the first to leave a note for the house.</small>
            </article>
          </div>
          <form class="review-form" id="reviewForm">
            <p class="eyebrow">LEAVE A REVIEW</p>
            <label for="reviewName">Your name</label>
            <input id="reviewName" name="name" type="text" maxlength="60" placeholder="Name" required>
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
            <button class="pill-btn dark" type="submit">Submit your review <b aria-hidden="true">→</b></button>
            <p class="review-note">This is a front-end preview. Reviews are not published or stored until a review service or backend is connected.</p>
            <p class="review-feedback" id="reviewFeedback" role="status"></p>
          </form>
        </div>
      </div>
    </section>`;
};
