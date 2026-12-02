<script>
  let { registro, onAbrirArchivo } = $props();
  const corto = (ruta) => ruta.replace(/^src\/(routes\/)?/, "");
</script>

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
            onclick={() => onAbrirArchivo(paso.archivo)}
          >
            {corto(paso.archivo)}
          </button>
        {/if}
      </li>
    {/each}
  </ol>
</div>

<style>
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
</style>
