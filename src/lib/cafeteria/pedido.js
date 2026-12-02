import { productos } from "./productos.js";

export function validarPedido(datos) {
  const valorNombre = datos.get("nombre");
  const nombre = typeof valorNombre === "string" ? valorNombre.trim() : "";
  if (!nombre || nombre.length > 60) {
    return { error: "Escribe un nombre de 1 a 60 caracteres." };
  }
  const producto = productos.find(
    (item) => String(item.id) === datos.get("producto"),
  );
  if (!producto) return { error: "Selecciona un producto del menú." };
  return { nombre, producto };
}
