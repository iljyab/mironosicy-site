(() => {
  const schedule = `<div class="row gy-4">

    <div class="col-12">
      <div class="service-item schedule-card position-relative">

        <h3 class="schedule-day">Будние дни</h3>

        <div class="schedule-entry">
          <time class="schedule-time" datetime="05:20">05:20</time>
          <div class="schedule-title">
            Полунощница, акафист, часы, обедница
          </div>
        </div>

      </div>
    </div>

    <div class="col-12">
      <div class="service-item schedule-card position-relative">

        <h3 class="schedule-day">
          Суббота, воскресенье и праздничные дни
        </h3>

        <div class="schedule-entry">
          <time class="schedule-time" datetime="17:00">17:00</time>
          <div class="schedule-title">
            Накануне - вечернее богослужение
          </div>
        </div>

        <div class="schedule-entry">
          <time class="schedule-time" datetime="08:00">08:00</time>
          <div class="schedule-title">
            Литургия
          </div>
        </div>

      </div>
    </div>

  </div>`;

  document.querySelectorAll('[data-service-schedule]').forEach((container) => {
    container.innerHTML = schedule;
    if (container.hasAttribute('data-schedule-animate')) {
      container.querySelectorAll('.col-12').forEach((card) => {
        card.dataset.aos = 'fade-up';
        card.dataset.aosDelay = '100';
      });
    }
  });
})();
