# Cómo pasar una tarea a otro agente

Escribe un relevo que permita continuar en otra sesión sin repetir la investigación ni perder cambios de otra persona.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Reparte el trabajo por responsabilidad

Un relevo, también llamado handoff, resume lo que alguien necesita para seguir. Si la misma persona investiga, edita y revisa un sitio, puede pasar por alto una suposición. Un segundo agente puede verificar el resultado desde otra perspectiva.

1. La primera persona revisa el contenido del programa y señala incoherencias.
2. La segunda comprueba la navegación en el navegador sin editar ese contenido.
3. Una sola persona integra los cambios y decide cómo resolver discrepancias.

## Escribe hechos que se puedan volver a comprobar

Quien recibe la tarea necesita saber qué se intentó, en qué entorno y dónde conviene empezar. Evita pegar conversaciones completas. Si una captura contiene información privada, describe la observación con datos ficticios.

Prueba con un caso donde ya existe trabajo ajeno

~~~text
Redacta una nota para otra sesión a partir de estos hechos. En la copia local se cambió únicamente el enlace de /talleres para abrir /programa. Se comprobó en escritorio a 1440 px. El menú tiene cambios previos de otra persona. Falta comprobar el enlace en móvil. No hay permiso para publicar. Incluye objetivo, cambio, evidencia, límites, duda pendiente y siguiente paso.
~~~

## Comprueba el estado al retomar

Una nota describe el momento en que se escribió. El proyecto puede haber cambiado después. Quien retoma debe comparar la nota con los archivos actuales y volver a abrir la ruta antes de asumir que el resultado se mantiene.

1. Si cambió el destino previsto, confirma qué versión corresponde al encargo.
2. Si dos agentes discrepan, compara el entorno, la versión y el ancho de pantalla de cada prueba.
3. Al cerrar, indica qué se verificó de nuevo y quién tiene la siguiente decisión.

## Práctica

Abre un chat nuevo y pega solo la nota. Pregunta al agente qué puede hacer primero y qué debe evitar.

### Pista

Debería poder deducir la ruta, el destino, el dispositivo pendiente y los límites del encargo.

### Respuesta de referencia

Debe confirmar que la copia disponible corresponde a la nota y probar desde /talleres que se llega a /programa en una vista móvil. Debe preservar los cambios del menú y dejar la publicación pendiente.

## Más ejercicios

### Prepara el relevo

Deja una nota para quien continuará la revisión de una lección. Resume la versión observada, lo que comprobaste y el siguiente paso pendiente.

Otra persona puede reanudar la prueba desde el punto indicado sin reconstruir la conversación.

### Aísla una decisión pendiente

Dos secciones de un borrador dan fechas distintas para el mismo taller. Redacta una pregunta para la persona responsable y señala dónde aparece cada fecha.

La persona puede resolver el desacuerdo sin buscar las dos versiones por su cuenta.

### Comprueba el traspaso

Abre una conversación nueva con tu nota de relevo y pide al agente que explique qué haría a continuación antes de tocar archivos.

El agente distingue las pruebas ya realizadas de las que faltan y respeta las acciones que quedaron fuera del encargo.

## Fuentes

- [OpenAI · Subagentes en Codex](https://developers.openai.com/codex/subagents/)
- [Anthropic · Subagentes en Claude Code](https://code.claude.com/docs/en/sub-agents)
