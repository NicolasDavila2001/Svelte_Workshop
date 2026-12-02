<script>
  let { cantidad } = $props();
</script>

<section class="hero">
  <div class="eyebrow accent">MENOS DIAPOSITIVAS. MÁS CÓDIGO.</div>
  <h1>Aprende Svelte.<br /><span>Haz que pase.</span></h1>
  <p>
    Un laboratorio para tocar el código, ver el resultado y descubrir<br
      class="desktop"
    /> cómo funciona. Elige un tema y empieza a experimentar.
  </p>
  <div class="features">
    <span>✓ {cantidad} bloques para explorar</span><span>
      ✓ Ejemplos en vivo
    </span><span> ✓ A tu ritmo </span>
  </div>
  <div class="hero-art" aria-hidden="true">{"{"}<b>S</b>{"}"}</div>
</section>
