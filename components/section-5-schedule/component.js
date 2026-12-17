window.components = window.components || {};
window.components.renderSchedule = function () {
    return `
      <section class="schedule section-ivory" id="schedule">
        <div class="container">
          <p class="eyebrow reveal">05 / THE COURT CALENDAR</p>
          <h2 class="reveal">Catch her <em>live.</em></h2>
          <div class="schedule-layout">
            <div class="calendar-panel reveal">
              <div class="filters" id="filters">
                <button type="button" class="active" data-filter="all">All</button>
                <button type="button" data-filter="Entertainment">Entertainment</button>
                <button type="button" data-filter="Modelling">Modelling</button>
                <button type="button" data-filter="Atelier designer">Atelier designer</button>
              </div>
              <div class="calendar-head">
                <button type="button" id="prevMonth" aria-label="Previous month">&#8249;</button>
                <strong id="monthLabel"></strong>
                <button type="button" id="nextMonth" aria-label="Next month">&#8250;</button>
              </div>
              <div class="calendar-grid" id="calendarGrid"></div>
            </div>
            <div class="events-panel reveal">
              <p class="eyebrow" id="eventHeading">UPCOMING DATES</p>
              <div id="eventList" aria-live="polite" aria-busy="false"></div>
              <button type="button" class="events-more" id="eventsMore">See more</button>
            </div>
          </div>
        </div>
      </section>
    `;
  };

