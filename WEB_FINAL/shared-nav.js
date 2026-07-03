// Lenis scroll suave
const lenis = new Lenis({
  duration: 1.8,
  smoothWheel: true,
  wheelMultiplier: 1,
  touchMultiplier: 2,
});

window._lenis = lenis;

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// navbar con fondo al hacer scroll
const topnav = document.getElementById("topnav");
if (topnav) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      topnav.classList.add("scrolled");
    } else {
      topnav.classList.remove("scrolled");
    }
  });
}

// menú hamburguesa
const hamburger = document.getElementById("topnav-hamburger");
const topnavLinks = document.getElementById("topnav-links");

if (hamburger && topnavLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    topnavLinks.classList.toggle("open");
  });

  topnavLinks.querySelectorAll(".topnav-item").forEach(item => {
    item.addEventListener("click", () => {
      hamburger.classList.remove("open");
      topnavLinks.classList.remove("open");
    });
  });
}

// logo: si estamos en inicio, sube suave al top; si no, navega normal
const topnavLogo = document.querySelector(".topnav-logo");
if (topnavLogo) {
  topnavLogo.addEventListener("click", (e) => {
    const enInicio = window.location.pathname.endsWith("Inicio.html") || window.location.pathname === "/" || window.location.pathname.endsWith("/");
    if (enInicio) {
      e.preventDefault();
      if (window._lenis) {
        window._lenis.scrollTo(0, { duration: 2.5 });
      } else {
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    }
  });
}
