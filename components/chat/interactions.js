/* Chat assistant: a scripted helper with three options. No AI or external service. */
(function () {
  window.LiDynasty = window.LiDynasty || {};
  window.LiDynasty.modules = window.LiDynasty.modules || {};

  const OPTIONS = [
    { id: 'enquire', label: 'Make an enquiry' },
    { id: 'next-show', label: 'When is the next show?' },
    { id: 'performances', label: 'What kind of performances?' }
  ];

  // Today's date in Cape Town, as YYYY-MM-DD (matches the schedule's date format).
  const todayInCapeTown = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Johannesburg' }).format(new Date());

  function nextShow() {
    const today = todayInCapeTown();
    return (window.__siteData?.schedule || [])
      .filter((event) => event.date >= today)
      .sort((a, b) => a.date.localeCompare(b.date))[0];
  }

  const ANSWERS = {
    'next-show': () => {
      const esc = window.LiDynasty.escapeHtml;
      const event = nextShow();
      if (event) {
        const [y, m, d] = event.date.split('-').map(Number);
        const when = new Date(y, m - 1, d).toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' });
        return {
          html: `<p>The next public date is <strong>${esc(event.title)}</strong> on ${when}${event.time ? ` at ${esc(event.time)}` : ''}${event.venue ? `, ${esc(event.venue)}` : ''}.</p>`,
          actions: [{ id: 'calendar', label: 'See the calendar', primary: true }, { id: 'book-date', label: 'Book a private date' }]
        };
      }
      return {
        html: ['<p>No public dates are announced just yet. New shows go up on the calendar as soon as they&rsquo;re confirmed.</p>', '<p>In the meantime she&rsquo;s taking private bookings for brunches, show nights and events.</p>'],
        actions: [{ id: 'book-date', label: 'Book a private date', primary: true }, { id: 'calendar', label: 'See the calendar' }]
      };
    },
    performances: () => ({
      html: [
        '<p>She does a bit of everything:</p>',
        '<p><strong>Entertainment</strong>: hosting and live performance for brunches, show nights and private events.</p>'
          + '<p><strong>Ballroom</strong>: walking the Runway and Realness categories at balls.</p>'
          + '<p><strong>Modelling</strong>: runway, editorial and campaign work, including DAF Fashion Show and Sun Met 2026.</p>'
          + '<p><strong>Atelier</strong>: couture commissions, with a first collection on the way.</p>'
      ],
      actions: [{ id: 'reel', label: 'Watch the reel', primary: true }, { id: 'work', label: 'See the work' }, { id: 'enquire', label: 'Make an enquiry' }]
    })
  };

  function initChat() {
    if (document.querySelector('.ld-chat')) return;
    const root = document.createElement('div');
    root.className = 'ld-chat';
    root.innerHTML = `
      <button type="button" class="ld-chat-launcher" aria-expanded="false" aria-controls="ldChatPanel">
        <span class="ld-chat-avatar" aria-hidden="true"><img src="assets/brand/li-dynasty-logo-navy-small.png" alt=""></span>
        <span class="ld-chat-launcher-label">Chat with us</span>
      </button>
      <div class="ld-chat-panel" id="ldChatPanel" role="dialog" aria-label="Ask The Li Dynasty" data-lenis-prevent>
        <header class="ld-chat-head">
          <span class="ld-chat-avatar" aria-hidden="true"><img src="assets/brand/li-dynasty-logo-navy-small.png" alt=""></span>
          <div class="ld-chat-head-text"><strong>The Li Dynasty</strong><small>Bookings &amp; enquiries</small></div>
          <button type="button" class="ld-chat-close" aria-label="Close chat">&times;</button>
        </header>
        <div class="ld-chat-log" role="log" aria-live="polite"><p class="ld-chat-day">Today</p></div>
        <div class="ld-chat-replies" aria-label="Quick replies"></div>
      </div>
    `;
    document.body.appendChild(root);

    const launcher = root.querySelector('.ld-chat-launcher');
    const log = root.querySelector('.ld-chat-log');
    const tray = root.querySelector('.ld-chat-replies');
    let started = false;
    let busy = false;

    const scrollLog = () => { log.scrollTop = log.scrollHeight; };
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

    const addMessage = (html, from = 'house') => {
      const message = document.createElement('div');
      message.className = `ld-chat-msg from-${from}`;
      message.innerHTML = html;
      const previous = log.lastElementChild;
      if (previous && previous.classList.contains(`from-${from}`)) message.classList.add('is-continued');
      log.appendChild(message);
      scrollLog();
      return message;
    };
    const houseSays = async (html) => {
      const typing = addMessage('<span class="ld-chat-typing" aria-label="Typing"><i></i><i></i><i></i></span>');
      typing.classList.add('is-typing');
      await wait(700);
      typing.remove();
      addMessage(html);
    };
    const addActions = (actions) => {
      tray.replaceChildren();
      const group = tray;
      actions.forEach((action) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `ld-chat-option${action.primary ? ' is-primary' : ''}`;
        button.textContent = action.label;
        button.addEventListener('click', () => choose(action));
        group.appendChild(button);
      });
      scrollLog();
    };

    const open = () => {
      root.classList.add('is-open');
      launcher.setAttribute('aria-expanded', 'true');
      if (!started) {
        started = true;
        houseSays('<p>Hi there, welcome to The Li Dynasty.</p>')
          .then(() => houseSays('<p>How can we help you today?</p>'))
          .then(() => addActions(OPTIONS));
      }
      setTimeout(() => (tray.querySelector('.ld-chat-option') || root.querySelector('.ld-chat-close')).focus(), 450);
    };
    const close = () => {
      if (!root.classList.contains('is-open')) return;
      root.classList.remove('is-open');
      launcher.setAttribute('aria-expanded', 'false');
      launcher.focus({ preventScroll: true });
    };
    const goTo = (selector) => {
      close();
      const target = document.querySelector(selector);
      if (!target) return;
      if (window.__liDynastyLenis) window.__liDynastyLenis.scrollTo(target, { offset: -80 });
      else target.scrollIntoView({ behavior: 'smooth' });
    };

    async function choose(action) {
      if (busy) return;
      busy = true;
      tray.replaceChildren();
      addMessage(window.LiDynasty.escapeHtml(action.label), 'visitor');
      try {
        if (action.id === 'enquire' || action.id === 'book-date') {
          await houseSays('<p>Lovely. I&rsquo;ll open the enquiry form for you now.</p>');
          await wait(500);
          close();
          window.LiDynasty.modules.modals?.openBooking('');
          addActions(OPTIONS);
        } else if (action.id === 'calendar') {
          goTo('#schedule');
          addActions(OPTIONS);
        } else if (action.id === 'work') {
          goTo('#portfolio');
          addActions(OPTIONS);
        } else if (action.id === 'reel') {
          close();
          document.querySelector('[data-reel]')?.click();
          addActions(OPTIONS);
        } else if (ANSWERS[action.id]) {
          const answer = ANSWERS[action.id]();
          for (const part of [].concat(answer.html)) await houseSays(part);
          await wait(350);
          await houseSays('<p>Can I help with anything else?</p>');
          addActions([...answer.actions, ...OPTIONS.filter((option) => option.id !== action.id && !answer.actions.some((a) => a.id === option.id))]);
        }
      } finally {
        busy = false;
      }
    }

    launcher.addEventListener('click', open);
    root.querySelector('.ld-chat-close').addEventListener('click', close);
    document.addEventListener('keydown', (event) => { if (event.key === 'Escape') close(); });

    // Appear once the visitor scrolls past the top of the hero, so it never covers the opening view.
    const reveal = () => root.classList.toggle('is-ready', window.scrollY > window.innerHeight * 0.45 || root.classList.contains('is-open'));
    window.addEventListener('scroll', reveal, { passive: true });
    reveal();
  }

  window.LiDynasty.modules.chat = { init: initChat };
}());
