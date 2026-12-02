import { test, expect } from "@playwright/test";

test("el laboratorio conserva las demos y el progreso al cambiar de ruta", async ({
  page,
}) => {
  const errores = [];
  page.on("pageerror", (error) => errores.push(error.message));
  await page.goto("/");
  await expect(page).toHaveURL(/\/temas\/svelte-basico$/);
  await expect(page.locator("#tema")).toHaveText("Fundamentos");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: /Reactividad básica/ })
    .click();
  await page.getByRole("button", { name: "Sumar 1", exact: true }).click();
  await expect(page.locator(".numero-grande").first()).toHaveText("1");
  await page.getByRole("button", { name: "Marcar como explorado" }).click();
  await page
    .getByRole("navigation")
    .getByRole("link", { name: /Reactividad avanzada/ })
    .click();
  await page.getByLabel("Buscar un producto").fill("fresas");
  await expect(page.locator(".lista").last()).toContainText("Fresas");
  await expect(
    page.getByRole("navigation").getByRole("link", { name: /Svelte avanzado/ }),
  ).toHaveCount(0);
  await page.goto("/temas/svelte-avanzado");
  await page.getByRole("button", { name: "Provocar un fallo" }).click();
  await expect(page.getByRole("alert")).toBeVisible();
  await page.getByRole("button", { name: "Recuperar componente" }).click();
  await expect(page.getByText("Todo está funcionando.")).toBeVisible();
  await page.goBack();
  await expect(page.locator("#tema")).toHaveText("Reactividad avanzada");
  await page
    .getByRole("navigation")
    .getByRole("link", { name: /Reactividad básica/ })
    .click();
  await expect(
    page.getByRole("button", { name: "✓ Explorado", exact: true }),
  ).toBeVisible();
  expect(errores).toEqual([]);
});

test("los editores de Reactividad básica aplican estado, cálculos y efectos", async ({
  page,
}) => {
  await page.clock.install();
  await page.goto("/temas/reactividad-basica");
  const secciones = page.locator(".leccion");
  await page
    .locator("#codigo-state")
    .fill("let contador = $state(10); let paso = $state(2); contador += paso;");
  await secciones
    .nth(0)
    .getByRole("button", { name: "Aplicar código" })
    .click();
  await page.getByRole("button", { name: "Sumar 2", exact: true }).click();
  await expect(page.locator(".numero-grande").first()).toHaveText("12");
  await page
    .locator("#codigo-derived")
    .fill(
      "let numeros = $state([2, 3]); let total = $derived(numeros.reduce((suma, numero) => suma * numero, 1));",
    );
  await secciones
    .nth(2)
    .getByRole("button", { name: "Aplicar código" })
    .click();
  await expect(page.locator(".suma")).toHaveText("2 × 3 = 6");
  await page
    .locator("#codigo-effect")
    .fill(
      "let intervalo = $state(200); $effect(() => { const id = setInterval(() => { tics += 2; }, intervalo); return () => clearInterval(id); });",
    );
  await secciones
    .nth(4)
    .getByRole("button", { name: "Aplicar código" })
    .click();
  await expect(secciones.nth(4).getByRole("status")).toContainText(
    "Código aplicado",
  );
  await page.clock.runFor(400);
  await expect(page.locator(".numero-grande").last()).toHaveText("4");
});

test("el simulador de SvelteKit básico muestra el árbol del proyecto y cada paso", async ({
  page,
}) => {
  const errores = [];
  page.on("pageerror", (error) => errores.push(error.message));
  await page.goto("/temas/sveltekit-basico");
  const app = page.locator(".app");
  const registro = page.locator(".registro ol");
  const direccion = page.getByLabel("Dirección de la página");
  await expect(registro).toContainText("GET /");
  const arbol = page.getByRole("list", { name: "Archivos del proyecto" });
  await expect(arbol).toContainText("routes/");
  await expect(arbol).toContainText("[id]/");

  await app.getByRole("link", { name: "Menú", exact: true }).click();
  await app.getByRole("link", { name: "Pan integral", exact: true }).click();
  await expect(
    app.getByRole("heading", { name: "Pan integral" }),
  ).toBeVisible();
  await expect(direccion).toHaveValue("/menu/2");
  await expect(registro).toContainText('params.id = "2"');

  await app.getByRole("link", { name: "Pedido", exact: true }).click();
  await app.getByRole("button", { name: "Pedir", exact: true }).click();
  await expect(app.getByRole("alert")).toContainText("Escribe tu nombre");
  await expect(registro).toContainText("fail(400");
  await app.getByLabel("Tu nombre", { exact: true }).fill("Equipo");
  await app.getByRole("button", { name: "Pedir", exact: true }).click();
  await expect(app).toContainText("¡Listo!");
  await expect(registro).toContainText('cookies.set("nombre", "Equipo")');
  await expect(page.locator(".cookies")).toContainText("nombre=Equipo");
  await page.getByRole("button", { name: "Recargar la página" }).click();
  await expect(app.locator(".saludo")).toContainText("Equipo");

  await page.getByRole("button", { name: "Borrar cookies" }).click();
  await app.getByRole("link", { name: "Cuenta", exact: true }).click();
  await expect(registro).toContainText('redirect(303, "/pedido")');
  await expect(direccion).toHaveValue("/pedido");

  await direccion.fill("/menu/99");
  await page.getByRole("button", { name: "Ir", exact: true }).click();
  await expect(
    app.getByRole("heading", { name: "404", exact: true }),
  ).toBeVisible();
  await expect(page.getByText("4/4 MISIONES")).toBeVisible();

  await registro
    .getByRole("button", { name: "menu/[id]/+page.js", exact: true })
    .click();
  const visor = page.locator(".visor pre");
  await expect(visor).toContainText("error(404,");
  await expect(visor).toContainText('from "#lib/productos.js"');
  expect(errores).toEqual([]);
});

