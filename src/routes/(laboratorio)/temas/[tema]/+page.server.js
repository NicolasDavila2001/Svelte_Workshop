import { error } from "@sveltejs/kit";
import { temas } from "#lib/data/temas.js";

// Solo se publica el código didáctico de la cafetería; nunca archivos de entorno.
const fuentes = import.meta.glob("/src/routes/cafeteria/**/+*.{svelte,js}", {
  query: "?raw",
  import: "default",
  eager: true,
});
const modulos = import.meta.glob(
  "/src/lib/cafeteria/{productos,pedido,cookies}.js",
  {
    query: "?raw",
    import: "default",
    eager: true,
  },
);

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
    codigo: ["sveltekit-basico", "sveltekit-avanzado"].includes(tema.id)
      ? Object.entries(
          tema.id === "sveltekit-avanzado"
            ? avanzado
            : { ...fuentes, ...modulos },
        )
          .map(([ruta, codigo]) => ({ ruta: ruta.slice(1), codigo }))
          .sort((a, b) => a.ruta.localeCompare(b.ruta))
      : [],
  };
}
