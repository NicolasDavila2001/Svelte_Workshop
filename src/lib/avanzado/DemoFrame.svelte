<script>
  let { src, titulo } = $props();
</script>

<div class="adv-frame-wrap">
  <div class="adv-frame-bar">
    <span>APLICACIÓN REAL</span><a href={src} target="_blank" rel="noreferrer">
      Abrir aparte
    </a>
  </div>
  <iframe {src} title={titulo}></iframe>
</div>

<style>
  .adv-frame-wrap {
    border: 1px solid var(--borde);
    border-radius: 9px;
    overflow: hidden;
    background: var(--campo);
  }
  .adv-frame-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    border-bottom: 1px solid var(--borde);
    font-size: 11px;
    letter-spacing: 1px;
  }
  a {
    font-size: 13px;
    letter-spacing: 0;
    color: var(--acento-texto);
    text-decoration: underline;
  }
  iframe {
    width: 100%;
    height: 650px;
    display: block;
    border: 0;
  }
</style>
