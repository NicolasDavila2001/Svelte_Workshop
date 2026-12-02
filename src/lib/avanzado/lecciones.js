export const lecciones = [
  {
    id: "hooks",
    titulo: "Hooks",
    subtitulo: "Sigue una petición",
    idea: "Una petición no va directamente a una página. Los hooks permiten preparar su contexto, intervenir el fetch del servidor y decidir qué mensaje recibe el usuario cuando algo falla.",
    claves: [
      [
        "handle + locals",
        "Añaden datos propios de esa petición, no de todos los usuarios.",
      ],
      [
        "handleFetch",
        "Interviene las peticiones realizadas con event.fetch en el servidor.",
      ],
      [
        "handleError",
        "Transforma un fallo en un mensaje público sin mostrar su detalle interno.",
      ],
    ],
    prueba:
      "Elige un modo, envía dos peticiones y compara sus identificadores. Después provoca un fallo controlado.",
    observa:
      "El ID cambia por petición. El modo aparece en locals y en la respuesta. La subpetición recibe una cabecera añadida por handleFetch.",
    reto: "Obtén dos IDs distintos en modo explorar y encuentra la cabecera de la subpetición. Explica por qué locals no es una variable global.",
    pregunta:
      "¿Qué información debería recibir el usuario cuando falla el servidor?",
    fuente: "https://svelte.dev/tutorial/kit/handle",
    archivos: [
      "src/hooks.server.js",
      "src/routes/avanzado/api/hooks/",
      "src/routes/avanzado/api/origen/",
      "src/routes/avanzado/api/fallo/",
    ],
  },
  {
    id: "rutas",
    titulo: "Rutas avanzadas",
    subtitulo: "La URL también tiene reglas",
    idea: "El árbol de archivos decide qué página coincide con una URL. Los parámetros opcionales, rest y matchers aceptan distintas formas de entrada; los grupos organizan layouts sin añadir segmentos.",
    claves: [
      [
        "[[idioma]] y [...ruta]",
        "Un parámetro puede faltar o capturar varios segmentos.",
      ],
      [
        "[numero=entero]",
        "El matcher comprueba el parámetro antes de elegir la página.",
      ],
      [
        "(aula) y +page@.",
        "Un grupo comparte layout; una página puede salir de los layouts intermedios.",
      ],
    ],
    prueba:
      "Alterna los ejemplos. Cambia es por en, escribe varios segmentos y prueba un número frente a una palabra.",
    observa:
      "La página muestra el route.id y params que realmente eligió SvelteKit. El grupo no aparece en la URL y su aviso desaparece al salir del layout.",
    reto: "Abre el catálogo sin idioma, acepta 42, rechaza hola con un 404 y sal del layout del grupo.",
    pregunta:
      "¿En qué se diferencia un matcher de validar datos después de entrar a la página?",
    fuente: "https://svelte.dev/tutorial/kit/optional-params",
    archivos: [
      "src/routes/avanzado/rutas/",
      "src/params/",
      "src/params.js",
      "src/lib/avanzado/RutaResultado.svelte",
    ],
  },
  {
    id: "render",
    titulo: "Renderizado",
    subtitulo: "¿Quién construye el HTML?",
    idea: "SSR genera HTML en el servidor. CSR activa la aplicación en el navegador. El prerender construye páginas durante la compilación: no significa que el JavaScript deba estar desactivado.",
    claves: [
      [
        "ssr=false",
        "El contenido de la página necesita JavaScript para aparecer.",
      ],
      ["csr=false", "El servidor entrega HTML sin hidratar el contador."],
      [
        "prerender y trailingSlash",
        "La página estática se genera al compilar y aquí usa una URL terminada en /.",
      ],
    ],
    prueba:
      "Compara los cuatro modos y usa Inspeccionar HTML recibido. Prueba también el contador de cada página.",
    observa:
      "El modo cliente no trae el título en el HTML inicial. Solo servidor sí lo trae, pero no activa eventos. La fecha estática permanece igual en producción hasta la siguiente compilación.",
    reto: "Encuentra un modo con HTML inicial y contador activo, otro sin HTML inicial y otro sin JavaScript de página.",
    pregunta:
      "¿Qué combinación elegirías para una página de documentación y cuál para una herramienta que usa el navegador?",
    fuente: "https://svelte.dev/tutorial/kit/ssr",
    archivos: [
      "src/routes/avanzado/render/",
      "src/lib/avanzado/RenderEjemplo.svelte",
    ],
  },
  {
    id: "enlaces",
    titulo: "Navegación",
    subtitulo: "Adelanta trabajo, conserva estado",
    idea: "La navegación cliente puede conservar layouts. Una recarga completa crea un documento nuevo. Precargar adelanta el código y los datos de un destino antes de visitarlo.",
    claves: [
      [
        "data-sveltekit-preload-data",
        "El enlace solicita datos al pasar el puntero o al tocarlo, según su configuración.",
      ],
      [
        "preloadData",
        "Permite iniciar y observar una precarga desde un control.",
      ],
      ["data-sveltekit-reload", "Pide una navegación de documento completo."],
    ],
    prueba:
      "Incrementa el contador del layout. Navega a una ficha, precarga otra y termina con Recarga completa.",
    observa:
      "La navegación cliente conserva el contador y el ID del layout. La recarga los reinicia. La petición precargada tiene su propio ID verificable.",
    reto: "Conserva un contador de 3 al cambiar de ficha y después consigue que vuelva a 0 mediante un enlace.",
    pregunta:
      "¿Por qué precargar algo que quizá nadie abra puede gastar recursos innecesarios?",
    fuente: "https://svelte.dev/tutorial/kit/preload",
    archivos: ["src/routes/avanzado/enlaces/"],
  },
  {
    id: "carga",
    titulo: "Carga avanzada",
    subtitulo: "Actualizar no es recargar todo",
    idea: "Un load de servidor puede entregar datos a un load universal. parent() obtiene datos del layout y depends() permite declarar qué información necesita volver a cargarse.",
    claves: [
      [
        "Servidor + universal",
        "El primero se ejecuta solo en el servidor. El segundo recibe su resultado y también puede ejecutarse en el navegador.",
      ],
      [
        "depends + invalidate",
        "Una dependencia personalizada selecciona qué load debe repetirse.",
      ],
      [
        "refreshAll",
        "Actualiza el conjunto de datos activos cuando se necesita una actualización completa.",
      ],
    ],
    prueba:
      "Guarda una revisión. La cookie cambia, pero la lectura visible todavía no. Invalida taller:datos y compara los IDs; después actualiza todo.",
    observa:
      "La invalidación selectiva cambia la lectura universal y conserva el ID de servidor. La actualización completa vuelve a cargar servidor y layout.",
    reto: "Muestra una revisión nueva conservando el ID del load de servidor. Luego consigue que ese ID también cambie.",
    pregunta:
      "¿Por qué cambiar una cookie no actualiza por sí solo una vista que ya está en pantalla?",
    fuente: "https://svelte.dev/tutorial/kit/custom-dependencies",
    archivos: [
      "src/routes/avanzado/carga/",
      "src/routes/avanzado/api/revision/",
      "src/lib/avanzado/revision.js",
    ],
  },
  {
    id: "entorno",
    titulo: "Entorno",
    subtitulo: "Público y privado tienen fronteras",
    idea: "La configuración pública puede viajar al navegador. La privada solo se importa desde el servidor: el cliente recibe el resultado de una operación, no el valor usado para realizarla.",
    claves: [
      [
        "src/env.js",
        "Declara las variables y sus valores didácticos por defecto en SvelteKit 3.",
      ],
      [
        "$app/env/public",
        "Permite usar la configuración marcada como pública.",
      ],
      [
        "$app/env/private",
        "Restringe la importación al servidor; lo que una API devuelve sigue siendo responsabilidad de la aplicación.",
      ],
    ],
    prueba:
      "Consulta el nombre público desde el navegador y pide al servidor comprobar su configuración privada. Inspecciona el JSON devuelto.",
    observa:
      "El nombre público es visible. La API confirma que leyó la variable privada sin devolver su contenido.",
    reto: "Encuentra el nombre público en la respuesta e identifica la línea que evita devolver la firma privada.",
    pregunta:
      "¿Se mantiene privada una variable si el servidor decide incluirla en una respuesta JSON?",
    fuente: "https://svelte.dev/docs/kit/environment-variables",
    archivos: ["src/env.js", "src/routes/avanzado/api/entorno/"],
  },
];
