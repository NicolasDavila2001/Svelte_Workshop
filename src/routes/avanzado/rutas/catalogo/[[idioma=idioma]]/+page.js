export function load({ params }) {
  const idioma = params.idioma ?? "es";
  return {
    titulo: idioma === "es" ? "Catálogo en español" : "Catalogue in English",
    detalle: `Idioma elegido: ${idioma}. Sin parámetro se usa es.`,
  };
}
