<script>
  import { page } from "$app/state";
</script>

<svelte:head><title>{page.status} · Cafetería</title></svelte:head>

<h1>{page.status}</h1>
<p>{page.error?.message ?? "No se pudo cargar esta página."}</p>
<a href="/cafeteria">Volver a la cafetería</a>
