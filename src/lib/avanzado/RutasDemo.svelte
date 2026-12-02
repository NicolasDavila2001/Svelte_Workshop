<script>
  import DemoFrame from "./DemoFrame.svelte";
  let ejemplo = $state("opcional");
  let valor = $state("");
  let src = $state("/avanzado/rutas/catalogo");

  function abrir(evento) {
    evento.preventDefault();
    if (ejemplo === "opcional")
      src = `/avanzado/rutas/catalogo${valor.trim() ? "/" + encodeURIComponent(valor.trim()) : ""}`;
    if (ejemplo === "rest")
      src =
        "/avanzado/rutas/docs/" +
        valor.split("/").map(encodeURIComponent).join("/");
    if (ejemplo === "matcher")
      src =
        "/avanzado/rutas/numero/" + encodeURIComponent(valor.trim() || "42");
    if (ejemplo === "grupo") src = "/avanzado/rutas/grupo";
    if (ejemplo === "salir") src = "/avanzado/rutas/sin-layout";
  }
</script>

<form class="adv-controls" onsubmit={abrir}>
  <label for="ruta-tipo">Regla de ruta</label>
  <select id="ruta-tipo" bind:value={ejemplo}>
    <option value="opcional">Opcional: [[idioma=idioma]]</option><option
      value="rest"
    >
      Rest: [...ruta]
    </option><option value="matcher">Matcher: [numero=entero]</option><option
      value="grupo"
    >
      Grupo: (aula)
    </option><option value="salir">Salir del layout: +page@.</option>
  </select>
  {#if ["opcional", "rest", "matcher"].includes(ejemplo)}
    <label for="ruta-valor">Valor del parámetro</label><input
      id="ruta-valor"
      bind:value={valor}
      placeholder={ejemplo === "rest"
        ? "guia/primeros-pasos"
        : ejemplo === "matcher"
          ? "42 o hola"
          : "vacío, es o en"}
    />
  {/if}
  <button class="primary">Abrir ruta</button>
</form>
<p class="adv-caption">Destino solicitado: <code>{src}</code></p>
<DemoFrame {src} titulo="Explorador de rutas avanzadas" />
