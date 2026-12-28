# Qué recuerda el agente y qué debes escribir

Una conversación guarda el intento actual. Una instrucción del proyecto indica cómo trabajar en el futuro. Decide qué pertenece a cada lugar.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Separa los plazos

El contexto reúne lo que el agente puede usar ahora. Una memoria puede recuperar preferencias o experiencias anteriores. El archivo de reglas contiene acuerdos del proyecto que otro colaborador puede leer y revisar.

1. Deja el error de hoy y el intento fallido en la conversación.
2. Guarda junto al proyecto cómo ejecutar la prueba y qué significa que pase.
3. Guarda en una skill el procedimiento que solo necesitas al revisar enlaces.

## Comprueba la carpeta de inicio

Codex reúne instrucciones globales y las del camino desde la raíz del proyecto hasta la carpeta actual. En un mismo directorio AGENTS.override.md tiene prioridad sobre AGENTS.md. Una instrucción más cercana puede precisar la general.

1. Claude Code usa CLAUDE.md. Desde 2.1.277 puede leer AGENTS.md en sesiones compatibles si no hay archivos de instrucciones de Claude del proyecto en la ruta aplicable. Revisa /config y /memory.
2. Si ambos productos comparten reglas, comprueba el modo elegido antes de duplicarlas. Claude permite importar @AGENTS.md desde CLAUDE.md.

## Prueba sin revelar información

En una carpeta de ejemplo escribe una regla pequeña y abre una sesión nueva. Pide una tarea que la necesite. Si la respuesta cambia al iniciar en otra carpeta, revisa qué instrucciones tienen prioridad.

Regla de práctica

~~~text
Al revisar los enlaces de esta guía, entrega el destino, la cantidad de coincidencias y el estado. Si solo leíste el HTML, deja la prueba en navegador como pendiente.
~~~

## Práctica

¿Dónde pondrías el resultado de una prueba de ayer?

### Pista

¿Seguirá siendo cierto al cambiar el archivo?

### Respuesta de referencia

En el informe fechado del cambio. Conserva el método para repetir la prueba en las reglas o en una skill.

## Más ejercicios

### Decide qué conservar

Clasifica una preferencia de idioma, una regla de proyecto, el resultado de una prueba y una contraseña ficticia. Elige entre preferencias, instrucciones, historial y descarte.

La regla queda al alcance del proyecto, el resultado conserva su contexto y la contraseña queda fuera de las notas.

### Reduce el contexto

Lee una guía larga y prepara las instrucciones indispensables para corregir un enlace. Conserva la referencia a la sección de origen.

Otra persona puede localizar el enlace y comprobar el cambio sin volver a leer el documento entero.

### Detecta una instrucción caducada

Imagina que una nota antigua señala una carpeta que ya cambió de nombre. Pide al agente que contraste la nota con la estructura actual antes de proponer una corrección.

La propuesta identifica la referencia anterior, la ubicación comprobada y la regla que conviene actualizar.

## Fuentes

- [Memoria e instrucciones de Claude Code](https://code.claude.com/docs/en/memory)
- [Cómo lee Codex AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
