import test from "node:test";
import assert from "node:assert/strict";
import { match as entero } from "../src/params/entero.js";
import { match as idioma } from "../src/params/idioma.js";
import { leerRevision } from "../src/lib/avanzado/revision.js";
import { lecciones } from "../src/lib/avanzado/lecciones.js";

test("los matchers aceptan solo los valores del ejercicio", () => {
  for (const valor of ["0", "42", "123456"]) assert.equal(entero(valor), true);
  for (const valor of ["hola", "-1", "42abc", "1234567", ""])
    assert.equal(entero(valor), false);
  assert.equal(idioma("es"), true);
  assert.equal(idioma("en"), true);
  assert.equal(idioma("fr"), false);
});

test("la revisión ignora cookies inválidas y limita su tamaño", () => {
  assert.equal(leerRevision("12"), 12);
  assert.equal(leerRevision("9999"), 9999);
  for (const valor of [undefined, "", "NaN", "-1", "100000", "2hola"])
    assert.equal(leerRevision(valor), 0);
});

test("cada estación ofrece explicación pública, práctica, reto y fuentes de código", () => {
  assert.equal(new Set(lecciones.map((l) => l.id)).size, 6);
  for (const leccion of lecciones) {
    assert.ok(
      leccion.idea &&
        leccion.prueba &&
        leccion.observa &&
        leccion.reto &&
        leccion.pregunta,
    );
    assert.equal(leccion.claves.length, 3);
    assert.ok(leccion.fuente.startsWith("https://svelte.dev/"));
    assert.ok(leccion.archivos.length);
  }
});
