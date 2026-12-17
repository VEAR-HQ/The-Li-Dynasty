/* Event list, calendar rendering, and schedule controls. */
(() => {
  const { $, $$, escapeHtml: esc } = window.LiDynasty;
  const EVENTS_PER_PAGE = 3;
  const DAY_NAMES = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  let selectedFilter = 'all';
  let selectedDate = '';
  let monthCursor = startOfMonth(new Date());
  let eventPageIndex = 0;

  // Dates are stored as YYYY-MM-DD and treated as local calendar days (no UTC shift).
  function parseDate(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d);
  }
  function toIso(date) {
    return [date.getFullYear(), String(date.getMonth() + 1).padStart(2, '0'), String(date.getDate()).padStart(2, '0')].join('-');
  }
  function startOfMonth(date) {
    return new Date(date.getFullYear(), date.getMonth(), 1);
  }
  function todayIso() {
    return toIso(new Date());
  }

  function matchesFilter(event) {
    return selectedFilter === 'all' || event.service === selectedFilter;
  }
  // The list shows the selected day, or otherwise every upcoming event in date order.
  function getListedEvents() {
    const today = todayIso();
    return window.__siteData.schedule
      .filter(matchesFilter)
      .filter((event) => (selectedDate ? event.date === selectedDate : event.date >= today))
      .sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  }

  function renderEventList() {
    const list = $('#eventList');
    const heading = $('#eventHeading');
    const moreButton = $('#eventsMore');
    if (!list) return;
    const events = getListedEvents();
    const pageCount = Math.ceil(events.length / EVENTS_PER_PAGE);
    const visibleEvents = events.slice(eventPageIndex * EVENTS_PER_PAGE, (eventPageIndex + 1) * EVENTS_PER_PAGE);

    if (heading) {
      heading.textContent = selectedDate
        ? parseDate(selectedDate).toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' }).toUpperCase()
        : 'UPCOMING DATES';
    }

    if (!events.length) {
      list.innerHTML = `
        <div class="event-empty">
          <p>${selectedDate ? 'No public events on this date — it may be free for a private booking.' : 'New dates are announced soon.'}</p>
          <button type="button" class="events-book" data-book-date="${selectedDate}">${selectedDate ? 'Enquire about this date' : 'Book a private date'} <span aria-hidden="true">&rarr;</span></button>
        </div>`;
    } else {
      list.innerHTML = visibleEvents.map((event) => {
        const date = parseDate(event.date);
        return `
          <article class="event${event.date < todayIso() ? ' event-past' : ''}">
            <div class="event-date">${date.getDate()}</div>
            <div>
              <small>${date.toLocaleDateString('en-ZA', { month: 'short', year: 'numeric' }).toUpperCase()}</small>
              <h3>${esc(event.title)}</h3>
              <p>${esc(event.service)} · ${esc(event.time)}</p>
              <span>${esc(event.venue)}</span>
            </div>
          </article>`;
      }).join('');
    }
    list.setAttribute('aria-busy', 'false');

    list.querySelector('[data-book-date]')?.addEventListener('click', (e) => {
      const date = e.currentTarget.dataset.bookDate;
      window.LiDynasty.modules.modals.openBooking('', date && date >= todayIso() ? date : '');
    });

    if (moreButton) {
      moreButton.hidden = pageCount <= 1 && !selectedDate;
      if (selectedDate) moreButton.textContent = 'Show all upcoming dates';
      else moreButton.textContent = eventPageIndex < pageCount - 1 ? 'See more' : 'Back to the first dates';
    }
  }

  function renderCalendar() {
    const monthLabel = $('#monthLabel');
    const calendarGrid = $('#calendarGrid');
    if (!monthLabel || !calendarGrid) return;

    monthLabel.textContent = new Intl.DateTimeFormat('en-ZA', { month: 'long', year: 'numeric' }).format(monthCursor);

    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const totalDays = new Date(year, month + 1, 0).getDate();
    const leadingDays = (new Date(year, month, 1).getDay() + 6) % 7;
    const today = todayIso();
    const eventsByDate = new Map();
    window.__siteData.schedule.filter(matchesFilter).forEach((event) => {
      eventsByDate.set(event.date, (eventsByDate.get(event.date) || 0) + 1);
    });

    const cells = DAY_NAMES.map((name) => `<span class="day-name" aria-hidden="true">${name}</span>`);
    for (let i = 0; i < leadingDays; i += 1) cells.push('<span class="calendar-empty"></span>');
    for (let day = 1; day <= totalDays; day += 1) {
      const iso = toIso(new Date(year, month, day));
      const count = eventsByDate.get(iso) || 0;
      const classes = ['calendar-day'];
      if (count) classes.push('has-event');
      if (iso === today) classes.push('today');
      if (iso === selectedDate) classes.push('selected');
      if (iso < today) classes.push('past');
      const label = parseDate(iso).toLocaleDateString('en-ZA', { weekday: 'long', day: 'numeric', month: 'long' })
        + (count ? `, ${count} event${count > 1 ? 's' : ''}` : '');
      cells.push(`<button type="button" class="${classes.join(' ')}" data-date="${iso}" aria-label="${label}" aria-pressed="${iso === selectedDate}">${day}${count ? '<span class="dot" aria-hidden="true"></span>' : ''}</button>`);
    }
    calendarGrid.innerHTML = cells.join('');
  }

  function refresh() {
    renderCalendar();
    renderEventList();
  }

  function initSchedule() {
    const eventList = $('#eventList');
    const moreButton = $('#eventsMore');
    let eventTransitionTimer;
    const cancelEventListTransition = () => {
      clearTimeout(eventTransitionTimer);
      eventList?.classList.remove('is-transitioning');
      if (moreButton) moreButton.disabled = false;
    };

    moreButton?.addEventListener('click', () => {
      cancelEventListTransition();
      if (selectedDate) {
        selectedDate = '';
        eventPageIndex = 0;
        refresh();
        return;
      }
      const lastPage = Math.max(0, Math.ceil(getListedEvents().length / EVENTS_PER_PAGE) - 1);
      moreButton.disabled = true;
      eventList?.classList.add('is-transitioning');
      eventList?.setAttribute('aria-busy', 'true');
      eventTransitionTimer = setTimeout(() => {
        eventPageIndex = eventPageIndex >= lastPage ? 0 : eventPageIndex + 1;
        renderEventList();
        requestAnimationFrame(() => {
          eventList?.classList.remove('is-transitioning');
          moreButton.disabled = false;
        });
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240);
    });

    $('#calendarGrid')?.addEventListener('click', (event) => {
      const button = event.target.closest('button[data-date]');
      if (!button) return;
      cancelEventListTransition();
      selectedDate = selectedDate === button.dataset.date ? '' : button.dataset.date;
      eventPageIndex = 0;
      refresh();
    });

    const shiftMonth = (delta) => {
      cancelEventListTransition();
      monthCursor = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + delta, 1);
      renderCalendar();
    };
    $('#prevMonth')?.addEventListener('click', () => shiftMonth(-1));
    $('#nextMonth')?.addEventListener('click', () => shiftMonth(1));

    $$('.filters button').forEach((button) => {
      button.addEventListener('click', () => {
        cancelEventListTransition();
        selectedFilter = button.dataset.filter;
        eventPageIndex = 0;
        $$('.filters button').forEach((filterButton) => {
          const active = filterButton === button;
          filterButton.classList.toggle('active', active);
          filterButton.setAttribute('aria-pressed', String(active));
        });
        refresh();
      });
    });

    refresh();
  }

  window.LiDynasty.modules.schedule = { init: initSchedule };
})();
