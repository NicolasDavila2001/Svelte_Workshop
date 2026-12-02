import { COOKIE_NOMBRE } from "#lib/cafeteria/cookies.js";

export function load({ cookies, depends }) {
  depends("cafeteria:nombre");
  return { nombre: cookies.get(COOKIE_NOMBRE) ?? null };
}
