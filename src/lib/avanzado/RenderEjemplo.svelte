<script>
  import { onMount } from "svelte";
  let { data } = $props();
  let clics = $state(0);
  let hidratado = $state(false);
  onMount(() => {
    hidratado = true;
  });
</script>

<h1 data-render-marker>Contenido del modo {data.modo}</h1>
<p>Esta página usa opciones reales exportadas por su archivo +page.js.</p>
<div class="dato"><strong>Datos generados en</strong>{data.creado}</div>
<div class="dato">
  <strong>JavaScript en esta página</strong>{hidratado
    ? "Hidratación completada"
    : "HTML sin hidratar"}
</div>
<button disabled={data.modo === "servidor"} onclick={() => clics++}>
  Incrementar: {clics}
</button>
<p>
  {data.modo === "servidor"
    ? "csr=false: se muestra el HTML, pero no se envía el JavaScript para activar este contador."
    : "El contador pertenece a tu navegador. No modifica los datos de otros estudiantes."}
</p>
