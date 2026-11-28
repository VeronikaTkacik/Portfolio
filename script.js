
$(document).ready(function () {

    // =====================================
    // RENDER PORTFOLIO PROJECTS
    // =====================================

    const $portfolioGrid = $("#portfolio-grid");

    if ($portfolioGrid.length && typeof projectsData !== "undefined") {

        let projectsHTML = "";

        projectsData.forEach((project, index) => {

            const tagsHTML = project.tags
                .map(tag => `<span class="tech-tag">${tag}</span>`)
                .join("");

            projectsHTML += `
                <article
                    class="project-card"
                    data-aos="fade-up"
                    data-aos-delay="${(index + 1) * 100}"
                >

                    <div class="project-card__preview">
                        <img
                            src="${project.img}"
                            alt="${project.title} preview"
                            class="project-card__img"
                            loading="lazy"
                        />
                    </div>

                    <div class="project-card__body">

                        <div class="project-card__header">

                            <div class="project-card__brand">

                                <div class="project-card__icon-box">
                                    <i class="${project.icon}"></i>
                                </div>

                                <h3 class="project-card__name">
                                    ${project.title}
                                </h3>

                            </div>

                            <div class="project-card__links">

                                <a
                                    href="${project.liveLink}"
                                    aria-label="Open ${project.title}"
                                    title="Open live demo"
                                    class="project-card__link"
                                    target="_blank"
                                    rel="noopener noreferrer"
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

        $portfolioGrid.html(projectsHTML);

    }


    // =====================================
    // AOS ANIMATIONS
    // =====================================

    if (typeof AOS !== "undefined") {

        AOS.init({
            duration: 800,
            offset: 80,
            once: true,
            easing: "ease-out-cubic",
            disable: function () {
                return window.matchMedia(
                    "(prefers-reduced-motion: reduce)"
                ).matches;
            }
        });

        AOS.refresh();

        $(window).on("load", function () {
            AOS.refresh();
        });

    }


    // =====================================
    // HEADER ON SCROLL
    // =====================================

    function updateHeader() {

        if ($(window).scrollTop() > 50) {
            $(".header").addClass("header--scrolled");
        } else {
            $(".header").removeClass("header--scrolled");
        }

    }

    $(window).on("scroll", updateHeader);

    updateHeader();


    // =====================================
    // MOBILE MENU
    // =====================================

    const $burger = $(".burger");
    const $navList = $(".nav__list");

    $burger.attr("aria-expanded", "false");

    function openMenu() {

        $burger.addClass("active");
        $navList.addClass("active");

        $("body").addClass("no-scroll");

        $burger.attr("aria-expanded", "true");
        $burger.attr("aria-label", "Close navigation menu");

    }

    function closeMenu() {

        $burger.removeClass("active");
        $navList.removeClass("active");

        $("body").removeClass("no-scroll");

        $burger.attr("aria-expanded", "false");
        $burger.attr("aria-label", "Open navigation menu");

    }


    // Toggle burger menu

    $burger.on("click", function () {

        if ($(this).hasClass("active")) {
            closeMenu();
        } else {
            openMenu();
        }

    });


    // Close after clicking navigation link

    $(".nav__link").on("click", function () {

        closeMenu();

    });


    // Close when pressing Escape

    $(document).on("keydown", function (event) {

        if (
            event.key === "Escape" &&
            $burger.hasClass("active")
        ) {
            closeMenu();
            $burger.trigger("focus");
        }

    });


    // Reset mobile menu on desktop

    $(window).on("resize", function () {

        if ($(window).width() > 768) {
            closeMenu();
        }

    });

});
