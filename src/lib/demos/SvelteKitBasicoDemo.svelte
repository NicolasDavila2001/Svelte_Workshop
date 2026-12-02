<script>
  import { SvelteSet } from "svelte/reactivity";
  import AppSimulada from "./sveltekit-basico/AppSimulada.svelte";
  import Misiones from "./sveltekit-basico/Misiones.svelte";
  import RegistroPeticiones from "./sveltekit-basico/RegistroPeticiones.svelte";
  import ExploradorProyecto from "./sveltekit-basico/ExploradorProyecto.svelte";
  import { resolver } from "./sveltekit-basico/servidor.js";

  // Las cookies del navegador simulado
  let cookies = $state({});
  const tarro = {
    get: (nombre) => cookies[nombre],
    set: (nombre, valor) => {
      cookies[nombre] = valor;
    },
    delete: (nombre) => {
      delete cookies[nombre];
    },
  };

  const inicio = resolver({ destino: "/" }, tarro);

  let vista = $state.raw(inicio.vista);
  let registro = $state.raw(inicio.registro);
  let direccion = $state(inicio.vista.ruta);
  let archivoAbierto = $state(inicio.vista.principal);
  let capas = $state(true);

  // Progreso de las misiones
  const rutasVisitadas = new SvelteSet([inicio.vista.id]);
  let vioProducto = $state(false);
  let pedidoListo = $state(false);
  let vioRedireccion = $state(false);
  let vioError = $state(false);

  const misiones = $derived([
    {
      concepto: "Rutas y layouts",
      texto:
        "Visita tres páginas distintas: el encabezado y el pie no cambian porque son del layout.",
      hecha: rutasVisitadas.size >= 3,
    },
    {
      concepto: "Carga de datos",
      texto: "Abre un producto del menú: su página recibe data desde load().",
      hecha: vioProducto,
    },
    {
      concepto: "Formularios y cookies",
      texto:
        "Haz un pedido con tu nombre y luego recarga con ↻: el saludo sigue ahí.",
      hecha: pedidoListo,
    },
    {
      concepto: "Errores y redirecciones",
      texto:
        "Borra las cookies y entra a /cuenta. Después escribe /menu/99 en la barra.",
      hecha: vioRedireccion && vioError,
    },
  ]);
  const completadas = $derived(
    misiones.filter((mision) => mision.hecha).length,
  );

  const listaCookies = $derived(Object.entries(cookies));
  function aplicar(resultado) {
    const { vista: nueva, eventos } = resultado;
    vista = nueva;
    registro = resultado.registro;
    direccion = nueva.ruta;
    archivoAbierto = nueva.principal;

    if (nueva.id) rutasVisitadas.add(nueva.id);
    if (nueva.id === "/menu/[id]") vioProducto = true;
    if (nueva.error) vioError = true;
    if (eventos.pedido) pedidoListo = true;
    if (eventos.redireccion) vioRedireccion = true;
  }

  function navegar(destino) {
    aplicar(resolver({ destino }, tarro));
  }

  // Devuelve true si la action salió bien, para limpiar el formulario
  function enviar({ accion, formulario }) {
    const resultado = resolver(
      { destino: vista.ruta, metodo: "POST", accion, formulario },
      tarro,
    );
    aplicar(resultado);
    return resultado.eventos.pedido;
  }

  function borrarCookies() {
    for (const nombre of Object.keys(cookies)) delete cookies[nombre];
  }
</script>

<div class="lab-grid">
  <Misiones {misiones} {completadas} {vista} />

  <div class="panel">
    <div class="panel-heading">
      <span class="square green"></span> Navegador
      <small class="live">EN VIVO</small>
    </div>
    <form
      class="barra"
      onsubmit={(evento) => {
        evento.preventDefault();
        navegar(direccion);
      }}
    >
      <button
        type="button"
        class="icono"
        aria-label="Recargar la página"
        title="Recargar"
        onclick={() => navegar(vista.ruta)}
      >
        ↻
      </button>
      <div class="direccion">
        <span class="origen" aria-hidden="true">localhost:5173</span>
        <input
          aria-label="Dirección de la página"
          bind:value={direccion}
          autocomplete="off"
          spellcheck="false"
        />
      </div>
      <button class="ir">Ir</button>
    </form>

    <AppSimulada {vista} {capas} {navegar} {enviar} />

    <div class="estado">
      <label class="interruptor">
        <input type="checkbox" bind:checked={capas} /> Ver capas
      </label>
      <span class="cookies">
        Cookies:
        {#each listaCookies as [nombre, valor] (nombre)}
          <code>{nombre}={valor}</code>
        {:else}
          <i>ninguna</i>
        {/each}
      </span>
      <button
        class="secondary"
        onclick={borrarCookies}
        disabled={listaCookies.length === 0}
      >
        Borrar cookies
      </button>
    </div>
    <p class="nota">
      Al borrar las cookies, el saludo cambia cuando navegas o recargas: el
      simulador vuelve a leer la cookie en cada navegación.
    </p>

    <RegistroPeticiones
      {registro}
      onAbrirArchivo={(ruta) => (archivoAbierto = ruta)}
    />
  </div>

  <ExploradorProyecto
    {vista}
    {archivoAbierto}
    onAbrirArchivo={(ruta) => (archivoAbierto = ruta)}
  />
</div>

<style>
  .barra {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 10px 12px;
    border-bottom: 1px solid var(--borde);
  }

  .icono,
  .ir {
    flex: none;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--superficie-suave);
    font-size: 13px;
  }

  .icono {
    width: 32px;
    height: 32px;
    font-size: 16px;
  }

  .ir {
    height: 32px;
    padding: 0 12px;
  }

  .direccion {
    flex: 1;
    min-width: 0;
    display: flex;
    align-items: center;
    height: 32px;
    padding: 0 12px;
    border: 1px solid var(--borde);
    border-radius: 16px;
    background: var(--campo);
    font-family: monospace;
    font-size: 13px;
  }

  .direccion:focus-within {
    outline: 2px solid var(--acento);
    outline-offset: 2px;
  }

  .origen {
    color: var(--texto-suave);
  }

  .direccion input {
    flex: 1;
    min-width: 0;
    padding: 0;
    border: 0;
    background: transparent;
    font: inherit;
    color: var(--texto);
  }

  .direccion input:focus-visible {
    outline: none;
  }

  .estado {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 14px;
    padding: 10px 14px 6px;
    border-top: 1px solid var(--borde);
    font-size: 12.5px;
    color: var(--texto-medio);
  }

  .interruptor {
    display: inline-flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    margin: 0;
    font-size: 12.5px;
    cursor: pointer;
  }

  .interruptor input {
    accent-color: var(--acento);
    margin: 0;
  }

  .cookies code {
    margin-left: 4px;
    padding: 2px 7px;
    border-radius: 4px;
    background: var(--acento-tenue);
    color: var(--acento-texto);
    font-size: 12px;
  }

  .cookies i {
    color: var(--texto-suave);
  }

  .estado .secondary {
    margin-left: auto;
    padding: 6px 10px;
  }

  .nota {
    margin: 0;
    padding: 0 14px 12px;
    font-size: 11.5px;
    line-height: 1.5;
    color: var(--texto-suave);
  }
</style>
