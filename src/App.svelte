<script>
  import { temas } from "./lib/data/temas.js";
  import Sidebar from "./lib/layout/Sidebar.svelte";
  import Hero from "./lib/layout/Hero.svelte";
  import TemaHeader from "./lib/components/TemaHeader.svelte";
  import MiniReto from "./lib/components/MiniReto.svelte";
  import BloquePendiente from "./lib/components/BloquePendiente.svelte";

  import { demos } from "./lib/demos/registro.js";

  let activo = $state(temas[0].id);
  let explorados = $state([]);
  const tema = $derived(temas.find((item) => item.id === activo));
  const Demo = $derived(demos[tema.id]);

  function alternarExplorado() {
    explorados = explorados.includes(activo)
      ? explorados.filter((indice) => indice !== activo)
      : [...explorados, activo];
  }
</script>

<svelte:head>
  <title>Svelte Lab · Aprende experimentando</title>
  <meta
    name="description"
    content="Laboratorio práctico de Svelte para explorar, experimentar y aprender en equipo."
  />
</svelte:head>

<div class="shell">
  <Sidebar
    {temas}
    {activo}
    {explorados}
    onSeleccionar={(indice) => (activo = indice)}
  />
  <main id="inicio">
    <header>
      <span>El aula es tu navegador.</span><span class="badge">
        Svelte 5 <i>·</i> JavaScript
      </span>
    </header>
    <Hero cantidad={temas.length} />
    <section class="workspace" aria-labelledby="tema">
      <TemaHeader
        {tema}
        explorado={explorados.includes(activo)}
        onMarcar={alternarExplorado}
      />
      {#key tema.id}
        {#if Demo}
          <Demo />
        {:else}
          <BloquePendiente {tema} />
        {/if}
      {/key}
    </section>
    <MiniReto reto={tema.reto} />
    <footer>
      <span>Hecho con Svelte. Construido en equipo.</span><span>
        Experimentar también es aprender.
      </span>
    </footer>
  </main>
</div>
