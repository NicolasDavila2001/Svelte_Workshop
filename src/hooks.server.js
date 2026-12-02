// locals pertenece a UNA petición; no hay estado mutable compartido entre alumnos.
export async function handle({ event, resolve }) {
  if (!event.url.pathname.startsWith("/avanzado/")) return resolve(event);
  event.locals.taller = {
    id: crypto.randomUUID(),
    modo:
      event.url.pathname === "/avanzado/api/hooks" &&
      event.url.searchParams.get("modo") === "explorar"
        ? "explorar"
        : "normal",
  };
  const respuesta = await resolve(event);
  respuesta.headers.set("x-taller-peticion", event.locals.taller.id);
  return respuesta;
}

export async function handleFetch({ event, request, fetch }) {
  const url = new URL(request.url);
  if (
    url.origin === event.url.origin &&
    url.pathname === "/avanzado/api/origen"
  ) {
    request = new Request(request);
    request.headers.set("x-taller-fetch", "intervenido-por-handleFetch");
  }
  return fetch(request);
}

export function handleError({ event, error, kind }) {
  if (event.url.pathname === "/avanzado/api/fallo") {
    return {
      status: 500,
      message: "El hook gestionó el fallo de demostración.",
      referencia: event.locals.taller?.id,
    };
  }
  if (kind === "unknown") console.error(error);
}
