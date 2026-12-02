<script>
  import { contadorUniversal } from "./estado-compartido.svelte.js";

  let { nombre } = $props();
</script>

<div class="vista">
  <span>{nombre}</span>
  <strong>{contadorUniversal.valor}</strong>
  <button
    class="mini"
    aria-label="Sumar desde {nombre}"
    onclick={() => contadorUniversal.valor++}
  >
    +1
  </button>
</div>

<style>
  .vista {
    display: grid;
    justify-items: center;
    gap: 8px;
    min-width: 110px;
    padding: 14px;
    border: 1px solid var(--borde);
    border-radius: 7px;
    background: var(--superficie);
  }

  .vista > span {
    color: var(--texto-suave);
    font-size: 11px;
  }

  .vista strong {
    color: var(--acento-texto);
    font-size: 27px;
  }

  .mini {
    border: 1px solid var(--borde);
    border-radius: 5px;
    padding: 5px 11px;
    background: var(--superficie-suave);
  }
</style>
