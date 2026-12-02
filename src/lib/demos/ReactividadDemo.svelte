<script>
  import ContadorModulo from "./reactividad/ContadorModulo.svelte";
  import { contadorUniversal } from "./reactividad/estado-compartido.svelte.js";

  let contador = $state(0);
  let paso = $state(1);
  let perfil = $state({
    nombre: "Ana",
    preferencias: { tema: "claro" },
    etiquetas: ["svelte"],
  });
  let numeros = $state([1, 2, 3, 4]);
  let estadoInspeccionado = $state({ cambios: 0, eventos: [] });
  let intervalo = $state(1000);
  let tics = $state(0);
  let incrementoTic = $state(1);
  let operacionDerived = $state("+");

  let total = $derived(
    numeros.reduce(
      (resultado, numero) =>
        operacionDerived === "+" ? resultado + numero : resultado * numero,
      operacionDerived === "+" ? 0 : 1,
    ),
  );
  const velocidad = $derived(`${(1000 / intervalo).toFixed(1)}×`);

  // El efecto observa intervalo y reemplaza el temporizador cuando cambia.
  // También limpia el temporizador al desmontar el componente.
  $effect(() => {
    const id = setInterval(() => {
      tics += incrementoTic;
    }, intervalo);

    return () => clearInterval(id);
  });

  function agregarNumero() {
    numeros.push((numeros[numeros.length - 1] ?? 0) + 1);
  }

  let codigoState = $state(`let contador = $state(0);
let paso = $state(1);

function incrementar() {
  contador += paso;
}`);

  let codigoDeep = $state(`let perfil = $state({
  nombre: "Ana",
  preferencias: { tema: "claro" },
  etiquetas: ["svelte"]
});

perfil.preferencias.tema = "oscuro";
perfil.etiquetas.push("curso");`);

  let codigoDerived = $state(`let numeros = $state([1, 2, 3, 4]);

let total = $derived(
  numeros.reduce((suma, numero) => suma + numero, 0)
);`);

  let codigoInspect = $state(`let estado = $state({ cambios: 0, eventos: [] });

$inspect(estado);

function registrarCambio() {
  estado.cambios += 1;
  estado.eventos.push("cambio");
  console.log($state.snapshot(estado));
}`);

  let codigoEffect = $state(`let intervalo = $state(1000);

$effect(() => {
  const id = setInterval(() => {
    tics += 1;
  }, intervalo);

  return () => clearInterval(id);
});`);

  let codigoUniversal = $state(`// estado-compartido.svelte.js
export const contador = $state({ valor: 0 });

// ContadorModulo.svelte
import { contador } from "./estado-compartido.svelte.js";
contador.valor += 1;`);

  let mensajeState = $state("");
  let mensajeDeep = $state("");
  let mensajeDerived = $state("");
  let mensajeInspect = $state("");
  let mensajeEffect = $state("");
  let mensajeUniversal = $state("");

  $inspect(estadoInspeccionado);

  function ejecutarState() {
    const inicial = codigoState.match(/let contador\s*=\s*\$state\((-?\d+)\)/);
    const pasoInicial = codigoState.match(/let paso\s*=\s*\$state\((\d+)\)/);
    const incremento = codigoState.match(/contador\s*\+=\s*(paso|\d+)\s*;?/);
    if (!inicial || !pasoInicial || !incremento) {
      mensajeState =
        "Revisa el ejemplo: debe declarar contador y paso con $state y usar contador += paso (o un número).";
      return;
    }
    contador = Number(inicial[1]);
    paso = Number(pasoInicial[1]);
    if (incremento[1] !== "paso") paso = Number(incremento[1]);
    mensajeState =
      "¡Código aplicado! Prueba el botón para ver el estado cambiar.";
  }

  function ejecutarDeep() {
    const perfilInicial = codigoDeep.match(
      /nombre:\s*"([^"]+)"[\s\S]*?tema:\s*"([^"]+)"[\s\S]*?etiquetas:\s*\[([^\]]*)\]/,
    );
    if (!perfilInicial || !codigoDeep.includes("$state({")) {
      mensajeDeep =
        'El ejemplo necesita un objeto $state con nombre, preferencias.tema y una lista etiquetas.';
      return;
    }
    const etiquetas = [...perfilInicial[3].matchAll(/"([^"]+)"/g)].map(
      (coincidencia) => coincidencia[1],
    );
    perfil = {
      nombre: perfilInicial[1],
      preferencias: { tema: perfilInicial[2] },
      etiquetas,
    };
    mensajeDeep = "¡Estado profundo aplicado! Prueba a cambiar el tema y agregar una etiqueta.";
  }

  function ejecutarDerived() {
    const lista = codigoDerived.match(
      /let numeros\s*=\s*\$state\(\s*\[([\d\s,.-]*)\]\s*\)/,
    );
    const operacion = codigoDerived.match(/suma\s*([+*])\s*numero/);
    if (!lista || !operacion || !codigoDerived.includes("$derived")) {
      mensajeDerived =
        "Este ejemplo admite una lista de números y una suma (+) o producto (*), calculados con $derived.";
      return;
    }
    const valores = lista[1].split(",").map((valor) => Number(valor.trim()));
    if (!valores.length || valores.some((valor) => !Number.isFinite(valor))) {
      mensajeDerived = "La lista debe contener números separados por comas.";
      return;
    }
    numeros = valores;
    operacionDerived = operacion[1];
    mensajeDerived = `¡Código aplicado! $derived calculó el ${operacion[1] === "+" ? "total" : "producto"} desde la lista.`;
  }

  function registrarCambio() {
    estadoInspeccionado.cambios += 1;
    estadoInspeccionado.eventos.push(`Cambio ${estadoInspeccionado.cambios}`);
    console.log($state.snapshot(estadoInspeccionado));
  }

  function ejecutarInspect() {
    const cambios = codigoInspect.match(/cambios:\s*(\d+)/);
    if (!cambios || !codigoInspect.includes("$inspect(") || !codigoInspect.includes("$state.snapshot(")) {
      mensajeInspect =
        "Conserva $inspect(estado) y $state.snapshot(estado) para observar los cambios y registrar una copia del estado.";
      return;
    }
    estadoInspeccionado = { cambios: Number(cambios[1]), eventos: [] };
    mensajeInspect =
      "Código aplicado. En modo desarrollo, abre la consola para ver $inspect y el snapshot.";
  }

  function ejecutarEffect() {
    const frecuencia = codigoEffect.match(
      /let intervalo\s*=\s*\$state\((\d+)\)/,
    );
    const incremento = codigoEffect.match(/tics\s*\+=\s*(\d+)\s*;?/);
    if (
      !frecuencia ||
      !incremento ||
      !codigoEffect.includes("$effect") ||
      !codigoEffect.includes("setInterval") ||
      !codigoEffect.includes("clearInterval(id)")
    ) {
      mensajeEffect =
        "El ejemplo necesita $effect, setInterval, tics += un número y clearInterval(id) para limpiar el temporizador.";
      return;
    }
    const ms = Number(frecuencia[1]);
    if (ms < 100 || ms > 5000) {
      mensajeEffect = "El intervalo debe estar entre 100 y 5000 ms.";
      return;
    }
    intervalo = ms;
    incrementoTic = Number(incremento[1]);
    tics = 0;
    mensajeEffect =
      "¡Código aplicado! El efecto reinició el temporizador con tu intervalo.";
  }

  function ejecutarUniversal() {
    const inicial = codigoUniversal.match(/valor:\s*(\d+)/);
    if (!inicial || !codigoUniversal.includes("$state({")) {
      mensajeUniversal =
        "El módulo debe exportar un objeto con $state, por ejemplo { valor: 0 }.";
      return;
    }
    contadorUniversal.valor = Number(inicial[1]);
    mensajeUniversal =
      "Valor aplicado. Las dos instancias del componente comparten este mismo estado.";
  }
