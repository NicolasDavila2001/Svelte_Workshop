<script>
  import { temas } from "./lib/data/temas.js";
  import Sidebar from "./lib/layout/Sidebar.svelte";
  import Hero from "./lib/layout/Hero.svelte";
  import TemaHeader from "./lib/components/TemaHeader.svelte";
  import MiniReto from "./lib/components/MiniReto.svelte";
  import BloquePendiente from "./lib/components/BloquePendiente.svelte";
  import ReactividadDemo from "./lib/demos/ReactividadDemo.svelte";
  import ErroresDemo from "./lib/demos/ErroresDemo.svelte";
  import ReactividadAvanzadaDemo from "./lib/demos/ReactividadAvanzadaDemo.svelte";
  import SvelteKitBasicoDemo from "./lib/demos/SvelteKitBasicoDemo.svelte";

  let activo = $state(0);
  let explorados = $state([]);
  const tema = $derived(temas[activo]);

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
    <Hero />
    <section class="workspace" aria-labelledby="tema">
      <TemaHeader
        {tema}
        explorado={explorados.includes(activo)}
        onMarcar={alternarExplorado}
      />
      {#if activo === 0}
        <ReactividadDemo />
      {:else if activo === 1}
        <ReactividadAvanzadaDemo />
      {:else if activo === 2}
        <ErroresDemo />
      {:else if activo === 3}
        <SvelteKitBasicoDemo />
      {:else}
        <BloquePendiente {activo} />
      {/if}
    </section>
    <MiniReto {activo} />
    <footer>
      <span>Hecho con Svelte. Construido en equipo.</span><span>
        Experimentar también es aprender.
      </span>
    </footer>
  </main>
</div>
