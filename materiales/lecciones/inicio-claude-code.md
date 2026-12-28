# Tu primera sesión con Claude Code

Abre un proyecto de prueba y descubre si su enlace hace lo que promete. Aprenderás a separar lo que Claude leyó de lo que logró comprobar.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Prepara una carpeta de práctica

Claude Code puede leer archivos y usar herramientas de tu equipo. Para aprender, crea una carpeta vacía llamada taller y guarda este ejemplo como index.html. Ábrelo en tu navegador y pulsa Ver cursos.

1. Si no encuentras los cursos, anota lo que esperabas y lo que pasó.
2. Abre una terminal en taller. Es la ventana donde escribes comandos para tu computadora.

index.html

~~~text
<!doctype html>
<html lang="es">
  <meta charset="utf-8">
  <title>Taller</title>
  <a href="#cursos">Ver cursos</a>
  <h2 id="talleres">Cursos</h2>
</html>
~~~

## Comprueba la instalación

Necesitas acceso mediante una suscripción compatible, Claude Console con saldo o un proveedor admitido. Consulta la guía oficial de tu sistema si aún no instalaste Claude Code.

1. En Windows con WinGet puedes instalarlo con winget install Anthropic.ClaudeCode. Abre otra terminal en taller al terminar.
2. Ejecuta las líneas de abajo por separado. La primera muestra tu versión. La segunda abre el modo de planificación. Inicia sesión en el navegador si se solicita.
3. Confirma la carpeta antes de darle acceso. En este modo Claude puede explorar archivos y ejecutar consultas para preparar un plan.

En tu terminal

~~~text
claude --version
claude --permission-mode plan
~~~

## Pide un diagnóstico que puedas revisar

Dentro de la sesión, pega la petición. Un enlace que empieza con # busca un elemento con ese identificador en la misma página. Comprueba tú también las dos palabras.

1. La respuesta debe comparar #cursos con talleres. Si afirma que abrió el navegador, pide la evidencia de esa prueba.
2. Para hacer la corrección tú mismo, cambia el destino del enlace a #talleres. Recarga la página, pulsa el enlace y comprueba que la dirección termine en #talleres y que exista el encabezado con ese identificador.

En Claude Code

~~~text
Lee solo index.html. Explica por qué Ver cursos no llega al encabezado. Cita el destino y el identificador reales, propone el cambio más pequeño y dime cómo probarlo. No edites ni ejecutes comandos.
~~~

## Mejora las instrucciones con evidencia

Guarda una regla breve en CLAUDE.md si quieres repetir esta revisión en más páginas del proyecto. Un buen ejemplo es «Para cada enlace interno compara su destino con el identificador de la sección y aclara si lo probaste en el navegador».

1. Desde la versión 2.1.283, /doctor prompt-audit busca contradicciones y referencias obsoletas en instrucciones y skills. Revisa las propuestas antes de aplicarlas.
2. Con /help consulta las opciones de tu sesión. Si instalaste con WinGet, revisa las novedades y usa winget upgrade Anthropic.ClaudeCode cuando decidas actualizar. El instalador nativo tiene actualización automática.
3. Desde la versión 2.1.354, /status avisa si el índice de memoria automática excede el límite de carga. Usa /memory para revisar qué conviene conservar.

## Práctica

El navegador muestra #cursos al pulsar el enlace original. ¿Eso demuestra que llegaste a Cursos?

### Pista

Busca el valor de id en el encabezado. La dirección puede cambiar aunque el destino falte.

### Respuesta de referencia

Falta un elemento con id igual a cursos. Alinea los dos valores y verifica la página de nuevo. Si la página es corta, quizá no veas desplazamiento aunque el destino ya exista.

## Fuentes

- [Primeros pasos e instalación](https://code.claude.com/docs/en/quickstart)
- [Instrucciones y memoria](https://code.claude.com/docs/en/memory)
- [Cambios por versión](https://code.claude.com/docs/en/changelog)
