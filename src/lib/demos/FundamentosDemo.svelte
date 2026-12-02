<script>
  const secciones = [
    "Qué es Svelte",
    "Historia",
    "Comparación",
    "Ventajas y límites",
    "Preparar el entorno",
    "Crear un proyecto",
    "Estructura del proyecto",
    "Un componente .svelte",
    "Componentes y props",
    "Lógica en el marcado",
    "Eventos",
    "Bindings y formularios",
    "Ciclo de vida",
  ];

  const opciones = ["React", "Vue", "Angular"];
  let seccion = $state(0);
  let framework = $state("React");

  const comparacion = {
    React: {
      enfoque: "Construye interfaces mediante componentes de JavaScript y JSX.",
      estructura: "La interfaz se describe con JavaScript y marcado JSX.",
      ecosistema: "Para proyectos completos suele combinarse con herramientas para rutas, datos y otras necesidades.",
      enlace: "https://react.dev/learn",
      etiqueta: "Guía oficial de React",
    },
    Vue: {
      enfoque: "Es un framework progresivo para construir interfaces por componentes.",
      estructura: "Sus componentes de archivo único pueden reunir template, script y style.",
      ecosistema: "Ofrece herramientas oficiales para tareas habituales y puede adoptarse gradualmente.",
      enlace: "https://vuejs.org/guide/introduction.html",
      etiqueta: "Guía oficial de Vue",
    },
    Angular: {
      enfoque: "Es un framework para construir aplicaciones web con una estructura integrada.",
      estructura: "Sus componentes utilizan TypeScript, plantillas y estilos.",
      ecosistema: "Incluye soluciones integradas para aspectos como rutas, formularios e inyección de dependencias.",
      enlace: "https://angular.dev/overview",
      etiqueta: "Documentación oficial de Angular",
    },
  };

  const ejemplos = {
    componente: `<script>
  const nombre = "Mundo";
</scr${"ipt"}>

<h1>¡Hola, {nombre}!</h1>

<style>
  h1 {
    color: tomato;
  }
</style>`,
    tarjeta: `<!-- Tarjeta.svelte -->
<script>
  let { titulo, descripcion } = $props();
</scr${"ipt"}>

<article>
  <h2>{titulo}</h2>
  <p>{descripcion}</p>
</article>`,
    usoTarjeta: `<!-- App.svelte -->
<script>
  import Tarjeta from "./Tarjeta.svelte";
</scr${"ipt"}>

<Tarjeta
  titulo="Aprender Svelte"
  descripcion="Mi primer componente reutilizable"
/>`,
    ifEach: `<script>
  const usuario = { nombre: "Ana", activo: true };
  const lenguajes = ["JavaScript", "Python", "Svelte"];
</scr${"ipt"}>

{#if usuario.activo}
  <p>Bienvenida, {usuario.nombre}</p>
{:else}
  <p>Sesión no iniciada</p>
{/if}

<ul>
  {#each lenguajes as lenguaje, i}
    <li>{i + 1}. {lenguaje}</li>
  {/each}
</ul>`,
    await: `<script>
  const promesa = new Promise((resolve) => {
    setTimeout(() => resolve(["HTML", "CSS", "JavaScript"]), 800);
  });
</scr${"ipt"}>

{#await promesa}
  <p>Cargando...</p>
{:then lenguajes}
  <ul>
    {#each lenguajes as lenguaje}
      <li>{lenguaje}</li>
    {/each}
  </ul>
{:catch error}
  <p>{error.message}</p>
{/await}`,
    eventos: `<script>
  function saludar() {
    alert("¡Hola desde Svelte!");
  }
</scr${"ipt"}>

<button onclick={saludar}>
  Mostrar saludo
</button>`,
    binding: `<script>
  let nombre = "";
  let aceptaTerminos = false;
</scr${"ipt"}>

<label>
  Nombre
  <input bind:value={nombre} placeholder="Escribe tu nombre" />
</label>

<label>
  <input type="checkbox" bind:checked={aceptaTerminos} />
  Acepto los términos
</label>

<p>Nombre: {nombre}</p>`,
    formulario: `<script>
  function enviar(event) {
    event.preventDefault();
    const datos = new FormData(event.currentTarget);
    alert("Gracias, " + datos.get("nombre"));
  }
</scr${"ipt"}>

<form onsubmit={enviar}>
  <label>
    Nombre
    <input name="nombre" required />
  </label>
  <label>
    Correo
    <input name="correo" type="email" required />
  </label>
  <button type="submit">Enviar</button>
</form>`,
    lifecycle: `<script>
  import { onMount } from "svelte";

  onMount(() => {
    console.log("El componente se montó");

    const temporizador = setInterval(() => {
      console.log("Componente activo");
    }, 1000);

    return () => clearInterval(temporizador);
  });
</scr${"ipt"}>

<p>Abre la consola del navegador.</p>`,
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
      <div class="eyebrow">FUNDAMENTOS · TUTORIAL PRÁCTICO</div>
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
        <span>{String(indice + 1).padStart(2, "0")}</span>{nombre}
      </button>
    {/each}
  </nav>

  <div class="diapositiva" aria-live="polite">
    {#if seccion === 0}
      <div class="idea-principal">
        <div class="marca" aria-hidden="true">S</div>
        <div>
          <div class="eyebrow">UN COMPILADOR PARA INTERFACES WEB</div>
          <h3>Escribes componentes. Svelte los transforma en una interfaz.</h3>
          <p>
            Svelte es una herramienta para construir interfaces web mediante componentes.
            En un archivo <code>.svelte</code> puedes reunir la estructura, los estilos y
            el código JavaScript de una parte de la aplicación.
          </p>
          <p class="flujo"><span>Componente .svelte</span><b>→</b><span>Compilador Svelte</span><b>→</b><span>JavaScript + CSS</span></p>
        </div>
      </div>
      <a class="fuente" href="https://svelte.dev/docs/svelte/overview" target="_blank" rel="noreferrer">Descripción general de Svelte · documentación oficial ↗</a>

    {:else if seccion === 1}
      <div class="eyebrow">EVOLUCIÓN DEL PROYECTO</div>
      <h3>Una idea que fue creciendo</h3>
      <div class="linea-tiempo">
        <article><span>2016</span><p>Rich Harris presenta Svelte como una forma distinta de construir interfaces mediante compilación.</p></article>
        <article><span>2019</span><p>Svelte 3 introduce una nueva API y consolida una sintaxis más sencilla para desarrollar componentes.</p></article>
        <article><span>2024</span><p>Svelte 5 incorpora una nueva generación de APIs y cambios en la forma de escribir componentes.</p></article>
        <article><span>Actualidad</span><p>Svelte continúa evolucionando; SvelteKit complementa el desarrollo de aplicaciones web completas.</p></article>
      </div>
      <div class="fuentes">
        <a class="fuente" href="https://svelte.dev/blog/ten-years-of-svelte" target="_blank" rel="noreferrer">Historia de Svelte ↗</a>
        <a class="fuente" href="https://svelte.dev/blog/svelte-5-is-alive" target="_blank" rel="noreferrer">Presentación de Svelte 5 ↗</a>
      </div>

    {:else if seccion === 2}
      <div class="eyebrow">HERRAMIENTAS PARA CONSTRUIR INTERFACES</div>
      <h3>Svelte y otros frameworks</h3>
      <p class="descripcion-comparacion">Cada herramienta organiza los componentes y el desarrollo de una manera distinta. Selecciona una para comparar sus enfoques.</p>
      <div class="selector-framework" aria-label="Framework para comparar">
        {#each opciones as nombre (nombre)}
          <button class:activo={framework === nombre} aria-pressed={framework === nombre} onclick={() => (framework = nombre)}>{nombre}</button>
        {/each}
      </div>
      <div class="comparacion">
        <article class="svelte-columna">
          <span>Svelte</span>
          <p>Componentes escritos en archivos <code>.svelte</code>.</p>
          <p>Plantillas con sintaxis cercana a HTML.</p>
          <p>El compilador transforma los componentes durante la construcción.</p>
          <p>Estilos con alcance al componente por defecto.</p>
        </article>
        <article>
          <span>{framework}</span>
          <p>{comparacion[framework].enfoque}</p>
          <p>{comparacion[framework].estructura}</p>
          <p>{comparacion[framework].ecosistema}</p>
          <a class="fuente" href={comparacion[framework].enlace} target="_blank" rel="noreferrer">{comparacion[framework].etiqueta} ↗</a>
        </article>
      </div>

    {:else if seccion === 3}
      <div class="eyebrow">BALANCE PARA DECIDIR</div>
      <h3>¿Qué ofrece Svelte y qué debes considerar?</h3>
      <div class="balance">
        <article class="a-favor">
          <h4>Ventajas</h4>
          <ul>
            <li>Utiliza tecnologías conocidas: HTML, CSS y JavaScript.</li>
            <li>Permite organizar la interfaz en componentes.</li>
            <li>El compilador genera el código necesario para ejecutar la interfaz.</li>
            <li>Los estilos de un componente tienen alcance local por defecto.</li>
          </ul>
        </article>
        <article class="a-considerar">
          <h4>Aspectos a considerar</h4>
          <ul>
            <li>Un proyecto Svelte necesita herramientas de desarrollo y compilación.</li>
            <li>Es necesario aprender la sintaxis y convenciones propias de Svelte.</li>
            <li>Para rutas y funciones de servidor conviene conocer SvelteKit.</li>
            <li>Antes de elegirlo, revisa la compatibilidad de las bibliotecas que necesita el proyecto.</li>
          </ul>
        </article>
      </div>
      <p class="aclaracion">No existe una herramienta ideal para todos los proyectos: importan los requisitos, el equipo y el ecosistema.</p>

    {:else if seccion === 4}
      <div class="eyebrow">PRIMEROS PASOS</div>
      <h3>Prepara tu entorno de desarrollo</h3>
      <div class="grid-fundamentos">
        <article class="info-card">
          <h4>Herramientas necesarias</h4>
          <ul>
            <li><strong>Node.js:</strong> permite ejecutar herramientas JavaScript.</li>
            <li><strong>npm:</strong> instala y administra dependencias.</li>
            <li><strong>Editor:</strong> por ejemplo, Visual Studio Code.</li>
            <li><strong>Navegador:</strong> para probar la aplicación.</li>
            <li><strong>Terminal:</strong> para ejecutar los comandos.</li>
          </ul>
        </article>
        <article class="info-card">
          <h4>Comprueba las versiones</h4>
          <pre class="code">node -v
npm -v</pre>
          <p>Si ambos comandos muestran una versión, las herramientas están disponibles en la terminal.</p>
        </article>
      </div>

    {:else if seccion === 5}
      <div class="eyebrow">CREACIÓN DEL PROYECTO</div>
      <h3>Inicia una aplicación Svelte con Vite</h3>
      <p>Vite proporciona la plantilla y las herramientas de desarrollo para comenzar rápidamente.</p>
      <div class="code-title">COMANDOS EN LA TERMINAL</div>
      <pre class="code">npm create vite@latest mi-app-svelte -- --template svelte
cd mi-app-svelte
npm install
npm run dev</pre>
      <div class="callout">Abre en el navegador la dirección local que aparezca en la terminal. La dirección predeterminada suele ser <code>http://localhost:5173</code>.</div>

    {:else if seccion === 6}
      <div class="eyebrow">ORGANIZACIÓN DE ARCHIVOS</div>
      <h3>¿Dónde escribimos el código?</h3>
      <div class="grid-fundamentos">
        <pre class="tree"><span class="folder">mi-app-svelte/</span>
├── <span class="folder">src/</span>
│   ├── App.svelte
│   ├── main.js
│   └── <span class="folder">lib/</span>
├── index.html
├── package.json
└── vite.config.js</pre>
        <article class="info-card">
          <h4>Archivos principales</h4>
          <p><code>App.svelte</code>: componente principal de la interfaz.</p>
          <p><code>main.js</code>: punto de entrada que monta la aplicación.</p>
          <p><code>package.json</code>: dependencias y comandos del proyecto.</p>
          <p><code>index.html</code>: documento HTML inicial.</p>
          <p><code>vite.config.js</code>: configuración de Vite.</p>
        </article>
      </div>

    {:else if seccion === 7}
      <div class="eyebrow">ANATOMÍA DE UN COMPONENTE</div>
      <h3>Un archivo <code>.svelte</code> reúne estructura, lógica y estilos.</h3>
      <div class="grid-fundamentos">
        <div>
          <div class="code-title">Hola.svelte</div>
          <pre class="code">{ejemplos.componente}</pre>
        </div>
        <article class="info-card">
          <h4>Las tres partes</h4>
          <p><strong><code>&lt;script&gt;</code>:</strong> variables, funciones e importaciones.</p>
          <p><strong>Marcado:</strong> elementos HTML y expresiones que forman la interfaz.</p>
          <p><strong><code>&lt;style&gt;</code>:</strong> reglas CSS del componente.</p>
          <div class="callout">En Svelte, el archivo de un componente termina en <code>.svelte</code>.</div>
        </article>
      </div>

    {:else if seccion === 8}
      <div class="eyebrow">COMPONENTES Y PROPS</div>
      <h3>Reutiliza componentes y personaliza sus datos.</h3>
      <p>Las <em>props</em> permiten que un componente reciba información desde el componente que lo utiliza.</p>
      <div class="grid-fundamentos">
        <div>
          <div class="code-title">Tarjeta.svelte</div>
          <pre class="code">{ejemplos.tarjeta}</pre>
        </div>
        <div>
          <div class="code-title">App.svelte</div>
          <pre class="code">{ejemplos.usoTarjeta}</pre>
          <article class="info-card resultado">
            <h4>Resultado esperado</h4>
            <p><strong>Aprender Svelte</strong></p>
            <p>Mi primer componente reutilizable</p>
          </article>
        </div>
      </div>

    {:else if seccion === 9}
      <div class="eyebrow">LÓGICA EN EL MARCADO</div>
      <h3>Condicionales, listas y promesas</h3>
      <div class="grid-fundamentos">
        <div>
          <div class="code-title">CONDICIONALES Y LISTAS</div>
          <pre class="code compact">{ejemplos.ifEach}</pre>
        </div>
        <div>
          <div class="code-title">CONTENIDO ASÍNCRONO</div>
          <pre class="code compact">{ejemplos.await}</pre>
        </div>
      </div>
      <div class="callout">Svelte ofrece bloques de plantilla como <code>{'{#if}'}</code>, <code>{'{#each}'}</code> y <code>{'{#await}'}</code>.</div>

    {:else if seccion === 10}
      <div class="eyebrow">EVENTOS</div>
      <h3>Responde a las acciones del usuario.</h3>
      <p>Los atributos de eventos conectan una interacción del navegador con una función del componente.</p>
      <div class="grid-fundamentos">
        <div>
          <div class="code-title">EVENTO DE CLIC</div>
          <pre class="code">{ejemplos.eventos}</pre>
        </div>
        <article class="info-card">
          <h4>Otros eventos frecuentes</h4>
          <ul>
            <li><code>oninput</code>: cuando cambia el contenido de un campo.</li>
            <li><code>onsubmit</code>: cuando se envía un formulario.</li>
            <li><code>onchange</code>: cuando cambia el valor de un control.</li>
            <li><code>onmousemove</code>: cuando se mueve el puntero sobre un elemento.</li>
          </ul>
        </article>
      </div>

    {:else if seccion === 11}
      <div class="eyebrow">BINDINGS Y FORMULARIOS</div>
      <h3>Conecta los controles de un formulario con el componente.</h3>
      <div class="grid-fundamentos">
        <div>
          <div class="code-title">BINDING DE VALORES</div>
          <pre class="code compact">{ejemplos.binding}</pre>
        </div>
        <div>
          <div class="code-title">ENVÍO DE FORMULARIO</div>
          <pre class="code compact">{ejemplos.formulario}</pre>
        </div>
      </div>
      <div class="callout"><code>bind:value</code> conecta el valor de un campo; <code>bind:checked</code> conecta el estado de una casilla.</div>

    {:else}
      <div class="eyebrow">CICLO DE VIDA</div>
      <h3>Ejecuta tareas cuando un componente aparece o se desmonta.</h3>
      <div class="grid-fundamentos">
        <div>
          <div class="code-title">onMount Y FUNCIÓN DE LIMPIEZA</div>
          <pre class="code compact">{ejemplos.lifecycle}</pre>
        </div>
        <article class="info-card">
          <h4>¿Cuándo se ejecuta?</h4>
          <p><code>onMount</code> se ejecuta después de que el componente se monta en el navegador.</p>
          <p>La función que retorna permite limpiar recursos, como temporizadores o suscripciones.</p>
          <div class="callout">Abre la consola del navegador para observar los mensajes del ejemplo.</div>
        </article>
      </div>
    {/if}
  </div>

  <div class="controles-presentacion">
    <button class="secondary" onclick={anterior} aria-label="Sección anterior">← Anterior</button>
    <div class="puntos" aria-label="Progreso de la presentación">
      {#each secciones as _, indice (indice)}
        <button
          class:seleccionado={seccion === indice}
          aria-label="Ir a {secciones[indice]}"
          aria-current={seccion === indice ? "step" : undefined}
          onclick={() => (seccion = indice)}
        ></button>
      {/each}
    </div>
    <button class="secondary" onclick={siguiente} aria-label="Sección siguiente">Siguiente →</button>
  </div>
</section>

<section class="playground panel" aria-labelledby="titulo-playground">
  <div class="playground-heading">
    <div class="eyebrow">PRACTICA LO APRENDIDO</div>
    <h2 id="titulo-playground">Modifica tu primer componente</h2>
    <p>Explora el editor oficial de Svelte. Cambia el texto del saludo, agrega un elemento HTML o modifica los estilos para observar el resultado.</p>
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
  .playground { margin-bottom: 18px; }

  .presentation-top,
  .controles-presentacion {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 14px;
    padding: 20px 24px;
  }

  .presentation-top h2,
  .playground-heading h2 { margin: 7px 0 0; }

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
    cursor: pointer;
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

  .diapositiva { min-height: 360px; padding: 28px; }

  .diapositiva h3 {
    max-width: 900px;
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

  .flujo b { color: var(--acento-texto); }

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

  .fuentes { display: flex; flex-wrap: wrap; gap: 14px; }

  .fuente {
    color: var(--acento-texto);
    font-size: 12px;
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .selector-framework { display: flex; gap: 8px; margin: 18px 0 12px; }

  .selector-framework button {
    padding: 8px 14px;
    border: 1px solid var(--borde);
    border-radius: 20px;
    background: var(--superficie);
    font-size: 12px;
    cursor: pointer;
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

  .comparacion article > span { font-size: 16px; font-weight: 700; }
  .comparacion .svelte-columna { background: var(--verde-tenue); border-color: var(--verde-borde); }

  .balance {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 14px;
    margin-top: 24px;
  }

  .balance article,
  .info-card {
    padding: 18px;
    border-radius: 8px;
    background: var(--superficie-suave);
  }

  .balance h4,
  .info-card h4 { margin: 0 0 12px; font-size: 16px; }

  .balance ul,
  .info-card ul {
    margin: 0;
    padding-left: 19px;
    color: var(--texto-medio);
    font-size: 13px;
    line-height: 1.8;
  }

  .balance .a-favor h4 { color: var(--verde); }
  .balance .a-considerar h4 { color: var(--acento-texto); }
  .aclaracion { margin-bottom: 0; font-size: 12px; }

  .grid-fundamentos {
    display: grid;
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    gap: 14px;
    align-items: start;
    margin-top: 18px;
  }

  .info-card p {
    color: var(--texto-medio);
    font-size: 13px;
    line-height: 1.7;
  }

  .info-card p:last-child { margin-bottom: 0; }

  .code-title {
    margin: 0 0 7px 2px;
    color: var(--texto-suave);
    font: 11px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    letter-spacing: .04em;
  }

  .code {
    margin: 0;
    padding: 15px 17px;
    overflow: auto;
    border: 1px solid var(--borde);
    border-radius: 9px;
    background: #101217;
    color: #eef0f5;
    font: 12px/1.65 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    white-space: pre;
    tab-size: 2;
  }

  .code.compact { font-size: 11px; line-height: 1.5; padding: 12px; }

  .tree {
    margin: 0;
    padding: 16px;
    overflow: auto;
    border: 1px solid var(--borde);
    border-radius: 9px;
    background: #101217;
    color: var(--texto);
    font: 12px/1.8 ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
    white-space: pre;
  }

  .folder { color: var(--acento-texto); }
  .callout {
    margin-top: 14px;
    padding: 12px 15px;
    border-left: 3px solid var(--acento);
    border-radius: 0 8px 8px 0;
    background: var(--acento-tenue);
    color: var(--texto-medio);
    font-size: 13px;
    line-height: 1.6;
  }

  .resultado { margin-top: 12px; }
  .resultado p { margin: 5px 0; }

  .controles-presentacion {
    border-top: 1px solid var(--borde);
    padding-top: 14px;
    padding-bottom: 14px;
  }

  .puntos { display: flex; gap: 7px; }

  .puntos button {
    width: 8px;
    height: 8px;
    padding: 0;
    border: 0;
    border-radius: 8px;
    background: var(--borde);
    cursor: pointer;
  }

  .puntos button.seleccionado { background: var(--acento); transform: scale(1.25); }
  .playground-heading { padding: 22px 24px 16px; }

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

  .enlace-playground { display: inline-block; margin: 14px 24px 20px; }

  @media (max-width: 900px) {
    .linea-tiempo { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  }

  @media (max-width: 620px) {
    .presentation-top,
    .controles-presentacion { padding-left: 16px; padding-right: 16px; }
    .pasos { padding-left: 16px; padding-right: 16px; }
    .diapositiva { min-height: 0; padding: 20px 16px; }
    .idea-principal { grid-template-columns: 1fr; gap: 18px; }
    .marca { width: 62px; height: 70px; border-radius: 16px 8px 16px 8px; font-size: 46px; }
    .linea-tiempo,
    .comparacion,
    .balance,
    .grid-fundamentos { grid-template-columns: 1fr; }
    .playground iframe { height: 590px; }
  }
</style>
