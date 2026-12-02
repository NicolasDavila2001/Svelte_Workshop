export function GET({ request }) {
  return Response.json({
    cabeceraRecibida: request.headers.get("x-taller-fetch"),
  });
}
