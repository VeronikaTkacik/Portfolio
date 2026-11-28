$(document).ready(function() {
  // 1. Примусово скидаємо скрол на самий верх при завантаженні
  if (history.scrollRestoration) {
    history.scrollRestoration = 'manual';
  }
  window.scrollTo(0, 0);

  if (window.location.hash) {
    history.replaceState(null, null, window.location.pathname);
  }

  // --- 3. Динамічний рендеринг портфоліо з масиву projectsData через jQuery ---
  const $portfolioGrid =$('#portfolio-grid');

  if ($portfolioGrid.length && typeof projectsData !== 'undefined') {
    let projectsHTML = '';

    projectsData.forEach((project, index) => {
      const tagsHTML = project.tags
        .map(tag => `<span class="tech-tag">${tag}</span>`)
        .join('');

      projectsHTML += `
        <article class="project-card" data-aos="fade-up" data-aos-delay="${(index + 1) * 100}">
          <div class="project-card__preview">
            <img
              src="${project.img}"
              alt="Прев'ю ${project.title}"
              class="project-card__img"
            />
          </div>

          <div class="project-card__body">
            <div class="project-card__header">
              <div class="project-card__brand">
                <div class="project-card__icon-box">
                  <i class="${project.icon}"></i>
                </div>
                <h3 class="project-card__name">${project.title}</h3>
              </div>
              <div class="project-card__links">
                <a
                  href="${project.liveLink}"
                  aria-label="Live Demo"
                  class="project-card__link"
                  target="_blank"
                  rel="noopener"
                >
                  <i class="fa-solid fa-arrow-up-right-from-square"></i>
                </a>
              </div>
            </div>

            <p class="project-card__desc">
              ${project.desc}
            </p>

            <div class="project-card__tags">
              ${tagsHTML}
            </div>
          </div>
        </article>
      `;
    });

    // Вставляємо згенеровані картки через jQuery метод .html()
    $portfolioGrid.html(projectsHTML);
  }

  // --- 4. Ініціалізація анімацій AOS ---
  AOS.init({
    duration: 800,
    offset: 80,
    once: true,
    easing: 'ease-out-cubic',
  });
  AOS.refresh();

  // --- 5. Логіка шапки при скролі через jQuery ---
  $(window).on('scroll', function() {
    if ($(window).scrollTop() > 50) {$('.header').addClass('header--scrolled');
    } else {
      $('.header').removeClass('header--scrolled');
    }
  });

  // --- 6. Burger Menu через jQuery ---
  $('.burger').on('click', function() {$(this).toggleClass('active');
    $('.nav__list').toggleClass('active');$('body').toggleClass('no-scroll');
  });

  // Закриття меню при кліку на посилання навігації
  $('.nav__link').on('click', function() {$('.burger').removeClass('active');
    $('.nav__list').removeClass('active');$('body').removeClass('no-scroll');
  });
});