window.components = window.components || {};
window.components.renderBookingModal = function () {
    return `
      <div class="modal" id="bookingModal" aria-hidden="true">
        <div class="modal-panel" data-lenis-prevent role="dialog" aria-modal="true" aria-labelledby="modalTitle">
          <button type="button" class="modal-close" id="modalClose" aria-label="Close booking form">&times;</button>
          <div id="formView">
            <p class="eyebrow">BOOK THE DYNASTY</p>
            <h2 id="modalTitle">The court is<br><em>in session.</em></h2>
            <p class="form-intro">Tell us a little about your plans. We reply within 48 hours.</p>
            <form id="bookingForm">
              <div class="form-row"><label>Your name<input name="name" required autocomplete="name" placeholder="Your name"></label>
              <label>Email address<input name="email" type="email" required autocomplete="email" placeholder="you@example.com"></label></div>
              <div class="form-row"><label>Service<select name="service" id="serviceSelect" required>
                <option value="">Choose a service</option>
                <option>Entertainment &amp; hosting</option>
                <option>Modelling</option>
                <option>Atelier designer</option>
                <option>Other</option>
              </select></label>
              <label>Event date<input name="date" type="date"></label></div>
              <label>Tell us more<textarea name="message" rows="3" required placeholder="Venue, occasion, brief, budget&hellip;"></textarea></label>
              <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" aria-hidden="true" class="form-honeypot">
              <button type="submit" class="pill-btn dark" id="submitBtn">Send enquiry <b aria-hidden="true">&rarr;</b></button>
              <p class="form-error" id="bookingError" role="alert"></p>
              <p class="form-note">Your details are used only to respond to this enquiry.</p>
            </form>
          </div>
          <div class="success-view" id="successView" hidden>
            <p class="eyebrow">ENQUIRY RECEIVED</p>
            <h2>Thank you.<br><em>The court will be in touch.</em></h2>
            <p id="successCopy">Request received. The court will be in touch within 48 hours.</p>
            <button type="button" class="pill-btn dark" id="successClose">Close <b aria-hidden="true">&times;</b></button>
          </div>
        </div>
      </div>
    `;
  };

window.components.renderLightbox = function () {
    return `
      <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-modal="true" aria-label="Portfolio viewer" data-lenis-prevent>
        <button type="button" class="lb-close" id="lbClose" aria-label="Close">&times;</button>
        <div class="lb-stage">
          <figure class="lb-media">
            <img id="lbImage" alt="">
            <video id="lbVideo" controls playsinline hidden></video>
          </figure>
          <aside class="lb-aside">
            <p class="lb-set" id="lbSet"></p>
            <h3 id="lbCaption"></h3>
            <p class="lb-count" id="lbCount"></p>
            <div class="lb-nav">
              <button type="button" class="lb-prev" id="lbPrev" aria-label="Previous">&#8592;</button>
              <button type="button" class="lb-next" id="lbNext" aria-label="Next">&#8594;</button>
            </div>
            <button type="button" class="pill-btn lb-book" id="lbBook">Book the Dynasty <b aria-hidden="true">&rarr;</b></button>
          </aside>
        </div>
      </div>
    `;
  };
