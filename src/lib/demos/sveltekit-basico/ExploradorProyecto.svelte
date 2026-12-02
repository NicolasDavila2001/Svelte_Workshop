<script>
  import { arbol, archivos } from "./proyecto.js";
  let { vista, archivoAbierto, onAbrirArchivo } = $props();
  const abierto = $derived(archivos[archivoAbierto]);
  const etiquetas = {
    servidor: "Solo servidor",
    universal: "Servidor y navegador",
    componente: "Componente",
    modulo: "Módulo compartido",
  };

  const corto = (ruta) => ruta.replace(/^src\/(routes\/)?/, "");
</script>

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
                aria-current={archivoAbierto === entrada.ruta
                  ? "true"
                  : undefined}
                title={corto(entrada.ruta)}
                onclick={() => onAbrirArchivo(entrada.ruta)}
              >
                {entrada.nombre}
              </button>
            {/if}
          </li>
        {/each}
      </ul>
      <p class="leyenda">
        <span aria-hidden="true">●</span> participa en la última petición
      </p>
    </div>
    <div class="visor">
      <div class="visor-cabecera">
        <code>{archivoAbierto}</code>
        <span class="ejecuta {abierto.ejecuta}">
          {etiquetas[abierto.ejecuta]}
        </span>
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

<style>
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
