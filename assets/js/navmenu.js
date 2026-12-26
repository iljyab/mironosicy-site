(() => {
  const menu = document.getElementById('navmenu');
  menu.innerHTML = `
    <ul>
      <li><a href="index.html#hero">Главная</a></li>
      <li class="dropdown">
        <a href="index.html#constructions"><span>О Монастыре</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
        <ul>
          <li><a href="priests.html">Священноначалие и духовенство</a></li>
          <li><a href="excursion.html">Краткая экскурсия</a></li>
          <li><a href="documents.html">Документы</a></li>
          <li class="dropdown">
            <a href="#"><span>Deep Dropdown</span> <i class="bi bi-chevron-down toggle-dropdown"></i></a>
            <ul>
              <li><a href="#">Deep Dropdown 1</a></li>
              <li><a href="#">Deep Dropdown 2</a></li>
              <li><a href="#">Deep Dropdown 3</a></li>
              <li><a href="#">Deep Dropdown 4</a></li>
              <li><a href="#">Deep Dropdown 5</a></li>
            </ul>
          </li>
          <li><a href="#">Dropdown 2</a></li>
          <li><a href="#">Dropdown 3</a></li>
          <li><a href="#">Dropdown 4</a></li>
        </ul>
      </li>
      <li><a href="index.html#services">Богослужения</a></li>
      <li><a href="index.html#contacts">Контакты</a></li>
    </ul>
    <i class="mobile-nav-toggle d-xl-none bi bi-list"></i>
  `;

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
