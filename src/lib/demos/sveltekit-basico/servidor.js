// Un SvelteKit de juguete: hace lo mismo que el código de proyecto.js,
// pero dentro de esta página y anotando cada paso en un registro.
import { productos } from "./proyecto.js";

const LAYOUT = "src/routes/+layout.svelte";
const LAYOUT_SERVIDOR = "src/routes/+layout.server.js";
const PAGINA_ERROR = "src/routes/+error.svelte";
const MAX_REDIRECCIONES = 3;

const OBSERVA_ERROR =
  "Cuando ninguna carpeta coincide con la URL, o un load() llama a error(), SvelteKit muestra +error.svelte dentro del layout, con page.status y page.error.";

// Imitaciones de redirect(), error() y fail() de @sveltejs/kit
class Redireccion {
  constructor(status, ubicacion) {
    this.status = status;
    this.ubicacion = ubicacion;
  }
}

class ErrorHttp {
  constructor(status, mensaje) {
    this.status = status;
    this.mensaje = mensaje;
  }
}

class Fallo {
  constructor(status, datos) {
    this.status = status;
    this.datos = datos;
  }
}

function redirect(status, ubicacion) {
  throw new Redireccion(status, ubicacion);
}

function error(status, mensaje) {
  throw new ErrorHttp(status, mensaje);
}

function fail(status, datos) {
  return new Fallo(status, datos);
}

// src/routes/+layout.server.js
function cargarLayout({ cookies }) {
  return { nombre: cookies.get("nombre") };
}

export const rutas = [
  {
    id: "/",
    patron: /^\/$/,
    pagina: "src/routes/+page.svelte",
    principal: LAYOUT,
    observa:
      "Esta página es +page.svelte. El encabezado y el pie vienen de +layout.svelte, que envuelve a todas las rutas y pinta la página actual con {@render children()}.",
  },
  {
    id: "/menu",
    patron: /^\/menu$/,
    modulo: "src/routes/menu/+page.js",
    pagina: "src/routes/menu/+page.svelte",
    extras: ["src/lib/productos.js"],
    principal: "src/routes/menu/+page.js",
    cargar: () => ({ productos }),
    observa:
      "La página no busca sus productos: antes de mostrarla, SvelteKit ejecuta load() en +page.js y le entrega el resultado en data.",
  },
  {
    id: "/menu/[id]",
    patron: /^\/menu\/([^/]+)$/,
    parametros: ["id"],
    modulo: "src/routes/menu/[id]/+page.js",
    pagina: "src/routes/menu/[id]/+page.svelte",
    extras: ["src/lib/productos.js"],
    principal: "src/routes/menu/[id]/+page.js",
    cargar: ({ params }) => {
      const producto = productos.find((p) => p.id === Number(params.id));
      if (!producto) error(404, "Ese producto no existe");
      return { producto };
    },
    observa:
      'La carpeta [id] es un parámetro: /menu/2 entrega params.id = "2". Prueba /menu/99: load() llama a error(404) y se muestra +error.svelte.',
  },
  {
    id: "/pedido",
    patron: /^\/pedido$/,
    modulo: "src/routes/pedido/+page.server.js",
    pagina: "src/routes/pedido/+page.svelte",
    principal: "src/routes/pedido/+page.svelte",
    acciones: {
      default: ({ formulario, cookies }) => {
        const valorNombre = formulario?.get("nombre");
        const nombre =
          typeof valorNombre === "string" ? valorNombre.trim() : "";
        const producto = formulario?.get("producto");
        if (!nombre) {
          return fail(400, { error: "Escribe tu nombre para el pedido." });
        }
        if (!productos.some((item) => item.nombre === producto)) {
          return fail(400, { error: "Selecciona un producto del menú." });
        }
        cookies.set("nombre", nombre, { path: "/" });
        return { exito: true, producto };
      },
    },
    observa:
      "El formulario se envía con POST a la action de +page.server.js, que solo corre en el servidor. Sin nombre, fail(400) devuelve el error en form; con nombre, guarda una cookie.",
  },
  {
    id: "/cuenta",
    patron: /^\/cuenta$/,
    modulo: "src/routes/cuenta/+page.server.js",
    pagina: "src/routes/cuenta/+page.svelte",
    principal: "src/routes/cuenta/+page.server.js",
    cargar: ({ cookies }) => {
      const nombre = cookies.get("nombre");
      if (!nombre) redirect(303, "/pedido");
      return { nombre };
    },
    acciones: {
      salir: ({ cookies }) => {
        cookies.delete("nombre", { path: "/" });
        redirect(303, "/");
      },
    },
    observa:
      "load() revisa la cookie antes de mostrar la página. Sin cookie, redirect(303) te manda a /pedido. «Olvidar mi nombre» ejecuta la action ?/salir.",
  },
];

