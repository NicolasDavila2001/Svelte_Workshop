<script>
  let { tema, explorado, onMarcar } = $props();
</script>

<div class="section-heading">
  <div>
    <div class="eyebrow">TU MESA DE TRABAJO</div>
    <h2 id="tema">{tema.nombre}</h2>
    <p>{tema.descripcion}</p>
  </div>
  <button class="secondary" class:done={explorado} onclick={onMarcar}>
    {explorado ? "✓ Explorado" : "Marcar como explorado"}
  </button>
</div>
<div class="chips">
  {#each tema.conceptos as concepto}<span>{concepto}</span>{/each}
</div>
