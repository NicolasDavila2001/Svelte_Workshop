# Tutorial Svelte

Base mínima con Svelte 5, JavaScript y Vite para una presentación en equipo. El contenido del tutorial queda pendiente para que cada integrante agregue su parte.

## Requisitos

- Node.js 24 LTS recomendado (mínimo 22.12).
- npm y Git.

## Ejecutar

```sh
npm ci
npm run dev
```

Abrir la dirección que muestra Vite en la terminal.

## Estructura

- `src/App.svelte`: punto de integración de las partes del equipo.
- `src/lib/`: componentes de cada integrante.
- `src/app.css`: estilos generales.
- `public/`: archivos estáticos.

## Agregar tu parte

1. Crear una rama: `git switch -c parte/nombre-tema`.
2. Crear un componente en `src/lib/`, por ejemplo `MiParte.svelte`.
3. Importarlo en `src/App.svelte` con `import MiParte from './lib/MiParte.svelte';` dentro de un bloque `<script>` y agregar `<MiParte />` al contenido.
4. Ejecutar `npm run build` antes de subir los cambios.
5. Subir la rama y abrir un pull request hacia `main`.

## Comandos

```sh
npm run dev      # Desarrollo
npm run build    # Compilar en dist/
npm run preview  # Revisar la compilación localmente
```

## Referencias

- [Tutorial oficial de Svelte](https://svelte.dev/tutorial/svelte/welcome-to-svelte)
- [Documentación de Vite](https://vite.dev/guide/)
