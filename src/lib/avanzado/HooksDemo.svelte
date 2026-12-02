<script>
  let modo = $state("normal");
  let resultado = $state(null);
  let anterior = $state("");
  let estado = $state(null);
  let cabecera = $state("");
  let ocupado = $state(false);
  let aviso = $state("Envía una petición para seguir su recorrido.");

  async function consultar(fallo = false) {
    ocupado = true;
    try {
      const respuesta = await fetch(
        fallo ? "/avanzado/api/fallo" : `/avanzado/api/hooks?modo=${modo}`,
        { cache: "no-store" },
      );
      anterior = resultado?.peticion ?? "";
      estado = respuesta.status;
      cabecera = respuesta.headers.get("x-taller-peticion");
      resultado = await respuesta.json();
      aviso = fallo
        ? "Fallo provocado: observa el mensaje público y la referencia."
        : "Petición completada: compara locals, la cabecera y la subpetición.";
    } catch {
      aviso =
        "No se recibió una respuesta. Revisa la conexión e intenta de nuevo.";
    } finally {
      ocupado = false;
    }
  }
</script>

<div class="adv-controls">
  <label for="modo-hook">Contexto de la petición</label>
  <select id="modo-hook" bind:value={modo}>
    <option value="normal">Normal</option><option value="explorar">
      Explorar
    </option>
  </select>
  <button class="primary" disabled={ocupado} onclick={() => consultar()}>
    Enviar petición
  </button>
  <button class="secondary" disabled={ocupado} onclick={() => consultar(true)}>
    Provocar fallo controlado
  </button>
</div>
<p role="status">{aviso}</p>
{#if resultado}
  <div class="adv-results">
    <div><span>Estado HTTP</span><strong>{estado}</strong></div>
    <div><span>Cabecera x-taller-peticion</span><code>{cabecera}</code></div>
  </div>
  {#if anterior}<p class="adv-caption">
      ID anterior: <code>{anterior}</code>
    </p>{/if}
  <pre aria-label="Respuesta de los hooks"><code
      >{JSON.stringify(resultado, null, 2)}</code
    ></pre>
{/if}
