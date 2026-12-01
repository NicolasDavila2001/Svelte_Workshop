<script>
  let nombre = $state("Svelte");
  let contador = $state(0);
  let paso = $state(1);
  const codigo = $derived(
    `<script>\n  let nombre = $state(${JSON.stringify(nombre)});\n  let contador = $state(${contador});\n<\/script>\n\n<h2>Hola, {nombre}</h2>\n<button onclick={() => contador += ${paso}}>\n  Clics: {contador}\n</button>`,
  );
</script>

<div class="lab-grid">
  <div class="panel">
    <div class="panel-heading">
      <span class="square orange"></span> Prueba los controles
      <small>ENTRADA</small>
    </div>
    <div class="controls">
      <label for="nombre">¿A quién saludamos?</label><input
        id="nombre"
        type="text"
        bind:value={nombre}
        placeholder="Escribe tu nombre"
      /><label for="paso">
        Incremento por clic <strong>+{paso}</strong>
      </label><input id="paso" type="range" min="1" max="5" bind:value={paso} />
      <div class="range-labels"><span>1</span><span>5</span></div>
      <div class="hint">
        <span>✦</span>
        <p>
          Cambia el nombre o mueve el control. El resultado se actualiza al
          instante.
        </p>
      </div>
    </div>
  </div>
  <div class="panel">
    <div class="panel-heading">
      <span class="square green"></span> Resultado en vivo
      <small class="live">EN VIVO</small>
    </div>
    <div class="result">
      <span class="eyebrow">TU PRIMER COMPONENTE</span>
      <h3>Hola, {nombre || "mundo"}<em>.</em></h3>
      <p>Un clic. Un cambio de estado.</p>
      <button class="primary" onclick={() => (contador += paso)}>
        Haz clic <b>{contador}</b>
      </button><button class="text-button" onclick={() => (contador = 0)}>
        Reiniciar contador
      </button>
    </div>
  </div>
  <div class="panel code-panel">
    <div class="panel-heading">
      El código detrás de la magia <small>App.svelte · ejemplo reactivo</small>
    </div>
    <pre><code>{codigo}</code></pre>
  </div>
</div>
