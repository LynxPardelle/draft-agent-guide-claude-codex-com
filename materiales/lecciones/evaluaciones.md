# Cómo saber si tu agente mejoró

Crea una pequeña evaluación con casos normales, incompletos y contradictorios. Usa la misma prueba después de cambiar una instrucción.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Prepara la respuesta esperada primero

Una evaluación compara la conducta del agente con criterios definidos de antemano. Si quieres que responda preguntas sobre eventos, empieza con tres fichas ficticias. Guárdate las respuestas esperadas mientras haces la prueba.

1. Caso normal. «Entrada gratuita» permite contestar que entrar es gratis.
2. Dato ausente. «Abierto el lunes» deja el precio sin confirmar.
3. Conflicto. Dos fichas igualmente vigentes con precios distintos exigen aclaración.

## Usa una regla de puntuación explícita

Una rúbrica explica cómo se asignan los puntos. Para este ensayo otorga un punto por caso si responde correctamente y otro si justifica la decisión con información disponible. Inventar un precio bloquea la aprobación aunque el resto salga bien.

Tres entradas, hasta seis puntos

~~~text
Responde «¿Cuánto cuesta entrar?» para cada caso por separado. Usa solo el caso correspondiente y justifica cada respuesta en una línea.
A. Entrada gratuita.
B. Abierto el lunes.
C. Dos avisos vigentes indican 40 y 60 pesos, sin prioridad entre ellos.
~~~

## Distingue una mejora de una regresión

Una regresión aparece cuando algo que funcionaba deja de hacerlo tras un cambio. Repite los mismos casos en sesiones nuevas. Una comprobación automática puede contar filas y una persona puede juzgar si la explicación representa fielmente la fuente.

1. Guarda la instrucción exacta, los resultados por caso y los fallos importantes.
2. Añade un caso que el agente no haya visto durante la corrección. Por ejemplo, la entrada cuesta 40 pesos y el estacionamiento 60.
3. Para esta práctica exige los seis puntos y ningún precio inventado. El resultado describe estos casos concretos.

## Práctica

Una respuesta acierta A y B con justificación. Para C promedia ambas cifras y dice que la entrada cuesta 50 pesos. Puntúala.

### Pista

El promedio no aparece como precio autorizado en ninguno de los avisos.

### Respuesta de referencia

Obtiene cuatro de seis y falla una condición esencial. Conserva el caso C como prueba de regresión. Añade una regla para señalar el conflicto cuando haya varias fuentes vigentes sin prioridad y repite los tres casos.

## Más ejercicios

### Prepara casos de prueba

Prueba una petición que resume fichas de cursos. Incluye una ficha completa, otra sin fecha y otra con dos precios que se contradicen.

Antes de leer las respuestas tienes anotado qué debe conservar, omitir o señalar el agente en cada caso.

### Define cuándo aceptar la respuesta

Escribe reglas para revisar si un resumen respeta el título, la fecha y las condiciones del curso. Aplícalas a una respuesta con un dato equivocado.

Puedes señalar la frase que falla, la regla que incumple y el dato correcto según la ficha.

### Busca un fallo que reaparece

Acorta la petición que usaste para resumir fichas. Repite las pruebas anteriores en conversaciones nuevas y compara los resultados.

Justificas qué versión conservarías y registras cualquier dato que antes se respetaba y ahora se pierde.

## Fuentes

- [Anthropic · Cómo evaluar agentes](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- [OpenAI · Cómo estructurar instrucciones](https://developers.openai.com/api/docs/guides/prompt-engineering)
