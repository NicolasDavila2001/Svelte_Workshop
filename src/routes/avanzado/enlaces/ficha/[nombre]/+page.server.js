export async function load({ params, locals }) {
  await new Promise((resolve) => setTimeout(resolve, 350));
  return { ficha: params.nombre, peticion: locals.taller.id };
}
