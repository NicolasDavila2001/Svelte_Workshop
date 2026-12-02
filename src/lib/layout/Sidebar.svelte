<script>
  let { temas, activo, explorados, onSeleccionar } = $props();
</script>

<aside>
  <a class="brand" href="#inicio">
    <b class="logo">S</b> svelte<span>lab</span><em>.</em>
  </a>
  <p class="nav-label">TALLER INTERACTIVO</p>
  <nav aria-label="Temario del tutorial">
    {#each temas as item (item.id)}
      <button
        class:active={activo === item.id}
        onclick={() => onSeleccionar(item.id)}
        aria-current={activo === item.id ? "step" : undefined}
      >
        <span class="nav-icon">
          {explorados.includes(item.id) ? "✓" : item.icono}
        </span><span>{item.nombre}<small>{item.subtitulo}</small></span>
      </button>
    {/each}
  </nav>
  <div class="sidebar-bottom">
    <div class="progress-label">
      <span>Tu recorrido</span><strong>
        {explorados.length}/{temas.length}
      </strong>
    </div>
    <progress
      value={explorados.length}
      max={temas.length}
      aria-label="Bloques explorados"
    ></progress>
    <p>Prueba. Rompe. Aprende.</p>
    <a href="https://svelte.dev/tutorial" target="_blank" rel="noreferrer">
      Consultar tutorial oficial ↗
    </a>
  </div>
</aside>
