<script>
  let { codigo } = $props();
  let seleccion = $state("");
  const abierto = $derived(
    codigo.find((entrada) => entrada.ruta === seleccion) ?? codigo[0],
  );
</script>

<div class="panel code-panel">
  <div class="panel-heading">
    Código que ejecuta esta aplicación <small>ARCHIVOS REALES</small>
  </div>
  <div class="editor">
    <div class="lateral">
      <ul class="arbol" aria-label="Archivos del proyecto">
        {#each codigo as entrada (entrada.ruta)}
          <li>
            <button
              class:abierto={abierto?.ruta === entrada.ruta}
              aria-current={abierto?.ruta === entrada.ruta ? "true" : undefined}
              onclick={() => (seleccion = entrada.ruta)}
            >
              {entrada.ruta
                .replace("src/routes/cafeteria/", "cafeteria/")
                .replace("src/lib/", "lib/")}
            </button>
          </li>
        {/each}
      </ul>
    </div>
    <div class="visor">
      {#if abierto}
        <div class="visor-cabecera"><code>{abierto.ruta}</code></div>
        <pre><code>{abierto.codigo}</code></pre>
      {/if}
    </div>
  </div>
  <p class="pie-proyecto">
    Abre las herramientas de desarrollo y observa las peticiones reales en la
    pestaña Red.
  </p>
</div>

<style>
  .editor {
    display: grid;
    grid-template-columns: minmax(210px, 300px) minmax(0, 1fr);
  }
  .lateral {
    border-right: 1px solid var(--borde);
    background: var(--superficie-suave);
  }
  .arbol {
    list-style: none;
    padding: 12px;
    margin: 0;
    font: 12px/1.6 monospace;
  }
  .arbol button {
    display: block;
    width: 100%;
    padding: 7px;
    border: 1px solid transparent;
    border-radius: 5px;
    background: none;
    text-align: left;
    overflow-wrap: anywhere;
    font: inherit;
    color: var(--texto-medio);
  }
  .arbol button.abierto {
    border-color: var(--acento-borde);
    background: var(--acento-tenue);
    color: var(--acento-texto);
  }
  .visor {
    min-width: 0;
  }
  .visor-cabecera {
    padding: 16px;
    overflow-wrap: anywhere;
    font-size: 13px;
  }
  .visor pre {
    padding: 16px;
    margin: 0;
    overflow-x: auto;
    font-size: 13px;
    line-height: 1.7;
  }
  .pie-proyecto {
    padding: 16px;
    margin: 0;
    border-top: 1px solid var(--borde);
    font-size: 13px;
    line-height: 1.7;
    color: var(--texto-medio);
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
