<script>
  let { data } = $props();
</script>

<svelte:head><title>Menú · Cafetería</title></svelte:head>

<h1>Menú</h1>
<ul>
  {#each data.productos as producto (producto.id)}
    <li><a href="/cafeteria/menu/{producto.id}">{producto.nombre}</a></li>
  {/each}
</ul>