test("las acciones mejoradas validan, guardan y borran una cookie real", async ({
  page,
  context,
}) => {
  await page.goto("/cafeteria/cuenta");
  await expect(page).toHaveURL(/\/cafeteria\/pedido$/);
  await page.getByRole("button", { name: "Pedir", exact: true }).click();
  await expect(page.getByRole("alert")).toContainText("Escribe un nombre");
  await page.getByLabel("Tu nombre", { exact: true }).fill("Equipo");
  await page.getByLabel("Producto", { exact: true }).selectOption("2");
  await page.getByRole("button", { name: "Pedir", exact: true }).click();
  await expect(page.getByRole("status")).toContainText("Pan integral");
  const cookie = (await context.cookies()).find(
    (c) => c.name === "tutorial_nombre",
  );
  expect(cookie).toMatchObject({
    value: "Equipo",
    path: "/cafeteria",
    httpOnly: true,
    sameSite: "Lax",
  });
  await page.reload();
  await expect(page.locator(".cafeteria-saludo")).toContainText("Equipo");
  await page.getByRole("link", { name: "Cuenta", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Tu cuenta" })).toBeVisible();
  await page.getByRole("button", { name: "Olvidar mi nombre" }).click();
  await expect(page).toHaveURL(/\/cafeteria$/);
  await expect(page.locator(".cafeteria-saludo")).toContainText("visitante");
  expect(
    (await context.cookies()).some((c) => c.name === "tutorial_nombre"),
  ).toBe(false);
});

test("las respuestas HTTP son reales y las sesiones están aisladas", async ({
  playwright,
}) => {
  const primera = await playwright.request.newContext({
    baseURL: "http://localhost:4173",
  });
  const segunda = await playwright.request.newContext({
    baseURL: "http://localhost:4173",
  });
  try {
    const redireccion = await primera.get("/cafeteria/cuenta", {
      maxRedirects: 0,
    });
    expect(redireccion.status()).toBe(303);
    expect(redireccion.headers().location).toBe("/cafeteria/pedido");
    const inexistente = await primera.get("/cafeteria/menu/99");
    expect(inexistente.status()).toBe(404);
    expect(await inexistente.text()).toContain("Ese producto no existe");
    const noCoincide = await primera.get("/cafeteria/desconocida");
    expect(noCoincide.status()).toBe(404);
    const invalido = await primera.post("/cafeteria/pedido", {
      headers: { Origin: "http://localhost:4173" },
      form: { nombre: "Equipo", producto: "99" },
    });
    expect(invalido.status()).toBe(400);
    expect(invalido.headers()["set-cookie"]).toBeUndefined();
    const correcto = await primera.post("/cafeteria/pedido", {
      headers: { Origin: "http://localhost:4173" },
      form: { nombre: "Equipo", producto: "1" },
    });
    expect(correcto.status()).toBe(200);
    expect(
      (await primera.get("/cafeteria/cuenta", { maxRedirects: 0 })).status(),
    ).toBe(200);
    expect(
      (await segunda.get("/cafeteria/cuenta", { maxRedirects: 0 })).status(),
    ).toBe(303);
    const csrf = await segunda.post("/cafeteria/pedido", {
      headers: { Origin: "https://example.com" },
      form: { nombre: "Equipo", producto: "1" },
    });
    expect(csrf.status()).toBe(403);
  } finally {
    await primera.dispose();
    await segunda.dispose();
  }
});

test("los cinco bloques visibles se muestran sin desbordamiento en móvil", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/temas/svelte-basico");
  const enlaces = page.getByRole("navigation").getByRole("link");
  for (let indice = 0; indice < 5; indice++) {
    await enlaces.nth(indice).click();
    await expect(page.locator("#tema")).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
});

test.describe("mejora progresiva: sin JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("rutas, pedidos, cookies y cierre funcionan con HTML y servidor", async ({
    page,
  }) => {
    await page.goto("/cafeteria");
    await page.getByRole("link", { name: "Menú", exact: true }).click();
    await page.getByRole("link", { name: "Pan integral", exact: true }).click();
    await expect(
      page.getByRole("heading", { name: "Pan integral" }),
    ).toBeVisible();
    await page.getByRole("link", { name: "Pedido", exact: true }).click();
    await page.getByRole("button", { name: "Pedir", exact: true }).click();
    await expect(page.getByRole("alert")).toBeVisible();
    await page.getByLabel("Tu nombre", { exact: true }).fill("Sin JavaScript");
    await page.getByRole("button", { name: "Pedir", exact: true }).click();
    await expect(page.getByRole("status")).toContainText("¡Listo!");
    await page.getByRole("link", { name: "Cuenta", exact: true }).click();
    await expect(
      page.getByText("Los pedidos salen a nombre de Sin JavaScript."),
    ).toBeVisible();
    await page.getByRole("button", { name: "Olvidar mi nombre" }).click();
    await expect(page.locator(".cafeteria-saludo")).toContainText("visitante");
  });
});
