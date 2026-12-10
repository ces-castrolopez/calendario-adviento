const estado = estadoCalendario(new Date());
document.getElementById("estado").textContent = estado.mensaje;

const lista = document.getElementById("dias");
for (let n = 1; n <= TOTAL_DIAS; n++) {
  const li = document.createElement("li");
  if (n <= estado.abiertos) li.className = "abierto";
  if (n === estado.regaloHoy) li.className = "hoy";
  li.innerHTML = `<b>${n}</b><small>${PRIMER_DIA + n - 1} dic</small>`;
  lista.append(li);
}

const nieve = document.querySelector(".nieve");
for (let i = 0; i < 20; i++) {
  const copo = document.createElement("span");
  copo.textContent = "❄";
  copo.style.left = `${Math.random() * 100}%`;
  copo.style.fontSize = `${0.6 + Math.random() * 0.8}rem`;
  copo.style.animationDuration = `${8 + Math.random() * 8}s`;
  copo.style.animationDelay = `${-Math.random() * 16}s`;
  nieve.append(copo);
}

const sinAnimaciones = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!sinAnimaciones && "IntersectionObserver" in window) {
  // El contenido aparece suavemente al entrar en pantalla.
  const observador = new IntersectionObserver((entradas) => {
    for (const entrada of entradas) {
      if (!entrada.isIntersecting) continue;
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  }, { threshold: 0.1 });

  for (const elemento of document.querySelectorAll("main section > *")) {
    elemento.classList.add("revelar");
    observador.observe(elemento);
  }
}

// Cuánto tarda en acomodarse cada pantalla, en milisegundos. Más alto = más lento.
const DURACION = 1200;

let cuadro; // animación en curso
let animando = false;
let tocando = false;
let bajando = true;
let yAnterior = window.scrollY;
let espera;

function detener() {
  cancelAnimationFrame(cuadro);
  animando = false;
}

// Mueve la página con aceleración y frenado graduales.
function deslizarA(destino) {
  detener();
  animando = true;
  const inicio = window.scrollY;
  let t0;
  cuadro = requestAnimationFrame(function paso(t) {
    t0 ??= t;
    const p = Math.min((t - t0) / DURACION, 1);
    const suave = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
    window.scrollTo({ top: inicio + (destino - inicio) * suave, behavior: "instant" });
    if (p < 1) cuadro = requestAnimationFrame(paso);
    else animando = false;
  });
}

// Centra la pantalla siguiente según la dirección en la que iba la persona.
function acomodar() {
  if (tocando || animando) return;
  const y = window.scrollY;
  const alto = window.innerHeight;
  const maximo = document.documentElement.scrollHeight - alto;
  const bloques = [...document.querySelectorAll("header, section")];

  // Dentro de un bloque más alto que la pantalla se puede leer libremente.
  const leyendo = bloques.some((b) =>
    b.offsetHeight > alto + 2 && y >= b.offsetTop && y + alto <= b.offsetTop + b.offsetHeight);
  if (leyendo) return;

  const puntos = bloques.map((b) =>
    Math.min(Math.max(b.offsetTop + (b.offsetHeight - alto) / 2, 0), maximo));
  const i = Math.max(puntos.findLastIndex((punto) => punto <= y + 2), 0);
  const actual = puntos[i];
  const siguiente = puntos[i + 1] ?? actual;
  const avance = (y - actual) / (siguiente - actual || 1);
  // Basta con avanzar un 10 % para pasar a la otra pantalla.
  const destino = avance > (bajando ? 0.1 : 0.9) ? siguiente : actual;
  if (Math.abs(destino - y) > 2) deslizarA(destino);
}

function programarAjuste() {
  clearTimeout(espera);
  espera = setTimeout(acomodar, 150);
}

if (!sinAnimaciones) {
  window.addEventListener("scroll", () => {
    if (!animando) {
      if (window.scrollY !== yAnterior) bajando = window.scrollY > yAnterior;
      programarAjuste();
    }
    yAnterior = window.scrollY;
  }, { passive: true });

  // Si la persona toca la pantalla o usa la rueda, deja de moverse solo.
  window.addEventListener("touchstart", () => { tocando = true; detener(); }, { passive: true });
  for (const tipo of ["touchend", "touchcancel"]) {
    window.addEventListener(tipo, () => { tocando = false; programarAjuste(); }, { passive: true });
  }
  window.addEventListener("wheel", detener, { passive: true });
}

// El botón de la portada usa el mismo movimiento.
document.querySelector(".boton").addEventListener("click", (evento) => {
  if (sinAnimaciones) return;
  evento.preventDefault();
  deslizarA(document.getElementById("hola").offsetTop);
});