// Acepta "menu", "/menu/" o "localhost:5173/menu" y devuelve "/menu"
export function normalizar(destino) {
  let ruta = String(destino ?? "").trim();
  ruta = ruta.replace(/^(https?:\/\/)?(localhost|127\.0\.0\.1)(:\d+)?/i, "");
  ruta = ruta.split(/[?#]/)[0];
  if (!ruta.startsWith("/")) ruta = `/${ruta}`;
  ruta = ruta.replace(/\/{2,}/g, "/");
  if (ruta.length > 1) ruta = ruta.replace(/\/+$/, "");
  return ruta || "/";
}

function encontrar(ruta) {
  for (const definicion of rutas) {
    const coincidencia = ruta.match(definicion.patron);
    if (coincidencia) {
      const params = {};
      (definicion.parametros ?? []).forEach((nombre, i) => {
        params[nombre] = coincidencia[i + 1];
      });
      return { definicion, params };
    }
  }
  return null;
}

// Resumen corto de un valor, al estilo de la consola del navegador
function resumirValor(valor) {
  if (typeof valor === "string") return JSON.stringify(valor);
  if (Array.isArray(valor)) return `Array(${valor.length})`;
  if (valor && typeof valor === "object") {
    return "nombre" in valor
      ? `{ nombre: ${JSON.stringify(valor.nombre)}, … }`
      : "{…}";
  }
  return String(valor);
}

function resumir(objeto) {
  if (!objeto || typeof objeto !== "object") return String(objeto);
  const partes = Object.entries(objeto).map(
    ([clave, valor]) => `${clave}: ${resumirValor(valor)}`,
  );
  return partes.length ? `{ ${partes.join(", ")} }` : "{}";
}

const corto = (ruta) => ruta.replace(/^src\/(routes\/)?/, "");

// Las cookies que recibe el código "del servidor": anotan cada cambio
function cookiesConRegistro(tarro, registro, archivo) {
  return {
    get: (nombre) => tarro.get(nombre),
    set(nombre, valor, opciones) {
      tarro.set(nombre, valor, opciones);
      registro.push({
        tipo: "cookie",
        icono: "◆",
        texto: `cookies.set("${nombre}", ${JSON.stringify(valor)})`,
        archivo,
      });
    },
    delete(nombre, opciones) {
      tarro.delete(nombre, opciones);
      registro.push({
        tipo: "cookie",
        icono: "◆",
        texto: `cookies.delete("${nombre}")`,
        archivo,
      });
    },
  };
}

function ejecutarLayout(tarro, registro) {
  const datos = cargarLayout({
    cookies: cookiesConRegistro(tarro, registro, LAYOUT_SERVIDOR),
  });
  registro.push({
    tipo: "ok",
    icono: "✓",
    texto: `load() devolvió ${resumir(datos)}`,
    archivo: LAYOUT_SERVIDOR,
  });
  return datos;
}

function vistaDeError({
  ruta,
  status,
  mensaje,
  datosLayout,
  registro,
  origen,
}) {
  registro.push({
    tipo: "render",
    icono: "▣",
    texto: `Renderiza +layout.svelte › +error.svelte (${status})`,
    archivo: PAGINA_ERROR,
  });
  return {
    ruta,
    id: null,
    params: {},
    data: datosLayout,
    form: null,
    error: { status, mensaje },
    pagina: PAGINA_ERROR,
    principal: origen ?? PAGINA_ERROR,
    archivos: [LAYOUT_SERVIDOR, LAYOUT, origen, PAGINA_ERROR].filter(Boolean),
    observa: OBSERVA_ERROR,
  };
}

// Atiende una petición. Devuelve la vista, o una Redireccion para seguirla.
function atender(peticion, tarro, registro, eventos) {
  const { ruta, metodo, accion, formulario } = peticion;
  const sufijo = metodo === "POST" && accion !== "default" ? `?/${accion}` : "";
  registro.push({
    tipo: "peticion",
    icono: "→",
    texto: `${metodo} ${ruta}${sufijo}`,
  });

  const encontrada = encontrar(ruta);
  if (!encontrada) {
    registro.push({
      tipo: "error",
      icono: "✕",
      texto: `Ninguna carpeta de src/routes coincide con ${ruta} → 404`,
    });
    const datosLayout = ejecutarLayout(tarro, registro);
    return vistaDeError({
      ruta,
      status: 404,
      mensaje: "Not Found",
      datosLayout,
      registro,
    });
  }

  const { definicion, params } = encontrada;
  const cookies = cookiesConRegistro(tarro, registro, definicion.modulo);
  let form = null;
  let datosLayout = {};

  try {
    if (metodo === "POST") {
      const ejecutarAccion = definicion.acciones?.[accion];
      if (!ejecutarAccion) {
        registro.push({
          tipo: "error",
          icono: "✕",
          texto: `${corto(definicion.pagina)} no tiene la action "${accion}" → 405`,
        });
        datosLayout = ejecutarLayout(tarro, registro);
        return vistaDeError({
          ruta,
          status: 405,
          mensaje: "Method Not Allowed",
          datosLayout,
          registro,
        });
      }

      const resultado = ejecutarAccion({ formulario, cookies });
      if (resultado instanceof Fallo) {
        form = resultado.datos;
        registro.push({
          tipo: "fallo",
          icono: "!",
          texto: `actions.${accion} devolvió fail(${resultado.status}, ${resumir(resultado.datos)})`,
          archivo: definicion.modulo,
        });
      } else {
        form = resultado ?? null;
        if (form?.exito) eventos.pedido = true;
        registro.push({
          tipo: "ok",
          icono: "✓",
          texto: `actions.${accion} devolvió ${resumir(form)}`,
          archivo: definicion.modulo,
        });
      }
    }

    datosLayout = ejecutarLayout(tarro, registro);

    let datosPagina = {};
    if (definicion.cargar) {
      datosPagina = definicion.cargar({ params, cookies });
      const conParametros = Object.entries(params)
        .map(
          ([clave, valor]) => `params.${clave} = ${JSON.stringify(valor)} → `,
        )
        .join("");
      registro.push({
        tipo: "ok",
        icono: "✓",
        texto: `${conParametros}load() devolvió ${resumir(datosPagina)}`,
        archivo: definicion.modulo,
      });
    }

    registro.push({
      tipo: "render",
      icono: "▣",
      texto: `Renderiza +layout.svelte › ${corto(definicion.pagina)}`,
      archivo: definicion.pagina,
    });

    return {
      ruta,
      id: definicion.id,
      params,
      data: { ...datosLayout, ...datosPagina },
      form,
      error: null,
      pagina: definicion.pagina,
      principal: metodo === "POST" ? definicion.modulo : definicion.principal,
      archivos: [
        LAYOUT_SERVIDOR,
        LAYOUT,
        definicion.modulo,
        definicion.pagina,
        ...(definicion.extras ?? []),
      ].filter(Boolean),
      observa: definicion.observa,
    };
  } catch (problema) {
    if (problema instanceof Redireccion) {
      registro.push({
        tipo: "redireccion",
        icono: "↪",
        texto: `redirect(${problema.status}, "${problema.ubicacion}")`,
        archivo: definicion.modulo,
      });
      return problema;
    }
    if (problema instanceof ErrorHttp) {
      registro.push({
        tipo: "error",
        icono: "✕",
        texto: `error(${problema.status}, "${problema.mensaje}")`,
        archivo: definicion.modulo,
      });
      return vistaDeError({
        ruta,
        status: problema.status,
        mensaje: problema.mensaje,
        datosLayout,
        registro,
        origen: definicion.modulo,
      });
    }
    throw problema;
  }
}

/**
 * Resuelve una navegación completa, siguiendo redirecciones.
 * `tarro` guarda las cookies del navegador simulado: { get, set, delete }.
 */
export function resolver(
  { destino, metodo = "GET", accion = "default", formulario } = {},
  tarro,
) {
  const registro = [];
  const eventos = { pedido: false, redireccion: false };
  let peticion = { ruta: normalizar(destino), metodo, accion, formulario };

  for (let saltos = 0; ; saltos++) {
    const respuesta = atender(peticion, tarro, registro, eventos);
    if (!(respuesta instanceof Redireccion)) {
      return { vista: respuesta, registro, eventos };
    }

    eventos.redireccion = true;
    if (saltos >= MAX_REDIRECCIONES) {
      const datosLayout = ejecutarLayout(tarro, registro);
      const vista = vistaDeError({
        ruta: peticion.ruta,
        status: 500,
        mensaje: "Demasiadas redirecciones",
        datosLayout,
        registro,
      });
      return { vista, registro, eventos };
    }

    // Después de un 303, el navegador pide la nueva dirección con GET
    peticion = {
      ruta: normalizar(respuesta.ubicacion),
      metodo: "GET",
      accion: "default",
    };
  }
}
