# Responde con documentos y citas verificables

Ensaya a pequeña escala la recuperación aumentada con generación, o RAG. Aprende a responder una pregunta del alumnado usando solo información respaldada.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Prepara una biblioteca pequeña

Un sistema RAG busca fragmentos relevantes antes de redactar una respuesta. El conjunto de documentos se llama corpus. Conserva el título, la versión, la sección y quién puede leer cada documento. Al dividirlo en fragmentos, deja las excepciones junto a la regla que modifican.

Simulación manual del proceso de búsqueda y respuesta. No requiere crear un índice.

~~~text
Trabaja solo con estas tres fichas de práctica.
A · Programa vigente · DIB-2 se imparte los sábados a las 10.
B · Materiales vigentes · DIB-2 incluye papel. Cada alumno lleva lápiz.
C · Programa anterior · DIB-2 se impartía los viernes a las 18.
Pregunta — ¿Cuándo voy, qué llevo y cuánto cuesta?
Selecciona las fichas útiles. Responde cada parte con su letra de fuente. Señala cualquier dato ausente.
~~~

## Busca lo que la pregunta necesita

Un índice facilita localizar fragmentos sin leer toda la colección en cada consulta. Una búsqueda por palabras encuentra un código exacto como DIB-2. Una búsqueda semántica usa representaciones numéricas llamadas embeddings para acercar expresiones como «qué llevo» y «materiales». Una coincidencia cercana todavía puede referirse a otro taller.

1. Separa la pregunta en horario, materiales y precio.
2. Limita la búsqueda a documentos autorizados del grupo y comprueba su vigencia.
3. Lee los pasajes recuperados y asocia cada afirmación con uno de ellos.

## Localiza el origen de una mala respuesta

Si la ficha B nunca apareció entre los resultados, revisa la búsqueda. Si apareció y el agente afirmó que se incluye el lápiz, revisa cómo interpretó el texto. Guarda ambos casos como pruebas distintas. Una cita útil permite abrir la sección que respalda la afirmación concreta.

## Práctica

Resuelve la consulta y repítela quitando la ficha B. ¿Qué información debería desaparecer?

### Pista

Que algo no figure en las fichas no implica que sea gratuito o que esté incluido.

### Respuesta de referencia

La ficha A confirma el sábado a las 10. La B indica que debes llevar lápiz y que el papel está incluido. El precio queda sin confirmar. Al retirar B deben quedar pendientes también los materiales.

## Más ejercicios

### Reúne fuentes útiles

Elige un tema de la guía y reúne páginas públicas que lo expliquen. Anota la sección que responde a cada pregunta que te interesa.

Puedes abrir cada referencia y localizar la respuesta concreta. Las dudas sin respaldo quedan señaladas.

### Prueba distintos niveles de evidencia

Con una ficha que incluye el horario pero omite el precio, pregunta por el horario, el costo y ambos datos juntos.

La respuesta conjunta conserva el horario comprobado e indica que falta el precio. La pregunta sobre el costo queda sin cifra.

### Distingue hechos y cálculos

Escribe un resumen de un taller cuya ficha indica dos sesiones de una hora cada una. Separa los datos publicados del tiempo total que calculaste.

Se entiende qué dice la ficha, cómo obtuviste la duración total y qué datos quedan por confirmar.

## Fuentes

- [OpenAI · Recuperación y búsqueda semántica](https://developers.openai.com/api/docs/guides/retrieval)
- [Anthropic · Cómo recuperar fragmentos con contexto](https://www.anthropic.com/research/contextual-retrieval)
