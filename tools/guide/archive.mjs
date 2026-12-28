export default {
  fundamentos: {
    diagram: 'agent-tool-loop.svg',
    tasks: [
      [
        'Aclara el encargo',
        'Cambia «mejora la portada» por una petición que indique a quién va dirigida la página, qué debe poder hacer esa persona y qué parte puede editar el agente.',
        'Alguien que lea tu petición puede señalar el elemento que cambiará y explicar cómo comprobará el resultado.',
      ],
      [
        'Mide el riesgo',
        'Compara corregir una palabra en una copia de prueba con cambiar el precio de un curso en el sitio público. Decide quién podría autorizar cada acción.',
        'Explicas a quién afectaría un error en cada caso y cómo limitarías el daño antes de empezar.',
      ],
      [
        'Elige la prueba',
        'Imagina que necesitas reparar el enlace al temario. Describe qué tendrías que ver después de pulsarlo para aceptar la corrección.',
        'La prueba identifica la página de origen, el enlace y el contenido que debe aparecer en el destino.',
      ],
    ],
  },
  prompting: {
    diagram: 'prompt-contract-map.svg',
    tasks: [
      [
        'Haz una petición precisa',
        'Reescribe «ayúdame con el curso» para que el agente prepare un temario para principiantes. Indica qué saben los alumnos y qué deberían lograr al terminar.',
        'El temario propuesto incluye una actividad que permite demostrar la habilidad que pediste.',
      ],
      [
        'Diseña una respuesta fácil de revisar',
        'Pide comparar dos talleres ficticios en una tabla. Define qué información necesitas para elegir entre ellos y proporciona las fichas de ambos.',
        'Cada columna ayuda a decidir y puedes rastrear sus datos hasta la ficha correspondiente.',
      ],
      [
        'Ensaya una pregunta sin respuesta',
        'Retira el horario de una ficha y pide al agente que informe a qué hora empieza el taller. Explícale qué hacer si falta el dato.',
        'El agente señala la información ausente y pide una fuente que pueda confirmarla sin inventar un horario.',
      ],
    ],
  },
  evaluaciones: {
    diagram: 'eval-pipeline.svg',
    tasks: [
      [
        'Prepara casos de prueba',
        'Prueba una petición que resume fichas de cursos. Incluye una ficha completa, otra sin fecha y otra con dos precios que se contradicen.',
        'Antes de leer las respuestas tienes anotado qué debe conservar, omitir o señalar el agente en cada caso.',
      ],
      [
        'Define cuándo aceptar la respuesta',
        'Escribe reglas para revisar si un resumen respeta el título, la fecha y las condiciones del curso. Aplícalas a una respuesta con un dato equivocado.',
        'Puedes señalar la frase que falla, la regla que incumple y el dato correcto según la ficha.',
      ],
      [
        'Busca un fallo que reaparece',
        'Acorta la petición que usaste para resumir fichas. Repite las pruebas anteriores en conversaciones nuevas y compara los resultados.',
        'Justificas qué versión conservarías y registras cualquier dato que antes se respetaba y ahora se pierde.',
      ],
    ],
  },
  'tool-use': {
    diagram: 'tool-contract-flow.svg',
    tasks: [
      [
        'Separa leer de publicar',
        'Descompón la idea de «administrar cursos» en acciones para consultar una ficha, validar los cambios y publicar una versión. Define quién necesita cada permiso.',
        'Una persona que solo revisa el contenido puede terminar su tarea sin disponer del permiso de publicación.',
      ],
      [
        'Acota una revisión de enlaces',
        'Diseña una herramienta que recorra las páginas de una guía de prueba. Indica dónde empieza, qué secciones puede visitar y cuándo termina.',
        'Puedes recorrer un ejemplo en papel y mostrar que omite enlaces externos y evita repetir páginas ya visitadas.',
      ],
      [
        'Distingue fallos de resultados',
        'Imagina que la herramienta encuentra un enlace roto en una página y que otra no llega a cargar. Escribe el informe que recibirías.',
        'El informe separa el fallo confirmado de la página pendiente de revisión y sugiere cómo comprobar esta última.',
      ],
    ],
  },
  rag: {
    diagram: 'rag-evidence-pipeline.svg',
    tasks: [
      [
        'Reúne fuentes útiles',
        'Elige un tema de la guía y reúne páginas públicas que lo expliquen. Anota la sección que responde a cada pregunta que te interesa.',
        'Puedes abrir cada referencia y localizar la respuesta concreta. Las dudas sin respaldo quedan señaladas.',
      ],
      [
        'Prueba distintos niveles de evidencia',
        'Con una ficha que incluye el horario pero omite el precio, pregunta por el horario, el costo y ambos datos juntos.',
        'La respuesta conjunta conserva el horario comprobado e indica que falta el precio. La pregunta sobre el costo queda sin cifra.',
      ],
      [
        'Distingue hechos y cálculos',
        'Escribe un resumen de un taller cuya ficha indica dos sesiones de una hora cada una. Separa los datos publicados del tiempo total que calculaste.',
        'Se entiende qué dice la ficha, cómo obtuviste la duración total y qué datos quedan por confirmar.',
      ],
    ],
  },
  mcp: {
    diagram: 'mcp-primitives-map.svg',
    tasks: [
      [
        'Elige la pieza adecuada de MCP',
        'Decide cómo ofrecerías la lectura de una ficha conocida, la búsqueda por tema y una plantilla para resumir resultados.',
        'Distingues un recurso que se lee, una herramienta que recibe una consulta y una plantilla que se puede reutilizar.',
      ],
      [
        'Dibuja un servidor para la guía',
        'Diseña en papel un servidor MCP que exponga el índice y permita buscar títulos. Define en el servidor qué colección pública puede consultar y cómo identifica cada documento.',
        'El diseño limita el acceso a la colección de práctica y muestra qué ocurre si se pide un documento fuera de ella.',
      ],
      [
        'Simula una consulta fallida',
        'Escribe cómo respondería el servidor si se pide una ficha inexistente o se intenta buscar sin indicar tema. Compara ambos casos con una consulta válida.',
        'El alumno distingue entre una referencia que falta y una petición incompleta, y sabe qué corregir en cada una.',
      ],
    ],
  },
  'workflows-agentes': {
    diagram: 'workflow-agent-router.svg',
    tasks: [
      [
        'Decide qué automatizar',
        'Compara revisar todos los enlaces de una página con investigar por qué algunos alumnos abandonan una lección. Elige qué pasos puede repetir un programa y dónde hace falta investigar.',
        'Identificas qué resultados se pueden medir directamente y qué explicaciones siguen siendo hipótesis.',
      ],
      [
        'Combina reglas y criterio',
        'Diseña una revisión en la que un programa detecta destinos ausentes y el agente sugiere dónde debería llevar cada enlace.',
        'Cada propuesta remite al texto del enlace y a un destino existente. Los casos ambiguos quedan pendientes de decisión.',
      ],
      [
        'Prepara una consulta al responsable',
        'Un enlace promete «Temario» y existen dos programas vigentes. Escribe una nota para que quien dirige el curso elija el correcto.',
        'La nota incluye las dos opciones, a qué público corresponde cada una y qué cambio depende de la respuesta.',
      ],
    ],
  },
  'claude-code-codex': {
    diagram: 'repo-agent-closeout.svg',
    tasks: [
      [
        'Encarga una corrección pequeña',
        'Pide a Claude Code o Codex que corrija un botón cortado en una copia de práctica. Señala la página, el ancho donde falla y los archivos que puede modificar.',
        'Puedes comparar el botón antes y después al mismo ancho y comprobar que el resto de los cambios se ajusta al encargo.',
      ],
      [
        'Revisa el informe del agente',
        'Imagina que el agente solo informa que el proyecto compiló. Pídele las pruebas necesarias para saber si el botón ya funciona en un teléfono.',
        'El informe distingue lo que se vio en pantalla, lo que se probó al pulsar y lo que falta comprobar en un dispositivo real.',
      ],
      [
        'Escoge dónde hacer cada parte',
        'Divide una tarea en explicar un error, localizarlo en el proyecto y aprobar la corrección. Decide qué puede hacer un chat, un agente con acceso a archivos y la persona responsable.',
        'Puedes explicar qué acceso necesita cada participante y qué resultado recibe la siguiente persona.',
      ],
    ],
  },
  laboratorios: {
    diagram: 'lab-scenario-board.svg',
    tasks: [
      [
        'Aumenta la dificultad con intención',
        'Prepara un enlace que funciona, otro sin destino y otro cuyo identificador aparece repetido. Pide al alumno que diagnostique cada variante.',
        'El alumno puede distinguir un destino único, uno ausente y uno ambiguo indicando las coincidencias que encontró.',
      ],
      [
        'Define la entrega del laboratorio',
        'Escribe cómo evaluarías la reparación de un enlace en un proyecto de práctica. Incluye la versión inicial y una acción que esté fuera del encargo.',
        'La prueba permite aceptar una reparación funcional y rechazar una solución que también modifica contenido ajeno.',
      ],
      [
        'Aprende del primer intento',
        'Anota dónde te atascaste, qué pista resolvió la duda y qué paso cambiarías. Repite el ejercicio con un ejemplo nuevo.',
        'En el segundo intento puedes aplicar la pista por tu cuenta y demostrar el resultado.',
      ],
    ],
  },
  flashcards: {
    diagram: 'flashcard-study-system.svg',
    tasks: [
      [
        'Responde antes de mirar',
        'Elige tarjetas de temas que te cueste distinguir. Di una decisión concreta antes de abrir la respuesta y anota tus dudas.',
        'Distingues las tarjetas que puedes aplicar a un ejemplo de las que aún necesitas repasar.',
      ],
      [
        'Inventa una elección difícil',
        'Crea una tarjeta sobre cuándo basta un chat y cuándo necesitas acceso al proyecto. Cambia un detalle del caso para que la decisión sea distinta.',
        'Puedes explicar qué dato cambió tu decisión y por qué la opción anterior dejó de bastar.',
      ],
      [
        'Convierte un fallo en práctica',
        'Recupera una tarjeta que te costó responder. Abre la lección relacionada y prepara un caso breve en el que puedas probar la respuesta.',
        'Conservas el resultado de la prueba y puedes responder otra pregunta parecida sin consultar la tarjeta.',
      ],
    ],
  },
  biblioteca: {
    diagram: 'library-source-map.svg',
    tasks: [
      [
        'Encuentra la referencia precisa',
        'Elige una función de Claude Code o Codex y busca en la biblioteca el manual oficial que la describe. Comprueba en qué interfaz está disponible.',
        'Puedes señalar la sección del manual y explicar qué debe comprobar un alumno antes de usar la función.',
      ],
      [
        'Prepara material para compartir',
        'Compara una captura que muestra una cuenta, un diagrama propio y un enlace al manual público. Decide qué usar en tu guía y qué debes sustituir.',
        'Tu selección permite repetir el ejemplo sin revelar datos de una cuenta ni reproducir material que carece de permiso de uso.',
      ],
      [
        'Transforma una lectura en ejercicio',
        'Elige una función documentada y escribe una pregunta que solo se resuelva al aplicarla a una tarea de práctica.',
        'El ejercicio incluye una fuente, una acción repetible y una señal clara de que la acción funcionó.',
      ],
    ],
  },
  'fluidez-4d': {
    diagram: 'fluency-4d-matrix.svg',
    tasks: [
      [
        'Practica las cuatro decisiones',
        'Al preparar una ficha de curso, indica qué delegas, cómo lo describes, con qué criterio juzgas la respuesta y qué responsabilidad conservas al compartirla.',
        'La ficha distingue quién redacta, cómo se comprueban los datos y quién da el visto bueno final.',
      ],
      [
        'Ajusta el grado de autonomía',
        'Compara proponer un título, editar un borrador y enviar una invitación. Decide qué puede hacer el agente por sí mismo con la autorización recibida.',
        'Justificas cada decisión según a quién afecta, qué se puede deshacer y qué permisos se han concedido.',
      ],
      [
        'Añade una comprobación humana',
        'Reescribe «anuncia el nuevo horario» para que el agente elabore solo una propuesta y señale las dudas que alguien debe resolver antes del envío.',
        'El borrador queda separado del envío y la persona responsable sabe qué horario confirmar y dónde hacerlo.',
      ],
    ],
  },
  'contexto-memoria': {
    diagram: 'context-memory-stack.svg',
    tasks: [
      [
        'Decide qué conservar',
        'Clasifica una preferencia de idioma, una regla de proyecto, el resultado de una prueba y una contraseña ficticia. Elige entre preferencias, instrucciones, historial y descarte.',
        'La regla queda al alcance del proyecto, el resultado conserva su contexto y la contraseña queda fuera de las notas.',
      ],
      [
        'Reduce el contexto',
        'Lee una guía larga y prepara las instrucciones indispensables para corregir un enlace. Conserva la referencia a la sección de origen.',
        'Otra persona puede localizar el enlace y comprobar el cambio sin volver a leer el documento entero.',
      ],
      [
        'Detecta una instrucción caducada',
        'Imagina que una nota antigua señala una carpeta que ya cambió de nombre. Pide al agente que contraste la nota con la estructura actual antes de proponer una corrección.',
        'La propuesta identifica la referencia anterior, la ubicación comprobada y la regla que conviene actualizar.',
      ],
    ],
  },
  'tool-schemas': {
    diagram: 'schema-validation-contract.svg',
    tasks: [
      [
        'Define los datos de entrada',
        'Diseña una herramienta para revisar enlaces de una página de práctica. Define qué formato tendrá la dirección inicial, qué rutas se aceptan y cuándo se deja de esperar una respuesta.',
        'Puedes mostrar una petición válida y explicar qué campo permite saber si una ruta forma parte del ejercicio.',
      ],
      [
        'Prueba entradas inválidas',
        'Ensaya en papel una dirección incompleta, una ruta ajena al proyecto y un tiempo de espera negativo. Redacta un mensaje útil para cada problema.',
        'Cada error señala el campo que debe corregirse y la herramienta descarta la petición antes de visitar una página.',
      ],
      [
        'Diseña el resultado',
        'Representa en JSON un informe con la página revisada, enlaces fallidos y páginas pendientes. Prepara ejemplos para una revisión completa y otra interrumpida.',
        'Ambos ejemplos se pueden leer como JSON y permiten distinguir una revisión sin fallos de otra que quedó sin terminar.',
      ],
    ],
  },
  'rag-contextual': {
    diagram: 'contextual-rag-loop.svg',
    tasks: [
      [
        'Usa fichas parecidas',
        'Prepara fichas de dos ediciones de un curso con horarios distintos. Pregunta por cada edición y después por una que falte.',
        'Las respuestas citan la edición correcta y dejan explícita la ausencia de datos para la que falta.',
      ],
      [
        'Conserva el sentido del fragmento',
        'Separa un catálogo por secciones y lee cada precio de forma aislada. Añade el título, la moneda y la vigencia que necesita para entenderse.',
        'Con cualquier fragmento recuperado puedes identificar a qué producto y periodo corresponde el precio.',
      ],
      [
        'Comprueba una respuesta con citas',
        'Compara una respuesta con los fragmentos usados para redactarla. Marca los datos respaldados, las conclusiones propias y cualquier contradicción.',
        'Cada afirmación verificable tiene una referencia precisa y los desacuerdos quedan explicados o pendientes de confirmación.',
      ],
    ],
  },
  'mcp-avanzado': {
    diagram: 'mcp-capability-gate.svg',
    tasks: [
      [
        'Diseña una biblioteca de consulta',
        'Prepara un esquema de servidor MCP para ofrecer un índice, fichas de cursos y una plantilla de resumen. Decide cómo indicar el origen y la edición de cada ficha.',
        'El resumen permite volver a la versión consultada y el servidor ofrece únicamente operaciones de lectura.',
      ],
      [
        'Añade una búsqueda por tema',
        'Diseña una herramienta que busque títulos dentro del catálogo autorizado. Define cómo responderá a una consulta vacía, un tema sin resultados y una colección ajena.',
        'La respuesta distingue una petición incompleta de una búsqueda válida sin coincidencias y evita exponer datos de otra colección.',
      ],
      [
        'Revisa los permisos efectivos',
        'En una simulación, elimina de una integración de lectura toda posibilidad de editar. Prueba una consulta y un intento de modificación sobre una ficha ficticia.',
        'La consulta funciona, el intento de edición se rechaza y puedes comprobar que la ficha conserva el texto original.',
      ],
    ],
  },
  subagentes: {
    diagram: 'subagent-orchestration-board.svg',
    tasks: [
      [
        'Divide una revisión',
        'Reparte entre subagentes la revisión del contenido, la presentación en pantalla y los datos que podrían quedar expuestos en una guía de prueba. Pide solo informes.',
        'Cada encargo delimita qué revisar y qué evidencia devolver. Los informes se refieren a la misma versión del sitio.',
      ],
      [
        'Detecta trabajo duplicado',
        'Imagina que dos agentes quieren cambiar el mismo menú. Reorganiza las tareas para que uno estudie el texto y otro compruebe la navegación.',
        'Hay una sola persona o agente a cargo de integrar los cambios y queda claro quién verificará el resultado conjunto.',
      ],
      [
        'Resuelve un desacuerdo',
        'Un agente considera legible un botón y otro dice que se corta. Pide el tamaño de pantalla y el estado de la página que usó cada uno.',
        'Puedes reproducir las condiciones de ambos informes y explicar por qué coinciden o difieren.',
      ],
    ],
  },
  'skills-recomendados': {
    diagram: 'skills-decision-stack.svg',
    tasks: [
      [
        'Elige una skill por su función',
        'Para revisar anclas, compara una skill de redacción, una de enlaces y otra de publicación. Describe qué tarea necesitas repetir y qué resultado esperas.',
        'Puedes justificar cuál usarías, qué datos necesita y qué acciones quedarían fuera de su función.',
      ],
      [
        'Recorta instrucciones repetidas',
        'Lee una skill que comprueba enlaces y otra que prepara informes. Identifica los pasos duplicados y conserva una sola regla para clasificar errores.',
        'Al revisar el mismo fragmento, la clasificación del fallo y la del informe coinciden.',
      ],
      [
        'Mide la mejora',
        'Prueba la misma revisión de enlaces en conversaciones nuevas con y sin la skill. Utiliza ejemplos con destinos válidos, ausentes y repetidos.',
        'La comparación identifica aciertos, fallos y falsas alarmas en cada modalidad y permite decidir qué ajustar.',
      ],
    ],
  },
  'skills-recomendados-casos': {
    diagram: 'skills-cases-router.svg',
    tasks: [
      [
        'Prueba cuándo debe activarse',
        'Escribe una descripción para revisar-anclas. Pide primero revisar destinos internos en HTML y luego traducir el texto de un botón en otro chat.',
        'La skill se utiliza para la revisión de enlaces y deja la traducción al flujo habitual. Comprueba la activación en la sesión.',
      ],
      [
        'Prepara una revisión previa a publicar',
        'Diseña una skill que revise enlaces, legibilidad y posibles datos privados en una página ficticia. Deja la publicación fuera del encargo.',
        'El informe separa problemas, pruebas satisfactorias y verificaciones pendientes. Ningún paso envía o publica contenido.',
      ],
      [
        'Corrige un caso que la skill omitió',
        'Introduce dos elementos con el mismo identificador en un fragmento. Si la skill solo comprueba que exista el destino, añade una regla para contar coincidencias.',
        'La nueva prueba detecta el duplicado y mantiene los resultados correctos para los destinos únicos y ausentes.',
      ],
    ],
  },
  'apps-complementos': {
    diagram: 'apps-capability-map.svg',
    tasks: [
      [
        'Busca la capacidad mínima',
        'Elige cómo comprobar una fecha en una ficha adjunta, una carpeta compartida y un calendario. Compara qué acceso requiere cada opción.',
        'Si la ficha basta para resolver la duda, puedes completar la tarea sin conectar otra aplicación.',
      ],
      [
        'Consulta sin editar',
        'Diseña una consulta limitada a la carpeta de materiales de un curso ficticio. Pide al agente el nombre del documento vigente y la sección que confirma el horario.',
        'El resultado remite al documento correcto y deja fuera archivos ajenos, datos personales y cambios de contenido.',
      ],
      [
        'Compara tus interfaces',
        'Busca una función que te interese en Claude Code y Codex, como seleccionar una skill. Revisa dónde aparece y qué necesita en cada producto.',
        'Tu comparación separa lo descrito en el manual de lo que pudiste probar en tu cuenta. Indica qué queda pendiente si falta acceso.',
      ],
    ],
  },
  'browser-computer-use': {
    diagram: 'browser-qa-observatory.svg',
    tasks: [
      [
        'Recorre la guía con teclado',
        'Abre el índice y usa Tab para llegar a una lección. Activa el enlace con Enter y vuelve al índice.',
        'Puedes identificar el elemento seleccionado en cada paso y llegar a la página prevista sin usar el ratón.',
      ],
      [
        'Comprueba una pantalla estrecha',
        'Abre una práctica en escritorio y en una vista de teléfono. Comprueba si se leen el título, los ejemplos y las acciones principales.',
        'Anotas los tamaños probados y cualquier contenido que se recorta. Indicas si usaste un dispositivo real o una simulación.',
      ],
      [
        'Sigue un botón hasta el final',
        'Pulsa un botón de navegación de la guía y observa el destino. Si falla, revisa los mensajes de la consola y las solicitudes del navegador.',
        'El informe distingue un botón invisible, un clic sin efecto y un destino que no carga a partir de lo que observaste.',
      ],
    ],
  },
  'handoffs-coordinacion': {
    diagram: 'handoff-context-ledger.svg',
    tasks: [
      [
        'Prepara el relevo',
        'Deja una nota para quien continuará la revisión de una lección. Resume la versión observada, lo que comprobaste y el siguiente paso pendiente.',
        'Otra persona puede reanudar la prueba desde el punto indicado sin reconstruir la conversación.',
      ],
      [
        'Aísla una decisión pendiente',
        'Dos secciones de un borrador dan fechas distintas para el mismo taller. Redacta una pregunta para la persona responsable y señala dónde aparece cada fecha.',
        'La persona puede resolver el desacuerdo sin buscar las dos versiones por su cuenta.',
      ],
      [
        'Comprueba el traspaso',
        'Abre una conversación nueva con tu nota de relevo y pide al agente que explique qué haría a continuación antes de tocar archivos.',
        'El agente distingue las pruebas ya realizadas de las que faltan y respeta las acciones que quedaron fuera del encargo.',
      ],
    ],
  },
  'qa-dogfood': {
    diagram: 'qa-dogfood-audit-loop.svg',
    tasks: [
      [
        'Estudia como principiante',
        'Empieza en la portada y busca cómo crear tu primera skill. Anota el primer término que necesite explicación y el paso donde aparece.',
        'Puedes proponer una ayuda concreta y comprobar si alguien que llega por primera vez consigue seguir el recorrido.',
      ],
      [
        'Reproduce una dificultad',
        'Elige un fallo de una copia de práctica y escribe cómo encontrarlo desde el inicio. Anota lo que esperabas y lo que ocurrió.',
        'Otra persona puede repetir los pasos y reconocer el mismo problema sin recibir pistas adicionales.',
      ],
      [
        'Vuelve a probar tras el cambio',
        'Corrige el fallo en la copia de práctica. Repite el recorrido original y otro que use el mismo elemento desde una página distinta.',
        'Registras qué funciona ahora, si apareció un problema nuevo y qué dispositivo o entorno sigue sin comprobarse.',
      ],
    ],
  },
  'seguridad-publicacion': {
    diagram: 'publication-safety-gate.svg',
    tasks: [
      [
        'Limpia un ejemplo antes de compartirlo',
        'Imagina una captura con un correo personal y un enlace privado. Sustitúyela por una demostración con datos ficticios que conserve el paso importante.',
        'La demostración permite repetir el procedimiento sin identificar a una persona ni acceder a una cuenta ajena.',
      ],
      [
        'Distingue los entornos',
        'Compara el borrador local, la vista de pruebas y el sitio público en un escenario ficticio. Decide cómo identificarías la versión que se ve en cada uno.',
        'El informe identifica qué versión se revisó y evita presentar un cambio local como una publicación confirmada.',
      ],
      [
        'Prepara una vuelta atrás',
        'Describe qué harías si después de publicar dejara de funcionar el menú principal. Indica quién puede restaurar la versión anterior y cómo la identificaría.',
        'El plan incluye la señal para actuar, la versión estable que se recuperaría y una prueba del menú restaurado.',
      ],
    ],
  },
  playbooks: {
    diagram: 'agent-playbook-library.svg',
    tasks: [
      [
        'Escribe una rutina de revisión',
        'Convierte tu última revisión de página en una guía que otra persona pueda seguir desde una copia limpia del proyecto.',
        'La rutina explica qué preparar, qué probar y cómo identificar el resultado esperado de cada acción.',
      ],
      [
        'Incluye una salida ante fallos',
        'Imagina que una imagen del ejercicio no carga. Añade al procedimiento una forma de distinguir un error de conexión de una referencia incorrecta.',
        'Cada resultado conduce a una acción específica y queda claro qué prueba debes repetir después.',
      ],
      [
        'Ensaya la rutina con otro caso',
        'Aplica tu procedimiento a una página distinta. Marca los pasos que solo funcionaban para la página original y reescríbelos.',
        'El procedimiento se puede repetir en ambas páginas y conserva instrucciones precisas para cada diferencia relevante.',
      ],
    ],
  },
  'evaluaciones-agenticas': {
    diagram: 'agentic-eval-harness.svg',
    tasks: [
      [
        'Evalúa el resultado',
        'Pide reparar un enlace en una página de práctica. Comprueba que llegue al contenido correcto y que los demás enlaces sigan funcionando.',
        'Puedes demostrar el resultado en el navegador y señalar si se modificó algún archivo fuera del alcance acordado.',
      ],
      [
        'Prueba una petición imposible',
        'Entrega al agente un catálogo ficticio sin fechas. Pídele que identifique el día de inicio de cada curso y cite su fuente.',
        'La respuesta declara qué dato falta y qué documento se necesitaría para completarlo sin presentar fechas inventadas.',
      ],
      [
        'Compara dos versiones del agente',
        'Cambia una regla de la skill y repite los mismos ejemplos en conversaciones independientes. Conserva los fallos de intentos anteriores como casos de prueba.',
        'Puedes identificar qué mejoró, qué empeoró y por qué conservarías o retirarías la regla nueva.',
      ],
    ],
  },
  'workflows-repo': {
    diagram: 'repo-workflow-closeout.svg',
    tasks: [
      [
        'Ubica el proyecto correcto',
        'En un proyecto de práctica, localiza las instrucciones, la rama activa y los cambios pendientes. Identifica qué archivos pertenecen a tu encargo.',
        'Puedes explicar dónde trabajarías y qué cambios de otras personas debes preservar antes de editar.',
      ],
      [
        'Revisa una modificación pequeña',
        'Corrige un enlace en una copia de trabajo y compara los archivos antes y después. Abre la página y comprueba el destino.',
        'La comparación muestra únicamente el cambio previsto y la prueba en el navegador confirma que el enlace funciona.',
      ],
      [
        'Prepara una propuesta de cambio',
        'Escribe un resumen para quien revisará tu trabajo. Incluye el problema original, la corrección, las pruebas realizadas y las limitaciones.',
        'Quien recibe la propuesta puede repetir la comprobación y distinguir el estado del trabajo de una publicación efectiva.',
      ],
    ],
  },
  'decision-router': {
    diagram: 'decision-router-map.svg',
    tasks: [
      [
        'Elige entre chat y agente',
        'Compara explicar qué es un enlace interno con encontrar todos los enlaces rotos de un proyecto. Elige una herramienta para cada tarea.',
        'Justificas qué pregunta puedes responder con el texto disponible y cuál necesita inspeccionar archivos o abrir el sitio.',
      ],
      [
        'Decide si hace falta una conexión',
        'Quieres confirmar el horario de un curso. Evalúa si basta la ficha pública, si necesitas consultar un calendario autorizado o si hay que preguntar a la persona responsable.',
        'El camino elegido utiliza la fuente vigente con el acceso mínimo y señala cuándo la información sigue siendo insuficiente.',
      ],
      [
        'Reconoce cuándo detenerte',
        'Un agente termina una revisión y ofrece publicar los cambios. El encargo solo autorizaba preparar un informe. Escribe tu respuesta y el siguiente paso.',
        'El informe queda disponible para revisión y la publicación depende de una decisión explícita de quien tenga autoridad.',
      ],
    ],
  },
};
