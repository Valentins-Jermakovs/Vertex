const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (window.lucide) lucide.createIcons();

if (window.AOS && !reduceMotion) {
    document.querySelectorAll("[data-reveal]").forEach(element => element.dataset.aos = "fade");
    AOS.init({ once: true, duration: 450, offset: 24 });
}

document.querySelector("#current-year").textContent = new Date().getFullYear();