import { PUBLIC_TALLER } from "$app/env/public";
import { TALLER_FIRMA } from "$app/env/private";

export function GET() {
  // De la variable privada solo sale el resultado de una comprobación.
  return Response.json(
    {
      nombrePublico: PUBLIC_TALLER,
      privadaDisponible: Boolean(TALLER_FIRMA),
      comprobacion: TALLER_FIRMA
        ? "El servidor puede leer la configuración privada."
        : "No hay valor privado configurado.",
    },
    { headers: { "cache-control": "no-store" } },
  );
}
