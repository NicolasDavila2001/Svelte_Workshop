<script>
  let { tema } = $props();
</script>

<div class="panel pending">
  <span class="pending-icon">{tema.icono}</span>
  <div class="eyebrow">ESPACIO PARA EL EQUIPO</div>
  <h3>La próxima demo la construyen ustedes.</h3>
  <p>
    Este bloque está listo para integrar su parte del tutorial.<br />La demo de
    este bloque todavía no está implementada.
  </p>
  <div class="challenge">
    <strong>Reto sugerido</strong><span>
      {tema.reto.descripcion}
    </span>
  </div>
</div>
