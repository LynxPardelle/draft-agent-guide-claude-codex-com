# Delega sin perder el hilo del proyecto

Divide una actualización de un sitio entre revisión de contenido y pruebas de navegación. Decide qué puede avanzar en paralelo y quién integra los hallazgos.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Traza las dependencias

Un subagente recibe una parte del trabajo y entrega su resultado al agente principal. Comparar títulos y verificar enlaces son tareas independientes. Probar una corrección todavía sin implementar depende de que alguien termine el cambio. Lanzar agentes de más consume tiempo y recursos de cada sesión.

1. Anota para cada tarea qué dato necesita y qué resultado debe entregar.
2. Delega las que puedan empezar con la misma versión del proyecto.
3. Reserva la decisión final y la edición de archivos compartidos para una sola persona o agente.

## Dale a cada agente el contexto que le falta

En Claude Code, los agentes integrados Explore y Plan empiezan sin cargar CLAUDE.md ni la instantánea de estado de Git. Incluye las restricciones importantes en el encargo. En Codex CLI puedes seguir los hilos con /subagents. Cuando la delegación no esté disponible, haz ambas revisiones por separado.

Mismo material para los dos revisores. Ninguno necesita abrir un sitio real.

~~~text
Usa solo esta muestra.
Menú · Inicio / · Temario /temario · Reserva /inscripcion
Rutas disponibles · / · /temario · /reserva
Texto del curso · Inscripción cerrada.

Encarga dos revisiones de solo lectura. A revisa la coherencia entre textos y botones. B compara los destinos del menú con las rutas. Pide una cita y una propuesta a cada uno. Espera ambos resultados y recomienda una sola acción sin editar.
~~~

## Resuelve desacuerdos antes de integrar

Arreglar el enlace hacia /reserva puede mantener un problema de fondo si el curso ya está cerrado. Cuando dos soluciones chocan, comprueba el estado vigente con quien corresponda. Tras la decisión, revisa el cambio integrado y repite la prueba de navegación y la lectura del mensaje.

## Práctica

Un revisor propone quitar el botón y el otro cambiar su destino. ¿Qué puedes afirmar con la muestra?

### Pista

Una ruta disponible no indica que la inscripción esté abierta.

### Respuesta de referencia

El menú apunta a una ruta ausente y el botón contradice el mensaje de cierre. Puedes proponer mostrar el estado del curso mientras se confirma la política de inscripción. No deduzcas que corresponde reabrir las reservas.

## Más ejercicios

### Divide una revisión

Reparte entre subagentes la revisión del contenido, la presentación en pantalla y los datos que podrían quedar expuestos en una guía de prueba. Pide solo informes.

Cada encargo delimita qué revisar y qué evidencia devolver. Los informes se refieren a la misma versión del sitio.

### Detecta trabajo duplicado

Imagina que dos agentes quieren cambiar el mismo menú. Reorganiza las tareas para que uno estudie el texto y otro compruebe la navegación.

Hay una sola persona o agente a cargo de integrar los cambios y queda claro quién verificará el resultado conjunto.

### Resuelve un desacuerdo

Un agente considera legible un botón y otro dice que se corta. Pide el tamaño de pantalla y el estado de la página que usó cada uno.

Puedes reproducir las condiciones de ambos informes y explicar por qué coinciden o difieren.

## Fuentes

- [Anthropic · Subagentes y contexto inicial](https://code.claude.com/docs/en/sub-agents)
- [OpenAI · Encargos en paralelo y supervisión](https://learn.chatgpt.com/docs/agent-configuration/subagents)
