# Tu primera revisión de un repositorio

Aprende a ubicar el proyecto correcto, reconocer trabajo previo y revisar una propuesta de cambio sin alterar archivos ajenos.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Comprueba dónde estás

Un repositorio es una carpeta con un historial de versiones. Una rama permite desarrollar una línea de trabajo. En nuestros proyectos, un sitio puede tener su propio historial dentro de otra carpeta. Antes de cambiar algo confirmamos qué repositorio contiene la página.

1. Abre un proyecto de práctica que conozcas. Lee sus instrucciones y el documento inicial, a menudo llamado README.md.
2. Busca la ruta o el texto visible que necesitas cambiar y comprueba si se comparte entre páginas.
3. Si tienes Git, ejecuta estas consultas en la carpeta del proyecto. Mantén las rutas privadas en tu equipo.

Consultas locales para identificar la raíz, la rama y los cambios

~~~text
git rev-parse --show-toplevel
git status --short --branch
git diff --stat
git diff --cached --stat
~~~

## Interpreta lo que ya existe

El estado breve de Git distingue cambios preparados para el próximo registro, cambios de la copia de trabajo y archivos nuevos sin seguimiento. Los dos resúmenes de diferencias ayudan a separar los cambios preparados de los demás. Un archivo nuevo sin seguimiento puede aparecer solo en el estado.

También puedes hacer el ejercicio sin tener Git instalado

~~~text
Trabaja con esta salida ficticia de git status --short --branch.
## practica
 M menu.css
?? notas.md
El encargo es cambiar el título de taller.html. Explica qué existía antes, qué revisarías y qué archivos dejarías intactos. No ejecutes comandos ni modifiques nada.
~~~

## Revisa solo el cambio acordado

Antes de editar, define qué texto se sustituirá y qué prueba mostrará el éxito. Después compara la diferencia, conocida como diff, con la situación inicial. Verifica el resultado en el navegador si cambia lo que ve el visitante.

1. Usa la comprobación que documente el proyecto y registra su resultado real.
2. Si hay un cambio previo en las mismas líneas, conserva el trabajo existente y resuelve la coincidencia antes de escribir.
3. Para deshacer tu intervención, retira solo tus líneas y comprueba de nuevo el estado. Una prueba local sigue siendo local.

## Práctica

Supón que al volver a revisar el estado ahora también aparece modificado taller.html, aunque todavía no editaste nada. ¿Cómo procedes?

### Pista

El estado inicial pudo cambiar mientras trabajaba otra persona.

### Respuesta de referencia

Vuelve a comparar el archivo e identifica si el cambio previo afecta al título. Si hay coincidencia, pausa la edición de esas líneas y aclara qué versión conservar. Mantén intactos menu.css y notas.md.

## Más ejercicios

### Ubica el proyecto correcto

En un proyecto de práctica, localiza las instrucciones, la rama activa y los cambios pendientes. Identifica qué archivos pertenecen a tu encargo.

Puedes explicar dónde trabajarías y qué cambios de otras personas debes preservar antes de editar.

### Revisa una modificación pequeña

Corrige un enlace en una copia de trabajo y compara los archivos antes y después. Abre la página y comprueba el destino.

La comparación muestra únicamente el cambio previsto y la prueba en el navegador confirma que el enlace funciona.

### Prepara una propuesta de cambio

Escribe un resumen para quien revisará tu trabajo. Incluye el problema original, la corrección, las pruebas realizadas y las limitaciones.

Quien recibe la propuesta puede repetir la comprobación y distinguir el estado del trabajo de una publicación efectiva.

## Fuentes

- [Git · Estado de la copia de trabajo](https://git-scm.com/docs/git-status)
- [Git · Comparación de cambios](https://git-scm.com/docs/git-diff)
- [OpenAI · Buenas prácticas con Codex](https://developers.openai.com/codex/learn/best-practices/)
