export function GET() {
  // Excepción deliberada: handleError devuelve un mensaje público controlado.
  throw new Error("Detalle interno didáctico que no debe llegar al navegador.");
}
