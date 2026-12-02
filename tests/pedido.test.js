import test from "node:test";
import assert from "node:assert/strict";
import { isHttpError } from "@sveltejs/kit";
import { validarPedido } from "../src/lib/cafeteria/pedido.js";
import { load } from "../src/routes/cafeteria/menu/[id]/+page.js";
import { temas } from "../src/lib/data/temas.js";

function formulario(nombre = "Equipo", producto = "2") {
  const datos = new FormData();
  datos.set("nombre", nombre);
  datos.set("producto", producto);
  return datos;
}

test("el pedido válido usa el producto del catálogo y normaliza el nombre", () => {
  const resultado = validarPedido(formulario(" Equipo "));
  assert.equal(resultado.nombre, "Equipo");
  assert.equal(resultado.producto.nombre, "Pan integral");
  assert.equal(resultado.producto.precio, 3000);
});

test("los nombres vacíos o demasiado largos no se aceptan", () => {
  for (const nombre of ["", "  ", "a".repeat(61)]) {
    assert.ok(validarPedido(formulario(nombre)).error);
  }
});

test("un archivo enviado como nombre se rechaza sin lanzar una excepción", () => {
  const datos = formulario();
  datos.set("nombre", new Blob(["Equipo"]), "nombre.txt");
  assert.ok(validarPedido(datos).error);
});

test("el producto debe existir en el catálogo", () => {
  for (const producto of ["", "99", "2abc", "02"]) {
    assert.ok(validarPedido(formulario("Equipo", producto)).error);
  }
});

test("load entrega el producto seleccionado por el parámetro real de la ruta", () => {
  assert.equal(load({ params: { id: "2" } }).producto.nombre, "Pan integral");
});

test("load rechaza los productos desconocidos con el error HTTP de SvelteKit", () => {
  for (const id of ["99", "1abc"]) {
    assert.throws(
      () => load({ params: { id } }),
      (error) => isHttpError(error, 404),
    );
  }
});

test("el temario tiene identificadores únicos y retos completos", () => {
  assert.equal(new Set(temas.map((t) => t.id)).size, temas.length);
  for (const tema of temas)
    assert.ok(tema.icono && tema.reto.titulo && tema.reto.descripcion);
});
