# Tutorial Svelte

Laboratorio práctico con Svelte 5, SvelteKit 3 y JavaScript. Conserva las demos de reactividad básica y avanzada (RxJS), recuperación de errores y la cafetería del equipo. Las rutas, los formularios, las cookies, las redirecciones y los errores ahora se ejecutan con SvelteKit real. El contenido pendiente de SvelteKit avanzado queda disponible para completar.

## Ejecutar

Requiere Node.js 24 LTS recomendado (mínimo 22.17).

```sh
npm ci --cache .tools/npm-cache
npm run dev
```

En esta copia, `./iniciar-local.cmd` usa Node portable de `.tools/node` y abre el servidor en http://127.0.0.1:5173. También existe `iniciar-local.ps1` si la política de PowerShell permite scripts. Ninguno cambia la configuración de Windows. Las herramientas, la caché y los navegadores de pruebas permanecen dentro de la carpeta del proyecto. No hay instalaciones globales.

- `/` redirige al primer tema.
- `/temas/svelte-basico`, `/temas/reactividad-avanzada`, `/temas/svelte-avanzado`, `/temas/sveltekit-basico` y `/temas/sveltekit-avanzado` son rutas del laboratorio.
- `/cafeteria` abre la aplicación real de la demo en una página independiente.
- El bloque SvelteKit básico incrusta esa misma aplicación en un iframe. La navegación dentro del iframe ejecuta las mismas rutas y acciones que la página independiente.

## Organización

- `src/app.html`: plantilla HTML de SvelteKit.
- `src/routes/+layout.svelte`: estilos globales y contenido de la aplicación.
- `src/routes/(laboratorio)/+layout.svelte`: navegación, presentación y progreso compartidos entre temas.
- `src/routes/(laboratorio)/temas/[tema]/`: carga del tema por identificador y renderizado de su demo.
- `src/lib/data/temas.js`: textos, iconos y retos del temario.
- `src/lib/demos/registro.js`: relaciona los identificadores con los componentes de las demos.
- `src/lib/demos/`: ejemplos del equipo con su propio estado.
- `src/lib/demos/sveltekit-basico/`: misiones y explorador del código real recibido del servidor.
- `src/lib/cafeteria/`: catálogo, validación, opciones de cookies y estilos de la cafetería.
- `static/`: archivos estáticos.

El layout del laboratorio comparte el progreso mediante contexto por instancia, sin variables mutables globales en el servidor. Navegar entre temas conserva el progreso; recargar la página lo reinicia. Al cambiar de tema se reinicia el estado de su demo.

## Dónde se aplica SvelteKit

| Concepto | Implementación real |
| --- | --- |
| Layout compartido | `src/routes/cafeteria/+layout.svelte` |
| Cookie leída en el servidor | `src/routes/cafeteria/+layout.server.js` |
| Carga universal de datos | `src/routes/cafeteria/menu/+page.js` |
| Parámetro de ruta y error 404 | `src/routes/cafeteria/menu/[id]/+page.js` |
| Acción POST, validación y `fail(400)` | `src/routes/cafeteria/pedido/+page.server.js` |
| Mejora progresiva con `use:enhance` | `src/routes/cafeteria/pedido/+page.svelte` |
| Redirección 303 sin nombre | `src/routes/cafeteria/cuenta/+page.server.js` |
| Página de error | `src/routes/cafeteria/+error.svelte` |

Las cookies son HTTP reales, HttpOnly, con SameSite=Lax y limitadas a `/cafeteria`. La cookie guarda únicamente un nombre para el ejercicio: no representa autenticación. Se conserva al recargar y se elimina con las acciones de borrar o salir. No se almacenan pedidos en una base de datos.

El visor del taller recibe el contenido real de los archivos de la cafetería mediante imports `?raw` en el `load` del servidor. La lista de archivos es explícita y solo incluye código didáctico, no archivos de entorno. El registro de la demo muestra el estado de las páginas recibidas; las peticiones y redirecciones intermedias se observan en la pestaña Red del navegador.

SvelteKit 3 configura el framework y el adaptador en `vite.config.js`. Usa el alias nativo `#lib` declarado en `package.json`; algunas lecciones de versiones anteriores muestran `$lib` y `svelte.config.js`. La aplicación mantiene los conceptos de rutas, layouts, load y acciones del tutorial.

## Validar

```sh
npm run check
npm test
npm run build
npm run test:install-browsers
npm run test:e2e
```

Las pruebas unitarias verifican la validación y la carga de productos. Playwright prueba la compilación de producción: demos del equipo, historial, progreso, iframe, rutas, cookies, respuestas 303/400/404, aislamiento entre sesiones y formularios con y sin JavaScript. También comprueba los cinco bloques en móvil. El navegador de pruebas se instala en `.tools/browsers`.

```sh
npm run preview   # Revisar la compilación
npm start         # Ejecutar el servidor Node generado en build/
```

Para ejecutar `npm start` detrás de un proxy hay que configurar el origen público según la documentación de adapter-node. `npm run preview` basta para revisar el proyecto localmente.

## Agregar tu parte

1. Crear una rama con `git switch -c parte/nombre-tema`.
2. Crear la demo en `src/lib/demos/` con estado y estilos propios.
3. Registrar su componente en `src/lib/demos/registro.js` usando el identificador del tema. Un tema nuevo también se agrega a `src/lib/data/temas.js` con icono y reto.
4. Si el ejemplo usa servidor, crear rutas reales en `src/routes`; mantener las acciones y el acceso a cookies en archivos `+page.server.js` o `+layout.server.js`.
5. Ejecutar las comprobaciones y abrir un pull request hacia `main`.

## Referencias

- [Tutorial oficial](https://svelte.dev/tutorial)
- [Rutas de SvelteKit](https://svelte.dev/docs/kit/routing)
- [Formularios y acciones](https://svelte.dev/docs/kit/form-actions)
- [Carga de datos](https://svelte.dev/docs/kit/load)
- [Configuración en SvelteKit 3](https://svelte.dev/docs/kit/migrating-to-sveltekit-3)
