/* Event list, calendar rendering, and schedule controls. */
(() => {
  const { $, $$ } = window.LiDynasty;
  let selectedFilter = 'all';
  let monthCursor = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
  let eventPageIndex = 0;
  const EVENTS_PER_PAGE = 3;

  // Event filtering
  function getFilteredEvents() {
    return window.__siteData.schedule.filter((event) => {
      if (selectedFilter === 'all') return true;
      return event.service === selectedFilter;
    });
  }
  function renderEventList() {
    const list = $('#eventList');
    if (!list) return;
    const events = getFilteredEvents();
    const start = eventPageIndex * EVENTS_PER_PAGE;
    const visibleEvents = events.slice(start, start + EVENTS_PER_PAGE);
    const moreButton = $('#eventsMore');
    list.innerHTML = visibleEvents.map((event) => `
      <article class="event">
        <div class="event-date">${new Date(event.date).getDate()}</div>
        <div>
          <small>${new Date(event.date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }).toUpperCase()}</small>
          <h3>${event.title}</h3>
          <p>${event.service} · ${event.time}</p>
          <span>${event.venue}</span>
        </div>
      </article>
    `).join('');
    list.setAttribute('aria-busy', 'false');
    if (moreButton) {
      moreButton.hidden = events.length === 0;
      moreButton.textContent = eventPageIndex < Math.ceil(events.length / EVENTS_PER_PAGE) - 1
        ? 'See more'
        : 'Return to today';
    }
  }

  // Monthly calendar
  function renderCalendar() {
    const monthLabel = $('#monthLabel');
    const calendarGrid = $('#calendarGrid');
    if (!monthLabel || !calendarGrid) return;

    const monthName = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(monthCursor);
    monthLabel.textContent = monthName;

    const firstDay = new Date(monthCursor.getFullYear(), monthCursor.getMonth(), 1);
    const totalDays = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 0).getDate();
    const leadingDays = (firstDay.getDay() + 6) % 7;
    const days = [];

    for (let i = 0; i < leadingDays; i += 1) days.push('');
    for (let day = 1; day <= totalDays; day += 1) days.push(day);

    const today = new Date();
    const isCurrentMonth = today.getFullYear() === monthCursor.getFullYear()
      && today.getMonth() === monthCursor.getMonth();
    const eventDates = new Set(getFilteredEvents()
      .map((event) => new Date(event.date))
      .filter((date) => date.getFullYear() === monthCursor.getFullYear() && date.getMonth() === monthCursor.getMonth())
      .map((date) => date.getDate()));

    calendarGrid.innerHTML = days.map((day) => {
      if (!day) return '<span class="calendar-empty"></span>';
      const classes = ['calendar-day'];
      if (eventDates.has(Number(day))) classes.push('has-event');
      if (isCurrentMonth && Number(day) === today.getDate()) classes.push('today');
      const active = classes.join(' ');
      return `<button type="button" class="${active}" data-date="${day}">${day}</button>`;
    }).join('');
  }

  // Calendar controls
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
      const eventCount = getFilteredEvents().length;
      const lastPage = Math.max(0, Math.ceil(eventCount / EVENTS_PER_PAGE) - 1);
      if (eventPageIndex >= lastPage) {
        const today = new Date();
        monthCursor = new Date(today.getFullYear(), today.getMonth(), 1);
        selectedFilter = 'all';
        eventPageIndex = 0;
        $$('#filters button').forEach((button) => {
          button.classList.toggle('active', button.dataset.filter === 'all');
        });
        renderCalendar();
        renderEventList();
        return;
      }

      moreButton.disabled = true;
      eventList?.classList.add('is-transitioning');
      eventList?.setAttribute('aria-busy', 'true');
      eventTransitionTimer = setTimeout(() => {
        eventPageIndex += 1;
        renderEventList();
        requestAnimationFrame(() => {
          eventList?.classList.remove('is-transitioning');
          moreButton.disabled = false;
        });
      }, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 240);
    });

    $('#prevMonth')?.addEventListener('click', () => {
      cancelEventListTransition();
      monthCursor = new Date(monthCursor.getFullYear(), monthCursor.getMonth() - 1, 1);
      eventPageIndex = 0;
      renderCalendar();
      renderEventList();
    });

    $('#nextMonth')?.addEventListener('click', () => {
      cancelEventListTransition();
      monthCursor = new Date(monthCursor.getFullYear(), monthCursor.getMonth() + 1, 1);
      eventPageIndex = 0;
      renderCalendar();
      renderEventList();
    });

    $$('.filters button').forEach((button) => {
      button.addEventListener('click', () => {
        cancelEventListTransition();
        selectedFilter = button.dataset.filter;
        eventPageIndex = 0;
        $$('.filters button').forEach((filterButton) => {
          filterButton.classList.toggle('active', filterButton === button);
        });
        renderCalendar();
        renderEventList();
      });
    });

    renderCalendar();
    renderEventList();
  }

  window.LiDynasty.modules.schedule = { init: initSchedule };
})();
