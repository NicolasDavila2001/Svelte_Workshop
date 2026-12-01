<script>
  let { activo } = $props();
</script>

<section class="next-step">
  <div>
    <div class="eyebrow accent">APRENDE HACIENDO</div>
    <h3>
      {activo === 0
        ? "Tu turno: cambia las reglas."
        : activo === 1
          ? "Tu turno: escribe sin que te atrapen."
          : activo === 3
            ? "Tu turno: entra sin permiso."
            : "Una idea, un experimento."}
    </h3>
    <p>
      {activo === 0
        ? "Prueba un incremento de 3. ¿Cuántos clics necesitas para llegar a 15?"
        : activo === 1
          ? "Busca \"fresas\" en el buscador. ¿Puedes escribirlo con una sola búsqueda realizada?"
          : activo === 3
            ? "Borra las cookies y abre /cuenta. ¿A qué ruta te manda SvelteKit y con qué código de estado?"
            : "Prepara una demo breve de este bloque para compartir con el equipo."}
    </p>
  </div>
  <span class="challenge-badge">MINI RETO</span>
</section>
