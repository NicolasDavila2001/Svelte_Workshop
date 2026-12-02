import { error } from "@sveltejs/kit";
import { temas } from "#lib/data/temas.js";

// Solo se publica el código didáctico del taller avanzado; nunca archivos de entorno.
// SvelteKit básico usa un simulador que trae su propio código de ejemplo (proyecto.js).
const avanzado = import.meta.glob(
  [
    "/src/routes/avanzado/**/+*.{svelte,js}",
    "/src/params/*.js",
    "/src/params.js",
    "/src/hooks.server.js",
    "/src/env.js",
    "/src/lib/avanzado/{revision.js,RenderEjemplo.svelte,RutaResultado.svelte}",
  ],
  { query: "?raw", import: "default", eager: true },
);

export function load({ params }) {
  const tema = temas.find((item) => item.id === params.tema);
  if (!tema) error(404, "Ese tema no existe.");
  return {
    tema,
    codigo:
      tema.id === "sveltekit-avanzado"
        ? Object.entries(avanzado)
            .map(([ruta, codigo]) => ({ ruta: ruta.slice(1), codigo }))
            .sort((a, b) => a.ruta.localeCompare(b.ruta))
        : [],
  };
}
