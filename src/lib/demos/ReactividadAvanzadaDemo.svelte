<script>
  import { SvelteSet } from "svelte/reactivity";
  import { Subject, debounceTime, distinctUntilChanged, map } from "rxjs";

  const pesos = (valor) => `$${valor.toLocaleString("es-CO")}`;

  const productosDisponibles = [
    "Pan",
    "Frutas",
    "Almuerzo",
    "Jugo",
    "Empanada",
  ];

  let pedido = $state({
    mesa: 4,
    items: [{ nombre: "Pan", cantidad: 1 }],
  });

  $inspect(pedido);

  function agregarItem() {
    const nombre =
      productosDisponibles[pedido.items.length % productosDisponibles.length];
    pedido.items.push({ nombre, cantidad: 1 });
  }

  class Producto {
    cantidad = $state(0);
    subtotal = $derived(this.cantidad * this.precio);

    constructor(nombre, precio) {
      this.nombre = nombre;
      this.precio = precio;
    }

    agregar() {
      this.cantidad++;
    }

    quitar() {
      if (this.cantidad > 0) this.cantidad--;
    }
  }

  const carrito = [
    new Producto("Pan integral", 3000),
    new Producto("Fresas", 5000),
  ];
  const totalCarrito = $derived(
    carrito.reduce((suma, producto) => suma + producto.subtotal, 0),
  );

  $inspect(totalCarrito);

  const menu = [
    "Pan integral",
    "Pan blanco",
    "Frutas mixtas",
    "Fresas",
    "Almuerzo ejecutivo",
  ];
  const favoritos = new SvelteSet();

  $inspect(favoritos.size);

  function alternarFavorito(producto) {
    if (favoritos.has(producto)) favoritos.delete(producto);
    else favoritos.add(producto);
  }

  const busqueda = new Subject();
  let teclasPresionadas = $state(0);
  let busquedasRealizadas = $state(0);

  $inspect(teclasPresionadas, busquedasRealizadas);

  const resultados = busqueda.pipe(
    debounceTime(500),
    distinctUntilChanged(),
    map((texto) => {
      busquedasRealizadas++;
      return menu.filter((producto) =>
        producto.toLowerCase().includes(texto.toLowerCase()),
      );
    }),
  );

  function alEscribir(evento) {
    teclasPresionadas++;
    busqueda.next(evento.target.value);
  }

  const codigoEstadoProfundo = `let pedido = $state({
  mesa: 4,
  items: [{ nombre: "Pan", cantidad: 1 }],
});

$inspect(pedido);

pedido.items.push({ nombre, cantidad: 1 });

<button onclick={() => item.cantidad++}>+1</button>`;

  const codigoClasesReactivas = `class Producto {
  cantidad = $state(0);
  subtotal = $derived(this.cantidad * this.precio);

  agregar() {
    this.cantidad++;
  }
}

const totalCarrito = $derived(
  carrito.reduce((suma, producto) => suma + producto.subtotal, 0),
);`;

  const codigoEstructurasReactivas = `import { SvelteSet } from "svelte/reactivity";

const favoritos = new SvelteSet();

favoritos.add(producto);
favoritos.delete(producto);

<p>Favoritos {favoritos.size}</p>`;

  const codigoStoresRxjs = `const busqueda = new Subject();

const resultados = busqueda.pipe(
  debounceTime(500),
  distinctUntilChanged(),
  map((texto) => menu.filter((p) => p.includes(texto))),
);

busqueda.next(evento.target.value);

{#each $resultados ?? [] as producto}
  <li>{producto}</li>
{/each}`;
</script>

