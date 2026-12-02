<script>
  import { onMount } from "svelte";
  import { lecciones } from "#lib/avanzado/lecciones.js";
  import HooksDemo from "#lib/avanzado/HooksDemo.svelte";
  import RutasDemo from "#lib/avanzado/RutasDemo.svelte";
  import RenderDemo from "#lib/avanzado/RenderDemo.svelte";
  import EntornoDemo from "#lib/avanzado/EntornoDemo.svelte";
  import DemoFrame from "#lib/avanzado/DemoFrame.svelte";
  import ExploradorCodigo from "#lib/components/ExploradorCodigo.svelte";
  import "#lib/avanzado/taller.css";

  let { codigo = [] } = $props();
  let activo = $state("hooks");
  let resueltos = $state([]);
  const leccion = $derived(lecciones.find((item) => item.id === activo));
  const componentes = {
    hooks: HooksDemo,
    rutas: RutasDemo,
    render: RenderDemo,
    entorno: EntornoDemo,
  };
  const Demo = $derived(componentes[activo]);
  const fuentes = $derived(
    codigo.filter((archivo) =>
      leccion.archivos.some((prefijo) => archivo.ruta.startsWith(prefijo)),
    ),
  );

  onMount(() => {
    try {
      const guardado = JSON.parse(
        sessionStorage.getItem("svelte-lab:retos-avanzados") ?? "[]",
      );
      if (Array.isArray(guardado))
        resueltos = [
          ...new Set(
            guardado.filter((id) => lecciones.some((l) => l.id === id)),
          ),
        ];
    } catch {
      /* El taller también funciona si el navegador bloquea el almacenamiento. */
    }
  });

  function marcar() {
    resueltos = resueltos.includes(activo)
      ? resueltos.filter((id) => id !== activo)
      : [...resueltos, activo];
    try {
      sessionStorage.setItem(
        "svelte-lab:retos-avanzados",
        JSON.stringify(resueltos),
      );
    } catch {
      /* Progreso solo en memoria. */
    }
  }
</script>

<div class="adv-workshop">
  <section class="adv-intro">
    <div>
      <span class="eyebrow accent">DEL CLIC A LA RESPUESTA</span>
      <h3>Decide cómo trabaja tu aplicación.</h3>
      <p>
        Seis estaciones para experimentar con el servidor, el navegador y las
        rutas. Lee la idea, haz la prueba y explica lo que cambió.
      </p>
    </div>
    <div class="adv-progress">
      <strong>{resueltos.length}<span>/6</span></strong><span>
        retos marcados por ti
      </span><small>Progreso de esta pestaña</small>
    </div>
  </section>

  <div class="adv-selector" aria-label="Estaciones de SvelteKit avanzado">
    {#each lecciones as item (item.id)}
      <button
        class:seleccionada={activo === item.id}
        aria-pressed={activo === item.id}
        aria-controls="estacion-avanzada"
        onclick={() => (activo = item.id)}
      >
        <span>
          {item.titulo}{resueltos.includes(item.id) ? " ✓" : ""}
        </span><small>{item.subtitulo}</small>
      </button>
    {/each}
  </div>

  <section id="estacion-avanzada" aria-labelledby="estacion-titulo">
    <div class="adv-guide">
      <span class="eyebrow">LA IDEA EN UN MINUTO</span>
      <h3 id="estacion-titulo">
        {leccion.titulo}: {leccion.subtitulo.toLowerCase()}
      </h3>
      <p>{leccion.idea}</p>
      <dl>
        {#each leccion.claves as [concepto, explicacion]}<div>
            <dt>{concepto}</dt>
            <dd>{explicacion}</dd>
          </div>{/each}
      </dl>
    </div>

    <div class="panel adv-experiment">
      <div class="panel-heading">
        <span class="square green"></span> Pruébalo en vivo
        <small>SVELTEKIT REAL</small>
      </div>
      <div class="adv-experiment-body">
        <p class="adv-instruction">{leccion.prueba}</p>
        {#key activo}
          {#if Demo}<Demo />
          {:else if activo === "enlaces"}<DemoFrame
              src="/avanzado/enlaces"
              titulo="Laboratorio de navegación"
            />
          {:else if activo === "carga"}<DemoFrame
              src="/avanzado/carga"
              titulo="Laboratorio de carga avanzada"
            />{/if}
        {/key}
      </div>
    </div>

    <div class="adv-reflection">
      <div>
        <span class="eyebrow">QUÉ OBSERVAR</span>
        <p>{leccion.observa}</p>
      </div>
      <div>
        <span class="eyebrow">CONVERSEMOS</span>
        <p>{leccion.pregunta}</p>
      </div>
    </div>
    <section class="adv-challenge">
      <div>
        <span class="eyebrow accent">TU RETO</span>
        <h4>Compruébalo y cuenta cómo lo hiciste.</h4>
        <p>{leccion.reto}</p>
      </div>
      <button
        class="secondary"
        class:done={resueltos.includes(activo)}
        onclick={marcar}
      >
        {resueltos.includes(activo) ? "✓ Reto marcado" : "Marcar reto resuelto"}
      </button>
    </section>

    {#key activo}<details class="adv-code">
        <summary>
          Explora el código de esta estación <span>
            Archivos ejecutados por la aplicación
          </span>
        </summary><ExploradorCodigo codigo={fuentes} />
      </details>{/key}
    <p class="adv-reference">
      Continúa la práctica en el <a
        href={leccion.fuente}
        target="_blank"
        rel="noreferrer"
      >
        tutorial y la documentación oficial de SvelteKit
      </a>.
    </p>
  </section>
</div>
