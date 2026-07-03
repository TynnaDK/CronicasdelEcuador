let historyItems = document.querySelectorAll('.history-item');
let historyThumbs = document.querySelectorAll('.history-thumb');
let historyTexts = document.querySelectorAll('.history-text');
let historySounds = document.querySelectorAll('.history-sound');
let historyCharacters = document.querySelectorAll('.history-character');
let historyCount = historyItems.length;
let historyActive = 0;

function historyShowSlider() {
  let previousAudio = document.querySelector('.history-sound.active audio');
  if (previousAudio) {
    previousAudio.pause();
    previousAudio.currentTime = 0;
  }

  document.querySelector('.history-item.active').classList.remove('active');
  document.querySelector('.history-thumb.active').classList.remove('active');
  document.querySelector('.history-text.active').classList.remove('active');
  document.querySelector('.history-sound.active').classList.remove('active');
  document.querySelector('.history-character.active').classList.remove('active');

  historyItems[historyActive].classList.add('active');
  historyThumbs[historyActive].classList.add('active');
  historyTexts[historyActive].classList.add('active');
  historySounds[historyActive].classList.add('active');
  historyCharacters[historyActive].classList.add('active');
}

historyThumbs.forEach((thumb, index) => {
  thumb.addEventListener('click', () => {
    historyActive = index;
    historyShowSlider();
  });
});

historySounds.forEach((sound) => {
  let audio = sound.querySelector('audio');
  let trigger = sound.querySelector('img');
  trigger.onclick = function () {
    if (audio.paused) {
      audio.play();
      trigger.src = trigger.dataset.playing;
    } else {
      audio.pause();
      trigger.src = trigger.dataset.idle;
    }
  };
  audio.addEventListener('ended', () => {
    trigger.src = trigger.dataset.idle;
  });
});

