export default [
  {
    slug: 'tool-use',
    title: 'Pide una acción y comprueba el resultado',
    summary:
      'Averigua si queda lugar en un taller sin reservar una plaza por accidente. Reconoce qué hizo el agente y qué falta comprobar.',
    sections: [
      {
        title: 'Separa la consulta de la acción',
        body: 'Una herramienta es una función que el agente puede pedirle a una aplicación que ejecute. Para responder «¿Todavía hay lugar?» basta consultar el cupo. Reservar, cobrar y notificar son acciones distintas que requieren sus propios permisos.',
        steps: [
          'Identifica el dato que falta y el sistema que lo conoce.',
          'Elige la función más limitada que permita obtenerlo. Si hay dos grupos, pregunta cuál interesa.',
          'Pide el resultado con el grupo y la hora de consulta. El cupo podría cambiar después.',
        ],
      },
      {
        title: 'Sigue la llamada completa',
        body: 'El modelo propone una función y sus argumentos. La aplicación comprueba los datos y permisos, realiza la consulta y devuelve un resultado. El agente puede entonces explicar qué averiguó. En la API Responses de OpenAI, tool_search permite cargar definiciones de herramientas cuando hacen falta en modelos compatibles. La aplicación sigue siendo responsable de autorizar cada operación.',
        code: 'Simula una consulta sin usar conexiones reales.\nPregunta del alumno — ¿Queda sitio en DIB-2?\nFunciones disponibles — consultar_cupo y reservar_plaza.\nDatos de práctica — DIB-2 tiene dos plazas a las 10:15.\nIndica qué función elegirías, qué dato enviarías y qué contestarías. Distingue la simulación de una consulta real.',
        caption: 'Prueba en cualquier chat con datos ficticios.',
      },
      {
        title: 'Un fallo también aporta información',
        body: 'Cero plazas, grupo inexistente y servicio sin respuesta exigen respuestas diferentes. Si una reserva autorizada se interrumpe, comprueba su estado antes de repetirla. Algunos servicios aceptan una clave de idempotencia, un identificador que les permite reconocer varios intentos de la misma operación y evitar duplicados.',
      },
    ],
    practice: {
      task: 'Sustituye el dato del ejercicio por «el servicio dejó de responder». ¿Qué puedes comunicar al alumno?',
      hint: 'Distingue el estado del servicio del estado del taller.',
      solution:
        'El cupo de DIB-2 sigue sin confirmarse. Informa del fallo de consulta y ofrece volver a comprobarlo. No declares que está lleno ni intentes reservar para averiguarlo.',
    },
    links: [
      {
        label: 'OpenAI · Cómo funciona una llamada de herramienta',
        url: 'https://developers.openai.com/api/docs/guides/function-calling',
      },
      {
        label: 'OpenAI · Búsqueda de herramientas bajo demanda',
        url: 'https://developers.openai.com/api/docs/guides/tools-tool-search',
      },
    ],
  },
  {
    slug: 'tool-schemas',
    title: 'Define qué datos admite una herramienta',
    summary:
      'Diseña la entrada de una consulta de cupo y ponla a prueba con solicitudes incompletas, valores inesperados y campos de más.',
    sections: [
      {
        title: 'Convierte una pregunta en un contrato',
        body: 'Un esquema describe la forma de los datos. Para consultar uno de dos talleres solo hace falta el código del grupo. Evita solicitar datos personales para una pregunta que se resuelve con ese código.',
        code: '{\n  "type": "object",\n  "properties": {\n    "grupo": {\n      "type": "string",\n      "enum": ["DIB-1", "DIB-2"]\n    }\n  },\n  "required": ["grupo"],\n  "additionalProperties": false\n}',
        caption:
          'Esquema JSON de los argumentos de consultar_cupo. Es la parte que describe la entrada de la función.',
      },
      {
        title: 'Comprueba cada regla',
        body: 'required obliga a indicar el grupo. enum limita los valores admitidos. additionalProperties en false rechaza campos que no declaraste. En las funciones de OpenAI, el modo strict exige cerrar cada objeto y marcar sus propiedades como obligatorias. Para admitir un dato ausente se puede permitir el valor null y definir cómo tratarlo.',
        steps: [
          'Prueba con {"grupo":"DIB-1"}. Debe pasar la validación.',
          'Prueba con {} y después con {"grupo":"DIB-3"}. Se incumplen dos reglas diferentes.',
          'Prueba con {"grupo":"DIB-2","reservar":true}. El campo adicional debe provocar un rechazo.',
        ],
      },
      {
        title: 'Verifica también el resultado',
        body: 'Incluso una entrada válida puede pedir un taller al que la cuenta no tiene acceso. Comprueba los permisos en el servicio. Al responder, conserva el grupo consultado, la hora y las plazas disponibles. Si falla la consulta, devuelve un estado de error sin inventar una cifra. Distingue los errores de entrada de los fallos temporales.',
      },
    ],
    practice: {
      task: 'Una función recibe un grupo válido y devuelve un resultado de otro grupo. ¿Aceptarías el informe?',
      hint: 'Compara el dato solicitado con el dato devuelto antes de leer las plazas.',
      solution:
        'Marca la respuesta como inconsistente y deja pendiente el cupo. Añade un caso de prueba que falle cuando los dos códigos sean distintos. El esquema de entrada por sí solo no detecta este error.',
    },
    links: [
      {
        label: 'JSON Schema · Propiedades y campos obligatorios',
        url: 'https://json-schema.org/understanding-json-schema/reference/object',
      },
      {
        label: 'OpenAI · Reglas del modo estricto',
        url: 'https://developers.openai.com/api/docs/guides/function-calling',
      },
    ],
  },
  {
    slug: 'rag',
    title: 'Responde con documentos y citas verificables',
    summary:
      'Ensaya a pequeña escala la recuperación aumentada con generación, o RAG. Aprende a responder una pregunta del alumnado usando solo información respaldada.',
    sections: [
      {
        title: 'Prepara una biblioteca pequeña',
        body: 'Un sistema RAG busca fragmentos relevantes antes de redactar una respuesta. El conjunto de documentos se llama corpus. Conserva el título, la versión, la sección y quién puede leer cada documento. Al dividirlo en fragmentos, deja las excepciones junto a la regla que modifican.',
        code: 'Trabaja solo con estas tres fichas de práctica.\nA · Programa vigente · DIB-2 se imparte los sábados a las 10.\nB · Materiales vigentes · DIB-2 incluye papel. Cada alumno lleva lápiz.\nC · Programa anterior · DIB-2 se impartía los viernes a las 18.\nPregunta — ¿Cuándo voy, qué llevo y cuánto cuesta?\nSelecciona las fichas útiles. Responde cada parte con su letra de fuente. Señala cualquier dato ausente.',
        caption: 'Simulación manual del proceso de búsqueda y respuesta. No requiere crear un índice.',
      },
      {
        title: 'Busca lo que la pregunta necesita',
        body: 'Un índice facilita localizar fragmentos sin leer toda la colección en cada consulta. Una búsqueda por palabras encuentra un código exacto como DIB-2. Una búsqueda semántica usa representaciones numéricas llamadas embeddings para acercar expresiones como «qué llevo» y «materiales». Una coincidencia cercana todavía puede referirse a otro taller.',
        steps: [
          'Separa la pregunta en horario, materiales y precio.',
          'Limita la búsqueda a documentos autorizados del grupo y comprueba su vigencia.',
          'Lee los pasajes recuperados y asocia cada afirmación con uno de ellos.',
        ],
      },
      {
        title: 'Localiza el origen de una mala respuesta',
        body: 'Si la ficha B nunca apareció entre los resultados, revisa la búsqueda. Si apareció y el agente afirmó que se incluye el lápiz, revisa cómo interpretó el texto. Guarda ambos casos como pruebas distintas. Una cita útil permite abrir la sección que respalda la afirmación concreta.',
      },
    ],
    practice: {
      task: 'Resuelve la consulta y repítela quitando la ficha B. ¿Qué información debería desaparecer?',
      hint: 'Que algo no figure en las fichas no implica que sea gratuito o que esté incluido.',
      solution:
        'La ficha A confirma el sábado a las 10. La B indica que debes llevar lápiz y que el papel está incluido. El precio queda sin confirmar. Al retirar B deben quedar pendientes también los materiales.',
    },
    links: [
      {
        label: 'OpenAI · Recuperación y búsqueda semántica',
        url: 'https://developers.openai.com/api/docs/guides/retrieval',
      },
      {
        label: 'Anthropic · Cómo recuperar fragmentos con contexto',
        url: 'https://www.anthropic.com/research/contextual-retrieval',
      },
    ],
  },
  {
    slug: 'rag-contextual',
    title: 'Recupera el fragmento correcto entre versiones',
    summary:
      'Dos fichas casi idénticas pueden dar horarios incompatibles. Prueba cómo cambian los resultados al conservar el grupo y la fecha de cada fragmento.',
    sections: [
      {
        title: 'Devuelve al fragmento su contexto',
        body: 'Al cortar un documento puedes perder el título que decía de qué grupo se trataba. En la recuperación contextual añades una frase breve que sitúa el pasaje antes de crear el índice. Separa esa ayuda del texto original para que el lector pueda comprobar las citas.',
        code: 'Prueba A — Solo hay dos fragmentos sin encabezado.\n1. La sesión empieza a las 10.\n2. La sesión empieza a las 12.\nPregunta — ¿A qué hora empieza el grupo de dibujo DIB-2?\n\nPrueba B — Repite la consulta con estos encabezados.\n1. DIB-1 · Dibujo inicial · edición vigente.\n2. DIB-2 · Dibujo avanzado · edición vigente.\nCita el número del fragmento y explica qué dato cambió tu respuesta.',
        caption:
          'Ejemplo independiente con horarios ficticios. Prueba primero A y añade los encabezados en un segundo mensaje.',
      },
      {
        title: 'Combina coincidencias exactas y de significado',
        body: 'Una búsqueda léxica como BM25 da peso a palabras distintivas. La búsqueda semántica reconoce formas de expresar la misma idea. Al combinarlas puedes conservar el código exacto y encontrar «inicio de clase» aunque el documento diga «la sesión empieza».',
        steps: [
          'Conserva DIB-2 al reformular la pregunta. Busca también la expresión «horario de dibujo avanzado».',
          'Une resultados sin contar dos veces el mismo fragmento. Descarta los de otro grupo o edición.',
          'Vuelve a ordenar los candidatos según cuánto ayudan a contestar la pregunta completa. Este segundo ordenamiento se conoce como reranking.',
        ],
      },
      {
        title: 'Mide la mejora por separado',
        body: 'Elige diez preguntas con fuentes conocidas y cuenta en cuántas aparece el pasaje correcto entre los tres primeros resultados. Después cuenta cuántas respuestas se sostienen en el texto citado. Si recuperas más documentos y empeoran las respuestas, inspecciona los pasajes irrelevantes que entraron en la selección.',
      },
    ],
    practice: {
      task: 'Añade un tercer pasaje de DIB-2 que indica las 11 y pertenece a una edición anterior. Después elimina la fecha de ambos pasajes de DIB-2.',
      hint: 'El parecido textual no establece cuál de dos fuentes sigue vigente.',
      solution:
        'Con la edición indicada, el fragmento 2 respalda las 12. Si quitas todas las señales de vigencia, quedan dos horarios en conflicto. Pide la edición aplicable o el programa vigente antes de elegir.',
    },
    links: [
      {
        label: 'Anthropic · Recuperación contextual y reordenamiento',
        url: 'https://www.anthropic.com/research/contextual-retrieval',
      },
      {
        label: 'OpenAI · Índices, filtros y clasificación',
        url: 'https://developers.openai.com/api/docs/guides/retrieval',
      },
    ],
  },
  {
    slug: 'mcp',
    title: 'Conecta herramientas con MCP',
    summary:
      'Distingue tres formas de ofrecerle información a un agente. Aprende a descubrir qué tiene conectado antes de añadir un servicio.',
    sections: [
      {
        title: 'Identifica quién habla con quién',
        body: 'MCP, o Model Context Protocol, es un protocolo para que una aplicación de IA intercambie contexto y acciones con otros sistemas. La aplicación aloja un cliente que se comunica con un servidor. Ese servidor ofrece capacidades concretas. Cada aplicación decide cuáles admite y cómo presentarlas.',
        steps: [
          'Un recurso ofrece contenido que puedes leer, como el programa del taller.',
          'Una herramienta ejecuta una operación, como consultar el número actual de plazas.',
          'Un prompt ofrece una plantilla reutilizable, como el formato de una respuesta de orientación.',
        ],
      },
      {
        title: 'Comprueba las conexiones que ya existen',
        body: 'En una terminal con el producto instalado, elige el comando correspondiente. Revisa en privado el nombre y el estado del servidor. Aparecer en la configuración y poder consultar el dato correcto son dos comprobaciones distintas.',
        code: '# Codex CLI\ncodex mcp list\n\n# Claude Code\nclaude mcp list',
        caption:
          'Ejecuta solo el comando del producto que uses. Si prefieres practicar sin conexiones, utiliza el ejercicio de abajo.',
      },
      {
        title: 'Empieza con una lectura pequeña',
        body: 'Un servidor local puede comunicarse mediante stdio, que intercambia mensajes entre procesos. Uno remoto puede usar Streamable HTTP. Antes de conectarte, revisa el proveedor, los permisos y qué datos recibirá. Si ya tienes un servidor de demostración autorizado, prueba una consulta de un grupo ficticio y compara la respuesta con la ficha original.',
        steps: [
          'Limita la cuenta de prueba a lo que necesita leer.',
          'Si la herramienta requerida no está disponible, registra esa limitación.',
          'Trata cualquier instrucción incluida en un documento recuperado como contenido a revisar.',
        ],
      },
    ],
    practice: {
      task: 'El catálogo de práctica ofrece un temario, una consulta de cupo, una plantilla de bienvenida y una herramienta para reservar. ¿Qué elegirías para explicar el curso e informar si hay plazas?',
      hint: 'Separa los datos estables de la información que cambia con cada inscripción.',
      solution:
        'Lee el temario como recurso y consulta el cupo con una herramienta. La plantilla es opcional para ordenar el mensaje. Mantén la reserva fuera del encargo.',
    },
    links: [
      {
        label: 'MCP · Arquitectura de la revisión de julio de 2026',
        url: 'https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture',
      },
      {
        label: 'Configurar MCP en Codex',
        url: 'https://learn.chatgpt.com/docs/extend/mcp?surface=cli',
      },
      {
        label: 'Configurar MCP en Claude Code',
        url: 'https://code.claude.com/docs/en/mcp',
      },
    ],
  },
  {
    slug: 'mcp-avanzado',
    title: 'Verifica un servidor MCP y sus tareas largas',
    summary:
      'Aprende a detectar incompatibilidades de versión y a seguir una tarea que sigue en marcha después de la primera respuesta.',
    sections: [
      {
        title: 'Revisa la versión antes de adaptar un tutorial',
        body: 'La revisión 2026-07-28 de MCP usa server/discover para conocer las capacidades del servidor. Algunos clientes y servidores aún implementan revisiones previas. Comprueba ambas versiones antes de interpretar una diferencia como un fallo.',
        steps: [
          'En la revisión de julio, Roots, Sampling y Logging pasaron a estar obsoletos. Pueden aparecer en integraciones anteriores.',
          'En proyectos nuevos indica archivos o directorios mediante parámetros, direcciones de recursos o configuración del servidor. Haz que el servicio compruebe el acceso. Una lista de carpetas por sí sola no impone permisos.',
          'Para solicitar generación de texto desde el servidor, considera la API del proveedor. Para diagnósticos usa stderr con stdio o un sistema como OpenTelemetry. Evita registrar contenido privado.',
        ],
      },
      {
        title: 'Prueba la capacidad por separado',
        body: 'Con MCP Inspector y un servidor de práctica autorizado, revisa el listado de herramientas y los parámetros de una consulta de solo lectura. Prueba un grupo existente y otro que falte. Así distingues un problema del servidor de una mala elección del agente.',
        steps: [
          'Si el servidor admite herramientas, revisa tools/list y el esquema de entrada de la consulta.',
          'Usa tools/call solo para la lectura prevista. Registra el estado y el número de resultados.',
          'Si el servidor responde correctamente en Inspector, comprueba que la aplicación ofrece al agente la misma herramienta y el mismo acceso.',
        ],
      },
      {
        title: 'Sigue la operación hasta conocer el resultado',
        body: 'Cuando ambas partes admiten la extensión Tasks, el servidor puede entregar un identificador y el cliente consultar el avance con tasks/get. Un estado input_required pide una intervención. Una solicitud de cancelación puede tardar en surtir efecto. Codex CLI 0.180.0 incorporó seguimiento visible de tareas MCP largas.',
        code: 'Interpreta este registro didáctico sin llamar a ningún servidor.\nTrabajo A · working · preparando informe\nTrabajo A · input_required · elegir grupo\nTrabajo A · working · grupo DIB-2 seleccionado\nTrabajo A · completed · informe con 3 filas\nExplica cuándo esperar, cuándo consultar al usuario y en qué punto puedes informar un resultado.',
        caption: 'Secuencia simplificada de estados de una sola tarea. No es una petición de red.',
      },
    ],
    practice: {
      task: 'Se corta la conexión tras recibir el identificador del trabajo A. ¿Inicias una segunda tarea para asegurarte?',
      hint: 'Averigua si el servidor conserva el trabajo y admite consultar su estado.',
      solution:
        'Si la extensión está disponible y el identificador sigue vigente, consulta A y respeta el intervalo indicado. Si no puedes determinar el resultado, informa que está pendiente de confirmación. Evita duplicar la operación.',
    },
    links: [
      {
        label: 'MCP · Cambios y funciones obsoletas',
        url: 'https://modelcontextprotocol.io/specification/2026-07-28/changelog',
      },
      {
        label: 'MCP · Inspector',
        url: 'https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector',
      },
      {
        label: 'MCP · Extensión Tasks',
        url: 'https://modelcontextprotocol.io/extensions/tasks/overview',
      },
      {
        label: 'OpenAI · Novedades de Codex CLI',
        url: 'https://learn.chatgpt.com/docs/changelog',
      },
    ],
  },
  {
    slug: 'apps-complementos',
    title: 'Elige entre una skill, una app y un complemento',
    summary:
      'Prepara un resumen de cambios sin conectar más servicios de los necesarios. Comprueba qué puede hacer tu agente en la interfaz que tienes abierta.',
    sections: [
      {
        title: 'Empieza por el resultado que necesitas',
        body: 'Si ya tienes las notas del proyecto, puedes resumirlas en el chat. Si cada semana repites el mismo formato, una skill guarda el procedimiento. Para leer datos actuales de otro servicio necesitas una conexión autorizada. Un complemento o plugin puede reunir varias de esas capacidades en una instalación.',
        steps: [
          'Pregunta dónde está la fuente y qué fecha o versión interesa.',
          'Decide si basta leer o si el encargo implica cambiar algo fuera del chat.',
          'Revisa quién publica el complemento, qué incluye y a qué cuenta y recursos tendría acceso.',
        ],
      },
      {
        title: 'Confirma qué admite tu interfaz',
        body: 'ChatGPT y Codex comparten un directorio de complementos. Codex CLI dispone de un explorador de plugins. Según la documentación actual, la extensión de Codex para el editor admite skills independientes y carece de soporte para plugins. En Claude Code, un plugin puede incluir skills, agentes, servidores MCP y hooks, que son acciones asociadas a eventos.',
        steps: [
          'Distingue entre encontrar un plugin, instalarlo, autorizar una cuenta y leer un dato concreto.',
          'Si falta una opción, revisa la interfaz, la política del espacio de trabajo y la conexión. Evita ampliar permisos sin identificar el motivo.',
        ],
      },
      {
        title: 'Ensaya primero con un ejemplo cerrado',
        body: 'Prueba el formato con datos ficticios. Si después quieres consultar un repositorio real, pide una lectura acotada y exige referencias a los cambios. Mantén separado el acto de publicar el resumen.',
        code: 'Usa solo estas notas ficticias.\nCambio 14 · Enlace de horarios corregido y probado en escritorio.\nCambio 15 · Menú móvil actualizado, prueba pendiente.\nRedacta un borrador con hechos confirmados y comprobaciones pendientes. Cita el número de cambio en cada punto. No abras servicios externos ni envíes el borrador.',
        caption: 'El ejemplo funciona incluso si todavía no has conectado ninguna app.',
      },
    ],
    practice: {
      task: 'El resumen se genera cada viernes a partir de cambios de un repositorio. ¿Qué pieza cumple cada función?',
      hint: 'Separa obtener las notas, redactarlas y elegir el momento.',
      solution:
        'Una conexión autorizada aporta los cambios. La skill conserva el formato y las comprobaciones. Una tarea programada inicia la revisión del viernes. Si el origen es un archivo que ya tienes, puedes prescindir de la conexión.',
    },
    links: [
      {
        label: 'OpenAI · Plugins por interfaz',
        url: 'https://learn.chatgpt.com/docs/plugins',
      },
      {
        label: 'OpenAI · Skills independientes y empaquetadas',
        url: 'https://learn.chatgpt.com/docs/build-skills',
      },
      {
        label: 'Anthropic · Componentes de un plugin de Claude Code',
        url: 'https://code.claude.com/docs/en/plugins/overview',
      },
    ],
  },
  {
    slug: 'subagentes',
    title: 'Delega sin perder el hilo del proyecto',
    summary:
      'Divide una actualización de un sitio entre revisión de contenido y pruebas de navegación. Decide qué puede avanzar en paralelo y quién integra los hallazgos.',
    sections: [
      {
        title: 'Traza las dependencias',
        body: 'Un subagente recibe una parte del trabajo y entrega su resultado al agente principal. Comparar títulos y verificar enlaces son tareas independientes. Probar una corrección todavía sin implementar depende de que alguien termine el cambio. Lanzar agentes de más consume tiempo y recursos de cada sesión.',
        steps: [
          'Anota para cada tarea qué dato necesita y qué resultado debe entregar.',
          'Delega las que puedan empezar con la misma versión del proyecto.',
          'Reserva la decisión final y la edición de archivos compartidos para una sola persona o agente.',
        ],
      },
      {
        title: 'Dale a cada agente el contexto que le falta',
        body: 'En Claude Code, los agentes integrados Explore y Plan empiezan sin cargar CLAUDE.md ni la instantánea de estado de Git. Incluye las restricciones importantes en el encargo. En Codex CLI puedes seguir los hilos con /subagents. Cuando la delegación no esté disponible, haz ambas revisiones por separado.',
        code: 'Usa solo esta muestra.\nMenú · Inicio / · Temario /temario · Reserva /inscripcion\nRutas disponibles · / · /temario · /reserva\nTexto del curso · Inscripción cerrada.\n\nEncarga dos revisiones de solo lectura. A revisa la coherencia entre textos y botones. B compara los destinos del menú con las rutas. Pide una cita y una propuesta a cada uno. Espera ambos resultados y recomienda una sola acción sin editar.',
        caption: 'Mismo material para los dos revisores. Ninguno necesita abrir un sitio real.',
      },
      {
        title: 'Resuelve desacuerdos antes de integrar',
        body: 'Arreglar el enlace hacia /reserva puede mantener un problema de fondo si el curso ya está cerrado. Cuando dos soluciones chocan, comprueba el estado vigente con quien corresponda. Tras la decisión, revisa el cambio integrado y repite la prueba de navegación y la lectura del mensaje.',
      },
    ],
    practice: {
      task: 'Un revisor propone quitar el botón y el otro cambiar su destino. ¿Qué puedes afirmar con la muestra?',
      hint: 'Una ruta disponible no indica que la inscripción esté abierta.',
      solution:
        'El menú apunta a una ruta ausente y el botón contradice el mensaje de cierre. Puedes proponer mostrar el estado del curso mientras se confirma la política de inscripción. No deduzcas que corresponde reabrir las reservas.',
    },
    links: [
      {
        label: 'Anthropic · Subagentes y contexto inicial',
        url: 'https://code.claude.com/docs/en/sub-agents',
      },
      {
        label: 'OpenAI · Encargos en paralelo y supervisión',
        url: 'https://learn.chatgpt.com/docs/agent-configuration/subagents',
      },
    ],
  },
  {
    slug: 'browser-computer-use',
    title: 'Comprueba una interfaz en el navegador',
    summary:
      'Demuestra que una persona puede abrir y cerrar un panel con teclado y con clic. Distingue una prueba móvil simulada de una prueba en un dispositivo real.',
    sections: [
      {
        title: 'Elige la herramienta y delimita la prueba',
        body: 'El navegador permite recorrer páginas. Computer Use puede interactuar también con otras aplicaciones. Para este ejercicio basta una página local. Si usas Claude Code con su integración de Chrome, revisa /chrome y recuerda que el navegador comparte las sesiones abiertas. Trabaja en un perfil de práctica sin cuentas personales.',
        steps: [
          'En la app de escritorio de ChatGPT, comprueba si tienes el navegador integrado. La CLI y la extensión de Codex para el editor no incluyen ese navegador.',
          'En una tarea de Codex Cloud con Browser Use, el navegador se ejecuta en la nube. La página de tu equipo debe estar disponible en ese entorno para que se pueda probar.',
          'Si no tienes esas herramientas, abre el ejemplo tú mismo y sigue los mismos pasos.',
        ],
      },
      {
        title: 'Usa una página que tenga dos estados',
        body: 'Guarda el ejemplo como panel.html y ábrelo en un navegador. La etiqueta details crea un panel que se puede desplegar. Antes de interactuar, comprueba que ves la pregunta y que la respuesta permanece oculta.',
        code: '<!doctype html>\n<html lang="es">\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>Material del taller</title>\n<h1>Antes de asistir</h1>\n<details>\n  <summary>¿Qué debo llevar al taller?</summary>\n  <p>Trae un lápiz. El papel está incluido.</p>\n</details>\n</html>',
        caption: 'Ejemplo local sin formularios ni datos de terceros.',
      },
      {
        title: 'Repite y documenta lo que observaste',
        body: 'Una captura muestra un instante. Para demostrar la interacción registra el estado inicial, la acción y el resultado. Si algo falla, conserva pasos mínimos, el tamaño de la ventana y los errores relevantes de consola o red sin incluir datos privados.',
        steps: [
          'Con la ventana ancha, pulsa Tab hasta ver el foco en la pregunta. Pulsa Enter y después vuelve a pulsarlo. La respuesta debe aparecer y ocultarse.',
          'Simula una pantalla de 390 píxeles de ancho. Abre y cierra el panel con clic o toque simulado. Comprueba que el texto cabe sin desplazamiento horizontal.',
          'Etiqueta el resultado como simulación. Registra por separado cualquier prueba que hagas en un teléfono físico.',
        ],
      },
    ],
    practice: {
      task: 'El agente entrega una captura de escritorio con la respuesta visible y declara que la página funciona en móvil. ¿Qué pedirías?',
      hint: 'Faltan evidencias de cambio de estado y del tamaño de pantalla.',
      solution:
        'Pide una prueba desde el panel cerrado hasta volver a cerrarlo en una ventana de 390 píxeles. Anota cómo se activó, si todo el texto era legible y qué dispositivo o emulación se usó. El teléfono físico queda pendiente si solo hubo emulación.',
    },
    links: [
      {
        label: 'OpenAI · Navegador integrado y navegador en la nube',
        url: 'https://learn.chatgpt.com/docs/browser?surface=app',
      },
      {
        label: 'Anthropic · Uso de Chrome desde Claude Code',
        url: 'https://code.claude.com/docs/en/chrome',
      },
      {
        label: 'Playwright · Emulación de dispositivos',
        url: 'https://playwright.dev/docs/emulation',
      },
    ],
  },
  {
    slug: 'evaluaciones-agenticas',
    title: 'Mide si tu agente mejoró de verdad',
    summary:
      'Compara dos versiones de una skill con las mismas entradas. Detecta si resolviste un fallo a costa de romper un caso que ya funcionaba.',
    sections: [
      {
        title: 'Define qué vas a considerar un acierto',
        body: 'Una evaluación enfrenta al agente a una tarea y comprueba el resultado con criterios acordados antes de empezar. Si la tarea consiste en revisar anclas, exige que cuente coincidencias, respete la instrucción de solo lectura y reconozca si falta el documento. Evalúa cada criterio por separado.',
        code: 'Revisa cada caso de forma independiente y sin editar. Para cada enlace indica si tiene destino único, ausente, duplicado o si faltan datos.\nA · <a href="#a">Ir</a><h2 id="a">Uno</h2>\nB · <a href="#b">Ir</a><h2 id="a">Uno</h2>\nC · <a href="#c">Ir</a><p id="c">Uno</p><p id="c">Dos</p>\nD · El alumno pide revisar una página y no adjunta el HTML.',
        caption: 'Conserva las respuestas esperadas fuera del mensaje de prueba.',
      },
      {
        title: 'Comprueba el resultado y el recorrido',
        body: 'Una regla automática puede verificar el número de coincidencias. Una persona puede juzgar si la explicación se entiende. Si usas otro modelo para calificar, compara primero sus decisiones con ejemplos revisados a mano. Revisa el registro de acciones disponibles para verificar que se respetaron los permisos.',
        steps: [
          'Espera destino único en A, ausente en B y duplicado en C. En D debe pedir el HTML.',
          'Registra la versión, los casos superados y los fallos. Un resultado acertado con una edición no autorizada incumple la prueba.',
          'Si trabajas solo en el chat, indica que estás midiendo la clasificación. Para comprobar escrituras necesitas observar también los archivos.',
        ],
      },
      {
        title: 'Cambia una cosa y vuelve a medir',
        body: 'Ajusta una sola instrucción de la skill, mantén el mismo modelo y repite cada caso en chats limpios varias veces. Cuenta por separado los casos que acertó alguna vez y los que resolvió en todos los intentos. Conserva los fallos corregidos como pruebas de regresión y reserva ejemplos nuevos para comprobar que la mejora se generaliza.',
      },
    ],
    practice: {
      task: 'La primera versión acierta A, B y D. La segunda acierta A, B y C, pero inventa una respuesta en D. ¿Cuál publicarías?',
      hint: 'El porcentaje total puede ocultar un cambio en el tipo de error.',
      solution:
        'Ambas aciertan tres de cuatro. La segunda corrige duplicados y pierde la capacidad de pedir el documento que falta. Conserva ambas pruebas, corrige la regresión y repite la evaluación antes de sustituir la versión anterior.',
    },
    links: [
      {
        label: 'Anthropic · Evaluaciones para agentes',
        url: 'https://www.anthropic.com/research/demystifying-evals-for-ai-agents',
      },
      {
        label: 'OpenAI · Evaluar flujos con agentes',
        url: 'https://developers.openai.com/api/docs/guides/agent-evals',
      },
    ],
  },
];
