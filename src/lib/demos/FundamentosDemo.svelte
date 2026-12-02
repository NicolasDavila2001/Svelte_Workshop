<script>
  const secciones = ["Qué es Svelte", "Historia", "Comparación", "Ventajas y límites"];
  const opciones = ["React", "Vue", "Angular"];

  let seccion = $state(0);
  let framework = $state("React");

  const comparacion = {
    React: {
      enfoque: "Componentes JavaScript y JSX; React se ocupa de la interfaz.",
      reactividad: "Estado con Hooks como useState.",
      nota: "El equipo suele elegir herramientas adicionales para rutas y otras funciones.",
      enlace: "https://react.dev/learn",
      etiqueta: "Guía oficial de React",
    },
    Vue: {
      enfoque: "Componentes con plantillas HTML, JavaScript y estilos.",
      reactividad: "Refs, estado reactivo y Composition API.",
      nota: "Las plantillas se compilan y Vue optimiza las actualizaciones.",
      enlace: "https://vuejs.org/guide/introduction.html",
      etiqueta: "Guía oficial de Vue",
    },
    Angular: {
      enfoque: "Framework amplio con componentes, plantillas y TypeScript.",
      reactividad: "Signals y otras herramientas del framework.",
      nota: "Incluye soluciones oficiales para tareas comunes, como rutas y formularios.",
      enlace: "https://angular.dev/overview",
      etiqueta: "Guía oficial de Angular",
    },
  };

  function anterior() {
    seccion = (seccion + secciones.length - 1) % secciones.length;
  }

  function siguiente() {
    seccion = (seccion + 1) % secciones.length;
  }
</script>

