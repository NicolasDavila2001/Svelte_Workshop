import { defineParams } from "@sveltejs/kit/params";
import { match as entero } from "./params/entero.js";
import { match as idioma } from "./params/idioma.js";

export const params = defineParams({
  entero: (valor) => (entero(valor) ? valor : undefined),
  idioma: (valor) => (idioma(valor) ? valor : undefined),
});
