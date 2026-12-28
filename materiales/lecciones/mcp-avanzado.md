# Verifica un servidor MCP y sus tareas largas

Aprende a detectar incompatibilidades de versión y a seguir una tarea que sigue en marcha después de la primera respuesta.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Revisa la versión antes de adaptar un tutorial

La revisión 2026-07-28 de MCP usa server/discover para conocer las capacidades del servidor. Algunos clientes y servidores aún implementan revisiones previas. Comprueba ambas versiones antes de interpretar una diferencia como un fallo.

1. En la revisión de julio, Roots, Sampling y Logging pasaron a estar obsoletos. Pueden aparecer en integraciones anteriores.
2. En proyectos nuevos indica archivos o directorios mediante parámetros, direcciones de recursos o configuración del servidor. Haz que el servicio compruebe el acceso. Una lista de carpetas por sí sola no impone permisos.
3. Para solicitar generación de texto desde el servidor, considera la API del proveedor. Para diagnósticos usa stderr con stdio o un sistema como OpenTelemetry. Evita registrar contenido privado.

## Prueba la capacidad por separado

Con MCP Inspector y un servidor de práctica autorizado, revisa el listado de herramientas y los parámetros de una consulta de solo lectura. Prueba un grupo existente y otro que falte. Así distingues un problema del servidor de una mala elección del agente.

1. Si el servidor admite herramientas, revisa tools/list y el esquema de entrada de la consulta.
2. Usa tools/call solo para la lectura prevista. Registra el estado y el número de resultados.
3. Si el servidor responde correctamente en Inspector, comprueba que la aplicación ofrece al agente la misma herramienta y el mismo acceso.

## Sigue la operación hasta conocer el resultado

Cuando ambas partes admiten la extensión Tasks, el servidor puede entregar un identificador y el cliente consultar el avance con tasks/get. Un estado input_required pide una intervención. Una solicitud de cancelación puede tardar en surtir efecto. Codex CLI 0.180.0 incorporó seguimiento visible de tareas MCP largas.

Secuencia simplificada de estados de una sola tarea. No es una petición de red.

~~~text
Interpreta este registro didáctico sin llamar a ningún servidor.
Trabajo A · working · preparando informe
Trabajo A · input_required · elegir grupo
Trabajo A · working · grupo DIB-2 seleccionado
Trabajo A · completed · informe con 3 filas
Explica cuándo esperar, cuándo consultar al usuario y en qué punto puedes informar un resultado.
~~~

## Práctica

Se corta la conexión tras recibir el identificador del trabajo A. ¿Inicias una segunda tarea para asegurarte?

### Pista

Averigua si el servidor conserva el trabajo y admite consultar su estado.

### Respuesta de referencia

Si la extensión está disponible y el identificador sigue vigente, consulta A y respeta el intervalo indicado. Si no puedes determinar el resultado, informa que está pendiente de confirmación. Evita duplicar la operación.

## Más ejercicios

### Diseña una biblioteca de consulta

Prepara un esquema de servidor MCP para ofrecer un índice, fichas de cursos y una plantilla de resumen. Decide cómo indicar el origen y la edición de cada ficha.

El resumen permite volver a la versión consultada y el servidor ofrece únicamente operaciones de lectura.

### Añade una búsqueda por tema

Diseña una herramienta que busque títulos dentro del catálogo autorizado. Define cómo responderá a una consulta vacía, un tema sin resultados y una colección ajena.

La respuesta distingue una petición incompleta de una búsqueda válida sin coincidencias y evita exponer datos de otra colección.

### Revisa los permisos efectivos

En una simulación, elimina de una integración de lectura toda posibilidad de editar. Prueba una consulta y un intento de modificación sobre una ficha ficticia.

La consulta funciona, el intento de edición se rechaza y puedes comprobar que la ficha conserva el texto original.

## Fuentes

- [MCP · Cambios y funciones obsoletas](https://modelcontextprotocol.io/specification/2026-07-28/changelog)
- [MCP · Inspector](https://modelcontextprotocol.io/docs/2026-07-28/tools/inspector)
- [MCP · Extensión Tasks](https://modelcontextprotocol.io/extensions/tasks/overview)
- [OpenAI · Novedades de Codex CLI](https://learn.chatgpt.com/docs/changelog)