const datasets = {
  objects: [
    {
      title: "Pluma de ave y tintero",
      subtitle: "Herramientas de escritura estándar del siglo XIX.",
      desc: "¡Oye, se parecen a mí! En mis tiempos no había bolígrafos. Usaban plumas y tinta para escribir cartas de amor... ¡o planes secretos para liberar naciones!",
      image: "imagenes/slider2/Objetos-01.png",
      audio: "Audio/Objetos/NarracionesObjetos/1.mp3"
    },
    {
      title: "Lacre y sello personal",
      subtitle: "Pasta sólida a base de resinas y ceras que se derretía sobre el cierre de las cartas.",
      desc: "El 'botón de bloquear' del pasado. Derretían cera sobre las cartas y ponían su sello personal. Si el lacre llegaba roto a su destino, ¡sabías que alguien había chismoseado tu correo!",
      image: "imagenes/slider2/Objetos-02.png",
      audio: "Audio/Objetos/NarracionesObjetos/2.mp3"
    },
    {
      title: "Pistola de chispa (pedernal)",
      subtitle: "Eran armas de un solo disparo y de recarga lenta.",
      desc: "¡Cuidado, que esta arma es seria! Solo podías disparar una vez antes de volver a llenarla con pólvora. ¡Manuela sabía usarla muy bien para defenderse y escoltar al Libertador!",
      image: "imagenes/slider2/Objetos-03.png",
      audio: "Audio/Objetos/NarracionesObjetos/3.mp3"
    },
    {
      title: "Reloj de bolsillo de cuerda",
      subtitle: "Era un objeto de lujo que reflejaba un estatus social elevado y gran poder adquisitivo.",
      desc: "No había celulares para ver la hora, ¡así que este reloj de cuerda era un lujo total! Servía para que los generales sincronizaran el minuto exacto de sus ataques militares.",
      image: "imagenes/slider2/Objetos-04.png",
      audio: "Audio/Objetos/NarracionesObjetos/4.mp3"
    },
    {
      title: "Peinetón",
      subtitle: "Gran peineta ornamental hecha de carey o asta calada que las mujeres de la época colonial.",
      desc: "¡Moda a lo grande! Las mujeres usaban estas enormes peinetas en el cabello para lucir muy elegantes en el teatro o en los bailes. ¡Mientras más grande y decorado, más estilo tenías!",
      image: "imagenes/slider2/Objetos-05.png",
      audio: "Audio/Objetos/NarracionesObjetos/5.mp3"
    },
    {
      title: "Candil o lámpara de aceite",
      subtitle: "Dispositivo de iluminación portátil que funcionaba quemando grasa animal o aceite.",
      desc: "¡La noche era oscurísima! Sin focos, este candil iluminaba las mesas donde se dibujaban los mapas de las batallas. ¡Todo el futuro del país se planeó a la luz de esta pequeña llama!",
      image: "imagenes/slider2/Objetos-06.png",
      audio: "Audio/Objetos/NarracionesObjetos/6.mp3"
    },
    {
      title: "Cacao en vasija de plata",
      subtitle: "El chocolate caliente y espeso era la bebida social por excelencia de la aristocracia criolla.",
      desc: "¡Olvídate del café! El rey de las mañanas era el chocolate caliente, bien espeso y con canela. Se servía en tazas de plata pura mientras se debatían las ideas de libertad.",
      image: "imagenes/slider2/Objetos-07.png",
      audio: "Audio/Objetos/NarracionesObjetos/7.mp3"
    },
    {
      title: "Arcón o baúl de viaje",
      subtitle: "Caja grande y pesada de madera, reforzada con herrajes de hierro y forrada en cuero.",
      desc: "¡La maleta de los valientes! En estos pesados baúles, Manuela Sáenz guardó y salvó los archivos históricos más importantes de la revolución mientras viajaba por caminos peligrosos.",
      image: "imagenes/slider2/Objetos-08.png",
      audio: "Audio/Objetos/NarracionesObjetos/8.mp3"
    },
    {
      title: "Abanico de mano",
      subtitle: "Accesorio de moda fabricado con varillas de madera, marfil o carey y telas finas.",
      desc: "¡Más que para el calor, era un chat secreto! Las damas movían el abanico de formas especiales para decirse cosas con sus pretendientes o cómplices políticos sin que nadie se enterara.",
      image: "imagenes/slider2/Objetos-8-01.png",
      audio: "Audio/Objetos/NarracionesObjetos/9.mp3"
    }
  ],
  cards: [
    {
      title: "Manuela quería ir a la guerra con Bolívar",
      subtitle: "Huamachuco, 16 de junio 1824",
      desc: "Mi querido Simón, Mi amado: Las condiciones adversas que se presenten en el camino de la campaña que usted piensa realizar, no intimidan mi condición de mujer. Por el contrario, yo las reto. ¡Qué piensa usted de mí! Usted siempre me ha dicho que tengo más pantalones que cualquiera de sus oficiales, ¿o no? De corazón le digo: no tendrá usted más fiel compañera que yo y no saldrá de mis labios queja alguna que lo haga arrepentirse de la decisión de aceptarme. ¿Me lleva usted? Pues allá voy. Que no es condición temeraria esta, sino de valor y de amor a la independencia (no se sienta usted celoso)",
      image: "imagenes/slider2/Objetos-8-02.png",
      audio: "Audio/Cartas/NarracionCartas/Carta1_Manuela_queria_ir_guerraBolivar.mp3"
    },
    {
      title: "Bolívar la nombró Capitán de Húsares",
      subtitle: "Cuartel General de Junín a 6 de agosto de 1824",
      desc: "Mi muy querida Manuela: En consideración a la resolución de la Junta de Generales de División, y habiendo obtenido de ellos su consentimiento, y alegada su ambición personal de usted de participar en la contienda; visto su coraje y valentía de usted; de su valiosa humanidad en ayudar a planificar desde su columna las acciones que culminaron en el glorioso éxito de este memorable día; me apresuro, siendo las 16:00 horas en punto, en otorgarle el grado de Capitán de Húzares; encomendándole a usted las actividades económicas y estratégicas de su regimiento, siendo su máxima autoridad en cuanto tenga que ver con la atención a los hospitales, y siendo este, el último escaño de contacto de mis oficiales con la tropa. Cumplo así con la justicia, de dar a usted su merecimiento de la gloria de usted, congratulándome de tenerla a mi lado como mi más querido oficial del ejército colombiano. Su afectísimo, S.E. El Libertador",
      image: "imagenes/slider2/Objetos-8-02.png",
      audio: "Audio/Cartas/NarracionCartas/Carta2_Bolivar_nombra_CapitanaHusares.mp3"
    },
    {
      title: "Maniobras militares secretas / espionaje",
      subtitle: "Deck III",
      desc: "Manuela mía: El 3 del próximo, deseo que te reportes con «Héctor», a fin de coordinar el asunto que nos preocupa. El coronel Salguero lleva los partes de la estrategia, para que Héctor vea la conveniencia de hacerlo en Huamanga frente al Condorcunga. El motivo: que todos los batallones sepan que el Libertador y presidente está allí, con ellos, en su tienda de campaña, aunque «con tabardillo». El general Solom llegará en mi mula parda a fin de que se crea que soy yo. Tú serás muy útil al lado de Héctor, pero es una recomendación para ti, y una orden de tu general en Jefe, de que te quedes pasiva ante el encuentro con el enemigo. Tu misión será la de «atenderme», entrando y saliendo de la tienda del Estado Mayor, y llevando viandas de agua para «refrescarme», al tiempo de que en cada salida llevas una orden mía (de los partes que estoy enviándote) a cada general. No desoigas mis consideraciones y mi preocupación por tu humanidad. ¡Te quiero viva! Muerta, yo muero. Tuyo",
      image: "imagenes/slider2/Objetos-8-02.png",
      audio: "Audio/Cartas/NarracionCartas/Carta3_Maniobras_Militaressecretas.mp3"
    },
    {
      title: "Bolívar le pide informes del ejército",
      subtitle: "Cuartel General de Chalhuancada, a octubre 4 de 1824",
      desc: "Mi muy querida Manuelita: Te pido con el consejo de mis pensamientos, que batallan con el ardor de mi corazón, que te quedes ahí. Lo hago, no por separarme de ti, pues tú eres el ser que más quiero y porque siempre estoy pensando en ti. Tu presencia servirá para que te encargues de hacerme llegar informes minuciosos de todo pormenor, que ninguno de mis generales me haría saber, más por sus preocupaciones personales, que por intrigas o desavenencias. Al mantenerme al tanto de todo lo que acontece allí, puedo mirar dos frentes, seguro de encontrar el respaldo que tú lograrás en ese cuartel.",
      image: "imagenes/slider2/Objetos-8-02.png",
      audio: "Audio/Cartas/NarracionCartas/Carta4_Bolivar_PideInformes.mp3"
    },
    {
      title: "Manuela advierte sobre Santander",
      subtitle: "Huaraz, a junio 17 de 1824",
      desc: "Muy señor mío: Quisiera usted referirme: ¿Qué clase de hombre es este Santander, que siendo su enemigo usted lo tolera; sin que haga nada usted por esquivar esas infamias por las que, en su correspondencia, me doy cuenta, cómo injusta y deliberadamente, él no acoge las peticiones de usted? Tenga cuidado.",
      image: "imagenes/slider2/Objetos-8-02.png",
      audio: "Audio/Cartas/NarracionCartas/Carta5_Manuela_adviertesobre_Santander.mp3"
    }
  ]
};

