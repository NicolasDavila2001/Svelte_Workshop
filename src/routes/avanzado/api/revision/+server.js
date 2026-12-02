import { COOKIE_REVISION, leerRevision } from "#lib/avanzado/revision.js";

export function GET({ cookies, locals }) {
  return Response.json(
    {
      revision: leerRevision(cookies.get(COOKIE_REVISION)),
      lectura: locals.taller.id,
    },
    { headers: { "cache-control": "no-store" } },
  );
}

export function POST({ cookies }) {
  const revision = (leerRevision(cookies.get(COOKIE_REVISION)) + 1) % 10000;
  cookies.set(COOKIE_REVISION, String(revision), {
    path: "/avanzado",
    httpOnly: true,
    sameSite: "lax",
  });
  return Response.json({ revision });
}
