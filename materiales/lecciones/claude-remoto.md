# Claude Code desde el teléfono o la nube

Elige dónde se ejecutará tu tarea. Puedes continuar una sesión que depende de tu computadora o iniciar otra en la nube para trabajar con la laptop cerrada.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Decide qué necesita el trabajo

Imagina que revisas un sitio en tu computadora. Si necesitas usar ese navegador, sus herramientas o archivos locales, Remote Control te permite dirigir la sesión desde otro dispositivo. Si solo necesitas un proyecto de práctica disponible en la nube, puedes abrir una sesión independiente allí.

1. Remote Control requiere iniciar sesión con una suscripción de Claude compatible. Una clave de API por sí sola no da acceso. En Team y Enterprise la organización debe permitirlo.
2. Para las sesiones en la nube comprueba tu plan, tu rol y el acceso al proyecto. Las tareas consumen el uso de tu plan. Si te falta acceso, puedes hacer la práctica desde la terminal local.

## Continúa una sesión local

Dentro de una sesión de Claude Code en una carpeta de prueba, escribe el comando de abajo. Lee la confirmación. Entra con la misma cuenta desde la aplicación móvil de Claude o desde claude.ai/code y localiza la sesión.

1. Mantén la computadora encendida, conectada y con el proceso en ejecución. Mantén privado el enlace de control y su código QR.
2. Desde el teléfono pide «Dime qué comprobamos y qué falta por probar, sin ejecutar acciones». Comprueba que la respuesta aparezca en ambas pantallas.
3. En la terminal vuelve a escribir /remote-control y usa el panel para desconectar el acceso remoto.

Dentro de una sesión local

~~~text
/remote-control
~~~

## Inicia otra tarea en la nube

Haz este ejercicio únicamente con un repositorio de ejemplo que puedas compartir en su totalidad. En la web selecciona el entorno de nube y la rama autorizada. También puedes crear una sesión nueva desde la terminal con --cloud si está disponible en tu versión.

1. Antes de ejecutar el comando revisa qué se puede transferir. Según la conexión, Claude Code puede subir una copia del proyecto con historial y cambios locales de archivos que Git ya sigue. En Windows nativo esos cambios pueden incluir datos sensibles.
2. Utiliza un repositorio de práctica con README.md y una página HTML, revisa el acceso de red y limita las integraciones. Si tienes dudas sobre el contenido, sigue en local.
3. Esta tarea puede continuar con la computadora apagada. Verifica qué archivos leyó y si usó la rama esperada antes de aceptar cualquier propuesta.

En la terminal de un repositorio de práctica autorizado

~~~text
claude --cloud "Compara los enlaces de README.md con los de index.html. Entrega una lista de diferencias. No edites archivos ni publiques cambios."
~~~

## Revisa qué puede salir de tu equipo

Desde Claude Code 2.1.354 algunos conectores admiten enviar y recibir archivos en sesiones interactivas compatibles. La organización puede limitar esta opción. Comprueba el destino y el contenido antes de autorizar una transferencia.

1. Para revisar en el teléfono un error de diseño, prueba primero con una captura que solo muestre la página de ejemplo.
2. Si delegas la revisión a otra sesión, entrega la rama, la tarea, las pruebas ya realizadas y los pasos pendientes. No des por hecho que tiene tus herramientas locales o tus preferencias personales.

## Práctica

Tu sitio solo funciona en tu computadora y piensas apagarla en diez minutos. ¿Cómo dejas una revisión pendiente?

### Pista

Distingue entre controlar una sesión local y preparar un entorno que pueda ejecutar el proyecto por su cuenta.

### Respuesta de referencia

Si el sitio depende de tu computadora, deja el equipo encendido para continuar con Remote Control o aplaza la revisión. Para apagarlo y seguir trabajando, prepara una copia de práctica autorizada y reproducible en la nube. Comprueba primero que la sesión independiente pueda abrir el sitio.

## Fuentes

- [Acceso desde otros dispositivos](https://code.claude.com/docs/en/remote-control)
- [Sesiones en la nube y datos transferidos](https://code.claude.com/docs/en/claude-code-on-the-web)
- [Novedades de los conectores](https://code.claude.com/docs/en/changelog)