const slidesContainer = document.querySelector(".slides");
const bgWrapper = document.querySelector(".bg-wrapper");
const title = document.getElementById("title");
const subtitle = document.getElementById("subtitle");
const desc = document.getElementById("desc");
const category = document.getElementById("category");
const prevBtn = document.querySelector(".prev-btn");
const nextBtn = document.querySelector(".next-btn");
const switchBtns = document.querySelectorAll(".switch-btn");
const audioBtn = document.getElementById("audioBtn");

let currentMode = "objects";
let current = 0;
let slides = [];
let bgs = [];
let currentAudio = null;
let isPlaying = false;

function buildSlider() {
  slidesContainer.innerHTML = "";
  bgWrapper.innerHTML = "";

  const data = datasets[currentMode];

  data.forEach(item => {
    const slide = document.createElement("div");
    slide.className = "slide";
    slide.innerHTML = `<img src="${item.image}">`;
    slidesContainer.appendChild(slide);

    const bg = document.createElement("div");
    bg.className = "bg-layer";
    bg.style.backgroundImage = `url(${item.image})`;
    bgWrapper.appendChild(bg);
  });

  slides = [...document.querySelectorAll(".slide")];
  bgs = [...document.querySelectorAll(".bg-layer")];
  current = 0;
  updateSlider();
  add3D();
}

