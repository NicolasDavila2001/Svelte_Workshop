<script>
  import FalloDemo from "./FalloDemo.svelte";
  let fallo = $state(false);
</script>

<div class="panel">
  <div class="panel-heading">
    Laboratorio de errores <small>svelte:boundary</small>
  </div>
  <div class="fault-grid">
    <div>
      <h3>¿Qué pasa si un componente falla?</h3>
      <p>
        Provoca un error de renderizado. Esta zona se recupera sin detener la
        navegación.
      </p>
      <button class="primary" disabled={fallo} onclick={() => (fallo = true)}>
        Provocar un fallo
      </button>
    </div>
    <svelte:boundary>
      <FalloDemo {fallo} />{#snippet failed(error, reset)}<div
          class="error-state"
          role="alert"
        >
          <span class="eyebrow">ERROR CAPTURADO</span>
          <h3>Esta parte necesita un respiro.</h3>
          <p>{error.message}</p>
          <button
            class="primary"
            onclick={() => {
              fallo = false;
              reset();
            }}
          >
            Recuperar componente
          </button>
        </div>{/snippet}
    </svelte:boundary>
  </div>
</div>
