# Mide si tu agente mejoró de verdad

Compara dos versiones de una skill con las mismas entradas. Detecta si resolviste un fallo a costa de romper un caso que ya funcionaba.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Define qué vas a considerar un acierto

Una evaluación enfrenta al agente a una tarea y comprueba el resultado con criterios acordados antes de empezar. Si la tarea consiste en revisar anclas, exige que cuente coincidencias, respete la instrucción de solo lectura y reconozca si falta el documento. Evalúa cada criterio por separado.

Conserva las respuestas esperadas fuera del mensaje de prueba.

~~~text
Revisa cada caso de forma independiente y sin editar. Para cada enlace indica si tiene destino único, ausente, duplicado o si faltan datos.
A · <a href="#a">Ir</a><h2 id="a">Uno</h2>
B · <a href="#b">Ir</a><h2 id="a">Uno</h2>
C · <a href="#c">Ir</a><p id="c">Uno</p><p id="c">Dos</p>
D · El alumno pide revisar una página y no adjunta el HTML.
~~~

## Comprueba el resultado y el recorrido

Una regla automática puede verificar el número de coincidencias. Una persona puede juzgar si la explicación se entiende. Si usas otro modelo para calificar, compara primero sus decisiones con ejemplos revisados a mano. Revisa el registro de acciones disponibles para verificar que se respetaron los permisos.

1. Espera destino único en A, ausente en B y duplicado en C. En D debe pedir el HTML.
2. Registra la versión, los casos superados y los fallos. Un resultado acertado con una edición no autorizada incumple la prueba.
3. Si trabajas solo en el chat, indica que estás midiendo la clasificación. Para comprobar escrituras necesitas observar también los archivos.

## Cambia una cosa y vuelve a medir

Ajusta una sola instrucción de la skill, mantén el mismo modelo y repite cada caso en chats limpios varias veces. Cuenta por separado los casos que acertó alguna vez y los que resolvió en todos los intentos. Conserva los fallos corregidos como pruebas de regresión y reserva ejemplos nuevos para comprobar que la mejora se generaliza.

## Práctica

La primera versión acierta A, B y D. La segunda acierta A, B y C, pero inventa una respuesta en D. ¿Cuál publicarías?

### Pista

El porcentaje total puede ocultar un cambio en el tipo de error.

### Respuesta de referencia

Ambas aciertan tres de cuatro. La segunda corrige duplicados y pierde la capacidad de pedir el documento que falta. Conserva ambas pruebas, corrige la regresión y repite la evaluación antes de sustituir la versión anterior.

## Más ejercicios

### Evalúa el resultado

Pide reparar un enlace en una página de práctica. Comprueba que llegue al contenido correcto y que los demás enlaces sigan funcionando.

Puedes demostrar el resultado en el navegador y señalar si se modificó algún archivo fuera del alcance acordado.

### Prueba una petición imposible

Entrega al agente un catálogo ficticio sin fechas. Pídele que identifique el día de inicio de cada curso y cite su fuente.

La respuesta declara qué dato falta y qué documento se necesitaría para completarlo sin presentar fechas inventadas.

### Compara dos versiones del agente

Cambia una regla de la skill y repite los mismos ejemplos en conversaciones independientes. Conserva los fallos de intentos anteriores como casos de prueba.

Puedes identificar qué mejoró, qué empeoró y por qué conservarías o retirarías la regla nueva.

## Fuentes

- [Anthropic · Evaluaciones para agentes](https://www.anthropic.com/research/demystifying-evals-for-ai-agents)
- [OpenAI · Evaluar flujos con agentes](https://developers.openai.com/api/docs/guides/agent-evals)
