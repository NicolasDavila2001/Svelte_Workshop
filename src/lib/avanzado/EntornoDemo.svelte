<script>
  import { PUBLIC_TALLER } from "$app/env/public";
  let resultado = $state(null);
  let ocupado = $state(false);
  let aviso = $state("El nombre público ya puede usarse en este componente.");
  async function comprobar() {
    ocupado = true;
    try {
      const respuesta = await fetch("/avanzado/api/entorno", {
        cache: "no-store",
      });
      if (!respuesta.ok) throw new Error();
      resultado = await respuesta.json();
      aviso =
        "Respuesta real recibida. Busca qué datos devolvió el endpoint y cuáles omitió.";
    } catch {
      aviso = "No se pudo consultar la configuración. Intenta de nuevo.";
    } finally {
      ocupado = false;
    }
  }
</script>

<div class="adv-results">
  <div>
    <span>Variable pública disponible en el componente</span><strong>
      {PUBLIC_TALLER}
    </strong><code>PUBLIC_TALLER</code>
  </div>
  <div>
    <span>Variable privada</span><strong>Solo servidor</strong><code>
      TALLER_FIRMA
    </code>
  </div>
</div>
<button class="primary" disabled={ocupado} onclick={comprobar}>
  Comprobar configuración en servidor
</button>
<p role="status">{aviso}</p>
{#if resultado}<pre aria-label="Respuesta de entorno"><code
      >{JSON.stringify(resultado, null, 2)}</code
    ></pre>{/if}
