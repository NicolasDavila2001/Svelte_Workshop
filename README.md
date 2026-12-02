# Tutorial Svelte

Laboratorio con Svelte 5, JavaScript y Vite para una presentación en equipo. Incluye reactividad básica y avanzada (con RxJS), recuperación de errores y un simulador interactivo de SvelteKit básico. SvelteKit avanzado sigue pendiente.

El proyecto sigue siendo Svelte + Vite: no ejecuta un servidor SvelteKit. Las rutas, cookies y respuestas HTTP del laboratorio son simuladas en memoria. Una cookie de nombre demuestra lectura y redirección, no autenticación real. La recarga del navegador simulado conserva su sesión; recargar la página real la reinicia. El simulador recarga el layout en cada navegación para mostrar el flujo; SvelteKit real reutiliza layouts y recarga datos según sus dependencias.

## Requisitos

- Node.js 24 LTS recomendado (mínimo 22.12).
- npm y Git.

## Ejecutar

```sh
npm ci
npm run dev
```

Abrir la dirección que muestra Vite en la terminal.

En esta copia local también se puede ejecutar `./iniciar-local.ps1` desde PowerShell, con Node portable ubicado en `.tools/node/`. Esa carpeta es privada de la copia local y no se sube a GitHub. Quien clone el repositorio puede usar los comandos npm anteriores con su instalación de Node.

## Estructura

- `src/App.svelte`: coordina la selección del bloque y el progreso de la sesión.
- `src/lib/data/temas.js`: nombres, descripciones y conceptos del temario.
- `src/lib/demos/registro.js`: asocia el identificador estable del tema con su componente.
- `src/lib/layout/`: navegación lateral y presentación inicial.
- `src/lib/components/`: encabezado del bloque, mini reto y espacio pendiente.
- `src/lib/demos/`: demos independientes; cada una administra su propio estado.
- `src/lib/demos/sveltekit-basico/`: simulador, datos de ejemplo y componentes de misiones, aplicación, registro y explorador de código.
- `tests/`: pruebas del simulador con el ejecutor integrado de Node, sin dependencias adicionales.
- `src/app.css`: estilos compartidos del laboratorio, en formato legible. Evitar selectores globales nuevos para elementos internos de demos; preferir un bloque `<style>` en cada componente nuevo.
- `public/`: archivos estáticos.

## Agregar tu parte

1. Crear una rama: `git switch -c parte/nombre-tema`.
2. Crear un componente en `src/lib/demos/`, por ejemplo `MiParte.svelte`, con su estado y sus estilos locales.
3. Registrar el componente en `src/lib/demos/registro.js` con el `id` del tema. Para un tema nuevo, agregar sus textos, icono y reto en `src/lib/data/temas.js`. No cambiar identificadores existentes al reordenar el temario. Mantener la lógica y los estilos del ejemplo dentro de su componente.
4. Ejecutar `npm test` y `npm run build` antes de subir los cambios.
5. Subir la rama y abrir un pull request hacia `main`.

La selección del bloque y el progreso viven en `App.svelte`; se pasan datos y callbacks por props. Al cambiar de bloque, la demo anterior se desmonta y su estado se reinicia al volver. El progreso se conserva mientras la página esté abierta. No se requieren stores globales para estas interacciones.

## Comandos

```sh
npm run dev      # Desarrollo
npm test         # Rutas, formularios, redirecciones y sesión del simulador
npm run build    # Compilar en dist/
npm run preview  # Revisar la compilación localmente
```

## Referencias

- [Tutorial oficial de Svelte](https://svelte.dev/tutorial/svelte/welcome-to-svelte)
- [Documentación de Vite](https://vite.dev/guide/)
- [Carga y reutilización de datos en SvelteKit](https://svelte.dev/docs/kit/load#Rerunning-load-functions)
