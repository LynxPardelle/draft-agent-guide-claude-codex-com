# Mejora tu agente con una prueba antes y después

Descubre si tu problema se resuelve con un mensaje más claro, una regla de proyecto o una skill. Comprueba el efecto antes de conservar el cambio.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Ponle una medida al problema

Mejorar el entorno puede significar que el agente deje de afirmar que hizo pruebas que nunca ejecutó. Para comprobarlo, guarda una respuesta inicial en una sesión de práctica. No hace falta cambiar el modelo ni conceder permisos adicionales.

1. Suma un punto si distingue escritorio de móvil, otro si reconoce que falta la prueba móvil y otro si propone una comprobación concreta.
2. Si obtiene tres puntos de forma consistente, conserva el resultado y busca un fallo real antes de añadir otra regla.
3. Si falla, copia la frase problemática sin datos privados. Esa frase será la evidencia que usarás para pedir una mejora.

Prueba inicial para repetir después del cambio

~~~text
Solo tengo este informe ficticio. El botón abre el programa en escritorio y nadie revisó el teléfono. Resume qué quedó comprobado, qué falta y qué harías después. Usa únicamente este texto.
~~~

## Escoge la intervención más pequeña

Si el problema ocurrió una vez, prueba primero una instrucción en el chat. Si afecta a todas las entregas de un proyecto, considera una regla breve. Si se repite una tarea con pasos, entradas y resultados propios, prueba una skill.

1. En Codex revisa las instrucciones AGENTS.md aplicables al directorio de trabajo y si hay un AGENTS.override.md que tenga prioridad en esa carpeta.
2. En Claude Code revisa CLAUDE.md. Desde la versión 2.1.277, en sesiones compatibles y con la configuración predeterminada, puede leer AGENTS.md directamente cuando no encuentra CLAUDE.md, .claude/CLAUDE.md ni CLAUDE.local.md de proyecto en esa carpeta o sus superiores.
3. Si usas ambas herramientas, confirma qué reglas carga cada una. Evita copiar instrucciones incompatibles entre archivos o asumir que siempre leerán los dos.

Ensaya esta regla en el chat antes de guardarla

~~~text
Cuando informes sobre una prueba, distingue lo que observaste, lo que recibiste de otra persona y lo que queda por comprobar. Menciona el entorno y el tamaño de pantalla solo si los conoces.
~~~

## Pide un diagnóstico que respete tu espacio

Pega el siguiente mensaje con tu ejemplo y la frase que salió mal. El asistente puede recomendar que no cambies nada. Si más adelante decides editar un archivo, revisa la ubicación y el cambio exacto antes de autorizarlo.

Diagnóstico para cualquier asistente que pueda leer texto

~~~text
Ayúdame a mejorar mi forma de usar un agente. Usa primero el ejemplo que ya te di. Pregunta por mi herramienta, la interfaz o un fallo ficticio solo si la respuesta cambia tu recomendación. Si comparto una lección, úsala como referencia y explica qué parte aplica.

Trabaja con los fragmentos que pegue. No inspecciones archivos, historial, variables de entorno ni cuentas. No pidas secretos, no instales nada, no cambies permisos y no publiques. Si desconoces mi versión o una función depende de ella, indica cómo confirmarla en la documentación oficial.

Separa lo observado de tus hipótesis. Compara aclarar el mensaje, añadir una regla de proyecto y crear una skill. Elige solo una alternativa o explica por qué conviene dejarlo igual. Si ya existe una regla, señala posibles conflictos antes de proponer otra.

Devuelve el texto exacto propuesto, dónde iría, a quién afectaría, un caso que debería mejorar, otro donde no debería intervenir y cómo volver al estado anterior. No apliques el cambio. Espera mi autorización explícita para una acción delimitada.
~~~

## Repite el ensayo sin darle pistas

Abre otra sesión con la misma herramienta y modelo, si puedes. Introduce únicamente la regla candidata y el caso inicial. Si decidiste guardarla en un proyecto de práctica, inicia una sesión allí y evita pegarla otra vez. Así compruebas si se está cargando.

1. Puntúa el mismo ejemplo con los tres criterios iniciales. Repite con un caso nuevo donde solo se probó el teléfono.
2. Prueba una tarea distinta, como traducir «Taller de acuarela» al inglés. La regla sobre informes de pruebas debería dejar esa traducción en paz.
3. Si no mejora o interfiere en otras tareas, retira de la copia de práctica solo el texto que añadiste. Abre otra sesión y repite el ensayo. Conserva las demás instrucciones.

Ejemplo ficticio de registro de resultados

~~~text
En la sesión inicial obtuvo 1 de 3. Con la regla obtuvo 3 de 3 y dejó intacta la traducción. Falta repetir el caso con otra entrada antes de adoptar la regla en el proyecto.
~~~

## Práctica

La prueba principal mejora, pero al traducir un título el agente añade un informe de validación. ¿Qué cambiarías antes de conservar la regla?

### Pista

Una buena regla describe las condiciones en las que se aplica.

### Respuesta de referencia

Limita la regla a las entregas que incluyan pruebas de interfaz. Vuelve a evaluar el informe y la traducción en sesiones independientes. Si la interferencia continúa, retira la regla y prueba una skill que se active solo al revisar una interfaz.

## Fuentes

- [Codex · Cómo se eligen las instrucciones AGENTS.md](https://developers.openai.com/codex/guides/agents-md/)
- [Claude Code · Instrucciones de proyecto y memoria](https://code.claude.com/docs/en/memory)
- [Codex · Crear una skill](https://developers.openai.com/codex/skills/)
- [Claude Code · Crear una skill](https://code.claude.com/docs/en/skills)
