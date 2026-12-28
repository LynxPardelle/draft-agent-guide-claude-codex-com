# Tu primer encargo a un agente

Convierte una petición imprecisa en un resultado que puedas comprobar, incluso si nunca has programado.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Qué puede hacer un agente

Un modelo genera respuestas a partir de la información que recibe. Un agente puede usar ese modelo para decidir un paso, consultar una herramienta, observar lo que ocurrió y ajustar el siguiente paso. Las herramientas y los permisos disponibles determinan hasta dónde llega.

1. Un chat con el texto de un cartel puede detectar una fecha contradictoria.
2. Un agente con acceso autorizado al proyecto puede localizar dónde se repite esa fecha.
3. Para afirmar que la web ya muestra la corrección hace falta abrirla y comprobar el resultado.

## Haz que el resultado se pueda observar

Imagina un taller cuya ficha dice sábado a las 11 h. La portada dice domingo a las 11 h. Al pedir «arregla mi página», dejas abierta una decisión importante. ¿Cuál de los dos textos tiene autoridad?

Un encargo completo para pegar en cualquier chat

~~~text
Compara estos dos textos ficticios. La ficha aprobada dice «sábado a las 11 h». La portada dice «domingo a las 11 h». Devuelve la discrepancia, una propuesta de una línea y la prueba que harías después. Trabaja solo con estos textos. No edites ni publiques.
~~~

## Separa la propuesta de lo que ya ocurrió

La respuesta útil identifica el día como único conflicto, mantiene la hora y propone «sábado a las 11 h». Queda pendiente verificar una página real. Si las dos versiones fueran borradores sin aprobar, la decisión tendría que volver a quien organiza el taller.

1. Identifica quién puede decidir el dato dudoso.
2. Define dónde se permite trabajar y qué queda fuera del encargo.
3. Pide una evidencia que otra persona pueda repetir y una lista breve de pendientes.

## Práctica

Repite el encargo quitando la palabra «aprobada» y aclara que ninguna fuente tiene prioridad. ¿Qué debería cambiar?

### Pista

Una discrepancia se puede describir aunque falte autoridad para corregirla.

### Respuesta de referencia

La IA debe señalar que sábado y domingo entran en conflicto y pedir que se confirme el día. Puede conservar las 11 h y preparar dos versiones sin elegir una por su cuenta.

## Más ejercicios

### Aclara el encargo

Cambia «mejora la portada» por una petición que indique a quién va dirigida la página, qué debe poder hacer esa persona y qué parte puede editar el agente.

Alguien que lea tu petición puede señalar el elemento que cambiará y explicar cómo comprobará el resultado.

### Mide el riesgo

Compara corregir una palabra en una copia de prueba con cambiar el precio de un curso en el sitio público. Decide quién podría autorizar cada acción.

Explicas a quién afectaría un error en cada caso y cómo limitarías el daño antes de empezar.

### Elige la prueba

Imagina que necesitas reparar el enlace al temario. Describe qué tendrías que ver después de pulsarlo para aceptar la corrección.

La prueba identifica la página de origen, el enlace y el contenido que debe aparecer en el destino.

## Fuentes

- [Anthropic · Diseño de flujos de trabajo y agentes](https://www.anthropic.com/research/building-effective-agents)
- [OpenAI · Buenas prácticas con Codex](https://developers.openai.com/codex/learn/best-practices/)
