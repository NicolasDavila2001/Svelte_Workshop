export const csr = false;

export function load() {
  return { modo: "servidor", creado: new Date().toISOString() };
}
