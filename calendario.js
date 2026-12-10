// Lógica de fechas, separada del DOM para poder probarla con Node.
// El calendario va del 13 al 24 de diciembre; el 25 es el regalo extra.
const PRIMER_DIA = 13;
const TOTAL_DIAS = 12;

function estadoCalendario(hoy) {
  const mes = hoy.getMonth(); // 11 = diciembre
  const dia = hoy.getDate();
  const ultimoDia = PRIMER_DIA + TOTAL_DIAS - 1;

  if (mes === 11 && dia > 25) {
    return { abiertos: TOTAL_DIAS, regaloHoy: null, mensaje: "¡Felices fiestas! Esperamos que hayas disfrutado cada detalle." };
  }
  if (mes === 11 && dia === 25) {
    return { abiertos: TOTAL_DIAS, regaloHoy: null, mensaje: "¡Feliz Navidad! Hoy puedes abrir tu regalito extra ⭐" };
  }
  if (mes === 11 && dia >= PRIMER_DIA && dia <= ultimoDia) {
    const numero = dia - PRIMER_DIA + 1;
    return { abiertos: numero - 1, regaloHoy: numero, mensaje: `¡Hoy toca abrir el regalito número ${numero}! 🎁` };
  }

  // Todavía no empieza: contamos días de calendario (en UTC para evitar cambios de hora).
  const inicio = Date.UTC(hoy.getFullYear(), 11, PRIMER_DIA);
  const actual = Date.UTC(hoy.getFullYear(), mes, dia);
  const faltan = Math.round((inicio - actual) / 86400000);
  const mensaje = faltan === 1
    ? "¡Falta 1 día para empezar!"
    : `Faltan ${faltan} días para empezar.`;
  return { abiertos: 0, regaloHoy: null, mensaje };
}

if (typeof module !== "undefined") module.exports = { estadoCalendario, PRIMER_DIA, TOTAL_DIAS };
