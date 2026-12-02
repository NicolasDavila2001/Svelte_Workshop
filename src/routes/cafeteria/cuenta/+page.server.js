import { redirect } from "@sveltejs/kit";
import { COOKIE_NOMBRE, OPCIONES_COOKIE } from "#lib/cafeteria/cookies.js";

export function load({ cookies }) {
  const nombre = cookies.get(COOKIE_NOMBRE);
  if (!nombre) redirect(303, "/cafeteria/pedido");
  return { nombre };
}

export const actions = {
  salir: ({ cookies }) => {
    cookies.delete(COOKIE_NOMBRE, { path: OPCIONES_COOKIE.path });
    redirect(303, "/cafeteria");
  },
};
