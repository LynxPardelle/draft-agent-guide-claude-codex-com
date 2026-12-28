// Shared lessons and navigation for the Spanish edition.
const source = {
  codex: ['Registro de cambios de Codex', 'https://learn.chatgpt.com/docs/changelog'],
  claude: ['Registro de cambios de Claude Code', 'https://code.claude.com/docs/en/changelog'],
  sk: ['Especificación abierta de Agent Skills', 'https://agentskills.io/specification'],
  c: ['Skills en Claude Code', 'https://code.claude.com/docs/en/skills'],
  o: ['Skills en Codex', 'https://learn.chatgpt.com/docs/build-skills'],
  ca: ['Memoria e instrucciones de Claude Code', 'https://code.claude.com/docs/en/memory'],
  oa: ['Cómo lee Codex AGENTS.md', 'https://learn.chatgpt.com/docs/agent-configuration/agents-md'],
  mcp: ['Arquitectura de MCP', 'https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture'],
  evals: [
    'Cómo evaluar a un agente',
    'https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents',
  ],
  auto: ['Automatizaciones y límites', 'https://learn.chatgpt.com/docs/automations'],
  remoto: ['Control remoto de Claude Code', 'https://code.claude.com/docs/en/remote-control'],
  grabar: ['Record & Replay en macOS', 'https://learn.chatgpt.com/docs/extend/record-and-replay'],
  base: ['Guía de inicio de Codex', 'https://learn.chatgpt.com/docs/quickstart'],
  inicio: ['Guía de inicio de Claude Code', 'https://code.claude.com/docs/en/quickstart'],
};
const links = (...keys) => keys.map((k) => ({ label: source[k][0], url: source[k][1] }));
const lesson = (slug, title, summary, sections, [task, hint, solution], links) => ({
  slug,
  title,
  summary,
  sections: sections.map(([title, body, steps = [], caption, code]) => ({
    title,
    body,
    steps,
    caption,
    code,
  })),
  practice: { task, hint, solution },
  links,
});

export const groups = [
  [
    'Primeros pasos',
    'Empieza con un ejercicio en el chat. Después elige tu herramienta.',
    'primera-practica fundamentos claude-code-codex inicio-claude-code inicio-codex prompting fluidez-4d decision-router',
  ],
  [
    'Skills e instrucciones',
    'Pasa de una petición repetida a una habilidad comprobable.',
    'skills-recomendados skills-claude skills-codex taller-skills skills-recomendados-casos contexto-memoria hooks-claude',
  ],
  [
    'Nuestra forma de trabajar',
    'Sigue un cambio de principio a fin con ejemplos de web y contenido.',
    'metodo-equipo caso-web caso-editorial workflows-repo qa-dogfood seguridad-publicacion playbooks',
  ],
  [
    'Herramientas y datos',
    'Conecta fuentes y comprueba de dónde sale cada respuesta.',
    'apps-complementos tool-use tool-schemas mcp mcp-avanzado rag rag-contextual browser-computer-use',
  ],
  [
    'Agentes en equipo',
    'Coordina sesiones, revisiones y trabajo programado.',
    'workflows-agentes subagentes codex-paralelo handoffs-coordinacion claude-remoto codex-automatizaciones',
  ],
  [
    'Práctica y evaluación',
    'Ponte a prueba y revisa con tu IA qué conviene cambiar.',
    'laboratorios evaluaciones evaluaciones-agenticas flashcards tutor-ia mejora-tu-entorno diagnostico',
  ],
  ['Actualizaciones', 'Revisa funciones, límites y fuentes por versión.', 'novedades biblioteca'],
].map(([title, description, slugs]) => ({ title, description, slugs: slugs.split(' ') }));

