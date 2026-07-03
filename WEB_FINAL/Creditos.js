// carrusel 3D de créditos
const cards = Array.from(document.querySelectorAll(".carrusel-card"));
const dotsContainer = document.getElementById("carrusel-dots");
const total = cards.length;
let current = 0;
let autoplay;

// crear dots
cards.forEach((_, i) => {
  const dot = document.createElement("button");
  dot.classList.add("carrusel-dot");
  if (i === 0) dot.classList.add("active");
  dot.addEventListener("click", () => goTo(i));
  dotsContainer.appendChild(dot);
});

const dots = document.querySelectorAll(".carrusel-dot");

function getPos(index) {
  const diff = (index - current + total) % total;
  if (diff === 0) return "pos-center";
  if (diff === 1) return "pos-next1";
  if (diff === 2) return "pos-next2";
  if (diff === total - 1) return "pos-prev1";
  if (diff === total - 2) return "pos-prev2";
  return "pos-hidden";
}

function render() {
  cards.forEach((card, i) => {
    card.className = card.className
      .replace(/pos-\w+/g, "")
      .trim();
    const pos = getPos(i);
    card.classList.add(pos);

    // mantener clase pendiente si la tiene
    if (card.dataset.index >= 9) card.classList.add("carrusel-card--pendiente");
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle("active", i === current);
  });
}

function goTo(index) {
  current = (index + total) % total;
  render();
  restartAutoplay();
}

function next() { goTo(current + 1); }
function prev() { goTo(current - 1); }

// flechas
document.getElementById("carrusel-next").addEventListener("click", next);
document.getElementById("carrusel-prev").addEventListener("click", prev);

// click en tarjeta lateral para navegar
cards.forEach((card, i) => {
  card.addEventListener("click", () => {
    const pos = getPos(i);
    if (pos === "pos-next1" || pos === "pos-next2") next();
    if (pos === "pos-prev1" || pos === "pos-prev2") prev();
  });
});

// swipe táctil
let touchStartX = 0;
document.querySelector(".creditos-carrusel-section").addEventListener("touchstart", e => {
  touchStartX = e.touches[0].clientX;
});
document.querySelector(".creditos-carrusel-section").addEventListener("touchend", e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
});

// autoplay
function startAutoplay() {
  autoplay = setInterval(next, 4000);
}
function restartAutoplay() {
  clearInterval(autoplay);
  startAutoplay();
}

render();
startAutoplay();
