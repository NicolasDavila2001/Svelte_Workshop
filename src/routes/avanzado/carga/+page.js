import { browser } from "$app/env";

export async function load({ data, parent, depends, fetch }) {
  depends("taller:datos");
  const compartido = await parent();
  const respuesta = await fetch("/avanzado/api/revision");
  if (!respuesta.ok)
    throw new Error("No se pudo leer la revisión de práctica.");
  return {
    ...data,
    equipo: compartido.equipo,
    layoutId: compartido.layoutId,
    lectura: await respuesta.json(),
    ejecutadoEn: browser ? "navegador" : "servidor",
  };
}