function updateSlider() {
  slides.forEach(slide => slide.classList.remove("prev", "current", "next"));
  bgs.forEach(bg => bg.classList.remove("active"));

  const prev = (current - 1 + slides.length) % slides.length;
  const next = (current + 1) % slides.length;

  slides[current].classList.add("current");
  slides[prev].classList.add("prev");
  slides[next].classList.add("next");
  bgs[current].classList.add("active");

  const item = datasets[currentMode][current];
  title.textContent = item.title;
  subtitle.textContent = item.subtitle;
  desc.textContent = item.desc;
  category.style.opacity = "0";
  setTimeout(() => {
    category.textContent = currentMode === "objects" ? "Objetos" : "Cartas";
    category.style.opacity = "1";
  }, 250);

  stopAudio();
}

function nextSlide() {
  current++;
  if (current >= slides.length) current = 0;
  updateSlider();
}

function prevSlide() {
  current--;
  if (current < 0) current = slides.length - 1;
  updateSlider();
}

nextBtn.addEventListener("click", nextSlide);
prevBtn.addEventListener("click", prevSlide);

switchBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    switchBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    currentMode = btn.dataset.mode;
    buildSlider();
  });
});

function playAudio(src) {
  stopAudio();
  currentAudio = new Audio(src);
  currentAudio.play();
  isPlaying = true;
  audioBtn.classList.add("playing");
  audioBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="white"><path d="M7 5H10V19H7V5ZM14 5H17V19H14V5Z"/></svg>`;
}

function stopAudio() {
  if (currentAudio) {
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  isPlaying = false;
  audioBtn.classList.remove("playing");
  audioBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none"><path d="M5 9V15H9L14 20V4L9 9H5Z" stroke="white" stroke-width="2" stroke-linejoin="round"/></svg>`;
}

audioBtn.addEventListener("click", () => {
  const item = datasets[currentMode][current];
  if (isPlaying) {
    stopAudio();
  } else {
    playAudio(item.audio);
  }
});

function add3D() {
  slides.forEach(slide => {
    slide.addEventListener("mousemove", (e) => {
      if (!slide.classList.contains("current")) return;
      const rect = slide.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * 10;
      const rotateX = -((y - centerY) / centerY) * 10;
      slide.style.transform = `translateX(0) scale(1.12) rotateY(${rotateY}deg) rotateX(${rotateX}deg)`;
    });

    slide.addEventListener("mouseleave", () => {
      if (!slide.classList.contains("current")) return;
      slide.style.transform = `translateX(0) scale(1.12) rotateY(0deg) rotateX(0deg)`;
    });
  });
}

buildSlider();

window.addEventListener("DOMContentLoaded", () => {
  const lenis = new Lenis({
    duration: 1.8,
    smoothWheel: true,
    wheelMultiplier: 1,
    touchMultiplier: 2,
    infinite: false,
  });

  window._lenis = lenis;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);
});

// scroll suave del botón "Saber más" hacia la sección de contexto
document.querySelectorAll(".btn-saber-mas").forEach((btn, index) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    if (historyActive !== index) {
      historyActive = index;
      historyShowSlider();
    }
    const seccion = document.querySelector("#seccion-contexto");
    if (!seccion) return;
    const navbarAltura = 70;
    setTimeout(() => {
      const posicion = seccion.getBoundingClientRect().top + window.scrollY - navbarAltura;
      if (window._lenis) {
        window._lenis.scrollTo(posicion, { duration: 2.5 });
      } else {
        window.scrollTo({ top: posicion, behavior: "smooth" });
      }
    }, 80);
  });
});

const bloggCards = document.querySelectorAll(".blogg_card");
let bloggCurrent = 0;
let bloggAuto;

