/* ==============================
   KATIA TISO — INTERACTIONS
================================ */

document.addEventListener("DOMContentLoaded", () => {

    // LOADER

    document.body.classList.add("loading");

    window.addEventListener("load", () => {
        setTimeout(() => {
            const loader = document.getElementById("loader");

            loader.classList.add("hidden");
            document.body.classList.remove("loading");
        }, 900);
    });


    // HEADER SCROLL

    const header = document.getElementById("header");

    function updateHeader() {
        if (window.scrollY > 40) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();


    // MOBILE MENU

    const menuToggle = document.getElementById("menuToggle");
    const navigation = document.getElementById("navigation");

    menuToggle.addEventListener("click", () => {

        menuToggle.classList.toggle("open");
        navigation.classList.toggle("active");

        document.body.style.overflow =
            navigation.classList.contains("active")
                ? "hidden"
                : "";

    });


    // FECHAR MENU AO CLICAR EM UM LINK

    document.querySelectorAll(".navigation a").forEach(link => {

        link.addEventListener("click", () => {

            menuToggle.classList.remove("open");
            navigation.classList.remove("active");

            document.body.style.overflow = "";

        });

    });


    // SCROLL REVEAL

    const revealElements = document.querySelectorAll(".reveal");

    const revealObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("active");

                revealObserver.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });


    // ANO AUTOMÁTICO

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // PARALLAX SUAVE NO HERO

    const heroPhoto = document.querySelector(".hero-photo img");

    if (heroPhoto && window.matchMedia("(min-width: 761px)").matches) {

        window.addEventListener("scroll", () => {

            const scroll = window.scrollY;

            if (scroll < window.innerHeight) {

                heroPhoto.style.transform =
                    `translateY(${scroll * 0.08}px)`;

            }

        }, { passive: true });

    }

});
