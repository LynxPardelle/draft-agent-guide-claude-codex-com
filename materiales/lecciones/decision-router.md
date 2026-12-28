# Qué herramienta necesitas para cada tarea

Elige entre una conversación, un agente con archivos, una conexión a otro servicio, un navegador o una decisión humana.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## ¿La información necesaria ya está en el mensaje?

Si ya pegaste el texto de un anuncio y su ficha, puedes pedir una revisión en un chat. Para confirmar que la versión publicada coincide, hace falta observar el sitio. La elección depende de la evidencia que necesitas entregar.

1. Para explicar, traducir o comparar fragmentos aportados, empieza con una conversación.
2. Para localizar dónde se genera el anuncio en un proyecto, usa Claude Code o Codex con acceso autorizado a esos archivos.
3. Para verificar el resultado que verá una persona, abre la ruta en un navegador y reproduce la acción.

## ¿Necesitas datos de otro servicio?

Un conector puede consultar una fuente externa. MCP es un protocolo que permite conectar aplicaciones de IA con herramientas y datos. La conexión concreta determina qué puede consultar o modificar el asistente. Para revisar una ficha puede bastar un fragmento público o una consulta de lectura.

1. Elige el acceso mínimo que responda la pregunta y comprueba que corresponde a la cuenta y fuente previstas.
2. Si falta acceso, usa un ejemplo inventado para avanzar en el formato y deja la verificación real como pendiente.
3. Si hay dos revisiones independientes, reparte una por agente. Reúne los resultados antes de editar.

## ¿Quién debe tomar la decisión?

El agente puede comparar dos programas de curso, detectar una contradicción y preparar una pregunta. Cuando ninguna fuente tiene prioridad, quien organiza el curso debe resolverla. Una aprobación de contenido tampoco implica permiso para enviar una invitación.

Prueba de selección antes de conectar herramientas

~~~text
Clasifica estas tareas según la herramienta mínima necesaria. Comparar dos párrafos que ya pegué. Localizar un título en el proyecto. Confirmar que un botón abre el programa. Consultar el calendario autorizado. Resolver dos horarios oficiales contradictorios. Para cada tarea indica la evidencia esperada y cuándo detenerte. No ejecutes acciones.
~~~

## Práctica

La IA puede consultar el calendario, pero quieres mover el curso de día y avisar al grupo. ¿Qué haces primero?

### Pista

Consultar, modificar y enviar son tres acciones con consecuencias diferentes.

### Respuesta de referencia

Consulta solo la disponibilidad autorizada y prepara opciones. Confirma la fecha con la persona responsable. Antes de editar el calendario o enviar un aviso, verifica que cada acción esté autorizada y que el evento, el texto y los destinatarios correspondan a la decisión.

## Más ejercicios

### Elige entre chat y agente

Compara explicar qué es un enlace interno con encontrar todos los enlaces rotos de un proyecto. Elige una herramienta para cada tarea.

Justificas qué pregunta puedes responder con el texto disponible y cuál necesita inspeccionar archivos o abrir el sitio.

### Decide si hace falta una conexión

Quieres confirmar el horario de un curso. Evalúa si basta la ficha pública, si necesitas consultar un calendario autorizado o si hay que preguntar a la persona responsable.

El camino elegido utiliza la fuente vigente con el acceso mínimo y señala cuándo la información sigue siendo insuficiente.

### Reconoce cuándo detenerte

Un agente termina una revisión y ofrece publicar los cambios. El encargo solo autorizaba preparar un informe. Escribe tu respuesta y el siguiente paso.

El informe queda disponible para revisión y la publicación depende de una decisión explícita de quien tenga autoridad.

## Fuentes

- [MCP · Introducción al protocolo](https://modelcontextprotocol.io/docs/getting-started/intro)
- [OpenAI · Permisos y aprobaciones del agente](https://learn.chatgpt.com/docs/agent-approvals-security)
- [Anthropic · Buenas prácticas con Claude Code](https://code.claude.com/docs/en/best-practices)
