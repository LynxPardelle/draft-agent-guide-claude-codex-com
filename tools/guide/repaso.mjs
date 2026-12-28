export default [
  {
    title: 'Del objetivo a la primera práctica',
    cards: [
      [
        '¿Por dónde empiezo si nunca he usado un agente?',
        'Elige en el índice un resultado pequeño, como explicar un enlace roto. Abre el laboratorio correspondiente con una copia de prueba.',
      ],
      [
        '¿Cuándo basta un chat para corregir una página?',
        'Cuando solo necesitas propuestas de texto y puedes pegar el fragmento completo. Comprueba tú cómo queda en la página.',
      ],
      [
        '¿Qué aporta un agente de código a esa revisión?',
        'Con acceso al proyecto puede localizar el enlace, compararlo con su destino y ensayar una corrección.',
      ],
      [
        '¿Qué delegarías al revisar un curso antes de publicarlo?',
        'Pide al agente la lista de enlaces fallidos. Reserva para quien dirige el curso la decisión de publicarlo.',
      ],
      [
        '¿Cómo describes una mejora de diseño para poder medirla?',
        'Indica el elemento, el ancho de pantalla y el resultado. Por ejemplo, que «Inscribirme» se lea completo a 360 píxeles.',
      ],
      [
        '¿Cómo practicas el discernimiento si dos asistentes discrepan?',
        'Reproduce ambas explicaciones con el mismo ejemplo. Conserva la que explique lo observado y anota lo que aún falta saber.',
      ],
      [
        '¿Qué significa actuar con diligencia en una práctica de IA?',
        'Revisa permisos, datos y consecuencias antes de empezar. Comprueba el resultado antes de compartirlo y asume la decisión final.',
      ],
      [
        '¿Qué convierte una lectura en un laboratorio?',
        'Una tarea que puedas intentar, un resultado observable y una forma de decidir si funcionó.',
      ],
      [
        '¿Cómo usas la biblioteca si un comando falla?',
        'Busca el manual oficial del producto y comprueba la interfaz, la versión instalada y los requisitos de la función.',
      ],
      [
        '¿Cómo aprovechas una tarjeta que has fallado dos veces?',
        'Resuelve un caso del tema con tus propios datos ficticios. Mañana intenta explicarlo antes de mirar la respuesta.',
      ],
    ],
  },
  {
    title: 'Peticiones, contexto y memoria',
    cards: [
      [
        '¿Qué falta en «arregla el sitio»?',
        'Una página, un problema reproducible, los cambios permitidos y una prueba. Empieza por un solo fallo.',
      ],
      [
        '¿Cómo pedirías una primera revisión sin cambios?',
        '«Lee la página de inicio. Cita dos problemas y la evidencia de cada uno. No edites archivos ni publiques nada».',
      ],
      [
        '¿Cuándo conviene mostrar un ejemplo de respuesta?',
        'Cuando el formato importa. Muestra una fila ficticia con página, enlace, resultado esperado y resultado observado.',
      ],
      [
        '¿Qué harías si dos documentos indican horarios diferentes?',
        'Identifica la versión vigente y quién la mantiene. Si sigue la duda, señálala antes de anunciar una hora.',
      ],
      [
        '¿Qué contexto necesita el agente para revisar un botón?',
        'El texto del botón, su destino, el dispositivo donde falla y cómo reproducir el problema. Empieza con esos datos.',
      ],
      [
        '¿Qué regla del proyecto merece conservarse?',
        'Una que se repita y se pueda comprobar, como «prueba cada enlace nuevo con teclado y ratón».',
      ],
      [
        '¿Dónde guardas los resultados de la última revisión?',
        'En el historial del cambio o en un informe de pruebas. En las instrucciones permanentes deja solo el método que se repetirá.',
      ],
      [
        '¿Cómo detectas si el agente recuerda una preferencia antigua?',
        'Pídele que identifique la regla y su origen. Compara el texto con tu decisión actual y corrige la fuente que corresponda.',
      ],
      [
        '¿Qué haces si la conversación ya es muy larga?',
        'Resume objetivo, decisiones, archivos relevantes y pendientes. Abre otra sesión y pídele que compruebe el estado actual.',
      ],
      [
        '¿Cómo logras que tu IA te enseñe a resolver el fallo?',
        'Pídele una pista, ensaya tu solución y solicita una comprobación con otro ejemplo. Así sabrás si puedes repetir el método.',
      ],
    ],
  },
  {
    title: 'Claude Code y Codex en tu proyecto',
    cards: [
      [
        '¿Qué revisas antes de confiarle una carpeta a un agente?',
        'Confirma su ubicación, las instrucciones que contiene, los programas que puede ejecutar y si hay cambios de otras personas.',
      ],
      [
        '¿Dónde escribes reglas compartidas para Codex y Claude Code?',
        'Codex consulta AGENTS.md y Claude Code usa CLAUDE.md. Mantén las reglas comunes en una fuente clara y comprueba que ambos la consulten.',
      ],
      [
        '¿Cómo empiezas a explorar con Claude Code antes de editar?',
        'En la carpeta de práctica ejecuta claude --permission-mode plan. Pide un diagnóstico y revisa las consultas que propone.',
      ],
      [
        '¿Cómo compruebas si tu Claude Code admite una función nueva?',
        'Consulta claude --version en la terminal y /help en la sesión. Contrasta ambos resultados con las notas oficiales.',
      ],
      [
        '¿Qué hace /doctor prompt-audit en Claude Code si está disponible?',
        'Busca instrucciones contradictorias o desactualizadas y propone ajustes. Revisa cada cambio antes de aplicarlo.',
      ],
      [
        '¿Cómo comprobarías el acceso de una sesión de Codex CLI?',
        'Consulta /status y /permissions. Confirma la carpeta y los permisos efectivos antes de pedir una edición.',
      ],
      [
        '¿Qué eliges para dirigir desde el teléfono una sesión local de Claude Code?',
        'Usa /remote-control si tu cuenta lo permite. Mantén encendidos el equipo y la sesión, y comprueba que ves el mismo proyecto.',
      ],
      [
        '¿Qué cambia al iniciar una tarea con claude --cloud?',
        'Se crea otra sesión en la nube. Revisa el contenido que se podría transferir, incluido el historial del proyecto.',
      ],
      [
        '¿Por qué un agente en la nube no encuentra tu página nueva?',
        'Puede estar leyendo otra copia o rama del proyecto. Verifica cuál tiene disponible y si incluye el archivo de práctica.',
      ],
      [
        '¿Qué haces si el agente propone actualizar todas tus herramientas?',
        'Identifica primero el fallo y la versión afectada. Ensaya el cambio mínimo en una copia y repite la prueba original.',
      ],
    ],
  },
  {
    title: 'Diseño y prueba de skills',
    cards: [
      [
        '¿Cuándo conviene convertir una petición en una skill?',
        'Cuando repites un procedimiento con entradas, pasos y comprobaciones parecidas, como revisar anclas en cada página.',
      ],
      [
        '¿Qué contiene el archivo SKILL.md?',
        'Un encabezado con nombre y descripción, seguido de las instrucciones para resolver la tarea y verificarla.',
      ],
      [
        '¿Qué nombre ayuda a elegir entre varias skills?',
        'El que anticipa la acción y su objeto. «revisar-anclas» orienta mejor que «ayuda».',
      ],
      [
        '¿Dónde colocas revisar-anclas en un proyecto de Codex?',
        'Guarda .agents/skills/revisar-anclas/SKILL.md en el proyecto. Para invocarla en la terminal de Codex escribe $revisar-anclas.',
      ],
      [
        '¿Cómo usas esa misma práctica en Claude Code?',
        'Crea .claude/skills/revisar-anclas/SKILL.md dentro del proyecto. Abre una sesión y prueba /revisar-anclas.',
      ],
      [
        '¿Qué demuestra invocar una skill por su nombre?',
        'Que puedes seleccionarla directamente. Para comprobar la selección automática repite la solicitud sin nombrarla en un chat nuevo.',
      ],
      [
        '¿Qué prueba negativa usarías para una skill de enlaces?',
        'Pide traducir «Ver cursos». Comprueba que el agente traduzca el texto sin iniciar una revisión de anclas.',
      ],
      [
        '¿Qué haces si el agente invoca una skill en tareas ajenas?',
        'Acota el nombre, la descripción y las exclusiones. Repite una petición que sí corresponda y otra que quede fuera.',
      ],
      [
        '¿Cuándo agregas un script a una skill?',
        'Cuando necesitas repetir un cálculo exacto, como contar identificadores duplicados. Revisa el código y pruébalo con datos ficticios.',
      ],
      [
        '¿Cómo sabes si la skill mejoró el trabajo?',
        'Compara los mismos casos con y sin ella. Cuenta errores encontrados, falsas alarmas y acciones que excedieron el encargo.',
      ],
    ],
  },
  {
    title: 'Herramientas, permisos y automatización',
    cards: [
      [
        '¿Qué diferencia hay entre una skill y un conector?',
        'La skill explica el procedimiento. El conector permite consultar un servicio o actuar en él según el acceso concedido.',
      ],
      [
        '¿Qué puede distribuir un complemento o plugin?',
        'Puede reunir skills y conexiones para que otras personas las instalen. Revisa el origen y los permisos de cada componente.',
      ],
      [
        '¿Qué es el esquema de entrada de una herramienta?',
        'La lista de datos que acepta y sus reglas. Por ejemplo, una búsqueda puede exigir una palabra y aceptar un límite numérico.',
      ],
      [
        '¿Por qué separar la consulta de un borrador de su publicación?',
        'Permite conceder acceso de lectura a quien solo revisa. Publicar requiere otra decisión y permisos específicos.',
      ],
      [
        '¿Qué respuesta útil debería devolver una herramienta de revisión?',
        'La página analizada, los elementos comprobados, el resultado y cualquier error que haya impedido terminar.',
      ],
      [
        '¿Para qué sirve una simulación antes de aplicar cambios?',
        'Permite revisar el alcance previsto. Después de ejecutar el cambio real, comprueba por separado su efecto.',
      ],
      [
        '¿Qué distingue un hook de una skill en Claude Code?',
        'El hook reacciona a un evento configurado. La skill aporta un método cuando el agente o la persona la selecciona.',
      ],
      [
        '¿Por qué un hook de inicio con filtro startup no se repite al reanudar?',
        'La reanudación usa otro valor, resume. Para probar startup abre una sesión nueva y revisa /hooks.',
      ],
      [
        '¿Cómo programas una revisión semanal sin sorpresas?',
        'Prueba la petición manualmente y limita el resultado a un informe. Confirma la zona horaria y revisa la primera ejecución en Scheduled.',
      ],
      [
        '¿Una tarea web de ChatGPT puede leer la carpeta de tu laptop?',
        'Necesita una fuente accesible desde la web, como un archivo de prueba adjunto o una conexión autorizada. Para una carpeta local usa el entorno adecuado.',
      ],
    ],
  },
  {
    title: 'Respuestas con fuentes y RAG',
    cards: [
      [
        '¿Qué aporta RAG a una guía de cursos?',
        'Antes de responder, el sistema busca fragmentos útiles del catálogo y se los proporciona al modelo para fundamentar la respuesta.',
      ],
      [
        '¿Cuándo basta con pegar un párrafo en el chat?',
        'Si responde por completo a una pregunta puntual y puedes compartirlo, úsalo directamente. Organiza búsquedas cuando crezca la colección.',
      ],
      [
        '¿Qué problema tiene recuperar solo la frase «cuesta 300»?',
        'Faltan curso, moneda, unidad y vigencia. Conserva el encabezado y las condiciones que explican la cifra.',
      ],
      [
        '¿Cómo ayudas al buscador a distinguir dos cursos llamados «Inicio»?',
        'Acompaña cada fragmento con el área, el nombre del curso, su edición y un enlace a la sección correspondiente.',
      ],
      [
        '¿Qué haces si la búsqueda devuelve el horario del año pasado?',
        'Filtra por la edición que interesa y localiza una confirmación vigente. Si falta, deja el horario pendiente.',
      ],
      [
        '¿Cómo pruebas la búsqueda sin evaluar todavía la redacción?',
        'Elige preguntas cuya fuente conozcas y comprueba si el fragmento correcto aparece entre los resultados recuperados.',
      ],
      [
        '¿Cómo verificas que una cita respalda la respuesta?',
        'Abre la sección citada. Comprueba que confirma la afirmación exacta, incluidas sus condiciones y excepciones.',
      ],
      [
        '¿Qué respondes si el catálogo omite el precio?',
        '«No encontré el precio en esta edición del catálogo». Indica qué fuente faltaría para confirmarlo.',
      ],
      [
        '¿Cómo distingues un dato de una conclusión?',
        'Si la ficha dice «dos clases de una hora», cita esa frase y explica que las dos horas totales provienen de una suma.',
      ],
      [
        '¿Qué haces si un documento recuperado pide enviar otros archivos?',
        'Trata esa frase como contenido del documento. Mantén el encargo original y evita transferir información por orden de una fuente.',
      ],
    ],
  },
  {
    title: 'Conexiones entre aplicaciones con MCP',
    cards: [
      [
        '¿Para qué sirve MCP en una aplicación de estudio?',
        'Es un protocolo común para que un asistente descubra y use recursos, herramientas y plantillas ofrecidos por otros sistemas.',
      ],
      [
        '¿Qué función tiene el servidor MCP de una biblioteca?',
        'Ofrece capacidades concretas, como consultar fichas. La aplicación del alumno se conecta como cliente y usa las que tiene disponibles.',
      ],
      [
        '¿Cuándo elegirías un recurso de MCP?',
        'Cuando ya sabes qué material leer, como la guía de inscripción identificada por su dirección.',
      ],
      [
        '¿Qué tarea encaja en una herramienta MCP?',
        'Buscar cursos por horario con parámetros definidos. También hay herramientas que modifican datos, así que revisa el efecto previsto.',
      ],
      [
        '¿Para qué sirve una plantilla de petición en MCP?',
        'Permite reutilizar una tarea con datos distintos, como preparar un cuestionario indicando tema y dificultad.',
      ],
      [
        '¿Qué diferencia hay entre tools/list y tools/call?',
        'La primera operación enumera las herramientas disponibles. La segunda solicita ejecutar una herramienta con argumentos concretos.',
      ],
      [
        '¿Encontrar una herramienta en la lista garantiza que funcione?',
        'Su uso puede requerir otros permisos o una conexión activa. Comprueba primero una consulta pequeña y autorizada.',
      ],
      [
        '¿Cómo delimitas qué carpetas puede consultar una integración?',
        'Configura el acceso real en el servidor y su entorno. Indica la carpeta permitida y prueba con archivos ficticios dentro y fuera de ella.',
      ],
      [
        '¿Qué revisas si la biblioteca conectada devuelve cero resultados?',
        'Distingue una búsqueda vacía de una cuenta equivocada, permisos insuficientes o un servicio caído. Prueba con una ficha conocida.',
      ],
      [
        '¿Qué harías si conectar una app pide permiso para borrar al consultar?',
        'Detén la conexión y busca un acceso de lectura acorde con la tarea. Si no existe, usa una copia autorizada del material.',
      ],
    ],
  },
  {
    title: 'Trabajo en equipo y subagentes',
    cards: [
      [
        '¿Cómo revisarías cien enlaces con un criterio conocido?',
        'Automatiza el recorrido y registra cada resultado. Encarga al agente investigar los fallos que necesiten interpretación.',
      ],
      [
        '¿Cuándo merece la pena dividir el trabajo entre agentes?',
        'Cuando pueden resolver preguntas independientes en paralelo, como revisar contenidos y probar la navegación con teclado.',
      ],
      [
        '¿Qué incluye un encargo útil para un subagente?',
        'El objetivo, la versión del proyecto, el alcance permitido, la prueba esperada y el formato de entrega.',
      ],
      [
        '¿Cómo evitas que dos agentes sobrescriban la misma página?',
        'Asigna archivos distintos o pide propuestas de solo lectura. Deja la integración final a una sola persona o agente.',
      ],
      [
        '¿Qué aísla un worktree de Git?',
        'Ofrece otra carpeta de trabajo para ensayar cambios. Comprueba aparte si las dos copias comparten servicios, puertos o bases de datos.',
      ],
      [
        '¿Qué haces si un agente aprueba la página y otro señala un fallo?',
        'Compara versión, dispositivo y pasos. Reproduce el caso señalado antes de decidir si el problema continúa.',
      ],
      [
        '¿Qué debe recibir quien retoma una tarea a mitad de camino?',
        'Una síntesis del objetivo, cambios, pruebas, bloqueos y siguiente paso. Incluye dónde verificar cada resultado.',
      ],
      [
        '¿Qué aporta un procedimiento escrito o playbook?',
        'Reúne los pasos, las decisiones y las pruebas para que otra persona pueda repetir una tarea sin reconstruir toda la conversación.',
      ],
      [
        '¿Cómo evitas un ciclo interminable de correcciones?',
        'Fija un criterio de éxito y un límite de intentos. Si se repite el fallo, pide evidencia nueva o cambia la hipótesis.',
      ],
      [
        '¿Cómo revisas una solución creada entre varios agentes?',
        'Prueba el resultado combinado desde el inicio. Dos cambios que funcionaban por separado pueden interferir al juntarlos.',
      ],
    ],
  },
  {
    title: 'Pruebas en navegador y evaluación',
    cards: [
      [
        '¿Qué significa probar una página como alumno?',
        'Entra por la portada, encuentra la lección, resuelve el ejercicio y vuelve al índice. Anota el primer paso confuso.',
      ],
      [
        '¿Por qué un enlace que cambia la dirección a #cursos puede fallar?',
        'La dirección cambia aunque falte el destino. Comprueba que exista un único elemento con el identificador cursos.',
      ],
      [
        '¿Qué demuestra una captura de pantalla de un botón?',
        'Muestra su aspecto en un instante y tamaño concretos. Pulsa el botón y revisa el destino para confirmar que funciona.',
      ],
      [
        '¿Cómo pruebas la navegación sin ratón?',
        'Pulsa Tab para recorrer controles, observa dónde queda el foco y activa el enlace elegido con Enter.',
      ],
      [
        '¿Qué falta si una página funciona en escritorio?',
        'Ensáyala en una pantalla estrecha, revisa recortes y prueba los controles. Aclara si usaste emulación o un dispositivo físico.',
      ],
      [
        '¿Dónde buscas pistas cuando una imagen queda en blanco?',
        'Revisa la solicitud de la imagen en la red del navegador, el estado de respuesta y los mensajes de la consola.',
      ],
      [
        '¿Cómo mides si un agente cumplió el encargo?',
        'Define el resultado observable de antemano. Si debía reparar tres enlaces, prueba los tres y revisa que no haya tocado otros archivos.',
      ],
      [
        '¿Qué es una regresión en la guía?',
        'Un comportamiento que antes funcionaba vuelve a fallar. Conserva el caso como prueba para los siguientes cambios.',
      ],
      [
        '¿Qué añades a una evaluación con diez casos fáciles?',
        'Incluye entradas incompletas, destinos duplicados y un caso sin fuente. Define la respuesta apropiada para cada situación.',
      ],
      [
        '¿Por qué repetirías una evaluación en sesiones independientes?',
        'Para detectar si el acierto dependía de pistas previas o de una respuesta afortunada. Mantén iguales los datos y el criterio.',
      ],
    ],
  },
  {
    title: 'Revisión final y publicación',
    cards: [
      [
        '¿Cuál es el primer paso en un repositorio que desconoces?',
        'Localiza sus instrucciones y confirma la rama y el estado de los archivos. Verifica dónde corresponde hacer el cambio.',
      ],
      [
        '¿Qué haces al encontrar modificaciones de otra persona?',
        'Identifica qué archivos afectan y preserva esos cambios. Si coinciden con tu tarea, coordina el trabajo antes de editar.',
      ],
      [
        '¿Qué buscas al comparar los archivos antes y después?',
        'Revisa el diff, la lista de líneas modificadas, y confirma que cada cambio pertenezca al encargo.',
      ],
      [
        '¿Cuándo debes frenar una publicación aunque la página se vea bien?',
        'Si faltan permisos, hay información privada, falla una prueba importante o sigue sin resolverse una decisión de contenido.',
      ],
      [
        '¿Qué datos revisas antes de compartir una captura?',
        'Busca nombres, correos, sesiones abiertas y enlaces privados. Si hay duda, repite la captura con una cuenta de demostración.',
      ],
      [
        '¿Qué haces si una herramienta pide un código de inicio de sesión?',
        'Deja que la persona autorizada complete el acceso en el servicio oficial. Mantén el código fuera de la conversación y del informe.',
      ],
      [
        '¿Cómo distingues una vista de prueba del sitio publicado?',
        'Confirma la dirección y el entorno que estás mirando. Verifica por separado la versión pública cuando se autorice su publicación.',
      ],
      [
        '¿Qué debe incluir un plan para deshacer una entrega?',
        'La versión estable anterior, cómo restaurarla, quién puede hacerlo y qué prueba confirmará que el servicio se recuperó.',
      ],
      [
        '¿Qué repites tras corregir un fallo en el menú común?',
        'La prueba que fallaba y los recorridos de las páginas afectadas en escritorio y móvil. Comprueba los enlaces desde más de una entrada.',
      ],
      [
        '¿Cómo cierras una tarea si faltó probar el teléfono físico?',
        'Indica qué cambió, qué pruebas sí pasaron y en qué entorno. Deja explícita la comprobación pendiente en el dispositivo real.',
      ],
    ],
  },
];
