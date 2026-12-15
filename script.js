document.addEventListener("DOMContentLoaded", () => {

    // LOADER

    const loader = document.querySelector(".loader");

    document.body.classList.add("loading");

    window.addEventListener("load", () => {
        setTimeout(() => {
            loader.classList.add("hide");
            document.body.classList.remove("loading");
        }, 500);
    });

    // HEADER AO ROLAR

    const header = document.getElementById("header");

    function updateHeader() {
        if (window.scrollY > 50) {
            header.classList.add("scrolled");
        } else {
            header.classList.remove("scrolled");
        }
    }

    window.addEventListener("scroll", updateHeader);

    updateHeader();

    // MENU MOBILE

    const menuToggle = document.getElementById("menuToggle");
    const nav = document.getElementById("nav");
    const navLinks = document.querySelectorAll(".nav a");

    menuToggle.addEventListener("click", () => {
        menuToggle.classList.toggle("active");
        nav.classList.toggle("open");
    });

    navLinks.forEach(link => {
        link.addEventListener("click", () => {
            menuToggle.classList.remove("active");
            nav.classList.remove("open");
        });
    });

    // ANIMAÇÕES DE ENTRADA

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver((entries, obs) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {
                    entry.target.classList.add("visible");
                    obs.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.12
        });

        revealElements.forEach(element => {
            observer.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }

    // ANO AUTOMÁTICO NO RODAPÉ

    const year = document.getElementById("year");

    year.textContent = new Date().getFullYear();

});
