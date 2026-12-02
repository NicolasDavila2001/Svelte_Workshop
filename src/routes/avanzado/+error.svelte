<script>
  import { page } from "$app/state";
</script>

<h1>Respuesta {page.status}</h1>
<p>{page.error?.message}</p>
<a href="/avanzado/rutas/catalogo">Probar una ruta válida</a>
