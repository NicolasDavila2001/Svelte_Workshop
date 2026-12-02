<script>
  let { temas, activo, explorados } = $props();
  const exploradosVisibles = $derived(
    temas.filter((tema) => explorados.includes(tema.id)).length,
  );
</script>

<aside>
  <a class="brand" href="/temas/svelte-basico">
    <img class="logo" src="/sveltelogo.png" alt="Logo de SvelteLab">
    svelte<span>lab</span><em>.</em>
  </a>
  <p class="nav-label">TALLER INTERACTIVO</p>
  <nav aria-label="Temario del tutorial">
    {#each temas as item (item.id)}
      <a
        class="topic-link"
        href="/temas/{item.id}"
        class:active={activo === item.id}
        aria-current={activo === item.id ? "page" : undefined}
      >
        <span class="nav-icon">
          {explorados.includes(item.id) ? "✓" : item.icono}
        </span><span>{item.nombre}<small>{item.subtitulo}</small></span>
      </a>
    {/each}
  </nav>
  <div class="sidebar-bottom">
    <div class="progress-label">
      <span>Tu recorrido</span><strong>
        {exploradosVisibles}/{temas.length}
      </strong>
    </div>
    <progress
      value={exploradosVisibles}
      max={temas.length}
      aria-label="Bloques explorados"
    ></progress>
    <p>Prueba. Rompe. Aprende.</p>
    <a href="https://svelte.dev/tutorial" target="_blank" rel="noreferrer">
      Consultar tutorial oficial ↗
    </a>
  </div>
</aside>
