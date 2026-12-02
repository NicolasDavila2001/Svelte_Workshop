import { defineEnvVars } from "@sveltejs/kit/env";

export const variables = defineEnvVars({
  PUBLIC_TALLER: { public: true, schema: (valor) => valor || "Svelte Lab" },
  TALLER_FIRMA: { schema: (valor) => valor || "valor-didactico-solo-servidor" },
});
