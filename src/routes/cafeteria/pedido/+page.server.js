import { fail } from "@sveltejs/kit";
import { productos } from "#lib/cafeteria/productos.js";
import { validarPedido } from "#lib/cafeteria/pedido.js";
import { COOKIE_NOMBRE, OPCIONES_COOKIE } from "#lib/cafeteria/cookies.js";

export function load() {
  return { productos };
}

export const actions = {
  default: async ({ request, cookies }) => {
    const resultado = validarPedido(await request.formData());
    if (resultado.error) return fail(400, { error: resultado.error });
    cookies.set(COOKIE_NOMBRE, resultado.nombre, OPCIONES_COOKIE);
    return { exito: true, producto: resultado.producto.nombre };
  },
};
