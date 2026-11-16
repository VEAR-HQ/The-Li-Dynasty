window.components = window.components || {};
window.components.renderFooter = function (footer) {
    return `
      <footer class="footer">
        <div class="container">
          <div class="footer-cta">
            <p class="eyebrow">${footer.eyebrow}</p>
            <h2>Ready to <em>reign?</em><br>Let’s book.</h2>
            <button type="button" class="pill-btn light" data-book>Start an enquiry <b aria-hidden="true">&rarr;</b></button>
          </div>
          <div class="footer-links">
            <div>
              <span class="wordmark">THE LI DYNASTY</span>
              <p>Premium entertainment, modelling and atelier designer couture.<br>Cape Town, South Africa.</p>
            </div>
            ${footer.links.map((group) => `
              <div>
                <b>${group.title}</b>
                ${group.items.map((item) => `<a href="${item.href}">${item.label}</a>`).join('')}
              </div>
            `).join('')}
          </div>
          <div class="footer-bottom">
            <span>© 2026 The Li Dynasty. All rights reserved.</span>
            <span>MADE IN CAPE TOWN</span>
          </div>
        </div>
        <a class="footer-back-to-top" href="#home" aria-label="Back to the top">
          <span aria-hidden="true">&uarr;</span>
        </a>
        <div class="watermark">DYNASTY</div>
      </footer>
    `;
  };

