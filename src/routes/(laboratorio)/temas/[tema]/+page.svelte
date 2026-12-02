<script>
  import { getContext } from "svelte";
  import { demos } from "#lib/demos/registro.js";
  import TemaHeader from "#lib/components/TemaHeader.svelte";
  import MiniReto from "#lib/components/MiniReto.svelte";
  import BloquePendiente from "#lib/components/BloquePendiente.svelte";

  let { data } = $props();
  const progreso = getContext("progreso");
  const Demo = $derived(demos[data.tema.id]);

  function alternarExplorado() {
    const id = data.tema.id;
    progreso.explorados = progreso.explorados.includes(id)
      ? progreso.explorados.filter((item) => item !== id)
      : [...progreso.explorados, id];
  }
</script>

<svelte:head><title>{data.tema.nombre} · Svelte Lab</title></svelte:head>

<section class="workspace" aria-labelledby="tema">
  <TemaHeader
    tema={data.tema}
    explorado={progreso.explorados.includes(data.tema.id)}
    onMarcar={alternarExplorado}
  />
  {#key data.tema.id}
    {#if Demo}
      <Demo codigo={data.codigo} />
    {:else}
      <BloquePendiente tema={data.tema} />
    {/if}
  {/key}
</section>
<MiniReto reto={data.tema.reto} />
