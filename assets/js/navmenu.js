(() => {
  const header = document.getElementById('header');
  header.className = 'header d-flex align-items-center fixed-top';
  header.innerHTML = `
    <div class="container-fluid container-xl position-relative d-flex align-items-center justify-content-between">
      <div class="navbar-brand">
        <h3 class="sitename">Мироносицкий</h3><span>монастырь</span>
        <img class="header-mark" src="assets/img/logo-header.png" width="44" height="44" alt="">
      </div>

      <nav id="navmenu" class="navmenu" aria-label="Основное меню">
        <ul>
          <li><a href="index.html#hero">Главная</a></li>
          <li class="dropdown">
            <a href="index.html#about"><span>О монастыре</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
            <ul>
              <li><a href="priests.html">Священноначалие и духовенство</a></li>
              <li><a href="excursion.html">Краткая экскурсия</a></li>
              <li><a href="gallery.html">Фотогалерея</a></li>
              <li><a href="documents.html">Документы</a></li>
            </ul>
          </li>
          <li><a href="index.html#services">Богослужения</a></li>
          <li><a href="donation.html">Пожертвование</a></li>
          <li><a href="index.html#contacts">Контакты</a></li>
        </ul>
        <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
      </nav>
    </div>
  `;

  const menu = header.querySelector('#navmenu');
  const links = Array.from(menu.querySelectorAll('a[href]:not([href="#"])'));
  const path = location.pathname.endsWith('/') ? location.pathname + 'index.html' : location.pathname;
  const pageLinks = links.filter(link => link.origin === location.origin && link.pathname === path);

  document.addEventListener('DOMContentLoaded', () => {
    const heroNav = document.querySelector('.hero-nav');
    if (!heroNav) return;

    const topLevelLinks = menu.querySelectorAll(':scope > ul > li > a[href]:not([href="#"])');
    for (const link of topLevelLinks) {
      const isSamePage = pageLinks.includes(link);
      if (isSamePage && link.hash === '#hero') continue;

      const heroLink = document.createElement('a');
      heroLink.className = 'hero-nav-link';
      heroLink.href = isSamePage && link.hash ? link.hash : link.getAttribute('href');
      heroLink.textContent = link.textContent.trim();
      heroNav.append(heroLink);
    }
  });

  function updateActiveMenu() {
    const hash = location.hash || '#hero';
    const current = pageLinks.find(link => link.hash === hash) || pageLinks.find(link => !link.hash);

    // The parent menu item also contains the current link.
    for (const link of links) {
      link.classList.toggle('active', !!current && link.parentElement.contains(current));
      link.removeAttribute('aria-current');
    }
    if (current) current.setAttribute('aria-current', current.hash ? 'location' : 'page');
  }

  updateActiveMenu();
  window.addEventListener('hashchange', updateActiveMenu);
})();
