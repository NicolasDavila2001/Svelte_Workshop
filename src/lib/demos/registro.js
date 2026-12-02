import ReactividadDemo from "./ReactividadDemo.svelte";
import ReactividadAvanzadaDemo from "./ReactividadAvanzadaDemo.svelte";
import ErroresDemo from "./ErroresDemo.svelte";
import SvelteKitBasicoDemo from "./SvelteKitBasicoDemo.svelte";

// La identidad de una demo no depende de su posición en el temario.
export const demos = {
  "svelte-basico": ReactividadDemo,
  "reactividad-avanzada": ReactividadAvanzadaDemo,
  "svelte-avanzado": ErroresDemo,
  "sveltekit-basico": SvelteKitBasicoDemo,
};
