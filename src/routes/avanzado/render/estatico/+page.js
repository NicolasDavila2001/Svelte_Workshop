export const prerender = true;
export const trailingSlash = "always";

export function load() {
  return { modo: "estatico", creado: new Date().toISOString() };
}
