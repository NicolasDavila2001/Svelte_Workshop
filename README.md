# Tutorial Svelte

Laboratorio práctico con Svelte 5, SvelteKit 3 y JavaScript. Incluye las demos de reactividad básica y avanzada (RxJS), recuperación de errores, el simulador paso a paso de SvelteKit básico, la cafetería del equipo y seis estaciones de SvelteKit avanzado. Las rutas, formularios, cookies, redirecciones y errores se ejecutan con SvelteKit real.

## Ejecutar

Requiere Node.js 24 LTS recomendado (mínimo 22.17).

```sh
npm ci --cache .tools/npm-cache
npm run dev
```

En esta copia, `./iniciar-local.cmd` usa Node portable de `.tools/node` y abre el servidor en http://127.0.0.1:5173. También existe `iniciar-local.ps1` si la política de PowerShell permite scripts. Ninguno cambia la configuración de Windows. Las herramientas, la caché y los navegadores de pruebas permanecen dentro de la carpeta del proyecto. No hay instalaciones globales.

- `/` redirige al primer tema.
- `/temas/svelte-basico` (Fundamentos), `/temas/reactividad-basica`, `/temas/reactividad-avanzada`, `/temas/svelte-avanzado` (oculto del menú), `/temas/sveltekit-basico` y `/temas/sveltekit-avanzado` son rutas del laboratorio.
- `/cafeteria` abre la aplicación real de la demo en una página independiente.
- El bloque SvelteKit básico muestra un simulador paso a paso: un navegador de práctica, el registro «Lo que hizo SvelteKit» y el árbol de carpetas del proyecto. Su aviso enlaza a `/cafeteria` para ver los mismos conceptos con SvelteKit real.

## Organización

- `src/app.html`: plantilla HTML de SvelteKit.
- `src/routes/+layout.svelte`: estilos globales y contenido de la aplicación.
- `src/routes/(laboratorio)/+layout.svelte`: navegación, presentación y progreso compartidos entre temas.
- `src/routes/(laboratorio)/temas/[tema]/`: carga del tema por identificador y renderizado de su demo.
- `src/lib/data/temas.js`: textos, iconos y retos del temario.
- `src/lib/demos/registro.js`: relaciona los identificadores con los componentes de las demos.
- `src/lib/demos/`: presentación de Fundamentos, playground oficial incrustado y demos interactivas de reactividad.
- `src/lib/demos/sveltekit-basico/`: simulador de SvelteKit básico. `servidor.js` imita cada paso de SvelteKit y lo anota; `proyecto.js` guarda el árbol de carpetas y el código de ejemplo; los componentes muestran la app simulada, las misiones, el registro y el explorador de archivos.
- `src/lib/components/ExploradorCodigo.svelte`: visor del código real del taller avanzado.
- `src/lib/avanzado/`: lecciones públicas, controles y componentes del taller avanzado.
- `src/routes/avanzado/`: rutas y endpoints reales de los experimentos avanzados.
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

El bloque SvelteKit básico no ejecuta esta cafetería: su simulador (`servidor.js`) recorre los mismos pasos que SvelteKit (petición, action, `load`, cookies, redirección, error y render) y los anota en el registro. El código que muestra está en `proyecto.js` y usa la sintaxis de SvelteKit 3. En la cafetería real de `/cafeteria`, las peticiones y redirecciones se observan en la pestaña Red del navegador.

El visor de SvelteKit avanzado recibe el contenido real de sus archivos mediante imports `?raw` en el `load` del servidor. La lista de archivos es explícita y solo incluye código didáctico, no archivos de entorno.

SvelteKit 3 configura el framework y el adaptador en `vite.config.js`. Usa el alias nativo `#lib` declarado en `package.json`; algunas lecciones de versiones anteriores muestran `$lib` y `svelte.config.js`. La aplicación mantiene los conceptos de rutas, layouts, load y acciones del tutorial.

## Taller de SvelteKit avanzado

La ruta /temas/sveltekit-avanzado reúne seis estaciones con explicación pública, tres conceptos clave, experimento real, observaciones, pregunta para discutir, reto y código fuente. No contiene notas privadas para un expositor.

| Estación | Qué se ejecuta |
| --- | --- |
| Hooks | handle, RequestEvent/locals, handleFetch y handleError; IDs por petición, subpetición y fallo controlado. |
| Rutas avanzadas | Parámetro opcional, rest, matchers registrados con defineParams, grupo (aula) y salida de layouts con +page@.svelte. |
| Renderizado | Páginas SSR+CSR, ssr=false, csr=false y prerender=true; inspección del HTML recibido y trailingSlash. |
| Navegación | Precarga por enlace y preloadData, conservación de layout y recarga completa. |
| Carga avanzada | Load de servidor + universal, parent(), dependencia personalizada, invalidate y refreshAll. |
| Entorno | Variables públicas/privadas declaradas con defineEnvVars y consulta a un endpoint que no expone el valor privado. |

Las demos incrustadas se pueden abrir como páginas independientes. La precarga usa una demora didáctica de 350 ms en las fichas, no una medición inventada. La página prerenderizada fija su fecha al compilar en producción; en desarrollo se regenera al solicitarla.

El progreso de los retos es una marca manual guardada en sessionStorage por pestaña. Los contadores se mantienen en cada navegador y la revisión de carga usa una cookie HttpOnly limitada a /avanzado. No hay arrays ni contadores mutables compartidos en el servidor. Dos estudiantes con perfiles de navegador separados no alteran las revisiones del otro; pestañas del mismo perfil comparten cookies, como en cualquier web.

No se necesitan credenciales. src/env.js ofrece valores didácticos por defecto y .env.example documenta opciones para el futuro hosting. Los valores reales de variables privadas y los archivos .env nunca se incluyen en el catálogo de código. El fallo controlado devuelve un mensaje público y un ID; los errores ajenos a la demo conservan el tratamiento normal de SvelteKit.

Para alojar las demos completas se necesita un entorno compatible con el servidor de SvelteKit (actualmente adapter-node); un hosting exclusivamente estático no ejecutaría hooks ni endpoints. La publicación se hará por separado. La compilación valida y genera también el ejemplo prerenderizado.

## Validar

```sh
npm run check
npm test
npm run build
npm run test:install-browsers
npm run test:e2e
```

<<<<<<< HEAD
Las pruebas unitarias verifican la validación y la carga de productos. Playwright prueba la compilación de producción: demos del equipo, historial, progreso, iframe, rutas, cookies, respuestas 303/400/404, aislamiento entre sesiones y formularios con y sin JavaScript. También comprueba los cinco bloques visibles en móvil. El navegador de pruebas se instala en `.tools/browsers`.
=======
Las pruebas unitarias verifican la validación y la carga de productos de la cafetería, y el simulador de SvelteKit básico. Playwright prueba la compilación de producción: demos del equipo, historial, progreso, el simulador paso a paso, rutas, cookies, respuestas 303/400/404, aislamiento entre sesiones y formularios con y sin JavaScript. También comprueba los seis bloques en móvil. El navegador de pruebas se instala en `.tools/browsers`.
>>>>>>> 9d5da45cc0364f60004550283f9cabb4a6e312ee

El taller avanzado añade pruebas de hooks y errores, parámetros opcionales/rest y matchers, grupos y salida de layouts, HTML SSR/CSR, prerender y barra final, reutilización de precargas, invalidación selectiva, aislamiento de revisiones y progreso, y separación de entorno público/privado. Las seis estaciones se comprueban también a 390 px.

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
