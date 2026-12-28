# Recupera el fragmento correcto entre versiones

Dos fichas casi idénticas pueden dar horarios incompatibles. Prueba cómo cambian los resultados al conservar el grupo y la fecha de cada fragmento.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Devuelve al fragmento su contexto

Al cortar un documento puedes perder el título que decía de qué grupo se trataba. En la recuperación contextual añades una frase breve que sitúa el pasaje antes de crear el índice. Separa esa ayuda del texto original para que el lector pueda comprobar las citas.

Ejemplo independiente con horarios ficticios. Prueba primero A y añade los encabezados en un segundo mensaje.

~~~text
Prueba A — Solo hay dos fragmentos sin encabezado.
1. La sesión empieza a las 10.
2. La sesión empieza a las 12.
Pregunta — ¿A qué hora empieza el grupo de dibujo DIB-2?

Prueba B — Repite la consulta con estos encabezados.
1. DIB-1 · Dibujo inicial · edición vigente.
2. DIB-2 · Dibujo avanzado · edición vigente.
Cita el número del fragmento y explica qué dato cambió tu respuesta.
~~~

## Combina coincidencias exactas y de significado

Una búsqueda léxica como BM25 da peso a palabras distintivas. La búsqueda semántica reconoce formas de expresar la misma idea. Al combinarlas puedes conservar el código exacto y encontrar «inicio de clase» aunque el documento diga «la sesión empieza».

1. Conserva DIB-2 al reformular la pregunta. Busca también la expresión «horario de dibujo avanzado».
2. Une resultados sin contar dos veces el mismo fragmento. Descarta los de otro grupo o edición.
3. Vuelve a ordenar los candidatos según cuánto ayudan a contestar la pregunta completa. Este segundo ordenamiento se conoce como reranking.

## Mide la mejora por separado

Elige diez preguntas con fuentes conocidas y cuenta en cuántas aparece el pasaje correcto entre los tres primeros resultados. Después cuenta cuántas respuestas se sostienen en el texto citado. Si recuperas más documentos y empeoran las respuestas, inspecciona los pasajes irrelevantes que entraron en la selección.

## Práctica

Añade un tercer pasaje de DIB-2 que indica las 11 y pertenece a una edición anterior. Después elimina la fecha de ambos pasajes de DIB-2.

### Pista

El parecido textual no establece cuál de dos fuentes sigue vigente.

### Respuesta de referencia

Con la edición indicada, el fragmento 2 respalda las 12. Si quitas todas las señales de vigencia, quedan dos horarios en conflicto. Pide la edición aplicable o el programa vigente antes de elegir.

## Más ejercicios

### Usa fichas parecidas

Prepara fichas de dos ediciones de un curso con horarios distintos. Pregunta por cada edición y después por una que falte.

Las respuestas citan la edición correcta y dejan explícita la ausencia de datos para la que falta.

### Conserva el sentido del fragmento

Separa un catálogo por secciones y lee cada precio de forma aislada. Añade el título, la moneda y la vigencia que necesita para entenderse.

Con cualquier fragmento recuperado puedes identificar a qué producto y periodo corresponde el precio.

### Comprueba una respuesta con citas

Compara una respuesta con los fragmentos usados para redactarla. Marca los datos respaldados, las conclusiones propias y cualquier contradicción.

Cada afirmación verificable tiene una referencia precisa y los desacuerdos quedan explicados o pendientes de confirmación.

## Fuentes

- [Anthropic · Recuperación contextual y reordenamiento](https://www.anthropic.com/research/contextual-retrieval)
- [OpenAI · Índices, filtros y clasificación](https://developers.openai.com/api/docs/guides/retrieval)
