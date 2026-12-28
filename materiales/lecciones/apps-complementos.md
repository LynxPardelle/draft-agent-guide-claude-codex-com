# Elige entre una skill, una app y un complemento

Prepara un resumen de cambios sin conectar más servicios de los necesarios. Comprueba qué puede hacer tu agente en la interfaz que tienes abierta.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Empieza por el resultado que necesitas

Si ya tienes las notas del proyecto, puedes resumirlas en el chat. Si cada semana repites el mismo formato, una skill guarda el procedimiento. Para leer datos actuales de otro servicio necesitas una conexión autorizada. Un complemento o plugin puede reunir varias de esas capacidades en una instalación.

1. Pregunta dónde está la fuente y qué fecha o versión interesa.
2. Decide si basta leer o si el encargo implica cambiar algo fuera del chat.
3. Revisa quién publica el complemento, qué incluye y a qué cuenta y recursos tendría acceso.

## Confirma qué admite tu interfaz

ChatGPT y Codex comparten un directorio de complementos. Codex CLI dispone de un explorador de plugins. Según la documentación actual, la extensión de Codex para el editor admite skills independientes y carece de soporte para plugins. En Claude Code, un plugin puede incluir skills, agentes, servidores MCP y hooks, que son acciones asociadas a eventos.

1. Distingue entre encontrar un plugin, instalarlo, autorizar una cuenta y leer un dato concreto.
2. Si falta una opción, revisa la interfaz, la política del espacio de trabajo y la conexión. Evita ampliar permisos sin identificar el motivo.

## Ensaya primero con un ejemplo cerrado

Prueba el formato con datos ficticios. Si después quieres consultar un repositorio real, pide una lectura acotada y exige referencias a los cambios. Mantén separado el acto de publicar el resumen.

El ejemplo funciona incluso si todavía no has conectado ninguna app.

~~~text
Usa solo estas notas ficticias.
Cambio 14 · Enlace de horarios corregido y probado en escritorio.
Cambio 15 · Menú móvil actualizado, prueba pendiente.
Redacta un borrador con hechos confirmados y comprobaciones pendientes. Cita el número de cambio en cada punto. No abras servicios externos ni envíes el borrador.
~~~

## Práctica

El resumen se genera cada viernes a partir de cambios de un repositorio. ¿Qué pieza cumple cada función?

### Pista

Separa obtener las notas, redactarlas y elegir el momento.

### Respuesta de referencia

Una conexión autorizada aporta los cambios. La skill conserva el formato y las comprobaciones. Una tarea programada inicia la revisión del viernes. Si el origen es un archivo que ya tienes, puedes prescindir de la conexión.

## Más ejercicios

### Busca la capacidad mínima

Elige cómo comprobar una fecha en una ficha adjunta, una carpeta compartida y un calendario. Compara qué acceso requiere cada opción.

Si la ficha basta para resolver la duda, puedes completar la tarea sin conectar otra aplicación.

### Consulta sin editar

Diseña una consulta limitada a la carpeta de materiales de un curso ficticio. Pide al agente el nombre del documento vigente y la sección que confirma el horario.

El resultado remite al documento correcto y deja fuera archivos ajenos, datos personales y cambios de contenido.

### Compara tus interfaces

Busca una función que te interese en Claude Code y Codex, como seleccionar una skill. Revisa dónde aparece y qué necesita en cada producto.

Tu comparación separa lo descrito en el manual de lo que pudiste probar en tu cuenta. Indica qué queda pendiente si falta acceso.

## Fuentes

- [OpenAI · Plugins por interfaz](https://learn.chatgpt.com/docs/plugins)
- [OpenAI · Skills independientes y empaquetadas](https://learn.chatgpt.com/docs/build-skills)
- [Anthropic · Componentes de un plugin de Claude Code](https://code.claude.com/docs/en/plugins/overview)
