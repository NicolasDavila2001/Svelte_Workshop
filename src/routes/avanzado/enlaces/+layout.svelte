<script>
  import { onMount } from "svelte";
  import { preloadData } from "$app/navigation";
  let { children } = $props();
  let documento = $state("Esperando al navegador");
  let clics = $state(0);
  let mensaje = $state("Todavía no se ha solicitado una precarga manual.");
  let cargando = $state(false);
  onMount(() => {
    documento = crypto.randomUUID();
  });

  async function precargar() {
    cargando = true;
    try {
      const inicio = performance.now();
      const resultado = await preloadData("/avanzado/enlaces/ficha/precarga");
      mensaje = `preloadData: ${resultado.type}, estado ${resultado.status}, ${Math.round(performance.now() - inicio)} ms medidos.`;
    } catch {
      mensaje = "No se pudo completar la precarga. Intenta otra vez.";
    } finally {
      cargando = false;
    }
  }
</script>

<h1>Navegar o recargar</h1>
<div class="dato">
  <strong>Identificador de este layout en el navegador</strong><span
    data-documento
  >
    {documento}
  </span>
</div>
<div class="acciones">
  <button onclick={() => clics++}>Contador del layout: {clics}</button>
</div>
<div class="acciones" data-sveltekit-preload-data="false">
  <a href="/avanzado/enlaces/ficha/normal">Navegación cliente</a>
  <a
    href="/avanzado/enlaces/ficha/precarga"
    data-sveltekit-preload-data="hover"
  >
    Enlace con precarga
  </a>
  <a href="/avanzado/enlaces/ficha/recarga" data-sveltekit-reload>
    Recarga completa
  </a>
</div>
<button onclick={precargar} disabled={cargando}>
  {cargando ? "Precargando…" : "Precargar ficha ahora"}
</button>
<p role="status">{mensaje}</p>
<p>
  Las fichas esperan 350 ms en el servidor como demora didáctica. La precarga
  adelanta esa petición; no garantiza una mejora idéntica en todas las redes.
</p>
{@render children()}
