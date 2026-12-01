<script>
  let { activo } = $props();
</script>

<div class="panel pending">
  <span class="pending-icon">{activo === 3 ? "▤" : "⌘"}</span>
  <div class="eyebrow">ESPACIO PARA EL EQUIPO</div>
  <h3>La próxima demo la construyen ustedes.</h3>
  <p>
    Este bloque está listo para integrar su parte del tutorial.<br />Las demos
    de SvelteKit todavía no están implementadas.
  </p>
  <div class="challenge">
    <strong>Reto sugerido</strong><span>
      {activo === 3
        ? "Crear dos rutas y un formulario que cambie los datos de una página."
        : "Comparar el renderizado de una página y observar cómo actúa un hook."}
    </span>
  </div>
</div>
