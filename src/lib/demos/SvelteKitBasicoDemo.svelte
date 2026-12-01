<script>
  import { SvelteSet } from "svelte/reactivity";
  import AppSimulada from "./sveltekit-basico/AppSimulada.svelte";
  import { arbol, archivos } from "./sveltekit-basico/proyecto.js";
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
      texto: "Visita tres páginas distintas: el encabezado y el pie no cambian porque son del layout.",
      hecha: rutasVisitadas.size >= 3,
    },
    {
      concepto: "Carga de datos",
      texto: "Abre un producto del menú: su página recibe data desde load().",
      hecha: vioProducto,
    },
    {
      concepto: "Formularios y cookies",
      texto: "Haz un pedido con tu nombre y luego recarga con ↻: el saludo sigue ahí.",
      hecha: pedidoListo,
    },
    {
      concepto: "Errores y redirecciones",
      texto: "Borra las cookies y entra a /cuenta. Después escribe /menu/99 en la barra.",
      hecha: vioRedireccion && vioError,
    },
  ]);
  const completadas = $derived(misiones.filter((mision) => mision.hecha).length);

  const listaCookies = $derived(Object.entries(cookies));
  const abierto = $derived(archivos[archivoAbierto]);

  const etiquetas = {
    servidor: "Solo servidor",
    universal: "Servidor y navegador",
    componente: "Componente",
    modulo: "Módulo compartido",
  };

  const corto = (ruta) => ruta.replace(/^src\/(routes\/)?/, "");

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
  <div class="panel">
    <div class="panel-heading">
      <span class="square orange"></span> Prueba esto
      <small>{completadas}/4 MISIONES</small>
    </div>
    <div class="contenido">
      <ol class="misiones">
        {#each misiones as mision, indice (mision.concepto)}
          <li class:hecha={mision.hecha}>
            <span class="marca" aria-hidden="true">{mision.hecha ? "✓" : indice + 1}</span>
            <div>
              <strong>{mision.concepto}</strong>
              <span class="sr-only">{mision.hecha ? "(completada)" : "(pendiente)"}</span>
              <p>{mision.texto}</p>
            </div>
          </li>
        {/each}
      </ol>
      <div class="hint">
        <span>✦</span>
        <p><strong>Qué observar en {vista.ruta}:</strong> {vista.observa}</p>
      </div>
      <p class="aviso">
        Simulación: esta página es Svelte + Vite, así que el navegador imita a
        SvelteKit. El código del panel «Proyecto SvelteKit» es el de una app
        SvelteKit real.
      </p>
    </div>
  </div>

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
        onclick={() => navegar(vista.ruta)}>↻</button
      >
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
      layout lee la cookie en cada petición.
    </p>

    <div class="registro">
      <span class="eyebrow">LO QUE HIZO SVELTEKIT</span>
      <ol aria-live="polite">
        {#each registro as paso, indice (indice)}
          <li class={paso.tipo}>
            <span class="icono-paso" aria-hidden="true">{paso.icono}</span>
            <span class="texto-paso">{paso.texto}</span>
            {#if paso.archivo}
              <button
                class="archivo-paso"
                title="Ver el archivo"
                onclick={() => (archivoAbierto = paso.archivo)}
              >
                {corto(paso.archivo)}
              </button>
            {/if}
          </li>
        {/each}
      </ol>
    </div>
  </div>

  <div class="panel code-panel">
    <div class="panel-heading">
      Proyecto SvelteKit <small>src/routes</small>
    </div>
    <div class="editor">
      <div class="lateral">
        <ul class="arbol" aria-label="Archivos del proyecto">
          {#each arbol as entrada (entrada.ruta)}
            <li style:--nivel={entrada.nivel}>
              {#if entrada.tipo === "carpeta"}
                <span class="carpeta">{entrada.nombre}</span>
              {:else}
                <button
                  class:abierto={archivoAbierto === entrada.ruta}
                  class:participa={vista.archivos.includes(entrada.ruta)}
                  aria-current={archivoAbierto === entrada.ruta ? "true" : undefined}
                  title={corto(entrada.ruta)}
                  onclick={() => (archivoAbierto = entrada.ruta)}
                >
                  {entrada.nombre}
                </button>
              {/if}
            </li>
          {/each}
        </ul>
        <p class="leyenda"><span aria-hidden="true">●</span> participa en la última petición</p>
      </div>
      <div class="visor">
        <div class="visor-cabecera">
          <code>{archivoAbierto}</code>
          <span class="ejecuta {abierto.ejecuta}">{etiquetas[abierto.ejecuta]}</span>
        </div>
        <p class="papel">{abierto.papel}</p>
        <pre><code>{abierto.codigo}</code></pre>
      </div>
    </div>
    <p class="pie-proyecto">
      ¿Lo quieres de verdad? Crea tu proyecto con
      <code>npx sv create mi-cafeteria</code> y sigue la
      <a href="https://svelte.dev/docs/kit" target="_blank" rel="noreferrer">
        documentación de SvelteKit ↗
      </a>
    </p>
  </div>
</div>

<style>
  .contenido {
    padding: 20px 22px 22px;
  }

  .misiones {
    list-style: none;
    margin: 0;
    padding: 0;
    display: grid;
    gap: 10px;
  }

  .misiones li {
    display: flex;
    align-items: flex-start;
    gap: 12px;
    padding: 12px;
    border: 1px solid var(--borde);
    border-radius: 8px;
    background: var(--campo);
    transition:
      background 0.2s,
      border-color 0.2s;
  }

  .misiones li.hecha {
    border-color: var(--verde-borde);
    background: var(--verde-tenue);
  }

  .marca {
    flex: none;
    display: grid;
    place-items: center;
    width: 24px;
    height: 24px;
    border: 1px solid var(--acento-borde);
    border-radius: 50%;
    font-size: 12px;
    font-weight: 700;
    color: var(--acento-texto);
  }

  .hecha .marca {
    border-color: var(--verde);
    background: var(--verde);
    color: var(--sobre-acento);
  }

  .misiones strong {
    font-size: 13px;
  }

  .misiones p {
    margin: 3px 0 0;
    font-size: 13px;
    line-height: 1.55;
    color: var(--texto-medio);
  }

  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }

  .hint strong {
    color: var(--acento-texto);
  }

  .aviso {
    margin: 14px 0 0;
    font-size: 12px;
    line-height: 1.6;
    color: var(--texto-suave);
  }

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

  .registro {
    padding: 12px 14px 14px;
    border-top: 1px solid var(--borde);
    background: var(--superficie-suave);
  }

  .registro ol {
    list-style: none;
    display: grid;
    gap: 4px;
    margin: 8px 0 0;
    padding: 0;
    font-family: monospace;
    font-size: 12px;
  }

  .registro li {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 4px 8px;
    line-height: 1.5;
  }

  .registro li.peticion {
    font-weight: 700;
    color: var(--texto);
  }

  .registro li.peticion:not(:first-child) {
    margin-top: 6px;
  }

  .icono-paso {
    flex: none;
    width: 14px;
    text-align: center;
  }

  .ok .icono-paso,
  .cookie .icono-paso,
  .render .icono-paso {
    color: var(--verde);
  }

  .redireccion .icono-paso,
  .error .icono-paso,
  .fallo .icono-paso {
    color: var(--acento-texto);
  }

  .texto-paso {
    flex: 1 1 180px;
    overflow-wrap: anywhere;
    color: var(--texto-medio);
  }

  .peticion .texto-paso {
    color: var(--texto);
  }

  .archivo-paso {
    padding: 1px 6px;
    border: 1px solid var(--borde);
    border-radius: 4px;
    background: var(--superficie);
    font: inherit;
    font-size: 11px;
    color: var(--acento-texto);
  }

  .editor {
    display: grid;
    grid-template-columns: minmax(190px, 240px) 1fr;
  }

  .lateral {
    display: flex;
    flex-direction: column;
    border-right: 1px solid var(--borde);
    background: var(--superficie-suave);
  }

  .arbol {
    list-style: none;
    margin: 0;
    padding: 12px 8px 8px;
    font-family: monospace;
    font-size: 12.5px;
  }

  .arbol li {
    padding-left: calc(var(--nivel) * 12px);
  }

  .carpeta {
    display: block;
    padding: 4px 8px;
    color: var(--texto-suave);
  }

  .arbol button {
    position: relative;
    display: block;
    width: 100%;
    padding: 4px 22px 4px 8px;
    border: 1px solid transparent;
    border-radius: 5px;
    background: none;
    font: inherit;
    text-align: left;
    color: var(--texto-medio);
  }

  .arbol button.participa {
    color: var(--texto);
    font-weight: 600;
  }

  .arbol button.participa::after {
    content: "●";
    position: absolute;
    right: 8px;
    top: 50%;
    transform: translateY(-50%);
    font-size: 8px;
    color: var(--verde);
  }

  .arbol button.abierto {
    border-color: var(--acento-borde);
    background: var(--acento-tenue);
    color: var(--acento-texto);
  }

  .leyenda {
    margin: auto 0 0;
    padding: 10px 16px 14px;
    font-size: 11.5px;
    color: var(--texto-suave);
  }

  .leyenda span {
    font-size: 8px;
    vertical-align: middle;
    color: var(--verde);
  }

  .visor {
    min-width: 0;
    display: flex;
    flex-direction: column;
  }

  .visor-cabecera {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 8px 12px;
    padding: 14px 20px 0;
  }

  .visor-cabecera code {
    font-size: 13px;
    font-weight: 650;
    color: var(--texto);
  }

  .ejecuta {
    padding: 3px 9px;
    border: 1px solid var(--borde);
    border-radius: 10px;
    background: var(--superficie-suave);
    font-size: 11px;
    color: var(--texto-medio);
  }

  .ejecuta.servidor {
    border-color: var(--acento-borde);
    background: var(--acento-tenue);
    color: var(--acento-texto);
  }

  .ejecuta.universal {
    border-color: var(--verde-borde);
    background: var(--verde-tenue);
    color: var(--verde);
  }

  .papel {
    margin: 8px 20px 0;
    font-size: 13px;
    line-height: 1.6;
    color: var(--texto-suave);
  }

  .visor pre {
    flex: 1;
    padding: 14px 20px 20px;
    font-size: 13px;
    line-height: 1.65;
    white-space: pre;
    overflow-x: auto;
  }

  .pie-proyecto {
    margin: 0;
    padding: 12px 20px;
    border-top: 1px solid var(--borde);
    font-size: 12.5px;
    line-height: 1.6;
    color: var(--texto-medio);
  }

  .pie-proyecto code {
    color: var(--acento-texto);
  }

  .pie-proyecto a {
    color: var(--acento-texto);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  @media (max-width: 760px) {
    .editor {
      grid-template-columns: 1fr;
    }

    .lateral {
      border-right: 0;
      border-bottom: 1px solid var(--borde);
    }
  }
</style>
