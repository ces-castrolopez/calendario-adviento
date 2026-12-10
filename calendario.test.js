const test = require("node:test");
const assert = require("node:assert");
const { estadoCalendario } = require("./calendario.js");

const en = (mes, dia) => estadoCalendario(new Date(2026, mes - 1, dia, 23, 30));

test("antes de empezar muestra cuenta regresiva", () => {
  assert.strictEqual(en(12, 10).mensaje, "Faltan 3 días para empezar.");
  assert.strictEqual(en(12, 12).mensaje, "¡Falta 1 día para empezar!");
  assert.strictEqual(en(12, 12).regaloHoy, null);
});

test("del 13 al 24 indica el regalo del día", () => {
  assert.strictEqual(en(12, 13).regaloHoy, 1);
  assert.strictEqual(en(12, 13).abiertos, 0);
  assert.strictEqual(en(12, 24).regaloHoy, 12);
  assert.strictEqual(en(12, 24).abiertos, 11);
});

test("el 25 anuncia el regalo extra y después despide", () => {
  assert.match(en(12, 25).mensaje, /regalito extra/);
  assert.match(en(12, 26).mensaje, /Felices fiestas/);
  assert.strictEqual(en(12, 26).abiertos, 12);
});
