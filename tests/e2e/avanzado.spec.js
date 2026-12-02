import { test, expect } from "@playwright/test";

test("las seis estaciones incluyen guía pública, retos y código real", async ({
  page,
  browser,
}) => {
  const errores = [];
  page.on("pageerror", (error) => errores.push(error.message));
  await page.goto("/temas/sveltekit-avanzado");
  await expect(
    page.getByRole("heading", { name: "Decide cómo trabaja tu aplicación." }),
  ).toBeVisible();
  const estaciones = [
    "Hooks",
    "Rutas avanzadas",
    "Renderizado",
    "Navegación",
    "Carga avanzada",
    "Entorno",
  ];
  for (const nombre of estaciones) {
    await page.getByRole("button", { name: new RegExp("^" + nombre) }).click();
    await expect(page.getByText("LA IDEA EN UN MINUTO")).toBeVisible();
    await expect(page.getByText("QUÉ OBSERVAR", { exact: true })).toBeVisible();
    await expect(page.getByText("CONVERSEMOS", { exact: true })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Marcar reto resuelto" }),
    ).toBeVisible();
  }
  await page.getByRole("button", { name: /^Hooks/ }).click();
  await page
    .getByText("Explora el código de esta estación", { exact: false })
    .click();
  await page
    .getByRole("button", { name: "src/hooks.server.js", exact: true })
    .click();
  await expect(page.locator(".visor pre")).toContainText(
    "export async function handleFetch",
  );
  await page.getByRole("button", { name: "Marcar reto resuelto" }).click();
  await page.reload();
  await expect(
    page.getByRole("button", { name: "✓ Reto marcado", exact: true }),
  ).toBeVisible();
  const otroEstudiante = await browser.newContext();
  try {
    const otraPagina = await otroEstudiante.newPage();
    await otraPagina.goto("http://localhost:4173/temas/sveltekit-avanzado");
    await expect(
      otraPagina.getByRole("button", { name: "Marcar reto resuelto" }),
    ).toBeVisible();
  } finally {
    await otroEstudiante.close();
  }
  expect(errores).toEqual([]);
});

test("hooks reales: contexto por petición, handleFetch y error sanitizado", async ({
  page,
  request,
}) => {
  const uno = await request.get("/avanzado/api/hooks?modo=explorar");
  const a = await uno.json();
  const dos = await request.get("/avanzado/api/hooks?modo=normal");
  const b = await dos.json();
  expect(a.modo).toBe("explorar");
  expect(b.modo).toBe("normal");
  expect(a.peticion).not.toBe(b.peticion);
  expect(uno.headers()["x-taller-peticion"]).toBe(a.peticion);
  expect(a.subpeticion.cabeceraRecibida).toBe("intervenido-por-handleFetch");
  expect(
    (await (await request.get("/avanzado/api/origen")).json()).cabeceraRecibida,
  ).toBeNull();
  await page.goto("/temas/sveltekit-avanzado");
  await page.getByLabel("Contexto de la petición").selectOption("explorar");
  await page.getByRole("button", { name: "Enviar petición" }).click();
  await expect(page.getByLabel("Respuesta de los hooks")).toContainText(
    "intervenido-por-handleFetch",
  );
  await page.getByRole("button", { name: "Provocar fallo controlado" }).click();
  await expect(page.getByLabel("Respuesta de los hooks")).toContainText(
    "El hook gestionó",
  );
  await expect(page.getByLabel("Respuesta de los hooks")).not.toContainText(
    "Detalle interno",
  );
  const fallo = await request.get("/avanzado/api/fallo", {
    headers: { Accept: "application/json" },
  });
  expect(fallo.status()).toBe(500);
  expect(await fallo.text()).not.toContain("Detalle interno");
});

