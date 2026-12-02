<script>
  import "#lib/avanzado/frame.css";
  let { children } = $props();
</script>

<div class="advanced-frame">
  <span class="frame-label">SVELTEKIT EN EJECUCIÓN</span>
  {@render children()}
</div>
