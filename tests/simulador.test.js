import test from "node:test";
import assert from "node:assert/strict";
import {
  normalizar,
  resolver,
  rutas,
} from "../src/lib/demos/sveltekit-basico/servidor.js";
import { archivos } from "../src/lib/demos/sveltekit-basico/proyecto.js";
import { temas } from "../src/lib/data/temas.js";

function sesion() {
  const cookies = new Map();
  return {
    cookies,
    pedir: (opciones) => resolver(opciones, cookies),
  };
}

function pedido(nombre, producto = "Pan integral") {
  const formulario = new FormData();
  formulario.set("nombre", nombre);
  formulario.set("producto", producto);
  return { destino: "/pedido", metodo: "POST", formulario };
}

test("las direcciones locales se normalizan sin perder los parámetros de ruta", () => {
  assert.equal(
    normalizar("http://localhost:5173//menu/2/?prueba=1"),
    "/menu/2",
  );
  assert.equal(normalizar("menu/"), "/menu");
  assert.equal(normalizar(""), "/");
});

test("los temas tienen identidades únicas y retos independientes del orden", () => {
  assert.equal(new Set(temas.map((t) => t.id)).size, temas.length);
  for (const tema of temas) {
    assert.ok(
      tema.id && tema.icono && tema.reto.titulo && tema.reto.descripcion,
    );
  }
});

test("todas las rutas muestran archivos que existen en el explorador", () => {
  const { pedir } = sesion();
  for (const ruta of [
    ...rutas.map((r) => r.id.replace("[id]", "1")),
    "/menu/99",
    "/inexistente",
  ]) {
    const { vista, registro } = pedir({ destino: ruta });
    assert.ok(archivos[vista.principal], vista.principal);
    for (const archivo of vista.archivos) assert.ok(archivos[archivo], archivo);
    for (const paso of registro)
      if (paso.archivo) assert.ok(archivos[paso.archivo], paso.archivo);
  }
});

test("la ruta dinámica entrega el producto solicitado y sus parámetros", () => {
  const { vista } = sesion().pedir({ destino: "/menu/2" });
  assert.equal(vista.params.id, "2");
  assert.equal(vista.data.producto.nombre, "Pan integral");
});

test("un producto o una ruta inexistente produce 404 sin lanzar una excepción", () => {
  for (const destino of ["/menu/99", "/inexistente"]) {
    assert.equal(sesion().pedir({ destino }).vista.error.status, 404);
  }
});

test("la cuenta sin cookie redirige mediante 303 a un GET del formulario", () => {
  const { vista, registro, eventos } = sesion().pedir({ destino: "/cuenta" });
  assert.equal(vista.ruta, "/pedido");
  assert.equal(eventos.redireccion, true);
  assert.ok(registro.some((p) => p.texto.includes("redirect(303")));
  assert.ok(registro.some((p) => p.texto === "GET /pedido"));
});

test("un nombre vacío no crea cookies ni completa el pedido", () => {
  const { pedir, cookies } = sesion();
  const resultado = pedir(pedido("  "));
  assert.ok(resultado.vista.form.error);
  assert.equal(resultado.eventos.pedido, false);
  assert.equal(cookies.size, 0);
});

test("un archivo en el nombre o un producto manipulado se rechaza sin excepción", () => {
  const { pedir, cookies } = sesion();
  const archivo = pedido("Equipo");
  archivo.formulario.set("nombre", new Blob(["nombre"]), "nombre.txt");
  assert.ok(pedir(archivo).vista.form.error);
  assert.ok(pedir(pedido("Equipo", "Producto falso")).vista.form.error);
  assert.equal(cookies.size, 0);
});

test("el pedido conserva el nombre entre navegaciones de la misma sesión", () => {
  const { pedir, cookies } = sesion();
  assert.equal(pedir(pedido(" Equipo ")).eventos.pedido, true);
  assert.equal(cookies.get("nombre"), "Equipo");
  assert.equal(pedir({ destino: "/cuenta" }).vista.data.nombre, "Equipo");
  assert.equal(pedir({ destino: "/" }).vista.data.nombre, "Equipo");
});

test("salir borra la cookie y no afecta a otra sesión", () => {
  const primera = sesion();
  const segunda = sesion();
  primera.pedir(pedido("Equipo"));
  segunda.pedir(pedido("Otro"));
  const resultado = primera.pedir({
    destino: "/cuenta",
    metodo: "POST",
    accion: "salir",
  });
  assert.equal(resultado.vista.ruta, "/");
  assert.equal(primera.cookies.size, 0);
  assert.equal(segunda.cookies.get("nombre"), "Otro");
});

test("una action inexistente devuelve 405", () => {
  const { vista } = sesion().pedir({
    destino: "/menu",
    metodo: "POST",
    accion: "inventada",
  });
  assert.equal(vista.error.status, 405);
});
