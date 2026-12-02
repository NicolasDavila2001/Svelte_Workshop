<script>
  import DemoFrame from "./DemoFrame.svelte";
  let modo = $state("mixto");
  let inspeccion = $state(null);
  let ocupado = $state(false);
  const src = $derived(
    `/avanzado/render/${modo}${modo === "estatico" ? "/" : ""}`,
  );

  async function inspeccionar() {
    ocupado = true;
    inspeccion = null;
    try {
      const respuesta = await fetch(src, { cache: "no-store" });
      const html = await respuesta.text();
      const documento = new DOMParser().parseFromString(html, "text/html");
      const titulo = documento.querySelector("[data-render-marker]");
      inspeccion = {
        estado: respuesta.status,
        url: new URL(respuesta.url).pathname,
        contenido:
          titulo?.textContent ??
          "El HTML inicial no contiene el título de esta página.",
        etiqueta: titulo?.outerHTML ?? "(sin elemento data-render-marker)",
      };
    } catch {
      inspeccion = { error: "No se pudo inspeccionar la respuesta." };
    } finally {
      ocupado = false;
    }
  }
</script>

<div class="adv-controls">
  <label for="modo-render">Modo de la página</label>
  <select
    id="modo-render"
    bind:value={modo}
    disabled={ocupado}
    onchange={() => (inspeccion = null)}
  >
    <option value="mixto">SSR + CSR (por defecto)</option><option
      value="cliente"
    >
      Solo cliente: ssr=false
    </option><option value="servidor">Solo servidor: csr=false</option><option
      value="estatico"
    >
      Estático: prerender=true
    </option>
  </select>
  <button class="primary" disabled={ocupado} onclick={inspeccionar}>
    Inspeccionar HTML recibido
  </button>
</div>
{#if modo === "estatico"}<p class="adv-caption">
    En desarrollo se genera al solicitarla. En producción, la fecha queda fijada
    durante npm run build. Esta ruta aplica trailingSlash='always'.
  </p>{/if}
{#if inspeccion}<pre aria-label="HTML inicial inspeccionado"><code
      >{JSON.stringify(inspeccion, null, 2)}</code
    ></pre>{/if}
<DemoFrame {src} titulo="Comparación de renderizado" />
