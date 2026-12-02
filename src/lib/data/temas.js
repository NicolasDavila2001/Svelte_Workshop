export const temas = [
  {
    id: "svelte-basico",
    icono: "{ }",
    nombre: "Fundamentos",
    subtitulo: "Conoce Svelte",
    descripcion:
      "Descubre qué es Svelte, cómo evolucionó y cuándo puede ser una buena opción.",
    conceptos: [
      "Qué es Svelte",
      "Historia del proyecto",
      "Svelte frente a otros frameworks",
      "Ventajas y aspectos a considerar",
      "Editor con vista previa",
    ],
    reto: {
      titulo: "Tu turno: cambia el ejemplo.",
      descripcion:
        "En el editor del final, cambia el nombre o la acción del botón. Observa cómo la vista previa refleja tus cambios.",
    },
  },
  {
    id: "reactividad-basica",
    icono: "↗",
    nombre: "Reactividad básica",
    subtitulo: "State, derived state y effects",
    descripcion:
      "Haz que la interfaz responda a cambios de estado, cálculos y efectos externos.",
    conceptos: [
      "$state: estado reactivo",
      "$derived: cálculos reactivos",
      "$effect: sincronizar efectos externos",
      "Limpieza de efectos",
    ],
    reto: {
      titulo: "Tu turno: experimenta con la reactividad.",
      descripcion:
        "Cambia el paso del contador, modifica la lista y ajusta la velocidad del temporizador. ¿Qué valores se guardan y cuáles se calculan?",
    },
  },
  {
    id: "reactividad-avanzada",
    icono: "≋",
    nombre: "Reactividad avanzada",
    subtitulo: "Más allá de $state",
    descripcion:
      "Modifica datos internos, clases y colecciones. Todo responde solo.",
    conceptos: [
      "Estado profundo",
      "Clases reactivas",
      "SvelteSet",
      "Stores con RxJS",
    ],
    reto: {
      titulo: "Tu turno: escribe sin que te atrapen.",
      descripcion:
        'Busca "fresas" en el buscador. ¿Puedes escribirlo con una sola búsqueda realizada?',
    },
  },
  {
    id: "svelte-avanzado",
    icono: "◇",
    nombre: "Svelte avanzado",
    subtitulo: "Más posibilidades",
    descripcion: "Aísla un error y recupera solo la parte que falló.",
    conceptos: [
      "Stores y contexto",
      "Snippets",
      "Animaciones",
      "Límites de errores",
    ],
    reto: {
      titulo: "Tu turno: recupera el componente.",
      descripcion:
        "Provoca un fallo, recupera el componente y comprueba que puedes seguir navegando.",
    },
  },
  {
    id: "sveltekit-basico",
    icono: "▤",
    nombre: "SvelteKit básico",
    subtitulo: "Construye una aplicación",
    descripcion: "Un espacio para experimentar con rutas, datos y formularios.",
    conceptos: [
      "Rutas y layouts",
      "Carga de datos",
      "Formularios y cookies",
      "Errores y redirecciones",
    ],
    reto: {
      titulo: "Tu turno: prueba la redirección.",
      descripcion:
        "Borra la cookie de nombre y abre /cafeteria/cuenta. Comprueba la redirección 303 en la pestaña Red del navegador.",
    },
  },
  {
    id: "sveltekit-avanzado",
    icono: "⌘",
    nombre: "SvelteKit avanzado",
    subtitulo: "El siguiente nivel",
    descripcion:
      "Sigue una petición, decide dónde renderizar y actualiza solo lo necesario.",
    conceptos: [
      "Hooks",
      "Rutas avanzadas",
      "Renderizado",
      "Opciones de enlaces",
      "Carga avanzada",
      "Variables de entorno",
    ],
    reto: {
      titulo: "Conecta las piezas.",
      descripcion:
        "Recorre las seis estaciones y explica qué trabaja en el servidor, qué trabaja en el navegador y qué datos pertenecen a cada estudiante.",
    },
  },
];
