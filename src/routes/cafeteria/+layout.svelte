<script>
  import { page } from "$app/state";
  import { beforeNavigate } from "$app/navigation";
  import { enhance } from "$app/forms";
  import "#lib/cafeteria/cafeteria.css";

  let { data, children } = $props();
  const enlaces = [
    { href: "/cafeteria", texto: "Inicio" },
    { href: "/cafeteria/menu", texto: "Menú" },
    { href: "/cafeteria/pedido", texto: "Pedido" },
    { href: "/cafeteria/cuenta", texto: "Cuenta" },
  ];

  function informar(datos) {
    if (window.parent !== window) {
      window.parent.postMessage(
        { tipo: "cafeteria-real", ...datos },
        window.location.origin,
      );
    }
  }

  beforeNavigate(({ to }) => {
    if (to) informar({ fase: "navegacion", destino: to.url.pathname });
  });

  function informarEstado() {
    informar({
      fase: "pagina",
      ruta: page.url.pathname,
      status: page.status,
      nombre: data.nombre,
      pedido: Boolean(page.form?.exito),
    });
  }

  $effect(informarEstado);

  function recibirSolicitud(evento) {
    if (
      evento.origin === window.location.origin &&
      evento.source === window.parent &&
      evento.data?.tipo === "cafeteria:solicitar-estado"
    )
      informarEstado();
  }
</script>

<svelte:window onmessage={recibirSolicitud} />

<div class="cafeteria-app">
  <div class="cafeteria-barra">
    <strong>Cafetería Svelte</strong>
    <div class="cafeteria-enlaces" aria-label="Páginas de la cafetería">
      {#each enlaces as enlace (enlace.href)}
        <a
          href={enlace.href}
          aria-current={page.url.pathname === enlace.href ? "page" : undefined}
        >
          {enlace.texto}
        </a>
      {/each}
    </div>
    <span class="cafeteria-saludo">
      Hola, <b>{data.nombre ?? "visitante"}</b>
    </span>
  </div>
  <section class="cafeteria-pagina" aria-label="Página de la cafetería">
    {@render children()}
  </section>
  <div class="cafeteria-pie">
    <span>Rutas y acciones reales · SvelteKit</span>
    <form method="POST" action="/cafeteria?/borrar" use:enhance>
      <button disabled={!data.nombre}>Borrar cookie de nombre</button>
    </form>
    <a href="/temas/sveltekit-basico" target="_top">Volver al taller</a>
  </div>
</div>
