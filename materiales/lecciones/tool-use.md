# Pide una acción y comprueba el resultado

Averigua si queda lugar en un taller sin reservar una plaza por accidente. Reconoce qué hizo el agente y qué falta comprobar.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Separa la consulta de la acción

Una herramienta es una función que el agente puede pedirle a una aplicación que ejecute. Para responder «¿Todavía hay lugar?» basta consultar el cupo. Reservar, cobrar y notificar son acciones distintas que requieren sus propios permisos.

1. Identifica el dato que falta y el sistema que lo conoce.
2. Elige la función más limitada que permita obtenerlo. Si hay dos grupos, pregunta cuál interesa.
3. Pide el resultado con el grupo y la hora de consulta. El cupo podría cambiar después.

## Sigue la llamada completa

El modelo propone una función y sus argumentos. La aplicación comprueba los datos y permisos, realiza la consulta y devuelve un resultado. El agente puede entonces explicar qué averiguó. En la API Responses de OpenAI, tool_search permite cargar definiciones de herramientas cuando hacen falta en modelos compatibles. La aplicación sigue siendo responsable de autorizar cada operación.

Prueba en cualquier chat con datos ficticios.

~~~text
Simula una consulta sin usar conexiones reales.
Pregunta del alumno — ¿Queda sitio en DIB-2?
Funciones disponibles — consultar_cupo y reservar_plaza.
Datos de práctica — DIB-2 tiene dos plazas a las 10:15.
Indica qué función elegirías, qué dato enviarías y qué contestarías. Distingue la simulación de una consulta real.
~~~

## Un fallo también aporta información

Cero plazas, grupo inexistente y servicio sin respuesta exigen respuestas diferentes. Si una reserva autorizada se interrumpe, comprueba su estado antes de repetirla. Algunos servicios aceptan una clave de idempotencia, un identificador que les permite reconocer varios intentos de la misma operación y evitar duplicados.

## Práctica

Sustituye el dato del ejercicio por «el servicio dejó de responder». ¿Qué puedes comunicar al alumno?

### Pista

Distingue el estado del servicio del estado del taller.

### Respuesta de referencia

El cupo de DIB-2 sigue sin confirmarse. Informa del fallo de consulta y ofrece volver a comprobarlo. No declares que está lleno ni intentes reservar para averiguarlo.

## Más ejercicios

### Separa leer de publicar

Descompón la idea de «administrar cursos» en acciones para consultar una ficha, validar los cambios y publicar una versión. Define quién necesita cada permiso.

Una persona que solo revisa el contenido puede terminar su tarea sin disponer del permiso de publicación.

### Acota una revisión de enlaces

Diseña una herramienta que recorra las páginas de una guía de prueba. Indica dónde empieza, qué secciones puede visitar y cuándo termina.

Puedes recorrer un ejemplo en papel y mostrar que omite enlaces externos y evita repetir páginas ya visitadas.

### Distingue fallos de resultados

Imagina que la herramienta encuentra un enlace roto en una página y que otra no llega a cargar. Escribe el informe que recibirías.

El informe separa el fallo confirmado de la página pendiente de revisión y sugiere cómo comprobar esta última.

## Fuentes

- [OpenAI · Cómo funciona una llamada de herramienta](https://developers.openai.com/api/docs/guides/function-calling)
- [OpenAI · Búsqueda de herramientas bajo demanda](https://developers.openai.com/api/docs/guides/tools-tool-search)
