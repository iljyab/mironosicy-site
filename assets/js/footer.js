(() => {
  const footer = document.getElementById('footer');
  footer.innerHTML = `
    <div class="container footer-top">
      <div class="row gy-4 align-items-start">

        <!-- Название и епархия -->
        <div class="col-lg-3 col-md-6 footer-about">
          <div class="logo d-flex align-items-center">
            <span class="sitename">
              Мироносицкий женский монастырь
            </span>
          </div>
          <h6>
            <a href="https://www.mari-eparhia.ru">
              Марийская митрополия
            </a>
          </h6>
        </div>

        <!-- Адрес и контакты -->
        <div class="col-lg-4 col-md-6">
          <p>
            Республика Марий Эл, Медведевский район<br>
            село Ежово, ул. Комсомольская, д. 2
          </p>
          <p class="mt-3">
            <strong>Тел.:</strong>
            +7 (937) 934-73-31<br>
            <strong>Email:</strong>
            <a href="mailto:mir.mon94@mail.ru">
              mir.mon94@mail.ru
            </a>
          </p>
        </div>

        <!-- Социальные сети -->
        <div class="col-lg-2 col-md-6">
          <div class="social-links d-flex flex-wrap">
            <a href="https://max.ru/u/f9LHodD0cOJ-QGnNULCh3DqvygvW-7qQdGko-1t0Lu30-UELDRNksl9iiyE" aria-label="MAX">
              <img src="assets/img/max-logo-white.svg" width="18" height="18" alt="">
            </a>
            <a href="https://t.me/mironosicy_ezhovo" aria-label="Telegram">
              <i class="bi bi-telegram" aria-hidden="true"></i>
            </a>
          </div>
        </div>

        <!-- Разработчик и техническая поддержка -->
        <div class="col-lg-3 col-md-6 credits">
          Designed by
          <a href="https://bootstrapmade.com/">BootstrapMade</a>
          <br>
          Техническая поддержка:
          <a href="https://t.me/ilya_belomyttsev"
             target="_blank" rel="noopener">Telegram</a>,
          <a href="https://max.ru/u/f9LHodD0cOIreZOwNNJaAwDJfk2YiznQO9MQBZ4guAdvlMAUrAGXC0L0E_s"
             target="_blank" rel="noopener">Max</a>
             <br><br> 
           <p> При содействии портала <a href="https://russianold.ru/">Российские древности</a></p>
          </h6>
        </div>

      </div>
    </div>
  `;
})();
