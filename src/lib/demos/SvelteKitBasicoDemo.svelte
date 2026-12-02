<script>
  import { SvelteSet } from "svelte/reactivity";
  import { onMount } from "svelte";
  import Misiones from "./sveltekit-basico/Misiones.svelte";
  import ExploradorProyecto from "./sveltekit-basico/ExploradorProyecto.svelte";

  let { codigo = [] } = $props();
  let marco;
  function solicitarEstado() {
    marco?.contentWindow?.postMessage(
      { tipo: "cafeteria:solicitar-estado" },
      window.location.origin,
    );
  }
  onMount(solicitarEstado);
  let destino = $state("/cafeteria");
  let direccion = $state("/cafeteria");
  let nombre = $state(null);
  let status = $state(200);
  let aviso = $state("");
  let registro = $state([]);
  let intentoCuenta = $state(false);
  let vioProducto = $state(false);
  let pedidoListo = $state(false);
  let vioRedireccion = $state(false);
  let vioError = $state(false);
  const visitadas = new SvelteSet();
  const misiones = $derived([
    {
      concepto: "Rutas y layouts",
      texto:
        "Visita tres páginas: el encabezado y el pie pertenecen al layout compartido.",
      hecha: visitadas.size >= 3,
    },
    {
      concepto: "Carga de datos",
      texto:
        "Abre un producto del menú: load() entrega sus datos antes de mostrar la página.",
      hecha: vioProducto,
    },
    {
      concepto: "Formularios y cookies",
      texto:
        "Haz un pedido y recarga: el servidor guarda tu nombre en una cookie.",
      hecha: pedidoListo,
    },
    {
      concepto: "Errores y redirecciones",
      texto:
        "Borra la cookie, entra a Cuenta y después abre /cafeteria/menu/99.",
      hecha: vioRedireccion && vioError,
    },
  ]);
  const completadas = $derived(misiones.filter((m) => m.hecha).length);
  const vista = $derived({
    ruta: direccion,
    observa:
      "Observa los enlaces, el saludo y la respuesta del servidor. El código de abajo corresponde a estos archivos reales.",
  });

  function recibir(evento) {
    if (
      evento.origin !== window.location.origin ||
      evento.source !== marco?.contentWindow ||
      evento.data?.tipo !== "cafeteria-real"
    )
      return;
    const datos = evento.data;
    if (datos.fase === "navegacion") {
      intentoCuenta = datos.destino === "/cafeteria/cuenta" && !nombre;
      return;
    }
    if (
      datos.fase !== "pagina" ||
      !Number.isInteger(datos.status) ||
      typeof datos.ruta !== "string"
    )
      return;
    if (intentoCuenta && datos.ruta === "/cafeteria/pedido" && !datos.nombre)
      vioRedireccion = true;
    intentoCuenta = false;
    direccion = datos.ruta;
    nombre = datos.nombre;
    status = datos.status;
    if (status === 200) visitadas.add(datos.ruta);
    if (/^\/cafeteria\/menu\/[^/]+$/.test(datos.ruta) && status === 200)
      vioProducto = true;
    if (datos.pedido) pedidoListo = true;
    if (status === 404) vioError = true;
    registro = [{ ruta: datos.ruta, status: datos.status }, ...registro].slice(
      0,
      8,
    );
  }

  function navegar(evento) {
    evento.preventDefault();
    let url;
    try {
      url = new URL(direccion, window.location.origin);
    } catch {
      aviso = "Escribe una dirección válida dentro de /cafeteria.";
      return;
    }
    if (
      url.origin !== window.location.origin ||
      !(url.pathname === "/cafeteria" || url.pathname.startsWith("/cafeteria/"))
    ) {
      aviso = "Usa una ruta dentro de /cafeteria.";
      return;
    }
    aviso = "";
    intentoCuenta = url.pathname === "/cafeteria/cuenta" && !nombre;
    destino = url.pathname + url.search;
    if (marco) marco.src = destino;
  }
</script>

<svelte:window onmessage={recibir} />

<div class="lab-grid">
  <Misiones {misiones} {completadas} {vista} />
  <div class="panel">
    <div class="panel-heading">
      <span class="square green"></span> Cafetería en vivo
      <small>SVELTEKIT REAL</small>
    </div>
    <form class="barra" onsubmit={navegar}>
      <button
        type="button"
        aria-label="Recargar la cafetería"
        onclick={() => marco?.contentWindow?.location.reload()}
      >
        ↻
      </button>
      <input aria-label="Dirección de la cafetería" bind:value={direccion} />
      <button>Ir</button>
    </form>
    {#if aviso}<p role="alert">{aviso}</p>{/if}
    <iframe
      onload={solicitarEstado}
      bind:this={marco}
      src={destino}
      title="Cafetería SvelteKit real"
    ></iframe>
    <div class="estado">
      <span>Estado de página: <strong>{status}</strong></span>
      <a href={direccion} target="_blank" rel="noreferrer">
        Abrir cafetería aparte
      </a>
    </div>
    <div class="registro">
      <span class="eyebrow">PÁGINAS RECIBIDAS DEL SERVIDOR</span>
      <ul aria-live="polite">
        {#each registro as entrada, indice (indice)}<li>
            {entrada.status} · {entrada.ruta}
          </li>{/each}
      </ul>
      <p>
        Las redirecciones intermedias (303) se pueden comprobar en la pestaña
        Red del navegador.
      </p>
    </div>
  </div>
  <ExploradorProyecto {codigo} />
</div>

<style>
  .barra {
    display: flex;
    gap: 8px;
    padding: 12px;
    border-bottom: 1px solid var(--borde);
  }
  .barra input {
    flex: 1;
    min-width: 0;
    padding: 8px;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--campo);
    color: var(--texto);
    font: 13px monospace;
  }
  .barra button {
    padding: 8px;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--superficie-suave);
  }
  iframe {
    display: block;
    width: 100%;
    height: 510px;
    border: 0;
    background: var(--campo);
  }
  .estado {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: space-between;
    padding: 16px;
    border-top: 1px solid var(--borde);
    font-size: 13px;
  }
  .estado a {
    color: var(--acento-texto);
    text-decoration: underline;
  }
  .registro {
    border-top: 1px solid var(--borde);
    padding: 16px;
    background: var(--superficie-suave);
  }
  .registro ul {
    font: 12px/1.8 monospace;
    padding-left: 18px;
    overflow-wrap: anywhere;
  }
  .registro p {
    font-size: 12px;
    line-height: 1.7;
    color: var(--texto-suave);
  }
</style>