test("las rutas opcionales, rest, matchers y grupos responden realmente", async ({
  request,
}) => {
  const casos = [
    ["/avanzado/rutas/catalogo", 200, "Catálogo en español"],
    ["/avanzado/rutas/catalogo/en", 200, "Catalogue in English"],
    ["/avanzado/rutas/catalogo/fr", 404, "404"],
    ["/avanzado/rutas/docs/guia/primeros-pasos", 200, "guia/primeros-pasos"],
    ["/avanzado/rutas/numero/42", 200, "El matcher aceptó"],
    ["/avanzado/rutas/numero/hola", 404, "404"],
    ["/avanzado/rutas/grupo", 200, "Layout del grupo (aula)"],
  ];
  for (const [ruta, status, texto] of casos) {
    const respuesta = await request.get(ruta);
    expect(respuesta.status(), ruta).toBe(status);
    expect(await respuesta.text()).toContain(texto);
  }
  const sinLayout = await request.get("/avanzado/rutas/sin-layout");
  expect(sinLayout.status()).toBe(200);
  expect(await sinLayout.text()).not.toContain("Layout del grupo (aula):");
});

test("el control de rutas abre el destino real en el taller", async ({
  page,
}) => {
  await page.goto("/temas/sveltekit-avanzado");
  await page.getByRole("button", { name: /^Rutas avanzadas/ }).click();
  await page.getByLabel("Regla de ruta").selectOption("matcher");
  await page.getByLabel("Valor del parámetro").fill("42");
  await page.getByRole("button", { name: "Abrir ruta", exact: true }).click();
  const marco = page.frameLocator(
    'iframe[title="Explorador de rutas avanzadas"]',
  );
  await expect(
    marco.getByRole("heading", { name: "El matcher aceptó el número" }),
  ).toBeVisible();
  await page.getByLabel("Valor del parámetro").fill("hola");
  await page.getByRole("button", { name: "Abrir ruta", exact: true }).click();
  await expect(marco.getByRole("heading", { name: /404/ })).toBeVisible();
});

test("SSR, CSR, prerender y trailingSlash cambian la respuesta de producción", async ({
  page,
  request,
}) => {
  for (const modo of ["mixto", "servidor", "estatico/"]) {
    expect(
      await (await request.get("/avanzado/render/" + modo)).text(),
    ).toContain("data-render-marker");
  }
  expect(
    await (await request.get("/avanzado/render/cliente")).text(),
  ).not.toContain("data-render-marker");
  const slash = await request.get("/avanzado/render/estatico", {
    maxRedirects: 0,
  });
  expect(slash.status()).toBe(308);
  expect(new URL(slash.headers().location, slash.url()).pathname).toBe(
    "/avanzado/render/estatico/",
  );
  const estatico = await (
    await request.get("/avanzado/render/estatico/")
  ).text();
  expect(await (await request.get("/avanzado/render/estatico/")).text()).toBe(
    estatico,
  );
  await page.goto("/temas/sveltekit-avanzado");
  await page.getByRole("button", { name: /^Renderizado/ }).click();
  await page.getByLabel("Modo de la página").selectOption("cliente");
  await page
    .getByRole("button", { name: "Inspeccionar HTML recibido" })
    .click();
  await expect(page.getByLabel("HTML inicial inspeccionado")).toContainText(
    "no contiene el título",
  );
  await expect(
    page
      .frameLocator("iframe")
      .getByRole("heading", { name: "Contenido del modo cliente" }),
  ).toBeVisible();
});

test("sin JavaScript el modo servidor tiene contenido y el modo cliente no", async ({
  browser,
}) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false });
  const pagina = await contexto.newPage();
  try {
    await pagina.goto("http://localhost:4173/avanzado/render/servidor");
    await expect(
      pagina.getByRole("heading", { name: "Contenido del modo servidor" }),
    ).toBeVisible();
    await expect(
      pagina.getByRole("button", { name: "Incrementar: 0" }),
    ).toBeDisabled();
    await pagina.goto("http://localhost:4173/avanzado/render/cliente");
    await expect(pagina.locator("[data-render-marker]")).toHaveCount(0);
  } finally {
    await contexto.close();
  }
});

