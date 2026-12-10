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

// El botón de la portada baja con aceleración y frenado graduales.
document.querySelector(".boton").addEventListener("click", (evento) => {
  if (sinAnimaciones) return;
  evento.preventDefault();

  const inicio = window.scrollY;
  const distancia = document.getElementById("hola").getBoundingClientRect().top;
  const duracion = 1200; // milisegundos
  let t0;
  let cancelado = false;
  // El ajuste automático se pausa para que no interrumpa esta animación.
  const raiz = document.documentElement;
  raiz.style.scrollSnapType = "none";
  // Si la persona toca la pantalla o usa la rueda, deja de moverse solo.
  for (const tipo of ["touchstart", "wheel"]) {
    window.addEventListener(tipo, () => {
      cancelado = true;
      raiz.style.scrollSnapType = "";
    }, { once: true, passive: true });
  }

  requestAnimationFrame(function paso(t) {
    if (cancelado) return;
    t0 ??= t;
    const p = Math.min((t - t0) / duracion, 1);
    const suave = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
    window.scrollTo({ top: inicio + distancia * suave, behavior: "instant" });
    if (p < 1) requestAnimationFrame(paso);
    else raiz.style.scrollSnapType = "";
  });
});
