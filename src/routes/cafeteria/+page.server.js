import { redirect } from "@sveltejs/kit";
import { COOKIE_NOMBRE, OPCIONES_COOKIE } from "#lib/cafeteria/cookies.js";

export const actions = {
  borrar: ({ cookies }) => {
    cookies.delete(COOKIE_NOMBRE, { path: OPCIONES_COOKIE.path });
    redirect(303, "/cafeteria");
  },
};
