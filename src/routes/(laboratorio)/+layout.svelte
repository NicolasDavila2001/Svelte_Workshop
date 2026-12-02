<script>
  import { page } from "$app/state";
  import { setContext } from "svelte";
  import { temasVisibles } from "#lib/data/temas.js";
  import Sidebar from "#lib/layout/Sidebar.svelte";
  import Hero from "#lib/layout/Hero.svelte";

  let { children } = $props();
  // Estado por instancia del layout: nunca se comparte entre usuarios en el servidor.
  let progreso = $state({ explorados: [] });
  setContext("progreso", progreso);
</script>

<svelte:head>
  <meta
    name="description"
    content="Laboratorio práctico de Svelte y SvelteKit para aprender en equipo."
  />
</svelte:head>

<div class="shell">
  <Sidebar temas={temasVisibles} activo={page.params.tema} explorados={progreso.explorados} />
  <main id="inicio">
    <header>
      <span>El aula es tu navegador.</span>
      <span class="badge">Svelte 5 <i>·</i> SvelteKit <i>·</i> JavaScript</span>
    </header>
    <Hero cantidad={temasVisibles.length} />
    {@render children()}
    <footer>
      <span>Hecho con Svelte. Construido en equipo.</span>
      <span>Experimentar también es aprender.</span>
    </footer>
  </main>
</div>
