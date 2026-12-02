<script>
  import { enhance } from "$app/forms";
  let { data, form } = $props();
  let enviando = $state(false);
</script>

<svelte:head><title>Pedido · Cafetería</title></svelte:head>

<h1>Haz tu pedido</h1>
<form
  method="POST"
  use:enhance={() => {
    enviando = true;
    return async ({ update }) => {
      try {
        await update();
      } finally {
        enviando = false;
      }
    };
  }}
>
  <label for="nombre-pedido">Tu nombre</label>
  <input
    id="nombre-pedido"
    name="nombre"
    maxlength="60"
    autocomplete="given-name"
  />
  <label for="producto-pedido">Producto</label>
  <select id="producto-pedido" name="producto">
    {#each data.productos as producto (producto.id)}
      <option value={producto.id}>{producto.nombre}</option>
    {/each}
  </select>
  <button disabled={enviando}>{enviando ? "Enviando…" : "Pedir"}</button>
</form>
{#if form?.error}
  <p class="mensaje error" role="alert">{form.error}</p>
{:else if form?.exito}
  <p class="mensaje exito" role="status">
    ¡Listo! Tu {form.producto} va en camino.
  </p>
{/if}
