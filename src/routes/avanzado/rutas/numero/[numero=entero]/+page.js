export function load({ params }) {
  return {
    titulo: "El matcher aceptó el número",
    detalle: `Número: ${params.numero}. Una palabra no coincide con esta ruta.`,
  };
}
