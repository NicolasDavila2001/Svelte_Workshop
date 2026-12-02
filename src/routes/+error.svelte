<script>
  import { page } from "$app/state";
</script>

<svelte:head><title>{page.status} · Svelte Lab</title></svelte:head>

<div class="error-page">
  <span class="eyebrow">SVELTE LAB</span>
  <h1>{page.status}</h1>
  <p>{page.error?.message ?? "No se pudo mostrar la página."}</p>
  <a class="primary" href="/temas/svelte-basico">Volver al laboratorio</a>
</div>

<style>
  .error-page {
    max-width: 680px;
    margin: 10vh auto;
    padding: 24px;
  }
</style>