</script>

<div class="intro panel">
  <div class="eyebrow">REACTIVIDAD EN SVELTE 5</div>
  <h2>Seis lecciones de reactividad</h2>
  <p>
    Recorre las seis lecciones oficiales: estado, estado profundo, valores
    derivados, inspección, efectos y reactividad compartida desde módulos.
  </p>
  <p class="ayuda-editor">
    Edita un ejemplo y pulsa <strong>Aplicar código</strong>. Este editor
    reconoce la sintaxis mostrada para que puedas experimentar y ver el cambio.
  </p>
</div>

<div class="lab-grid reactividad-grid">
  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square orange"></span> 1. Estado
      <small>$state</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        El estado es información que puede cambiar. Al modificarlo, Svelte
        actualiza los lugares de la interfaz que lo usan.
      </p>
      <div class="demostracion">
        <span class="eyebrow">CONTADOR</span>
        <strong class="numero-grande">{contador}</strong>
        <div class="acciones">
          <button class="primary" onclick={() => (contador += paso)}>
            Sumar {paso}
          </button>
          <button class="text-button" onclick={() => (contador = 0)}>
            Reiniciar
          </button>
        </div>
        <label for="paso">Paso por clic: <b>{paso}</b></label>
        <input id="paso" type="range" min="1" max="5" bind:value={paso} />
      </div>
    </div>
    <div class="editor">
      <label for="codigo-state">Edita el ejemplo y aplícalo</label>
      <textarea id="codigo-state" bind:value={codigoState} spellcheck="false"
      ></textarea>
      <button class="apply" onclick={ejecutarState}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeState}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square green"></span> 2. Estado profundo
      <small>$state · objetos y listas</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Si guardas un objeto o una lista con <code>$state</code>, Svelte también
        detecta cambios en sus partes internas. Prueba modificar una propiedad
        anidada y agregar un elemento.
      </p>
      <div class="demostracion">
        <span class="eyebrow">PERFIL REACTIVO</span>
        <p class="dato-profundo"><b>{perfil.nombre}</b> · tema {perfil.preferencias.tema}</p>
        <div class="etiquetas">
          {#each perfil.etiquetas as etiqueta, indice (`${etiqueta}-${indice}`)}
            <span>{etiqueta}</span>
          {/each}
        </div>
        <div class="acciones">
          <button
            class="primary"
            onclick={() =>
              (perfil.preferencias.tema =
                perfil.preferencias.tema === "claro" ? "oscuro" : "claro")}
          >
            Cambiar tema
          </button>
          <button
            class="secondary"
            onclick={() => perfil.etiquetas.push(`tema-${perfil.etiquetas.length + 1}`)}
          >
            Agregar etiqueta
          </button>
        </div>
      </div>
    </div>
    <div class="editor">
      <label for="codigo-deep">Edita el objeto y aplícalo</label>
      <textarea id="codigo-deep" bind:value={codigoDeep} spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarDeep}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeDeep}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square green"></span> 3. Estado derivado
      <small>$derived</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        El total no se guarda por separado: se calcula desde la lista. Cada vez
        que agregas un número, la suma se vuelve a calcular automáticamente.
      </p>
      <div class="demostracion">
        <span class="eyebrow">
          {operacionDerived === "+" ? "SUMA REACTIVA" : "PRODUCTO REACTIVO"}
        </span>
        <p class="suma">
          {numeros.join(operacionDerived === "+" ? " + " : " × ")}
          <span>=</span> <b>{total}</b>
        </p>
        <button class="primary" onclick={agregarNumero}>Agregar número</button>
      </div>
    </div>
    <div class="editor">
      <label for="codigo-derived">Edita el ejemplo y aplícalo</label>
      <textarea
        id="codigo-derived"
        bind:value={codigoDerived}
        spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarDerived}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeDerived}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square orange"></span> 4. Inspeccionar estado
      <small>$inspect · $state.snapshot</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        <code>$inspect</code> registra automáticamente el estado cuando cambia.
        El snapshot crea una copia segura para mostrar en la consola, en vez de
        imprimir directamente un proxy reactivo.
      </p>
      <div class="demostracion">
        <span class="eyebrow">CAMBIOS OBSERVADOS</span>
        <strong class="numero-grande">{estadoInspeccionado.cambios}</strong>
        <ul class="eventos-inspeccion">
          {#each estadoInspeccionado.eventos.slice(-3) as evento, indice (`${evento}-${indice}`)}
            <li>{evento}</li>
          {:else}
            <li>Haz clic para generar el primer cambio.</li>
          {/each}
        </ul>
        <button class="primary" onclick={registrarCambio}>Registrar cambio</button>
      </div>
      <p class="nota">
        Abre la consola del navegador mientras usas <code>npm run dev</code>.
        <code>$inspect</code> se elimina de la compilación de producción; el
        snapshot explícito se sigue imprimiendo.
      </p>
    </div>
    <div class="editor">
      <label for="codigo-inspect">Edita el ejemplo y aplícalo</label>
      <textarea id="codigo-inspect" bind:value={codigoInspect} spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarInspect}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeInspect}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square orange"></span> 5. Efectos
      <small>$effect</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Un efecto sirve para sincronizar el estado con una API externa. Aquí
        crea un temporizador; al cambiar el intervalo, limpia el anterior y crea
        uno nuevo.
      </p>
      <div class="demostracion">
        <span class="eyebrow">TICS DEL TEMPORIZADOR</span>
        <strong class="numero-grande">{tics}</strong>
        <label for="intervalo">
          Velocidad: <b>{velocidad}</b>
          <span class="ayuda">un tic cada {intervalo} ms</span>
        </label>
        <input
          id="intervalo"
          type="range"
          min="200"
          max="5000"
          step="100"
          bind:value={intervalo}
        />
      </div>
      <p class="nota">
        Los efectos también devuelven una función de limpieza. Svelte la llama
        antes de repetir el efecto y al salir de esta página. Para responder a
        un clic, normalmente basta con un manejador como <code>onclick</code>;
        reserva los efectos para sincronizar sistemas externos.
      </p>
    </div>
    <div class="editor">
      <label for="codigo-effect">Edita el ejemplo y aplícalo</label>
      <textarea id="codigo-effect" bind:value={codigoEffect} spellcheck="false"
      ></textarea>
      <button class="apply" onclick={ejecutarEffect}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeEffect}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square green"></span> 6. Reactividad universal
      <small>.svelte.js</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Los runes también funcionan en módulos <code>.svelte.js</code>. Dos
        componentes importan el mismo objeto y reaccionan al cambio que haga
        cualquiera de ellos.
      </p>
      <div class="vistas-compartidas">
        <ContadorModulo nombre="Vista A" />
        <ContadorModulo nombre="Vista B" />
      </div>
      <p class="nota">
        Este ejemplo solo cambia el contador desde el navegador. En una app con
        renderizado de servidor, evita guardar datos personales de cada persona
        en un objeto global de módulo.
      </p>
    </div>
    <div class="editor">
      <label for="codigo-universal">Edita el valor inicial y aplícalo</label>
      <textarea id="codigo-universal" bind:value={codigoUniversal} spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarUniversal}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeUniversal}</p>
    </div>
  </section>
