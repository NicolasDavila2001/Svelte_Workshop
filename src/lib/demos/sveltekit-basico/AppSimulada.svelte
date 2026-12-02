<script>
  import { productos } from "./proyecto.js";

  let { vista, capas, navegar, enviar } = $props();

  const enlaces = [
    { href: "/", texto: "Inicio" },
    { href: "/menu", texto: "Menú" },
    { href: "/pedido", texto: "Pedido" },
    { href: "/cuenta", texto: "Cuenta" },
  ];

  const archivoPagina = $derived(vista.pagina.replace("src/routes/", ""));

  function esActual(href) {
    if (vista.error) return false;
    return href === "/" ? vista.ruta === "/" : vista.ruta.startsWith(href);
  }

  // La página llega dibujada desde el servidor. Hasta que el enrutador esté
  // activo, la app no recibe clics: así un clic temprano en un enlace simulado
  // no saca al navegador real del tutorial.
  let listo = $state(false);

  // Como el enrutador de SvelteKit: atrapa los enlaces internos y los
  // formularios para resolverlos sin recargar la página real.
  function enrutador(nodo) {
    function alHacerClic(evento) {
      const enlace = evento.target.closest("a[href^='/']");
      if (!enlace) return;
      evento.preventDefault();
      navegar(enlace.getAttribute("href"));
    }

    function alEnviar(evento) {
      evento.preventDefault();
      const formulario = evento.target;
      const accion =
        formulario.getAttribute("action")?.match(/^\?\/(.+)$/)?.[1] ??
        "default";
      const salioBien = enviar({
        accion,
        formulario: new FormData(formulario),
      });
      // use:enhance limpia el formulario cuando la action sale bien
      if (salioBien) formulario.reset();
    }

    nodo.addEventListener("click", alHacerClic);
    nodo.addEventListener("submit", alEnviar);
    listo = true;
    return () => {
      nodo.removeEventListener("click", alHacerClic);
      nodo.removeEventListener("submit", alEnviar);
    };
  }
</script>

