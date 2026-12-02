export const COOKIE_REVISION = "taller_revision";

export function leerRevision(valor) {
  return /^\d{1,4}$/.test(valor ?? "") ? Math.min(Number(valor), 9999) : 0;
}
