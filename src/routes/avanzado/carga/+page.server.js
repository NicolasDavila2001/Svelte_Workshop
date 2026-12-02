export function load({ locals, depends }) {
  depends("taller:servidor");
  return { servidorId: locals.taller.id };
}
