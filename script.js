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
