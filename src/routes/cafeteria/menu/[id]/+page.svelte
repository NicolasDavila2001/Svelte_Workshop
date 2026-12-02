<script>
  let { data } = $props();
</script>

<svelte:head><title>{data.producto.nombre} · Cafetería</title></svelte:head>

<h1>{data.producto.nombre}</h1>
<p>{data.producto.descripcion}</p>
<p>Precio: {data.producto.precio.toLocaleString("es-CO")} pesos</p>
<a href="/cafeteria/menu">Volver al menú</a>
