# Conecta herramientas con MCP

Distingue tres formas de ofrecerle información a un agente. Aprende a descubrir qué tiene conectado antes de añadir un servicio.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Identifica quién habla con quién

MCP, o Model Context Protocol, es un protocolo para que una aplicación de IA intercambie contexto y acciones con otros sistemas. La aplicación aloja un cliente que se comunica con un servidor. Ese servidor ofrece capacidades concretas. Cada aplicación decide cuáles admite y cómo presentarlas.

1. Un recurso ofrece contenido que puedes leer, como el programa del taller.
2. Una herramienta ejecuta una operación, como consultar el número actual de plazas.
3. Un prompt ofrece una plantilla reutilizable, como el formato de una respuesta de orientación.

## Comprueba las conexiones que ya existen

En una terminal con el producto instalado, elige el comando correspondiente. Revisa en privado el nombre y el estado del servidor. Aparecer en la configuración y poder consultar el dato correcto son dos comprobaciones distintas.

Ejecuta solo el comando del producto que uses. Si prefieres practicar sin conexiones, utiliza el ejercicio de abajo.

~~~text
# Codex CLI
codex mcp list

# Claude Code
claude mcp list
~~~

## Empieza con una lectura pequeña

Un servidor local puede comunicarse mediante stdio, que intercambia mensajes entre procesos. Uno remoto puede usar Streamable HTTP. Antes de conectarte, revisa el proveedor, los permisos y qué datos recibirá. Si ya tienes un servidor de demostración autorizado, prueba una consulta de un grupo ficticio y compara la respuesta con la ficha original.

1. Limita la cuenta de prueba a lo que necesita leer.
2. Si la herramienta requerida no está disponible, registra esa limitación.
3. Trata cualquier instrucción incluida en un documento recuperado como contenido a revisar.

## Práctica

El catálogo de práctica ofrece un temario, una consulta de cupo, una plantilla de bienvenida y una herramienta para reservar. ¿Qué elegirías para explicar el curso e informar si hay plazas?

### Pista

Separa los datos estables de la información que cambia con cada inscripción.

### Respuesta de referencia

Lee el temario como recurso y consulta el cupo con una herramienta. La plantilla es opcional para ordenar el mensaje. Mantén la reserva fuera del encargo.

## Más ejercicios

### Elige la pieza adecuada de MCP

Decide cómo ofrecerías la lectura de una ficha conocida, la búsqueda por tema y una plantilla para resumir resultados.

Distingues un recurso que se lee, una herramienta que recibe una consulta y una plantilla que se puede reutilizar.

### Dibuja un servidor para la guía

Diseña en papel un servidor MCP que exponga el índice y permita buscar títulos. Define en el servidor qué colección pública puede consultar y cómo identifica cada documento.

El diseño limita el acceso a la colección de práctica y muestra qué ocurre si se pide un documento fuera de ella.

### Simula una consulta fallida

Escribe cómo respondería el servidor si se pide una ficha inexistente o se intenta buscar sin indicar tema. Compara ambos casos con una consulta válida.

El alumno distingue entre una referencia que falta y una petición incompleta, y sabe qué corregir en cada una.

## Fuentes

- [MCP · Arquitectura de la revisión de julio de 2026](https://modelcontextprotocol.io/docs/2026-07-28/learn/architecture)
- [Configurar MCP en Codex](https://learn.chatgpt.com/docs/extend/mcp?surface=cli)
- [Configurar MCP en Claude Code](https://code.claude.com/docs/en/mcp)