function updateBloggCards() {
  bloggCards.forEach((card, index) => {
    card.classList.remove("center", "left", "right", "hidden");
    if (index === bloggCurrent) {
      card.classList.add("center");
    } else if (index === (bloggCurrent - 1 + bloggCards.length) % bloggCards.length) {
      card.classList.add("left");
    } else if (index === (bloggCurrent + 1) % bloggCards.length) {
      card.classList.add("right");
    } else {
      card.classList.add("hidden");
    }
  });
}

updateBloggCards();

function nextBloggCard() {
  bloggCurrent = (bloggCurrent + 1) % bloggCards.length;
  updateBloggCards();
}

function prevBloggCard() {
  bloggCurrent = (bloggCurrent - 1 + bloggCards.length) % bloggCards.length;
  updateBloggCards();
}

document.querySelectorAll(".blogg_next, .bloggslider_next").forEach(btn => btn.addEventListener("click", () => { nextBloggCard(); restartBloggAuto(); }));
document.querySelectorAll(".blogg_prev, .bloggslider_prev").forEach(btn => btn.addEventListener("click", () => { prevBloggCard(); restartBloggAuto(); }));

function startBloggAuto() {
  bloggAuto = setInterval(() => nextBloggCard(), 7000);
}

function restartBloggAuto() {
  clearInterval(bloggAuto);
  startBloggAuto();
}

startBloggAuto();

bloggCards.forEach((card) => {
  let startX = 0;
  let currentX = 0;
  let dragging = false;

  card.addEventListener("pointerdown", (e) => {
    if (!card.classList.contains("center")) return;
    dragging = true;
    startX = e.clientX;
    card.classList.add("dragging");
  });

  window.addEventListener("pointermove", (e) => {
    if (!dragging) return;
    currentX = e.clientX - startX;
    card.style.transform = `translateX(${currentX}px) rotate(${currentX * 0.05}deg)`;
  });

  window.addEventListener("pointerup", () => {
    if (!dragging) return;
    dragging = false;
    card.classList.remove("dragging");
    if (currentX > 120) {
      prevBloggCard();
    } else if (currentX < -120) {
      nextBloggCard();
    }
    card.style.transform = "";
    currentX = 0;
    restartBloggAuto();
  });
});

document.querySelectorAll(".blogg_audio").forEach(btn => {
  let playing = false;
  btn.addEventListener("click", () => {
    playing = !playing;
    btn.innerHTML = playing
      ? `<svg viewBox="0 0 24 24" fill="white"><path d="M7 5H10V19H7V5ZM14 5H17V19H14V5Z"/></svg>`
      : `<svg viewBox="0 0 24 24" fill="white"><path d="M8 5V19L19 12L8 5Z"/></svg>`;
  });
});

// plumi en sección de contexto - tablet y móvil
document.querySelectorAll(".plumi-contexto-img").forEach(img => {
  let audio = null;
  let playing = false;

  img.addEventListener("click", () => {
    if (!audio) {
      audio = new Audio(img.dataset.audio);
      audio.addEventListener("ended", () => {
        playing = false;
        img.src = img.dataset.idle;
      });
    }
    if (playing) {
      audio.pause();
      audio.currentTime = 0;
      playing = false;
      img.src = img.dataset.idle;
    } else {
      audio.play();
      playing = true;
      img.src = img.dataset.playing;
    }
  });
});

// menú hamburguesa
const hamburger = document.getElementById("topnav-hamburger");
const topnavLinks = document.getElementById("topnav-links");

if (hamburger && topnavLinks) {
  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    topnavLinks.classList.toggle("open");
  });

  // cerrar al hacer click en un link
  topnavLinks.querySelectorAll(".topnav-item").forEach(item => {
    item.addEventListener("click", () => {
      hamburger.classList.remove("open");
      topnavLinks.classList.remove("open");
    });
  });
}

// navbar aparece con fondo al hacer scroll
const topnav = document.querySelector(".topnav");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    topnav.classList.add("scrolled");
  } else {
    topnav.classList.remove("scrolled");
  }
});

// logo: sube suave al top
const logoBtn = document.querySelector(".topnav-logo");
if (logoBtn) {
  logoBtn.addEventListener("click", (e) => {
    e.preventDefault();
    if (window._lenis) {
      window._lenis.scrollTo(0, { duration: 2.5 });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });
}
