export function load({ params }) {
  return {
    titulo: "Documentación por segmentos",
    detalle: `El parámetro rest recibió: ${params.ruta || "(vacío)"}. Puede contener varios segmentos.`,
  };
}
