import { error } from "@sveltejs/kit";
import { productos } from "#lib/cafeteria/productos.js";

export function load({ params }) {
  const producto = productos.find((item) => String(item.id) === params.id);
  if (!producto) error(404, "Ese producto no existe.");
  return { producto };
}
