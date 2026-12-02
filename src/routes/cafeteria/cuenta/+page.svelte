<script>
  import { enhance } from "$app/forms";
  let { data } = $props();
</script>

<svelte:head><title>Cuenta · Cafetería</title></svelte:head>

<h1>Tu cuenta</h1>
<p>Los pedidos salen a nombre de {data.nombre}.</p>
<form method="POST" action="?/salir" use:enhance>
  <button>Olvidar mi nombre</button>
</form>
