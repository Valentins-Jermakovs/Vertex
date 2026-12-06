const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if (window.lucide) lucide.createIcons();

if (window.AOS && !reduceMotion) {
    document.querySelectorAll("[data-reveal]").forEach(element => element.dataset.aos = "fade");
    AOS.init({ once: true, duration: 450, offset: 24 });
}

// Monogram follows the pointer
const art = document.querySelector(".hero-art");
if (art && !reduceMotion) {
    addEventListener("pointermove", e => {
        const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
        art.style.transform = `perspective(900px) rotateY(${x * 16}deg) rotateX(${-y * 16}deg)`;
    });
}

document.querySelector("#current-year").textContent = new Date().getFullYear();