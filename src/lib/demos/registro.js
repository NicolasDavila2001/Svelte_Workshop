import FundamentosDemo from "./FundamentosDemo.svelte";
import ReactividadDemo from "./ReactividadDemo.svelte";
import ReactividadAvanzadaDemo from "./ReactividadAvanzadaDemo.svelte";
import ErroresDemo from "./ErroresDemo.svelte";
import SvelteKitBasicoDemo from "./SvelteKitBasicoDemo.svelte";
import SvelteKitAvanzadoDemo from "./SvelteKitAvanzadoDemo.svelte";

// La identidad de una demo no depende de su posición en el temario.
export const demos = {
  "svelte-basico": FundamentosDemo,
  "reactividad-basica": ReactividadDemo,
  "reactividad-avanzada": ReactividadAvanzadaDemo,
  "svelte-avanzado": ErroresDemo,
  "sveltekit-basico": SvelteKitBasicoDemo,
  "sveltekit-avanzado": SvelteKitAvanzadoDemo,
};