<div class="lab-grid">
  <div class="panel con-codigo">
    <div class="panel-heading">
      <span class="square orange"></span> 1. Estado profundo
      <small>$state · $inspect</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Cambia una propiedad interna del pedido y la interfaz responde. Abre la
        consola: <code>$inspect</code> registra cada cambio.
      </p>
      <span class="eyebrow">MESA {pedido.mesa}</span>
      <ul class="lista">
        {#each pedido.items as item, posicion (posicion)}
          <li>
            <span>{item.nombre} × {item.cantidad}</span>
            <button class="mini" onclick={() => item.cantidad++}>+1</button>
          </li>
        {/each}
      </ul>
      <button class="primary" onclick={agregarItem}>Agregar producto</button>
    </div>
    <pre class="codigo"><code>{codigoEstadoProfundo}</code></pre>
  </div>

  <div class="panel con-codigo">
    <div class="panel-heading">
      <span class="square green"></span> 2. Clases reactivas
      <small>class + $state + $derived</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Cada producto es una clase con campos reactivos. El total se recalcula
        solo.
      </p>
      <ul class="lista">
        {#each carrito as producto (producto.nombre)}
          <li>
            <span class="nombre">{producto.nombre}</span>
            <span class="controles">
              <button
                class="mini"
                onclick={() => producto.quitar()}
                disabled={producto.cantidad === 0}
              >
                -
              </button>
              <b>{producto.cantidad}</b>
              <button class="mini" onclick={() => producto.agregar()}>+</button>
            </span>
            <span class="precio">{pesos(producto.subtotal)}</span>
          </li>
        {/each}
      </ul>
      <p class="total">Total <strong>{pesos(totalCarrito)}</strong></p>
    </div>
    <pre class="codigo"><code>{codigoClasesReactivas}</code></pre>
  </div>

  <div class="panel con-codigo">
    <div class="panel-heading">
      <span class="square orange"></span> 3. Estructuras reactivas
      <small>svelte/reactivity</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        <code>SvelteSet</code> es un <code>Set</code> que avisa a la interfaz cuando
        cambia.
      </p>
      <div class="favoritos">
        {#each menu as producto (producto)}
          <button
            class="mini"
            class:marcado={favoritos.has(producto)}
            aria-pressed={favoritos.has(producto)}
            onclick={() => alternarFavorito(producto)}
          >
            {favoritos.has(producto) ? "★" : "☆"}
            {producto}
          </button>
        {/each}
      </div>
      <p class="total">Favoritos <strong>{favoritos.size}</strong></p>
    </div>
    <pre class="codigo"><code>{codigoEstructurasReactivas}</code></pre>
  </div>

  <div class="panel con-codigo">
    <div class="panel-heading">
      <span class="square green"></span> 4. Stores con RxJS
      <small class="live">EN VIVO</small>
    </div>
    <div class="contenido">
      <p class="explicacion">
        Un Observable cumple el contrato de un store: Svelte se suscribe con
        <code>$resultados</code>. <code>debounceTime</code> espera a que dejes de
        escribir.
      </p>
      <label for="buscar-producto">Buscar un producto</label>
      <input
        id="buscar-producto"
        type="text"
        placeholder="Busca un producto..."
        oninput={alEscribir}
      />
      <p class="total">
        Teclas <strong>{teclasPresionadas}</strong> · Búsquedas
        <strong>{busquedasRealizadas}</strong>
      </p>
      <ul class="lista">
        {#each $resultados ?? [] as producto (producto)}
          <li>{producto}</li>
        {:else}
          {#if $resultados}
            <li>Sin resultados</li>
          {/if}
        {/each}
      </ul>
    </div>
    <pre class="codigo"><code>{codigoStoresRxjs}</code></pre>
  </div>
</div>

<style>
  .contenido {
    padding: 23px;
  }

  .explicacion {
    font-size: 13px;
    line-height: 1.7;
    color: var(--texto-suave);
    margin: 0 0 18px;
  }

  code {
    color: var(--acento-texto);
    font-size: 12px;
  }

  .lista {
    list-style: none;
    padding: 0;
    margin: 12px 0 18px;
    display: grid;
    gap: 8px;
  }

  .lista li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 9px 12px;
    background: var(--campo);
    border: 1px solid var(--borde);
    border-radius: 6px;
    font-size: 14px;
  }

  .nombre {
    flex: 1;
  }

  .controles {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .precio {
    min-width: 70px;
    text-align: right;
    color: var(--verde);
  }

  .mini {
    background: var(--superficie-suave);
    border: 1px solid var(--borde);
    border-radius: 5px;
    padding: 4px 10px;
    font-size: 13px;
  }

  .marcado {
    border-color: var(--acento-texto);
    color: var(--acento-texto);
  }

  .favoritos {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
  }

  .total {
    font-size: 14px;
    color: var(--texto-medio);
    margin: 18px 0 0;
  }

  .total strong {
    color: var(--acento-texto);
    margin-left: 4px;
  }

  input[type="text"] {
    margin-bottom: 0;
  }

  .con-codigo {
    display: flex;
    flex-direction: column;
  }

  .codigo {
    flex: 1;
    margin: 0;
    padding: 16px 23px;
    border-top: 1px solid var(--borde);
    background: var(--superficie-suave);
    font-size: 12.5px;
    line-height: 1.65;
    white-space: pre;
    overflow-x: auto;
  }
</style>