<section class="presentacion panel" aria-labelledby="titulo-presentacion">
  <div class="presentation-top">
    <div>
      <div class="eyebrow">UNA PRESENTACIÓN PARA EXPLORAR</div>
      <h2 id="titulo-presentacion">Conoce Svelte</h2>
    </div>
    <span class="contador">{seccion + 1} / {secciones.length}</span>
  </div>

  <nav class="pasos" aria-label="Secciones de la presentación">
    {#each secciones as nombre, indice (nombre)}
      <button
        class="paso"
        class:seleccionado={seccion === indice}
        aria-current={seccion === indice ? "step" : undefined}
        onclick={() => (seccion = indice)}
      >
        <span>0{indice + 1}</span>{nombre}
      </button>
    {/each}
  </nav>

  <div class="diapositiva" aria-live="polite">
    {#if seccion === 0}
      <div class="idea-principal">
        <div class="marca" aria-hidden="true">S</div>
        <div>
          <div class="eyebrow">EL COMPILADOR TRABAJA POR TI</div>
          <h3>Escribes componentes. Svelte los convierte en una interfaz.</h3>
          <p>
            Un componente reúne marcado, estilos y comportamiento en un archivo
            <code>.svelte</code>. Durante la compilación, Svelte transforma ese
            código en JavaScript que actualiza la página.
          </p>
          <p class="flujo"><span>HTML + CSS + JS</span><b>→</b><span>Compilador Svelte</span><b>→</b><span>Interfaz web</span></p>
        </div>
      </div>
      <a class="fuente" href="https://svelte.dev/docs/svelte/overview" target="_blank" rel="noreferrer">Qué es Svelte · documentación oficial ↗</a>
    {:else if seccion === 1}
      <div class="eyebrow">DEL PRIMER COMMIT A SVELTE 5</div>
      <h3>Una idea que fue creciendo</h3>
      <div class="linea-tiempo">
        <article><span>2016</span><p>Rich Harris inicia el proyecto. La primera idea: usar un compilador para crear interfaces.</p></article>
        <article><span>2019</span><p>Svelte 3 replantea la reactividad y acerca la actualización de la interfaz al lenguaje que escribes.</p></article>
        <article><span>2024</span><p>Svelte 5 llega a estable con runes como <code>$state</code> y <code>$derived</code>.</p></article>
        <article><span>Hoy</span><p>Svelte sigue evolucionando como compilador de interfaz; SvelteKit aporta las herramientas para construir aplicaciones completas.</p></article>
      </div>
      <div class="fuentes">
        <a class="fuente" href="https://svelte.dev/blog/ten-years-of-svelte" target="_blank" rel="noreferrer">Diez años de Svelte ↗</a>
        <a class="fuente" href="https://svelte.dev/blog/svelte-3-rethinking-reactivity" target="_blank" rel="noreferrer">Anuncio de Svelte 3 ↗</a>
        <a class="fuente" href="https://svelte.dev/blog/svelte-5-is-alive" target="_blank" rel="noreferrer">Anuncio de Svelte 5 ↗</a>
      </div>
    {:else if seccion === 2}
      <div class="eyebrow">CUATRO FORMAS DE CONSTRUIR INTERFACES</div>
      <h3>Elige el enfoque que encaja con el proyecto</h3>
      <p class="descripcion-comparacion">Cada herramienta resuelve problemas parecidos con ideas y ecosistemas distintos. Selecciona una para compararla con Svelte.</p>
      <div class="selector-framework" aria-label="Framework para comparar">
        {#each opciones as nombre (nombre)}
          <button class:activo={framework === nombre} aria-pressed={framework === nombre} onclick={() => (framework = nombre)}>{nombre}</button>
        {/each}
      </div>
      <div class="comparacion">
        <article class="svelte-columna"><span>Svelte</span><p>Componentes <code>.svelte</code> que el compilador transforma.</p><p>Reactividad con runes como <code>$state</code>.</p><p>Estilos con alcance al componente.</p></article>
        <article><span>{framework}</span><p>{comparacion[framework].enfoque}</p><p>{comparacion[framework].reactividad}</p><p>{comparacion[framework].nota}</p><a class="fuente" href={comparacion[framework].enlace} target="_blank" rel="noreferrer">{comparacion[framework].etiqueta} ↗</a></article>
      </div>
    {:else}
      <div class="eyebrow">BALANCE PARA DECIDIR</div>
      <h3>¿Qué ganas y qué debes considerar?</h3>
      <div class="balance">
        <article class="a-favor"><h4>Ventajas</h4><ul><li>Los componentes se escriben con HTML, CSS y JavaScript familiar.</li><li>El compilador genera actualizaciones específicas para la interfaz.</li><li>Estado y cálculos reactivos se expresan directamente con runes.</li><li>Los estilos de componente tienen alcance local por defecto.</li></ul></article>
        <article class="a-considerar"><h4>Aspectos a considerar</h4><ul><li>El proyecto necesita un paso de compilación para usar componentes Svelte.</li><li>La sintaxis y las herramientas son propias de Svelte; el equipo debe aprenderlas.</li><li>Para rutas y funciones de servidor conviene conocer SvelteKit.</li><li>Antes de elegir, comprueba que las bibliotecas que necesita tu proyecto se integren bien.</li></ul></article>
      </div>
      <p class="aclaracion">No hay un framework ideal para todos los equipos: experiencia, requisitos y herramientas disponibles también importan.</p>
    {/if}
  </div>

  <div class="controles-presentacion">
    <button class="secondary" onclick={anterior} aria-label="Sección anterior">← Anterior</button>
    <div class="puntos" aria-label="Progreso de la presentación">
      {#each secciones as _, indice (indice)}<button class:seleccionado={seccion === indice} aria-label="Ir a {secciones[indice]}" aria-current={seccion === indice ? "step" : undefined} onclick={() => (seccion = indice)}></button>{/each}
    </div>
    <button class="secondary" onclick={siguiente} aria-label="Sección siguiente">Siguiente →</button>
  </div>
</section>

<section class="playground panel" aria-labelledby="titulo-playground">
  <div class="playground-heading">
    <div class="eyebrow">AHORA TE TOCA</div>
    <h2 id="titulo-playground">Escribe código y mira qué ocurre</h2>
    <p>Este editor oficial de Svelte te permite modificar el componente y ver la vista previa al instante. Prueba cambiar el texto o el contador.</p>
  </div>
  <iframe
    src="https://svelte.dev/playground/hello-world/embed"
    title="Editor de Svelte con vista previa en vivo"
    loading="lazy"
    allow="clipboard-read; clipboard-write"
  ></iframe>
  <a class="fuente enlace-playground" href="https://svelte.dev/playground/hello-world" target="_blank" rel="noreferrer">Abrir el editor en una pestaña ↗</a>
</section>

<style>
  .presentacion,
  .playground {
    margin-bottom: 18px;
  }

  .presentation-top,
  .controles-presentacion {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 20px 24px;
  }

  .presentation-top h2,
  .playground-heading h2 {
    margin: 7px 0 0;
  }

  .contador {
    color: var(--texto-suave);
    font-variant-numeric: tabular-nums;
    font-size: 13px;
  }

  .pasos {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    padding: 0 24px 15px;
    border-bottom: 1px solid var(--borde);
  }

  .paso {
    flex: 1;
    min-width: max-content;
    padding: 10px 12px;
    border: 1px solid transparent;
    border-radius: 7px;
    background: transparent;
    color: var(--texto-medio);
    font-size: 12px;
    text-align: left;
  }

  .paso span {
    margin-right: 8px;
    color: var(--texto-suave);
    font-family: monospace;
  }

  .paso.seleccionado {
    background: var(--acento-tenue);
    border-color: var(--acento-borde);
    color: var(--acento-texto);
  }

  .diapositiva {
    min-height: 360px;
    padding: 28px;
  }

  .diapositiva h3 {
    max-width: 760px;
    margin: 10px 0 16px;
    font-size: clamp(21px, 3vw, 30px);
    line-height: 1.25;
    letter-spacing: -0.7px;
  }

  .idea-principal {
    display: grid;
    grid-template-columns: 100px minmax(0, 1fr);
    align-items: center;
    gap: 26px;
    max-width: 900px;
    margin: 18px auto;
  }

  .marca {
    display: grid;
    place-items: center;
    width: 92px;
    height: 104px;
    color: white;
    background: var(--acento);
    border-radius: 24px 12px 24px 12px;
    font-size: 68px;
    font-weight: 800;
    font-style: italic;
    transform: rotate(-5deg);
  }

  .idea-principal p,
  .descripcion-comparacion,
  .aclaracion {
    max-width: 800px;
    color: var(--texto-suave);
    font-size: 14px;
    line-height: 1.75;
  }

  .flujo {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 10px;
    margin-top: 22px;
  }

  .flujo span {
    padding: 8px 11px;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--superficie-suave);
    color: var(--texto);
    font-size: 12px;
  }

  .flujo b {
    color: var(--acento-texto);
  }

  .linea-tiempo {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 12px;
    margin: 24px 0 18px;
  }

  .linea-tiempo article {
    position: relative;
    padding: 16px;
    border-top: 2px solid var(--acento-borde);
    border-radius: 6px;
    background: var(--superficie-suave);
  }

  .linea-tiempo article > span {
    color: var(--acento-texto);
    font-size: 20px;
    font-weight: 700;
  }

  .linea-tiempo p,
  .comparacion p {
    color: var(--texto-medio);
    font-size: 12px;
    line-height: 1.7;
  }

  .fuentes {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
  }

  .fuente {
    color: var(--acento-texto);
    font-size: 12px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .selector-framework {
    display: flex;
    gap: 8px;
    margin: 18px 0 12px;
  }

  .selector-framework button {
    padding: 8px 14px;
    border: 1px solid var(--borde);
    border-radius: 20px;
    background: var(--superficie);
    font-size: 12px;
  }

  .selector-framework button.activo {
    color: var(--acento-texto);
    border-color: var(--acento-borde);
    background: var(--acento-tenue);
  }

  .comparacion {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 12px;
  }

  .comparacion article {
    padding: 16px;
    border: 1px solid var(--borde);
    border-radius: 8px;
  }

  .comparacion article > span {
    font-size: 16px;
    font-weight: 700;
  }

  .comparacion .svelte-columna {
    background: var(--verde-tenue);
    border-color: var(--verde-borde);
  }

  .balance {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 24px;
  }

  .balance article {
    padding: 18px;
    border-radius: 8px;
    background: var(--superficie-suave);
  }

  .balance h4 {
    margin: 0 0 12px;
    font-size: 16px;
  }

  .balance ul {
    margin: 0;
    padding-left: 19px;
    color: var(--texto-medio);
    font-size: 13px;
    line-height: 1.8;
  }

  .balance .a-favor h4 {
    color: var(--verde);
  }

  .balance .a-considerar h4 {
    color: var(--acento-texto);
  }

  .aclaracion {
    margin-bottom: 0;
    font-size: 12px;
  }

  .controles-presentacion {
    border-top: 1px solid var(--borde);
    padding-top: 14px;
    padding-bottom: 14px;
  }

  .puntos {
    display: flex;
    gap: 7px;
  }

  .puntos button {
    width: 8px;
    height: 8px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: var(--borde);
  }

  .puntos button.seleccionado {
    background: var(--acento);
    transform: scale(1.25);
  }

  .playground-heading {
    padding: 22px 24px 16px;
  }

  .playground-heading p {
    max-width: 760px;
    margin: 9px 0 0;
    color: var(--texto-suave);
    font-size: 13px;
    line-height: 1.7;
  }

  .playground iframe {
    display: block;
    width: 100%;
    height: 670px;
    border: 0;
    border-top: 1px solid var(--borde);
    background: var(--superficie);
  }

  .enlace-playground {
    display: inline-block;
    margin: 14px 24px 20px;
  }

  @media (max-width: 900px) {
    .linea-tiempo {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 620px) {
    .presentation-top,
    .controles-presentacion {
      padding-left: 16px;
      padding-right: 16px;
    }

    .pasos {
      padding-left: 16px;
      padding-right: 16px;
    }

    .diapositiva {
      min-height: 0;
      padding: 20px 16px;
    }

    .idea-principal {
      grid-template-columns: 1fr;
      gap: 18px;
    }

    .marca {
      width: 62px;
      height: 70px;
      border-radius: 16px 8px 16px 8px;
      font-size: 46px;
    }

    .linea-tiempo,
    .comparacion,
    .balance {
      grid-template-columns: 1fr;
    }

    .playground iframe {
      height: 590px;
    }
  }
</style>