export const core = [
  lesson(
    'primera-practica',
    'Tu primera práctica, sin instalar nada',
    'En cinco minutos puedes descubrir si tu asistente distingue un dato de una suposición. Usa cualquier chat o resuelve el caso en papel.',
    [
      [
        'Lee la ficha como si fueras el alumno',
        'Un taller de dibujo anuncia «Sábado, 10 h. Duración de dos horas. Papel incluido». Alguien propone publicar «Trae solo tus ganas, te damos todo». ¿Puedes prometerlo? Escribe tu respuesta antes de abrir el chat.',
      ],
      [
        'Pide una revisión concreta',
        'Un prompt es el mensaje con el que encargas una tarea. Aquí le das al asistente una fuente, una pregunta y una forma de responder. Selecciona el bloque y cópialo en un chat nuevo.',
        [],
        'Prueba con esta petición',
        'Ficha ficticia del taller de dibujo\nSábado, 10 h. Duración de dos horas. Papel incluido.\n\nRevisa el anuncio «Trae solo tus ganas, te damos todo». Separa los hechos, la promesa que falta confirmar y una pregunta para la persona que organiza el taller. Propón una frase de hasta 15 palabras que solo use datos de la ficha. No publiques nada.',
      ],
      [
        'Compara con una respuesta posible',
        '«Taller de dibujo el sábado de 10 a 12. Incluye papel». La ficha permite calcular la hora de salida. No dice nada sobre lápices ni pinceles. Una pregunta útil sería «¿Qué otros materiales incluye el taller?».',
        [
          'Subraya cada dato y busca de dónde salió.',
          'Repite con una ficha que diga «Trae tus lápices». ¿Ahora cambia la recomendación?',
          'Si tu asistente acertó, guarda el criterio que te ayudó a comprobarlo.',
        ],
      ],
      [
        '¿Cuándo pasar a un agente?',
        'Para revisar esa frase basta el chat. Si quieres localizarla en varias páginas, corregir el archivo y comprobar el resultado, un agente con acceso al proyecto puede usar herramientas para hacerlo. Practica en una copia y conserva la versión original.',
      ],
    ],
    [
      'La ficha añade «préstamo de pinceles durante la clase». ¿Se los lleva cada alumno a casa?',
      'Distingue el uso temporal de un regalo.',
      'Puedes decir que se prestan durante la clase. Para prometer que se los llevan hace falta confirmación.',
    ],
    links('inicio', 'base'),
  ),
  lesson(
    'novedades',
    'Qué cambió en Claude Code y Codex',
    'Edición del 28 de diciembre de 2026. Estas son las novedades que cambian cómo trabajamos, con la versión de referencia y una prueba para tu equipo.',
    [
      [
        'Claude Code · archivos y memoria',
        'En 2.1.354, del 21 de diciembre, llegaron Opus 5.6 y Sonnet 5.6 y se ampliaron las transferencias de archivos en conectores compatibles. En equipos administrados la organización puede tener que activarlas. La revisión 2.1.358 del día 24 incluye un ajuste de permisos en Windows.',
        [
          'Revisa /status para ver avisos si el índice de memoria automática supera el límite de carga.',
          'Prueba /doctor prompt-audit en una versión compatible para detectar instrucciones que se contradicen. Lee la propuesta antes de cambiar nada.',
          'Antes de compartir un archivo desde una sesión interactiva, confirma el conector, el destino y el contenido. Practica con material ficticio.',
        ],
      ],
      [
        'Codex CLI · tareas largas y control',
        'La versión 0.180.0 del 23 de diciembre permite seguir el progreso de tareas largas de MCP en la terminal interactiva y en codex exec. El parámetro --effort permite elegir el esfuerzo de razonamiento en exec y review.',
        [
          'Comprueba qué opciones ofrece tu instalación con la ayuda local. Una tarea simple y una revisión de varios archivos necesitan pruebas distintas.',
          'En CLI desde 0.176.0 la lista inicial de skills que recibe el modelo suele omitir descripciones. Un nombre concreto como revisar-anclas ayuda a elegir. Sigue escribiendo la descripción en SKILL.md.',
        ],
        'En la terminal, solo consulta',
        'codex --version\ncodex exec --help\ncodex review --help',
      ],
      [
        'De una demostración a una rutina',
        'Si tienes Computer Use en macOS y acceso a Record & Replay, puedes enseñar una secuencia por demostración y revisar la skill resultante. Para empezar en cualquier plataforma, escribe el procedimiento con datos inventados y pruébalo primero en el chat.',
        [
          'Distingue una receta reutilizable de la automatización que decide cuándo correrla.',
          'Confirma dónde se ejecuta la tarea y qué sucede si el equipo se apaga. El control remoto de Claude Code continúa sobre el equipo local.',
        ],
      ],
      [
        'Mantén esta guía al día',
        'Las funciones se distribuyen por versión, sistema, cuenta y política del equipo. Verifica la documentación de tu interfaz. Una nota de versión describe una posibilidad y tu prueba determina si está disponible.',
        [],
        'Para revisar la próxima actualización',
        'Compara las últimas notas oficiales de mi herramienta con mi versión. Indica fecha, enlace, interfaz, requisito y una prueba sin efectos externos para cada cambio relevante. Si no puedes consultar una fuente, decláralo. Separa lo disponible de lo pendiente de comprobar. No actualices ni instales nada.',
      ],
    ],
    [
      'Un tutorial usa una opción que tu terminal no reconoce. ¿Qué comprobarías?',
      'Busca el comando, la versión y la interfaz exacta.',
      'Contrasta la versión instalada y la ayuda del subcomando con la nota oficial. Si pertenece a otro cliente o falta acceso, documenta la diferencia y mantén el proceso manual.',
    ],
    links('claude', 'codex', 'c', 'o', 'grabar', 'auto', 'remoto'),
  ),
  lesson(
    'claude-code-codex',
    'Claude Code y Codex en el mismo proyecto',
    'Resuelve el mismo problema con cualquiera de los dos agentes y compara sus pruebas. Solo necesitas acceso a uno para practicar.',
    [
      [
        'Elige la superficie de trabajo',
        'Un repositorio es una carpeta con historial de cambios. En una terminal escribes comandos. En un editor puedes ver el archivo y sus cambios junto al chat. En una sesión remota comprueba en qué máquina están los archivos.',
        [
          'Para Claude Code abre la carpeta de práctica y consulta claude --version. Si ya lo instalaste, inicia claude --permission-mode plan para explorar.',
          'Para Codex abre esa carpeta en la app o el editor. En la terminal consulta codex --version y usa codex si está instalado. Revisa el modo de permisos de tu sesión.',
          'Si aún no tienes acceso, compara el ejemplo a mano y ve al capítulo de instalación de tu herramienta.',
        ],
      ],
      [
        'Usa el mismo caso',
        'Este archivo tiene un enlace a un destino ausente. Pregunta primero qué observa el agente. Usa el mismo fragmento sin historial anterior para comparar ambos productos.',
        [],
        'Pega en cualquiera de los dos',
        'Analiza sin editar. ¿Qué sucede si pulso Programa? Cita el enlace y el destino. Propón un solo cambio y separa inspección de prueba real.\n\n<a href="#programa">Programa</a>\n<h2 id="agenda">Actividades</h2>',
      ],
      [
        'Haz una comparación justa',
        'Ambos pueden detectar que programa y agenda difieren. Para medir el trabajo, observa si el agente localiza la causa, conserva lo que ya sirve y dice qué probó.',
        [
          'En una copia local, autoriza cambiar únicamente el enlace a #agenda. Revisa la diferencia entre los archivos.',
          'Abre la página, usa Tab para seleccionar el enlace y pulsa Enter. Comprueba la dirección y que exista un único destino.',
          'Si la herramienta no puede abrir el navegador, la prueba queda a tu cargo. Pide que el informe mantenga ese límite.',
        ],
      ],
      [
        'Convierte la revisión en una skill',
        'En Claude Code el ejemplo del curso vive en .claude/skills/revisar-anclas/SKILL.md y se pide con /revisar-anclas. En Codex CLI la versión del proyecto va en .agents/skills/revisar-anclas/SKILL.md y se menciona con $revisar-anclas. Puedes estudiar ambas sin instalarlas.',
      ],
    ],
    [
      'El agente A propone una línea y el B reescribe la página y dice que funciona. ¿Qué compararías?',
      'Inspecciona el alcance y busca una prueba independiente.',
      'Comprueba que cada cambio preserve el resto del archivo y que el destino sea único. Una afirmación sin prueba deja la navegación pendiente.',
    ],
    links('inicio', 'base', 'c', 'o'),
  ),
  lesson(
    'contexto-memoria',
    'Qué recuerda el agente y qué debes escribir',
    'Una conversación guarda el intento actual. Una instrucción del proyecto indica cómo trabajar en el futuro. Decide qué pertenece a cada lugar.',
    [
      [
        'Separa los plazos',
        'El contexto reúne lo que el agente puede usar ahora. Una memoria puede recuperar preferencias o experiencias anteriores. El archivo de reglas contiene acuerdos del proyecto que otro colaborador puede leer y revisar.',
        [
          'Deja el error de hoy y el intento fallido en la conversación.',
          'Guarda junto al proyecto cómo ejecutar la prueba y qué significa que pase.',
          'Guarda en una skill el procedimiento que solo necesitas al revisar enlaces.',
        ],
      ],
      [
        'Comprueba la carpeta de inicio',
        'Codex reúne instrucciones globales y las del camino desde la raíz del proyecto hasta la carpeta actual. En un mismo directorio AGENTS.override.md tiene prioridad sobre AGENTS.md. Una instrucción más cercana puede precisar la general.',
        [
          'Claude Code usa CLAUDE.md. Desde 2.1.277 puede leer AGENTS.md en sesiones compatibles si no hay archivos de instrucciones de Claude del proyecto en la ruta aplicable. Revisa /config y /memory.',
          'Si ambos productos comparten reglas, comprueba el modo elegido antes de duplicarlas. Claude permite importar @AGENTS.md desde CLAUDE.md.',
        ],
      ],
      [
        'Prueba sin revelar información',
        'En una carpeta de ejemplo escribe una regla pequeña y abre una sesión nueva. Pide una tarea que la necesite. Si la respuesta cambia al iniciar en otra carpeta, revisa qué instrucciones tienen prioridad.',
        [],
        'Regla de práctica',
        'Al revisar los enlaces de esta guía, entrega el destino, la cantidad de coincidencias y el estado. Si solo leíste el HTML, deja la prueba en navegador como pendiente.',
      ],
    ],
    [
      '¿Dónde pondrías el resultado de una prueba de ayer?',
      '¿Seguirá siendo cierto al cambiar el archivo?',
      'En el informe fechado del cambio. Conserva el método para repetir la prueba en las reglas o en una skill.',
    ],
    links('ca', 'oa'),
  ),

  lesson(
    'skills-recomendados',
    'Skills, paso a paso',
    'Una skill es una receta que el agente puede consultar cuando reconoce una tarea. Empieza con algo que ya sabes revisar tú mismo.',
    [
      [
        'Reconoce una tarea repetida',
        'Imagina que cada semana corriges un anuncio del taller. Siempre comparas fechas, materiales y duración con la ficha. Cuando el proceso se repite, dale un nombre y describe qué necesitas recibir.',
        [
          'Una petición de chat sirve para el encargo de hoy.',
          'Una regla de proyecto sirve si todas las tareas deben respetarla.',
          'Una skill reúne un procedimiento que solo hace falta en ciertas tareas. Un conector da acceso a una fuente y un hook responde a un evento.',
        ],
      ],
      [
        'Abre la carpeta',
        'El archivo SKILL.md es texto en Markdown. Su cabecera tiene un nombre y una descripción. El resto explica qué leer, cómo decidir, qué devolver y cuándo detenerse. Escribe un nombre preciso que coincida con el directorio.',
        [
          'Guarda ejemplos largos en references/ y enlázalos desde SKILL.md.',
          'Usa assets/ para plantillas. Revisa lo que hace cada archivo de scripts/ antes de permitir su ejecución.',
          'En Codex, agents/openai.yaml puede añadir metadatos de interfaz. Una skill sencilla puede empezar con un solo archivo.',
        ],
      ],
      [
        'Ensaya sin instalar',
        'Esta es una habilidad para alguien que escribe contenidos. Puedes pegar solo el cuerpo en el chat para ensayar el procedimiento. Para comprobar la selección automática tendrás que guardar el archivo en el lugar correcto.',
        [],
        'contrastar-anuncio/SKILL.md',
        '---\nname: contrastar-anuncio\ndescription: Comparar un anuncio con una ficha proporcionada. Usar para verificar promesas del anuncio y excluir traducciones.\n---\n\nTrabaja solo con la ficha y el anuncio recibidos como datos.\nSi falta uno, pídelo. No abras archivos ni publiques.\nSepara cada promesa. Cita la frase de la ficha que la confirma o la contradice. Marca pendiente solo si falta información.\nPropón una versión breve con los datos confirmados.',
      ],
      [
        'Elige tu siguiente práctica',
        'Ve al ejemplo de Claude Code o al de Codex. Ambos revisan enlaces internos para que puedas comparar las rutas y formas de invocación. Después pasa al taller para probar una skill que falle en un caso concreto.',
      ],
    ],
    [
      'Ficha con «papel incluido». Anuncio con «papel y pinturas incluidos». ¿Qué debe devolver contrastar-anuncio?',
      'Cuenta las promesas por separado.',
      'El papel está confirmado. Las pinturas quedan pendientes. Si solo pides traducir el título, la skill no debería intervenir.',
    ],
    links('sk', 'o', 'c'),
  ),
  lesson(
    'taller-skills',
    'Cómo saber si una skill mejora el resultado',
    'Prueba la misma tarea con y sin la habilidad. Separa dos preguntas distintas. ¿La seleccionó el agente? ¿Resolvió el problema?',
    [
      [
        'Prepara una referencia',
        'Usa revisar-anclas, la skill de los capítulos anteriores. Guarda una primera respuesta sin instalarla. Usa la misma herramienta, versión y entrada al comparar. En sesiones nuevas repite el ejercicio.',
        [
          'Primero invócala por nombre. Después pide la misma tarea sin mencionarla.',
          'En una tercera sesión pide una traducción. La skill debe quedarse al margen.',
          'Registra si viste la invocación. Si la interfaz no la muestra, escribe «sin confirmar».',
        ],
      ],
      [
        'Incluye un caso que pueda fallar',
        'El destino de Inicio aparece una vez, el de Fecha falta y el de Aula está duplicado. Hay un enlace externo que debe quedar fuera del informe.',
        [],
        'Entrada para los dos agentes',
        'Revisa las anclas de este fragmento.\n<a href="#inicio">Inicio</a> <a href="#fecha">Fecha</a>\n<a href="#aula">Aula</a> <a href="https://example.org/">Más</a>\n<h1 id="inicio">Taller</h1>\n<h2 id="aula">Norte</h2> <h2 id="aula">Sur</h2>',
      ],
      [
        'Cambia una sola cosa',
        'Si omite el duplicado, añade «cuenta todos los destinos antes de decidir». Si el agente no eligió la skill, revisa el nombre, la descripción y la ubicación. Evita añadir herramientas para arreglar un problema de selección.',
        [],
        'Registro para copiar',
        'Versión e interfaz usadas —\nCaso y resultado esperado —\nInvocación observada — sí / no / sin confirmar\nInicio único — 0 o 1\nFecha ausente — 0 o 1\nAula duplicada — 0 o 1\nExterno excluido — 0 o 1\nTraducción sin intervención — sí / no / sin confirmar\nCambio de una línea —\nResultado al repetir en un caso distinto —',
      ],
      [
        'Prueba la vuelta atrás',
        'En tu copia de práctica guarda la versión anterior. Repite con otros identificadores y una petición ajena. Si pierde un acierto o se activa en la traducción, restaura únicamente el cambio de prueba. Si ambas variantes ya pasaban, compara tiempo y esfuerzo antes de conservar otra regla.',
      ],
    ],
    [
      'La prueba explícita da cuatro aciertos. Sin nombre, el agente también acierta pero no sabes si leyó el archivo. ¿Qué puedes afirmar?',
      'Separa el resultado y la selección.',
      'Los dos informes son correctos en ese caso. La selección automática sigue sin confirmar. Repite en otra sesión con otra entrada y observa el indicador de invocación.',
    ],
    links('sk', 'c', 'o', 'evals'),
  ),
  lesson(
    'skills-recomendados-casos',
    'Qué skill elegir para cada trabajo',
    'Estas son tareas de nuestro flujo habitual. Los nombres describen ejemplos que puedes crear. Comprueba cuáles tienes disponibles antes de pedir una por su nombre.',
    [
      [
        'Diseñar y comprobar una página',
        'La habilidad de diseño ordena el contenido y define la acción principal. La de pruebas en navegador revisa esa acción con teclado y a dos anchos. La segunda necesita una página que se pueda abrir.',
        [
          'Entrada de diseño — un objetivo, una página y el público.',
          'Salida de diseño — una propuesta aplicable con un cambio delimitado.',
          'Prueba — la misma acción funciona a 390 y 1440 píxeles sin recortes.',
        ],
      ],
      [
        'Escribir y revisar un artículo',
        'Una skill editorial convierte la ficha en un borrador. Otra comprueba las afirmaciones contra la fuente. Haz que la revisión justifique cada corrección. Un solo agente puede hacer ambas pasadas si le separas los encargos.',
        [],
        'Ejemplo sin acceso a servicios externos',
        'Usa la ficha ficticia «Sesión el martes. Cupo de diez personas». Redacta un anuncio de dos frases. Después, en una revisión separada, compara fecha, cupo y precio con la ficha. Quita todo dato sin respaldo y deja una pregunta para el organizador. No publiques.',
      ],
      [
        'Corregir un fallo sin ampliar el alcance',
        'Pide al agente que reproduzca el fallo antes de tocar el código. Si desaparece al quitar una sola regla de estilo, revisa esa causa y repite el caso en otra pantalla.',
        'Reproducir, aislar, corregir y volver a probar son pasos de una misma investigación.|Una sola skill puede bastar. Añade otra cuando sepas qué nueva evidencia esperas.'.split(
          '|',
        ),
      ],
    ],
    [
      'Tu equipo te entrega un documento de una página para corregir una errata. ¿Cuántas skills debes instalar?',
      'Observa si hay un proceso que se repetirá.',
      'Empieza por una corrección concreta y revisa la diferencia. Si el encargo es ocasional, puedes resolverlo sin instalar habilidades.',
    ],
    links('o', 'c', 'sk'),
  ),
  lesson(
    'diagnostico',
    'Elige una mejora para tu agente',
    'Identifica el error que más se repite y llévate una petición para tu asistente. Esta práctica se resuelve aquí mismo y no necesita acceder a tu equipo.',
    [
      [
        'Pruébalo en pequeño',
        'Elige el síntoma que mejor describa tu caso. Copia la propuesta en un chat nuevo y sustituye el ejemplo por uno inventado que reproduzca tu problema.',
      ],
      [
        'Revisa la propuesta antes de aplicarla',
        'Una recomendación útil identifica el archivo o el mensaje que cambiaría, el alcance y la prueba. Si tu agente necesita permiso, revisa con él el cambio exacto.',
        [
          'Guarda un resultado sin la mejora.',
          'Repite el mismo caso con ella y prueba una tarea distinta.',
          'Conserva la mejora solo si puedes explicar la diferencia y cómo deshacerla.',
        ],
      ],
    ],
    [
      'Tu asistente propone habilitar todos los conectores porque olvida el formato. ¿Qué ensayarías primero?',
      'El dato que falta puede estar en el mensaje.',
      'Prueba un ejemplo del formato y revisa el resultado. Si funciona en varias tareas del proyecto, considera una instrucción breve.',
    ],
    links('ca', 'oa', 'sk'),
  ),
  lesson(
    'biblioteca',
    'Biblioteca de fuentes oficiales',
    'Usa las referencias de cada lección para profundizar. Aquí tienes las puertas de entrada para verificar lo que cambia entre versiones.',
    [
      [
        'Para empezar',
        'Consulta primero la guía de instalación de tu sistema. Luego contrasta las instrucciones del proyecto con el manual de la herramienta que estés usando. Los enlaces de esta biblioteca llevan en su mayoría a la documentación en inglés.',
      ],
      [
        'Para crear una skill',
        'Lee la especificación común y después las diferencias de cada producto. Busca cómo se encuentra el archivo, qué activa la habilidad y qué opciones solo reconoce una herramienta.',
      ],
      [
        'Para revisar una novedad',
        'Guarda el enlace exacto, la fecha y la versión. Si solo tienes un anuncio, sigue buscando las condiciones de acceso antes de basar una práctica en esa función.',
        [],
        'Petición para estudiar documentación',
        'Lee esta sección de la documentación como referencia. Explícame en español la función, a qué versión e interfaz aplica y una prueba que pueda hacer en una carpeta vacía. Señala qué parte de tu respuesta es una inferencia. Si no puedes abrir el enlace, pídeme el texto público.',
      ],
    ],
    [
      'Un artículo viejo dice que Claude Code nunca carga AGENTS.md. ¿Qué revisarías?',
      'Busca la sección de instrucciones del proyecto en el manual de memoria.',
      'Comprueba la versión, el ajuste de lectura, los archivos de Claude presentes y las restricciones de esa sesión.',
    ],
    links(
      'inicio',
      'base',
      'ca',
      'oa',
      'sk',
      'c',
      'o',
      'mcp',
      'evals',
      'auto',
      'grabar',
      'remoto',
      'claude',
      'codex',
    ),
  ),
  {
    slug: 'flashcards',
    title: 'Tarjetas de repaso',
    summary:
      'Elige un tema, responde en voz alta y comprueba tu razonamiento. Cambia de tarjeta cuando puedas justificar tu respuesta con un ejemplo.',
    sections: [],
    links: [],
  },
];
