export async function GET({ locals, url, route, fetch }) {
  const subpeticion = await fetch("/avanzado/api/origen");
  return Response.json(
    {
      peticion: locals.taller.id,
      modo: locals.taller.modo,
      pathname: url.pathname,
      routeId: route.id,
      subpeticion: await subpeticion.json(),
    },
    { headers: { "cache-control": "no-store" } },
  );
}
