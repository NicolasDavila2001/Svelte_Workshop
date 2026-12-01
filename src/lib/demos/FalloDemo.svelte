<script>
  let { fallo } = $props();
  let mensaje = $derived.by(() => {
    if (fallo) throw new Error("Fallo de demostración en el componente.");
    return "Todo está funcionando.";
  });
</script>

<div class="healthy-state">
  <span class="eyebrow">✓ COMPONENTE ACTIVO</span>
  <h3>{mensaje}</h3>
  <p>Este contenido está protegido por un límite de errores.</p>
</div>
