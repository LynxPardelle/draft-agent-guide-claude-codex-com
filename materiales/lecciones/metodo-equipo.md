# Así trabajamos con agentes

Pasa de «arregla la web» a un encargo que otra persona pueda comprobar. Vamos a usar el método de nuestro equipo con un taller ficticio.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Empieza por una decisión observable

En el equipo recibimos reportes con una descripción, un resultado esperado y un lugar donde probarlo. Imagina que alguien dice «en el teléfono no puedo ver el horario». Podría faltar el texto, quedar fuera de la pantalla o abrirse otra página. Primero hay que distinguir los tres casos.

1. Escribe qué hizo la persona, qué vio y qué esperaba ver.
2. Delimita el trabajo. En este ensayo solo se revisa una copia local, sin publicar.
3. Si falta una decisión de contenido, pregunta por ella. Una hora inventada puede caber perfectamente en pantalla y seguir siendo incorrecta.

Primer encargo para una copia de práctica

~~~text
Investiga en modo de lectura por qué en /talleres el horario queda fuera de pantalla a 390 px de ancho. Debe poder leerse completo sin desplazar la página hacia los lados. Usa solo la copia de práctica que te indiqué. Distingue el fallo observado de sus posibles causas. Si no puedes abrir la página, dime qué prueba falta.
~~~

## Localiza quién decide cada cambio

Nuestros borradores tienen instrucciones propias y pueden vivir en repositorios independientes. Un repositorio guarda los archivos de un proyecto y su historial. Antes de editar, identificamos dónde se define el horario y qué cambios ya estaban en curso.

1. Revisa las instrucciones aplicables, la guía inicial del proyecto y solo la sección técnica pertinente.
2. Identifica la rama de trabajo, los archivos que ya cambiaron y si el comportamiento viene de una página o de una pieza compartida.
3. Si hay otro cambio en las mismas líneas, conserva ambas versiones y pide una decisión antes de sustituirlas.

Ejemplo

~~~text
Con la información ya autorizada, ubica el archivo que controla el horario. Explica qué afecta solo a /talleres y qué afectaría también a otras páginas. Enumera las comprobaciones que harías antes de editar. No cambies archivos.
~~~

## Deja una prueba que otro pueda repetir

En nuestros borradores hacemos al menos tres rondas de revisión. Si encontramos un fallo, lo corregimos dentro del alcance acordado y repetimos las comprobaciones afectadas. Puedes practicar en papel antes de usar un navegador.

1. Primera ronda. Compara el cambio con el encargo. El texto y la hora deben coincidir con el original aprobado.
2. Segunda ronda. Abre cada ruta afectada en pantalla grande y pequeña. Prueba el botón, la navegación y el contenido.
3. Tercera ronda. Repite el caso inicial desde una sesión limpia. Revisa que las demás páginas sigan funcionando y que el informe no incluya datos privados.

Formato que usamos al pasar el trabajo a otra persona

~~~text
Redacta una entrega de cinco líneas con el síntoma, el cambio, las pruebas ejecutadas y su resultado, lo pendiente y cómo deshacer solo tu modificación. Separa la copia local del sitio de pruebas y del público. No declares que publicaste nada sin evidencia.
~~~

## Guarda lo que merezca repetirse

Si otra página vuelve a fallar en teléfono, conserva el procedimiento. Una regla corta puede vivir en las instrucciones del proyecto. Si hay varios pasos y una forma clara de comprobarlos, crea una skill, una receta que el agente puede usar en tareas concretas. Deja el incidente y su fecha en el historial del trabajo.

1. Regla de proyecto. Al cambiar un elemento compartido, revisa todas las páginas que lo usan.
2. Skill. Recibe las páginas afectadas, comprueba dos tamaños y devuelve los fallos reproducibles.
3. Historial. El horario de la página de talleres se ajustó en la copia de práctica. Falta la revisión del sitio de pruebas.

## Cierra el reporte sin decidir por otra persona

En nuestros borradores trabajamos en dev. Una solicitud de integración hacia test deja el cambio disponible para revisión cuando termina el despliegue. Publicar en main requiere otro paso autorizado. Otros proyectos pueden tener ramas diferentes.

1. En la hoja de seguimiento busca primero si ya existe un reporte. Vincula la prueba al entorno correcto y vuelve a leer la fila al actualizarla.
2. Si la ficha dice sábado y la portada dice domingo, deja la fecha pendiente. Puedes corregir por separado el recorte del botón.
3. Prepara una consulta con las dos opciones y la referencia al punto exacto. Conserva el borrador hasta tener autorización para enviarlo.

Ejemplo de consulta interna con datos ficticios

~~~text
En esta copia de práctica el botón ya se lee a 390 y 1440 px. La ficha del taller indica sábado y la portada anuncia domingo. ¿Cuál es la fecha vigente? Dejé la fecha sin cambios hasta recibir confirmación.
~~~

## Práctica

Un agente responde «ya quedó» y adjunta una imagen de escritorio. El reporte original era de teléfono. Escribe una instrucción de seguimiento que te permita decidir si puedes cerrar el caso.

### Pista

Una imagen acredita una vista. Falta el recorrido que provocaba el problema.

### Respuesta de referencia

Repite en la copia local la navegación hasta /talleres a 390 px. Confirma que se ve el horario completo y que el botón abre el programa. Indica qué se comprobó en navegador y qué sigue pendiente en un teléfono físico. Conserva la evidencia de escritorio.

## Fuentes

- [Buenas prácticas de Codex](https://developers.openai.com/codex/learn/best-practices/)
- [Buenas prácticas de Claude Code](https://code.claude.com/docs/en/best-practices)
