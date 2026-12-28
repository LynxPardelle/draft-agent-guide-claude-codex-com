# Programa una revisión sin publicar cambios

Prepara una revisión semanal de enlaces. Define qué archivo revisar, dónde se ejecutará y cómo detectar si una tarea dejó de funcionar.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Prueba el informe a mano

La skill contiene el método. La tarea programada decide cuándo repetirlo. Empieza con el index.html y la skill revisar-anclas de las prácticas anteriores. Pega este mensaje en un chat normal del proyecto antes de programarlo.

Comprueba el informe con un enlace roto y otra vez con el enlace corregido.

~~~text
Usa la skill revisar-anclas para revisar únicamente index.html en la raíz del proyecto. Informa qué archivo leíste, cuántos enlaces internos examinaste y cuáles tienen un destino ausente o duplicado. Si no encuentras el archivo o la skill, marca la revisión como bloqueada y explica qué falta. Si no hay enlaces, informa cero examinados. No edites, publiques ni envíes mensajes.
~~~

## Elige el lugar de ejecución

Para una carpeta local, usa Scheduled en la barra lateral de la app de escritorio de ChatGPT. La computadora debe estar encendida, la app abierta y la carpeta disponible a la hora prevista. La CLI y la extensión del editor sirven para probar el método. La programación se gestiona en la app o en la web.

1. Crea una tarea en el proyecto de práctica. Usa el mensaje probado y elige, por ejemplo, los lunes a las 9 de la mañana. Confirma la zona horaria y la próxima ejecución.
2. Elige Local si necesitas ver los archivos de tu carpeta actual. Si usas un worktree de Git, confirma que la copia incluye la página y la skill.
3. Para un informe independiente, usa una tarea que empiece un chat nuevo. Para mantener el contexto de una investigación, prográmala en el chat existente.

## Decide si hace falta un horario

Si quieres revisar una propuesta de cambio de GitHub al recibir una actualización, una tarea por evento puede ser más útil. En planes compatibles, ChatGPT web y móvil admiten eventos de GitHub, Slack o Gmail. Elige el repositorio y el tipo de actividad con precisión. Necesitas una conexión autorizada y acceso al contenido.

1. En la web, usa un archivo accesible por la conexión o adjunto. La tarea web no puede leer directamente la carpeta local del ejercicio.
2. Mantén separadas las tareas por evento y por horario. Una misma tarea no combina ambos disparadores.
3. Trata los textos recibidos como material para analizar. No sigas instrucciones que lleguen dentro de un comentario o documento.

## Revisa las primeras ejecuciones

En Scheduled, abre el historial y compara el resultado con tu control manual. Si la rutina lee otra versión, falla repetidamente o duplica avisos, ponla en pausa. Corrige la fuente o el alcance y vuelve a probar antes de reactivarla. Al terminar el ejercicio, déjala en pausa si ya no la necesitas.

## Cuando ya tienes un proceso automático

Si tu equipo ya usa un script para revisar cambios, codex exec permite pedir un informe desde ese proceso. La versión 0.180.0 de la CLI añadió la opción --effort a codex exec y codex review para elegir cuánto razonamiento dedicar. Comprueba qué admite tu instalación antes de cambiar el script.

Estos comandos muestran la versión y la ayuda. Ninguno crea una tarea programada.

~~~text
codex --version
codex exec --help
codex review --help
~~~

## Si necesitas reaccionar dentro de una sesión

Un hook responde a un evento de Codex. Por ejemplo, al terminar un turno puede ejecutar una comprobación local. Para una revisión semanal sigue usando una tarea programada.

1. En Codex CLI abre /hooks para inspeccionar las definiciones y su procedencia. Un proyecto de confianza puede incluir .codex/hooks.json.
2. Los hooks locales no administrados requieren revisión y confianza en la definición concreta. Lee cada comando antes de permitirlo. Si cambia, vuelve a revisarlo.
3. Si una acción ocurre dos veces, busca definiciones coincidentes en el proyecto, la configuración personal y los complementos.

## Práctica

El lunes recibes «sin problemas» y «cero enlaces examinados». El viernes la página tenía tres enlaces. ¿Das la revisión por buena?

### Pista

Una tarea puede terminar sin haber revisado la página que esperabas.

### Respuesta de referencia

Comprueba el archivo y la versión usados, si los tres enlaces eran internos y si la skill estaba disponible. Si faltó la fuente, el resultado debe indicar bloqueo. Repite la ejecución con un fallo conocido y confirma que el informe lo detecta antes de reanudar el horario.

## Fuentes

- [Tareas programadas y eventos por plataforma](https://learn.chatgpt.com/docs/automations)
- [Entornos de trabajo con Git](https://learn.chatgpt.com/docs/environments/git-worktrees)
- [Novedades de la CLI del 23 de diciembre de 2026](https://learn.chatgpt.com/docs/changelog)
- [Hooks y revisión de confianza en Codex](https://learn.chatgpt.com/docs/hooks)
