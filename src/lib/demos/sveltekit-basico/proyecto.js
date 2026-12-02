// El proyecto SvelteKit que se muestra en la demo.
// El código de cada archivo es el de una app SvelteKit real; la demo lo imita en servidor.js.

export const productos = [
  {
    id: 1,
    nombre: "Café de la casa",
    precio: 4000,
    descripcion: "Café colombiano recién molido.",
  },
  {
    id: 2,
    nombre: "Pan integral",
    precio: 3000,
    descripcion: "Horneado esta mañana, con semillas.",
  },
  {
    id: 3,
    nombre: "Jugo de fresa",
    precio: 5000,
    descripcion: "Fresas frescas, sin azúcar añadida.",
  },
];

// ejecuta: "servidor" | "universal" | "componente" | "modulo"
export const arbol = [
  { tipo: "carpeta", ruta: "src/", nombre: "src/", nivel: 0 },
  { tipo: "carpeta", ruta: "src/lib/", nombre: "lib/", nivel: 1 },
  {
    tipo: "archivo",
    ruta: "src/lib/productos.js",
    nombre: "productos.js",
    nivel: 2,
    ejecuta: "modulo",
    papel:
      "Datos compartidos. #lib es un atajo para llegar a src/lib desde cualquier archivo; se declara en package.json (antes de SvelteKit 3 se llamaba $lib).",
    codigo: `export const productos = [
  {
    id: 1,
    nombre: "Café de la casa",
    precio: 4000,
    descripcion: "Café colombiano recién molido.",
  },
  {
    id: 2,
    nombre: "Pan integral",
    precio: 3000,
    descripcion: "Horneado esta mañana, con semillas.",
  },
  {
    id: 3,
    nombre: "Jugo de fresa",
    precio: 5000,
    descripcion: "Fresas frescas, sin azúcar añadida.",
  },
];`,
  },
  { tipo: "carpeta", ruta: "src/routes/", nombre: "routes/", nivel: 1 },
  {
    tipo: "archivo",
    ruta: "src/routes/+layout.svelte",
    nombre: "+layout.svelte",
    nivel: 2,
    ejecuta: "componente",
    papel:
      "Envuelve a todas las páginas: el encabezado y el pie se ven en cada ruta.",
    codigo: `<script>
  // children es la página de la ruta actual
  let { data, children } = $props();
</script>

<header>
  <a href="/">Inicio</a>
  <a href="/menu">Menú</a>
  <a href="/pedido">Pedido</a>
  <a href="/cuenta">Cuenta</a>
  <span>Hola, {data.nombre ?? "visitante"}</span>
</header>

<main>
  {@render children()}
</main>

<footer>Cafetería Svelte</footer>`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/+layout.server.js",
    nombre: "+layout.server.js",
    nivel: 2,
    ejecuta: "servidor",
    papel:
      "Lee una cookie para el saludo. SvelteKit reutiliza layouts y recarga sus datos según sus dependencias.",
    codigo: `// Carga los datos del layout en el servidor
export function load({ cookies }) {
  return {
    nombre: cookies.get("nombre"),
  };
}`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/+page.svelte",
    nombre: "+page.svelte",
    nivel: 2,
    ejecuta: "componente",
    papel: "La página de la ruta /. Cada +page.svelte es una página.",
    codigo: `<h1>Bienvenido a la Cafetería Svelte</h1>
<p>Mira el menú o haz tu pedido.</p>
<a href="/menu">Ver el menú →</a>`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/+error.svelte",
    nombre: "+error.svelte",
    nivel: 2,
    ejecuta: "componente",
    papel:
      "Se muestra cuando ninguna ruta coincide o cuando un load() llama a error().",
    codigo: `<script>
  import { page } from "$app/state";
</script>

<h1>{page.status}</h1>
<p>{page.error?.message}</p>
<a href="/">Volver al inicio</a>`,
  },
  { tipo: "carpeta", ruta: "src/routes/menu/", nombre: "menu/", nivel: 2 },
  {
    tipo: "archivo",
    ruta: "src/routes/menu/+page.js",
    nombre: "+page.js",
    nivel: 3,
    ejecuta: "universal",
    papel: "Carga los datos de /menu antes de mostrar la página.",
    codigo: `import { productos } from "#lib/productos.js";

// SvelteKit la ejecuta antes de mostrar la página
export function load() {
  return { productos };
}`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/menu/+page.svelte",
    nombre: "+page.svelte",
    nivel: 3,
    ejecuta: "componente",
    papel: "La página de /menu. Recibe en data lo que devolvió load().",
    codigo: `<script>
  // data es lo que devolvió load()
  let { data } = $props();
</script>

<h1>Menú</h1>
<ul>
  {#each data.productos as producto (producto.id)}
    <li>
      <a href="/menu/{producto.id}">{producto.nombre}</a>
    </li>
  {/each}
</ul>`,
  },
  { tipo: "carpeta", ruta: "src/routes/menu/[id]/", nombre: "[id]/", nivel: 3 },
  {
    tipo: "archivo",
    ruta: "src/routes/menu/[id]/+page.js",
    nombre: "+page.js",
    nivel: 4,
    ejecuta: "universal",
    papel:
      '[id] es un parámetro: /menu/2 entrega params.id = "2". Si no existe, error(404).',
    codigo: `import { error } from "@sveltejs/kit";
import { productos } from "#lib/productos.js";

export function load({ params }) {
  // /menu/2 → params.id es "2"
  const producto = productos.find((p) => p.id === Number(params.id));

  if (!producto) {
    error(404, "Ese producto no existe");
  }

  return { producto };
}`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/menu/[id]/+page.svelte",
    nombre: "+page.svelte",
    nivel: 4,
    ejecuta: "componente",
    papel: "Una sola página sirve para todos los productos: /menu/1, /menu/2…",
    codigo: `<script>
  let { data } = $props();
</script>

<h1>{data.producto.nombre}</h1>
<p>{data.producto.descripcion}</p>
<p>Precio: {data.producto.precio.toLocaleString("es-CO")} pesos</p>
<a href="/menu">← Volver al menú</a>`,
  },
  { tipo: "carpeta", ruta: "src/routes/pedido/", nombre: "pedido/", nivel: 2 },
  {
    tipo: "archivo",
    ruta: "src/routes/pedido/+page.server.js",
    nombre: "+page.server.js",
    nivel: 3,
    ejecuta: "servidor",
    papel:
      "La action recibe el formulario en el servidor, lo valida y guarda una cookie.",
    codigo: `import { fail } from "@sveltejs/kit";
import { productos } from "#lib/productos.js";

export const actions = {
  default: async ({ request, cookies }) => {
    const datos = await request.formData();
    const valorNombre = datos.get("nombre");
    const nombre = typeof valorNombre === "string" ? valorNombre.trim() : "";
    const producto = datos.get("producto");

    if (!nombre) {
      return fail(400, { error: "Escribe tu nombre para el pedido." });
    }

    if (!productos.some((item) => item.nombre === producto)) {
      return fail(400, { error: "Selecciona un producto del menú." });
    }

    // La cookie viaja con cada petición siguiente
    cookies.set("nombre", nombre, { path: "/" });

    return { exito: true, producto };
  },
};`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/pedido/+page.svelte",
    nombre: "+page.svelte",
    nivel: 3,
    ejecuta: "componente",
    papel: "El formulario. En form recibe lo que devolvió la action.",
    codigo: `<script>
  import { enhance } from "$app/forms";

  // form es lo que devolvió la action
  let { form } = $props();
</script>

<h1>Haz tu pedido</h1>

<form method="POST" use:enhance>
  <input name="nombre" placeholder="Tu nombre" />
  <select name="producto">
    <option>Café de la casa</option>
    <option>Pan integral</option>
    <option>Jugo de fresa</option>
  </select>
  <button>Pedir</button>
</form>

{#if form?.error}
  <p class="error">{form.error}</p>
{:else if form?.exito}
  <p>¡Listo! Tu {form.producto} va en camino.</p>
{/if}`,
  },
  { tipo: "carpeta", ruta: "src/routes/cuenta/", nombre: "cuenta/", nivel: 2 },
  {
    tipo: "archivo",
    ruta: "src/routes/cuenta/+page.server.js",
    nombre: "+page.server.js",
    nivel: 3,
    ejecuta: "servidor",
    papel:
      "Protege /cuenta: sin cookie redirige. La action salir borra la cookie.",
    codigo: `import { redirect } from "@sveltejs/kit";

export function load({ cookies }) {
  const nombre = cookies.get("nombre");

  if (!nombre) {
    // Sin cookie no hay cuenta: primero hay que pedir
    redirect(303, "/pedido");
  }

  return { nombre };
}

export const actions = {
  salir: async ({ cookies }) => {
    cookies.delete("nombre", { path: "/" });
    redirect(303, "/");
  },
};`,
  },
  {
    tipo: "archivo",
    ruta: "src/routes/cuenta/+page.svelte",
    nombre: "+page.svelte",
    nivel: 3,
    ejecuta: "componente",
    papel: "La página de /cuenta. Solo se ve si load() no redirigió.",
    codigo: `<script>
  let { data } = $props();
</script>

<h1>Tu cuenta</h1>
<p>Los pedidos salen a nombre de {data.nombre}.</p>

<form method="POST" action="?/salir">
  <button>Olvidar mi nombre</button>
</form>`,
  },
];

export const archivos = Object.fromEntries(
  arbol
    .filter((entrada) => entrada.tipo === "archivo")
    .map((entrada) => [entrada.ruta, entrada]),
);
