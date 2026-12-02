<script>
  import { page } from "$app/state";
  let { data } = $props();
</script>

<h1>{data.titulo}</h1>
<div class="dato"><strong>URL real</strong>{page.url.pathname}</div>
<div class="dato">
  <strong>Ruta que seleccionó SvelteKit</strong>{page.route.id}
</div>
<div class="dato">
  <strong>Parámetros recibidos</strong>
  <pre>{JSON.stringify(page.params, null, 2)}</pre>
</div>
<p>{data.detalle}</p>
