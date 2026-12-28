# Qué cambió en Claude Code y Codex

Edición del 28 de diciembre de 2026. Estas son las novedades que cambian cómo trabajamos, con la versión de referencia y una prueba para tu equipo.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Claude Code · archivos y memoria

En 2.1.354, del 21 de diciembre, llegaron Opus 5.6 y Sonnet 5.6 y se ampliaron las transferencias de archivos en conectores compatibles. En equipos administrados la organización puede tener que activarlas. La revisión 2.1.358 del día 24 incluye un ajuste de permisos en Windows.

1. Revisa /status para ver avisos si el índice de memoria automática supera el límite de carga.
2. Prueba /doctor prompt-audit en una versión compatible para detectar instrucciones que se contradicen. Lee la propuesta antes de cambiar nada.
3. Antes de compartir un archivo desde una sesión interactiva, confirma el conector, el destino y el contenido. Practica con material ficticio.

## Codex CLI · tareas largas y control

La versión 0.180.0 del 23 de diciembre permite seguir el progreso de tareas largas de MCP en la terminal interactiva y en codex exec. El parámetro --effort permite elegir el esfuerzo de razonamiento en exec y review.

1. Comprueba qué opciones ofrece tu instalación con la ayuda local. Una tarea simple y una revisión de varios archivos necesitan pruebas distintas.
2. En CLI desde 0.176.0 la lista inicial de skills que recibe el modelo suele omitir descripciones. Un nombre concreto como revisar-anclas ayuda a elegir. Sigue escribiendo la descripción en SKILL.md.

En la terminal, solo consulta

~~~text
codex --version
codex exec --help
codex review --help
~~~

## De una demostración a una rutina

Si tienes Computer Use en macOS y acceso a Record & Replay, puedes enseñar una secuencia por demostración y revisar la skill resultante. Para empezar en cualquier plataforma, escribe el procedimiento con datos inventados y pruébalo primero en el chat.

1. Distingue una receta reutilizable de la automatización que decide cuándo correrla.
2. Confirma dónde se ejecuta la tarea y qué sucede si el equipo se apaga. El control remoto de Claude Code continúa sobre el equipo local.

## Mantén esta guía al día

Las funciones se distribuyen por versión, sistema, cuenta y política del equipo. Verifica la documentación de tu interfaz. Una nota de versión describe una posibilidad y tu prueba determina si está disponible.

Para revisar la próxima actualización

~~~text
Compara las últimas notas oficiales de mi herramienta con mi versión. Indica fecha, enlace, interfaz, requisito y una prueba sin efectos externos para cada cambio relevante. Si no puedes consultar una fuente, decláralo. Separa lo disponible de lo pendiente de comprobar. No actualices ni instales nada.
~~~

## Práctica

Un tutorial usa una opción que tu terminal no reconoce. ¿Qué comprobarías?

### Pista

Busca el comando, la versión y la interfaz exacta.

### Respuesta de referencia

Contrasta la versión instalada y la ayuda del subcomando con la nota oficial. Si pertenece a otro cliente o falta acceso, documenta la diferencia y mantén el proceso manual.

## Fuentes

- [Registro de cambios de Claude Code](https://code.claude.com/docs/en/changelog)
- [Registro de cambios de Codex](https://learn.chatgpt.com/docs/changelog)
- [Skills en Claude Code](https://code.claude.com/docs/en/skills)
- [Skills en Codex](https://learn.chatgpt.com/docs/build-skills)
- [Record & Replay en macOS](https://learn.chatgpt.com/docs/extend/record-and-replay)
- [Automatizaciones y límites](https://learn.chatgpt.com/docs/automations)
- [Control remoto de Claude Code](https://code.claude.com/docs/en/remote-control)
