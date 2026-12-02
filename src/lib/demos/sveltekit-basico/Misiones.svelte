<script>
  let { misiones, completadas, vista } = $props();
</script>

<div class="panel">
  <div class="panel-heading">
    <span class="square orange"></span> Prueba esto
    <small>{completadas}/{misiones.length} MISIONES</small>
  </div>
  <div class="contenido">
    <ol class="misiones">
      {#each misiones as mision, indice (mision.concepto)}
        <li class:hecha={mision.hecha}>
          <span class="marca" aria-hidden="true">
            {mision.hecha ? "✓" : indice + 1}
          </span>
          <div>
            <strong>{mision.concepto}</strong>
            <span class="sr-only">
              {mision.hecha ? "(completada)" : "(pendiente)"}
            </span>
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
      Esta cafetería ejecuta SvelteKit: los enlaces, formularios y cookies usan
      el servidor real. Puedes abrirla en otra pestaña y probarla también sin
      JavaScript.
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
</style>
