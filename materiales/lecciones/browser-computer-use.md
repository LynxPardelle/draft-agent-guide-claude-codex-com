# Comprueba una interfaz en el navegador

Demuestra que una persona puede abrir y cerrar un panel con teclado y con clic. Distingue una prueba móvil simulada de una prueba en un dispositivo real.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Elige la herramienta y delimita la prueba

El navegador permite recorrer páginas. Computer Use puede interactuar también con otras aplicaciones. Para este ejercicio basta una página local. Si usas Claude Code con su integración de Chrome, revisa /chrome y recuerda que el navegador comparte las sesiones abiertas. Trabaja en un perfil de práctica sin cuentas personales.

1. En la app de escritorio de ChatGPT, comprueba si tienes el navegador integrado. La CLI y la extensión de Codex para el editor no incluyen ese navegador.
2. En una tarea de Codex Cloud con Browser Use, el navegador se ejecuta en la nube. La página de tu equipo debe estar disponible en ese entorno para que se pueda probar.
3. Si no tienes esas herramientas, abre el ejemplo tú mismo y sigue los mismos pasos.

## Usa una página que tenga dos estados

Guarda el ejemplo como panel.html y ábrelo en un navegador. La etiqueta details crea un panel que se puede desplegar. Antes de interactuar, comprueba que ves la pregunta y que la respuesta permanece oculta.

Ejemplo local sin formularios ni datos de terceros.

~~~text
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Material del taller</title>
<h1>Antes de asistir</h1>
<details>
  <summary>¿Qué debo llevar al taller?</summary>
  <p>Trae un lápiz. El papel está incluido.</p>
</details>
</html>
~~~

## Repite y documenta lo que observaste

Una captura muestra un instante. Para demostrar la interacción registra el estado inicial, la acción y el resultado. Si algo falla, conserva pasos mínimos, el tamaño de la ventana y los errores relevantes de consola o red sin incluir datos privados.

1. Con la ventana ancha, pulsa Tab hasta ver el foco en la pregunta. Pulsa Enter y después vuelve a pulsarlo. La respuesta debe aparecer y ocultarse.
2. Simula una pantalla de 390 píxeles de ancho. Abre y cierra el panel con clic o toque simulado. Comprueba que el texto cabe sin desplazamiento horizontal.
3. Etiqueta el resultado como simulación. Registra por separado cualquier prueba que hagas en un teléfono físico.

## Práctica

El agente entrega una captura de escritorio con la respuesta visible y declara que la página funciona en móvil. ¿Qué pedirías?

### Pista

Faltan evidencias de cambio de estado y del tamaño de pantalla.

### Respuesta de referencia

Pide una prueba desde el panel cerrado hasta volver a cerrarlo en una ventana de 390 píxeles. Anota cómo se activó, si todo el texto era legible y qué dispositivo o emulación se usó. El teléfono físico queda pendiente si solo hubo emulación.

## Más ejercicios

### Recorre la guía con teclado

Abre el índice y usa Tab para llegar a una lección. Activa el enlace con Enter y vuelve al índice.

Puedes identificar el elemento seleccionado en cada paso y llegar a la página prevista sin usar el ratón.

### Comprueba una pantalla estrecha

Abre una práctica en escritorio y en una vista de teléfono. Comprueba si se leen el título, los ejemplos y las acciones principales.

Anotas los tamaños probados y cualquier contenido que se recorta. Indicas si usaste un dispositivo real o una simulación.

### Sigue un botón hasta el final

Pulsa un botón de navegación de la guía y observa el destino. Si falla, revisa los mensajes de la consola y las solicitudes del navegador.

El informe distingue un botón invisible, un clic sin efecto y un destino que no carga a partir de lo que observaste.

## Fuentes

- [OpenAI · Navegador integrado y navegador en la nube](https://learn.chatgpt.com/docs/browser?surface=app)
- [Anthropic · Uso de Chrome desde Claude Code](https://code.claude.com/docs/en/chrome)
- [Playwright · Emulación de dispositivos](https://playwright.dev/docs/emulation)
