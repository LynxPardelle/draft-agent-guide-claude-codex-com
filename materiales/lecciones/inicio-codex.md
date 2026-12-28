# Tu primera tarea con Codex

Encuentra un fallo en una página de práctica, pide un cambio pequeño y aprende a distinguir una revisión del código de una prueba en el navegador.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Elige dónde trabajar

Codex es un agente que puede leer un proyecto, cambiar archivos y ejecutar herramientas según sus permisos. Para este ejercicio basta una carpeta de práctica en tu computadora. Las opciones que veas dependen de tu cuenta, versión y espacio de trabajo.

1. En la app de escritorio de ChatGPT, inicia sesión y abre la carpeta de práctica. Es una buena opción para empezar sin usar comandos.
2. Si ya trabajas en un editor compatible, instala la extensión oficial de Codex y abre la misma carpeta. Así puedes revisar el cambio junto al archivo.
3. Si prefieres la terminal, sigue la instalación oficial de Codex CLI para tu sistema. Dentro de la carpeta ejecuta codex e inicia sesión. Consulta /status para ver la sesión y /permissions para revisar el acceso.
4. Para actualizar la terminal, consulta codex --version y abre la guía oficial de Codex CLI. Elige tu sistema o el método original de instalación, como npm o Homebrew. Sigue Update Codex y vuelve a comprobar la versión. Conserva tu configuración y repite la práctica antes de adoptar cambios.

## Prepara un fallo visible

Crea un archivo de texto llamado index.html y pega este ejemplo. Ábrelo en el navegador y pulsa «Ver horarios». El enlace apunta a un identificador que falta. La pista está en la dirección que aparece después del signo #.

Guarda este ejemplo como index.html en una carpeta vacía.

~~~text
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<title>Taller de dibujo</title>
<h1>Taller de dibujo</h1>
<a href="#horas">Ver horarios</a>
<section id="horarios">
  <h2>Horarios</h2>
  <p>Sábados a las 10</p>
</section>
</html>
~~~

## Pide un diagnóstico antes de editar

Un buen diagnóstico cita las dos partes que deberían coincidir. Si trabajas en un proyecto compartido, comprueba también las instrucciones de AGENTS.md y los cambios pendientes antes de autorizar una edición.

Primer mensaje para Codex.

~~~text
Abre solo index.html. El enlace «Ver horarios» debería llevar a su sección. Sin editar nada, compara el destino con los identificadores de la página, cita las dos líneas relevantes y propón el cambio más pequeño. Explica cómo comprobarlo en el navegador.
~~~

## Comprueba en qué máquina se hizo la prueba

Con una conexión remota puedes dirigir una sesión en una computadora conectada desde otro dispositivo. En Cloud, la tarea usa un entorno alojado. Comprueba qué copia del proyecto está disponible allí. Un archivo que acabas de crear en tu equipo puede faltar en la nube.

1. Para continuar desde un teléfono propio, abre la app de escritorio de ChatGPT en tu Mac o PC. Si está disponible, ve a Settings → Connections → Control this Mac or PC. Empareja solo tu dispositivo con el código privado y verifica que usas la misma cuenta y espacio. Mantén el equipo despierto, conectado y con la app abierta.
2. Pide un resumen de archivos modificados, pruebas ejecutadas y comprobaciones pendientes. Si el agente solo pudo leer HTML, abre tú la página y verifica el enlace.
3. En el móvil abre Codex o Remote según tu versión. Verifica el nombre del proyecto y pide solo un resumen de la prueba. Comprueba en el escritorio qué sesión recibió el mensaje. Si no aparece, revisa el emparejamiento y la disponibilidad del proyecto antes de repetir la tarea.

## Práctica

Autoriza a Codex a corregir solo el enlace. ¿Cómo demuestras que llega a la sección adecuada si la página es tan corta que no se desplaza?

### Pista

Compara la parte de la dirección que empieza con # y el atributo id. Una dirección puede cambiar aunque su destino no exista.

### Respuesta de referencia

El único cambio necesario es href="#horarios". Recarga, pulsa el enlace y comprueba que la dirección termina en #horarios. En la consola del navegador, document.querySelector(':target')?.id debe devolver 'horarios'. Si no ejecutaste esa prueba, déjala pendiente en el informe.

## Fuentes

- [Primeros pasos con ChatGPT y Codex](https://learn.chatgpt.com/docs/quickstart)
- [Instalación y comandos de Codex CLI](https://learn.chatgpt.com/docs/codex/cli)
- [Instrucciones de proyecto en AGENTS.md](https://learn.chatgpt.com/docs/agent-configuration/agents-md)
- [Conexiones remotas](https://learn.chatgpt.com/docs/remote-connections)
