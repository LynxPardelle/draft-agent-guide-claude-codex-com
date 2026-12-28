# Prueba la página como la usaría un alumno

Una página puede cargar sin errores y aun así impedir aprender. Recorre una tarea completa y convierte cada fallo en una prueba repetible.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Define el recorrido y el resultado

El control de calidad suele abreviarse QA. En el equipo también usamos el producto como lo haría quien lo recibe, una práctica conocida como dogfooding. Para esta guía, prueba si alguien puede encontrar una lección, hacer un ejercicio y regresar al índice.

1. Empieza en la portada desde una pestaña nueva. Anota qué enlace seguiste.
2. Prueba el mismo recorrido a 1440 × 900 y a 390 × 844. Revisa que los textos y controles sean legibles.
3. Recorre las acciones con Tab y Enter. Observa si puedes localizar el foco del teclado.

## Convierte el síntoma en un reporte

«El menú está raro» admite demasiadas interpretaciones. Describe la ruta, el tamaño de pantalla, la acción, el resultado esperado y lo observado. Si usas herramientas de desarrollo, revisa también imágenes que fallan al cargar y errores de la consola.

El fallo se describe sin adivinar su causa

~~~text
Organiza este reporte ficticio para que otra persona lo pueda repetir. En la copia de práctica, a 390 × 844, abro el índice, entro en Fundamentos y pulso Volver. Aparece una pantalla vacía. A 1440 × 900 regreso al índice. Separa los hechos de una posible causa y propón la primera prueba de diagnóstico.
~~~

## Repite las comprobaciones después del arreglo

En nuestro equipo revisamos el cambio en tres rondas. Primero reproducimos el fallo y comprobamos la corrección. Después buscamos efectos en otras páginas que usan esa navegación. Por último repetimos desde una sesión limpia y revisamos la evidencia.

1. Si el ajuste cambia un menú compartido, amplía la prueba a las rutas que lo usan.
2. Si aparece un nuevo problema, registra cómo reproducirlo y vuelve a probar tras corregirlo.
3. Identifica el entorno y distingue una pantalla emulada de un dispositivo físico.

## Práctica

Haz el recorrido en esta guía. Anota un resultado observado y una parte que todavía no verificaste.

### Pista

Si solo tienes una pantalla, puedes usar un segundo tamaño en el navegador y declararlo como emulación.

### Respuesta de referencia

Una entrega válida indica la ruta de entrada, el nombre de la lección, qué pasó al intentar volver y el tamaño de pantalla utilizado. Si hiciste la prueba en escritorio y en una vista emulada, queda pendiente el teléfono físico.

## Más ejercicios

### Estudia como principiante

Empieza en la portada y busca cómo crear tu primera skill. Anota el primer término que necesite explicación y el paso donde aparece.

Puedes proponer una ayuda concreta y comprobar si alguien que llega por primera vez consigue seguir el recorrido.

### Reproduce una dificultad

Elige un fallo de una copia de práctica y escribe cómo encontrarlo desde el inicio. Anota lo que esperabas y lo que ocurrió.

Otra persona puede repetir los pasos y reconocer el mismo problema sin recibir pistas adicionales.

### Vuelve a probar tras el cambio

Corrige el fallo en la copia de práctica. Repite el recorrido original y otro que use el mismo elemento desde una página distinta.

Registras qué funciona ahora, si apareció un problema nuevo y qué dispositivo o entorno sigue sin comprobarse.

## Fuentes

- [Playwright · Pruebas centradas en la experiencia del usuario](https://playwright.dev/docs/best-practices)
- [Playwright · Emulación de dispositivos](https://playwright.dev/docs/emulation)
