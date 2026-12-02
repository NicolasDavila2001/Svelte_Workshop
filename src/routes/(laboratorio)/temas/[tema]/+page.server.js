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

export function load({ params }) {
  const tema = temas.find((item) => item.id === params.tema);
  if (!tema) error(404, "Ese tema no existe.");
  return {
    tema,
    codigo:
      tema.id === "sveltekit-basico"
        ? Object.entries({ ...fuentes, ...modulos })
            .map(([ruta, codigo]) => ({ ruta: ruta.slice(1), codigo }))
            .sort((a, b) => a.ruta.localeCompare(b.ruta))
        : [],
  };
}
