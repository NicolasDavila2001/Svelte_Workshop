<script>
  let contador = $state(0);
  let paso = $state(1);
  let numeros = $state([1, 2, 3, 4]);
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

  let codigoDerived = $state(`let numeros = $state([1, 2, 3, 4]);

let total = $derived(
  numeros.reduce((suma, numero) => suma + numero, 0)
);`);

  let codigoEffect = $state(`let intervalo = $state(1000);

$effect(() => {
  const id = setInterval(() => {
    tics += 1;
  }, intervalo);

  return () => clearInterval(id);
});`);

  let mensajeState = $state("");
  let mensajeDerived = $state("");
  let mensajeEffect = $state("");

  function ejecutarState() {
    const inicial = codigoState.match(/let contador\s*=\s*\$state\((-?\d+)\)/);
    const pasoInicial = codigoState.match(/let paso\s*=\s*\$state\((\d+)\)/);
    const incremento = codigoState.match(/contador\s*\+=\s*(paso|\d+)\s*;?/);
    if (!inicial || !pasoInicial || !incremento) {
      mensajeState = "Revisa el ejemplo: debe declarar contador y paso con $state y usar contador += paso (o un número).";
      return;
    }
    contador = Number(inicial[1]);
    paso = Number(pasoInicial[1]);
    if (incremento[1] !== "paso") paso = Number(incremento[1]);
    mensajeState = "¡Código aplicado! Prueba el botón para ver el estado cambiar.";
  }

  function ejecutarDerived() {
    const lista = codigoDerived.match(/let numeros\s*=\s*\$state\(\s*\[([\d\s,.-]*)\]\s*\)/);
    const operacion = codigoDerived.match(/suma\s*([+*])\s*numero/);
    if (!lista || !operacion || !codigoDerived.includes("$derived")) {
      mensajeDerived = "Este ejemplo admite una lista de números y una suma (+) o producto (*), calculados con $derived.";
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

  function ejecutarEffect() {
    const frecuencia = codigoEffect.match(/let intervalo\s*=\s*\$state\((\d+)\)/);
    const incremento = codigoEffect.match(/tics\s*\+=\s*(\d+)\s*;?/);
    if (
      !frecuencia ||
      !incremento ||
      !codigoEffect.includes("$effect") ||
      !codigoEffect.includes("setInterval") ||
      !codigoEffect.includes("clearInterval(id)")
    ) {
      mensajeEffect = "El ejemplo necesita $effect, setInterval, tics += un número y clearInterval(id) para limpiar el temporizador.";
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
    mensajeEffect = "¡Código aplicado! El efecto reinició el temporizador con tu intervalo.";
  }
</script>

<div class="intro panel">
  <div class="eyebrow">REACTIVIDAD EN SVELTE 5</div>
  <h2>Tres piezas, una interfaz que responde</h2>
  <p>
    Guarda los datos que cambian con <code>$state</code>, calcula valores con
    <code>$derived</code> y reserva <code>$effect</code> para sincronizarte con
    cosas externas, como un temporizador.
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
      <textarea id="codigo-state" bind:value={codigoState} spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarState}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeState}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square green"></span> 2. Estado derivado
      <small>$derived</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        El total no se guarda por separado: se calcula desde la lista. Cada vez
        que agregas un número, la suma se vuelve a calcular automáticamente.
      </p>
      <div class="demostracion">
        <span class="eyebrow">SUMA REACTIVA</span>
        <p class="suma">{numeros.join(" + ")} <span>=</span> <b>{total}</b></p>
        <button class="primary" onclick={agregarNumero}>Agregar número</button>
      </div>
    </div>
    <div class="editor">
      <label for="codigo-derived">Edita el ejemplo y aplícalo</label>
      <textarea id="codigo-derived" bind:value={codigoDerived} spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarDerived}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeDerived}</p>
    </div>
  </section>

  <section class="panel leccion">
    <div class="panel-heading">
      <span class="square orange"></span> 3. Efectos
      <small>$effect</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Un efecto sirve para sincronizar el estado con una API externa. Aquí
        crea un temporizador; al cambiar el intervalo, limpia el anterior y
        crea uno nuevo.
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
      <textarea id="codigo-effect" bind:value={codigoEffect} spellcheck="false"></textarea>
      <button class="apply" onclick={ejecutarEffect}>Aplicar código</button>
      <p class="resultado-codigo" role="status">{mensajeEffect}</p>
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

  .numero-grande small {
    font-size: 17px;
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

  .ayuda {
    color: var(--texto-suave);
    font-size: 11px;
  }

  .nota {
    margin: 12px 0 0;
    font-size: 12px;
  }

  .codigo {
    margin: 0;
    padding: 16px 23px;
    border-top: 1px solid var(--borde);
    background: var(--superficie-suave);
    font-size: 12px;
    line-height: 1.65;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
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
    font: 12px/1.65 ui-monospace, SFMono-Regular, Consolas, monospace;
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