<div class="app" class:capas inert={!listo} {@attach enrutador}>
  <div class="capa layout" data-archivo="+layout.svelte">
    <div class="barra-app">
      <span class="marca">Cafetería Svelte</span>
      <div class="enlaces">
        {#each enlaces as enlace (enlace.href)}
          <a
            href={enlace.href}
            class:actual={esActual(enlace.href)}
            aria-current={esActual(enlace.href) ? "page" : undefined}
          >
            {enlace.texto}
          </a>
        {/each}
      </div>
      <span class="saludo">
        Hola, <b>{vista.data.nombre ?? "visitante"}</b>
      </span>
    </div>

    <div class="capa pagina" data-archivo={archivoPagina}>
      {#if vista.error}
        <h1>{vista.error.status}</h1>
        <p>{vista.error.mensaje}</p>
        <a href="/">Volver al inicio</a>
      {:else if vista.id === "/"}
        <h1>Bienvenido a la Cafetería Svelte</h1>
        <p>Mira el menú o haz tu pedido.</p>
        <a href="/menu">Ver el menú →</a>
      {:else if vista.id === "/menu"}
        <h1>Menú</h1>
        <ul>
          {#each vista.data.productos as producto (producto.id)}
            <li><a href="/menu/{producto.id}">{producto.nombre}</a></li>
          {/each}
        </ul>
      {:else if vista.id === "/menu/[id]"}
        <h1>{vista.data.producto.nombre}</h1>
        <p>{vista.data.producto.descripcion}</p>
        <p>
          Precio: {vista.data.producto.precio.toLocaleString("es-CO")} pesos
        </p>
        <a href="/menu">← Volver al menú</a>
      {:else if vista.id === "/pedido"}
        <h1>Haz tu pedido</h1>
        <form method="POST">
          <input
            name="nombre"
            placeholder="Tu nombre"
            aria-label="Tu nombre"
            autocomplete="off"
          />
          <select name="producto" aria-label="Producto">
            {#each productos as producto (producto.id)}
              <option>{producto.nombre}</option>
            {/each}
          </select>
          <button>Pedir</button>
        </form>
        {#if vista.form?.error}
          <p class="mensaje error" role="alert">{vista.form.error}</p>
        {:else if vista.form?.exito}
          <p class="mensaje exito">
            ¡Listo! Tu {vista.form.producto} va en camino.
          </p>
        {/if}
      {:else if vista.id === "/cuenta"}
        <h1>Tu cuenta</h1>
        <p>Los pedidos salen a nombre de {vista.data.nombre}.</p>
        <form method="POST" action="?/salir">
          <button>Olvidar mi nombre</button>
        </form>
      {/if}
    </div>

    <div class="pie-app">Cafetería Svelte · simulación de SvelteKit</div>
  </div>
</div>

<style>
  .app {
    background: var(--campo);
    font-size: 14px;
    color: var(--texto);
  }

  .capa {
    position: relative;
  }

  .capas .capa {
    border: 1px dashed var(--acento-borde);
    border-radius: 8px;
    margin: 14px 12px 12px;
  }

  .capas .capa::before {
    content: attr(data-archivo);
    position: absolute;
    top: -9px;
    left: 10px;
    z-index: 1;
    padding: 0 6px;
    border-radius: 4px;
    background: var(--campo);
    font: 600 10.5px/16px monospace;
    color: var(--acento-texto);
  }

  .capas .pagina {
    border-color: var(--verde-borde);
  }

  .capas .pagina::before {
    color: var(--verde);
  }

  .barra-app {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px 12px;
    padding: 12px 14px 10px;
    border-bottom: 1px solid var(--borde);
    background: var(--superficie-suave);
  }

  .capas .barra-app {
    border-radius: 8px 8px 0 0;
  }

  .marca {
    font-weight: 700;
    letter-spacing: -0.2px;
  }

  .enlaces {
    display: flex;
    flex-wrap: wrap;
    gap: 2px;
  }

  .enlaces a {
    padding: 4px 8px;
    border-radius: 5px;
    color: var(--texto-medio);
    font-size: 13px;
  }

  .enlaces a:hover,
  .enlaces a.actual {
    background: var(--acento-tenue);
    color: var(--acento-texto);
  }

  .saludo {
    margin-left: auto;
    font-size: 12.5px;
    color: var(--texto-suave);
  }

  .saludo b {
    color: var(--texto);
  }

  .pagina {
    min-height: 176px;
    padding: 16px 18px;
  }

  .capas .pagina {
    padding-top: 20px;
  }

  .pagina h1 {
    font-size: 20px;
    line-height: 1.3;
    letter-spacing: -0.3px;
    margin: 0 0 8px;
  }

  .pagina p {
    margin: 6px 0;
    line-height: 1.6;
    color: var(--texto-medio);
  }

  .pagina a {
    color: var(--acento-texto);
    text-decoration: underline;
    text-underline-offset: 3px;
  }

  .pagina ul {
    display: grid;
    gap: 6px;
    margin: 10px 0 0;
    padding-left: 20px;
  }

  form {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 12px 0 4px;
  }

  input,
  select {
    font: inherit;
    font-size: 14px;
    padding: 8px 10px;
    border: 1px solid var(--borde);
    border-radius: 6px;
    background: var(--superficie);
    color: var(--texto);
  }

  input {
    flex: 1 1 140px;
    min-width: 0;
  }

  form button {
    padding: 8px 14px;
    border: 1px solid var(--acento-texto);
    border-radius: 6px;
    background: var(--acento);
    color: var(--sobre-acento);
    font-weight: 600;
  }

  .mensaje {
    font-weight: 550;
  }

  .error {
    color: var(--acento-texto);
  }

  .exito {
    color: var(--verde);
  }

  .pie-app {
    padding: 8px 14px;
    border-top: 1px solid var(--borde);
    font-size: 12px;
    color: var(--texto-suave);
  }
</style>