</div>

<style>
  .intro {
    padding: 24px;
    margin-bottom: 18px;
  }

  .intro h2 {
    margin: 8px 0;
    font-size: clamp(20px, 3vw, 27px);
  }

  .intro p,
  .explicacion,
  .nota {
    color: var(--texto-suave);
    font-size: 13px;
    line-height: 1.7;
  }

  .intro p {
    margin: 0;
    max-width: 760px;
  }

  .intro .ayuda-editor {
    margin-top: 10px;
    font-size: 12px;
  }

  .intro .ayuda-editor strong {
    color: var(--texto);
  }

  code {
    color: var(--acento-texto);
    font-size: 12px;
  }

  .leccion {
    display: flex;
    flex-direction: column;
  }

  .contenido {
    padding: 20px 23px;
    flex: 1;
  }

  .explicacion {
    margin: 0 0 16px;
  }

  .demostracion {
    padding: 16px;
    border: 1px solid var(--borde);
    border-radius: 8px;
    background: var(--superficie-suave);
    display: grid;
    gap: 12px;
  }

  .numero-grande {
    color: var(--acento-texto);
    font-size: 38px;
    line-height: 1;
  }

  .acciones {
    display: flex;
    align-items: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .demostracion label {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 12px;
    color: var(--texto-medio);
  }

  .suma {
    margin: 0;
    font-size: 20px;
    overflow-wrap: anywhere;
  }

  .suma span,
  .suma b {
    color: var(--verde);
  }

  .dato-profundo {
    margin: 0;
    color: var(--texto-medio);
    font-size: 14px;
  }

  .etiquetas {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .etiquetas span {
    padding: 5px 8px;
    border: 1px solid var(--verde-borde);
    border-radius: 12px;
    background: var(--verde-tenue);
    color: var(--verde);
    font-size: 11px;
  }

  .eventos-inspeccion {
    min-height: 44px;
    margin: 0;
    padding-left: 18px;
    color: var(--texto-medio);
    font-size: 12px;
    line-height: 1.6;
  }

  .vistas-compartidas {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
    padding: 14px;
    border: 1px solid var(--borde);
    border-radius: 8px;
    background: var(--superficie-suave);
  }

  .ayuda {
    color: var(--texto-suave);
    font-size: 11px;
  }

  .nota {
    margin: 12px 0 0;
    font-size: 12px;
  }

  .editor {
    padding: 16px 18px;
    border-top: 1px solid var(--borde);
    background: var(--superficie-suave);
  }

  .editor label {
    display: block;
    margin: 0 0 8px;
    font-size: 11px;
    color: var(--texto-suave);
  }

  .editor textarea {
    display: block;
    width: 100%;
    min-height: 145px;
    resize: vertical;
    padding: 12px;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--campo);
    color: var(--codigo);
    font:
      12px/1.65 ui-monospace,
      SFMono-Regular,
      Consolas,
      monospace;
    tab-size: 2;
  }

  .apply {
    margin-top: 10px;
    padding: 8px 12px;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--superficie);
    color: var(--texto);
    font-size: 12px;
  }

  .apply:hover {
    border-color: var(--acento-texto);
  }

  .resultado-codigo {
    min-height: 1.4em;
    margin: 8px 0 0;
    color: var(--texto-suave);
    font-size: 11px;
    line-height: 1.5;
  }

  .reactividad-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  @media (max-width: 1050px) {
    .reactividad-grid {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @media (max-width: 760px) {
    .reactividad-grid {
      grid-template-columns: 1fr;
    }
  }
</style>
