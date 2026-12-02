export const ssr = false;

export function load() {
  return { modo: "cliente", creado: new Date().toISOString() };
}