test("la precarga se reutiliza y solo la recarga completa reinicia el layout", async ({
  page,
}) => {
  await page.goto("/avanzado/enlaces");
  await expect(page.locator("[data-documento]")).toHaveText(/[a-f0-9-]{36}/);
  const documento = await page.locator("[data-documento]").textContent();
  for (let i = 0; i < 3; i++)
    await page.getByRole("button", { name: /Contador del layout/ }).click();
  await page
    .getByRole("link", { name: "Navegación cliente", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Ficha: normal" }),
  ).toBeVisible();
  await expect(page.locator("[data-documento]")).toHaveText(documento);
  await expect(
    page.getByRole("button", { name: "Contador del layout: 3" }),
  ).toBeVisible();
  const peticiones = [];
  page.on("request", (peticion) => {
    if (peticion.url().includes("/avanzado/enlaces/ficha/precarga"))
      peticiones.push(peticion.url());
  });
  await page.getByRole("button", { name: "Precargar ficha ahora" }).click();
  await expect(page.getByRole("status")).toContainText("preloadData: loaded");
  const cantidad = peticiones.length;
  expect(cantidad).toBeGreaterThan(0);
  await page
    .getByRole("link", { name: "Enlace con precarga", exact: true })
    .click();
  await expect(
    page.getByRole("heading", { name: "Ficha: precarga" }),
  ).toBeVisible();
  expect(peticiones.length).toBe(cantidad);
  await page
    .getByRole("link", { name: "Recarga completa", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Contador del layout: 0" }),
  ).toBeVisible();
  await expect(page.locator("[data-documento]")).not.toHaveText(documento);
});

test("invalidate repite la carga universal y refreshAll actualiza servidor y layout", async ({
  page,
}) => {
  await page.goto("/avanzado/carga");
  const servidor = await page.locator("[data-servidor]").textContent();
  const layout = await page.locator("[data-layout]").textContent();
  const lectura = await page.locator("[data-lectura]").textContent();
  await page
    .getByRole("button", { name: "Guardar siguiente revisión" })
    .click();
  await expect(page.getByRole("status")).toContainText("Cookie guardada");
  await expect(page.locator("[data-revision]")).toHaveText("0");
  await page.getByRole("button", { name: "Invalidar taller:datos" }).click();
  await expect(page.locator("[data-revision]")).toHaveText("1");
  await expect(page.locator("[data-lectura]")).not.toHaveText(lectura);
  await expect(page.locator("[data-servidor]")).toHaveText(servidor);
  await page.getByRole("button", { name: "Actualizar todo" }).click();
  await expect(page.locator("[data-servidor]")).not.toHaveText(servidor);
  await expect(page.locator("[data-layout]")).not.toHaveText(layout);
});

test("las revisiones se aíslan por navegador y las peticiones por locals", async ({
  playwright,
}) => {
  const a = await playwright.request.newContext({
    baseURL: "http://localhost:4173",
  });
  const b = await playwright.request.newContext({
    baseURL: "http://localhost:4173",
  });
  try {
    const guardado = await a.post("/avanzado/api/revision", {
      headers: { Origin: "http://localhost:4173" },
    });
    expect(guardado.status()).toBe(200);
    const [uno, dos] = await Promise.all([
      a.get("/avanzado/api/revision"),
      b.get("/avanzado/api/revision"),
    ]);
    const datosA = await uno.json();
    const datosB = await dos.json();
    expect(datosA.revision).toBe(1);
    expect(datosB.revision).toBe(0);
    expect(datosA.lectura).not.toBe(datosB.lectura);
  } finally {
    await a.dispose();
    await b.dispose();
  }
});

test("el entorno privado no se devuelve en JSON ni en el HTML de la presentación", async ({
  page,
  request,
}) => {
  const datos = await (await request.get("/avanzado/api/entorno")).json();
  expect(datos.privadaDisponible).toBe(true);
  expect(datos).not.toHaveProperty("TALLER_FIRMA");
  expect(JSON.stringify(datos)).not.toContain("privado-e2e-no-exportar");
  await page.goto("/temas/sveltekit-avanzado");
  await page.getByRole("button", { name: /^Entorno/ }).click();
  await page
    .getByRole("button", { name: "Comprobar configuración en servidor" })
    .click();
  await expect(page.getByLabel("Respuesta de entorno")).toContainText(
    "privadaDisponible",
  );
  expect(await page.content()).not.toContain("privado-e2e-no-exportar");
});

test("todas las estaciones son utilizables a 390px sin desbordar", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/temas/sveltekit-avanzado");
  for (const nombre of [
    "Hooks",
    "Rutas avanzadas",
    "Renderizado",
    "Navegación",
    "Carga avanzada",
    "Entorno",
  ]) {
    await page.getByRole("button", { name: new RegExp("^" + nombre) }).click();
    await expect(page.locator("#estacion-titulo")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
      nombre,
    ).toBe(true);
  }
});
