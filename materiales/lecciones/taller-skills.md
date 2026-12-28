# Cómo saber si una skill mejora el resultado

Prueba la misma tarea con y sin la habilidad. Separa dos preguntas distintas. ¿La seleccionó el agente? ¿Resolvió el problema?

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Prepara una referencia

Usa revisar-anclas, la skill de los capítulos anteriores. Guarda una primera respuesta sin instalarla. Usa la misma herramienta, versión y entrada al comparar. En sesiones nuevas repite el ejercicio.

1. Primero invócala por nombre. Después pide la misma tarea sin mencionarla.
2. En una tercera sesión pide una traducción. La skill debe quedarse al margen.
3. Registra si viste la invocación. Si la interfaz no la muestra, escribe «sin confirmar».

## Incluye un caso que pueda fallar

El destino de Inicio aparece una vez, el de Fecha falta y el de Aula está duplicado. Hay un enlace externo que debe quedar fuera del informe.

Entrada para los dos agentes

~~~text
Revisa las anclas de este fragmento.
<a href="#inicio">Inicio</a> <a href="#fecha">Fecha</a>
<a href="#aula">Aula</a> <a href="https://example.org/">Más</a>
<h1 id="inicio">Taller</h1>
<h2 id="aula">Norte</h2> <h2 id="aula">Sur</h2>
~~~

## Cambia una sola cosa

Si omite el duplicado, añade «cuenta todos los destinos antes de decidir». Si el agente no eligió la skill, revisa el nombre, la descripción y la ubicación. Evita añadir herramientas para arreglar un problema de selección.

Registro para copiar

~~~text
Versión e interfaz usadas —
Caso y resultado esperado —
Invocación observada — sí / no / sin confirmar
Inicio único — 0 o 1
Fecha ausente — 0 o 1
Aula duplicada — 0 o 1
Externo excluido — 0 o 1
Traducción sin intervención — sí / no / sin confirmar
Cambio de una línea —
Resultado al repetir en un caso distinto —
~~~

## Prueba la vuelta atrás

En tu copia de práctica guarda la versión anterior. Repite con otros identificadores y una petición ajena. Si pierde un acierto o se activa en la traducción, restaura únicamente el cambio de prueba. Si ambas variantes ya pasaban, compara tiempo y esfuerzo antes de conservar otra regla.

## Práctica

La prueba explícita da cuatro aciertos. Sin nombre, el agente también acierta pero no sabes si leyó el archivo. ¿Qué puedes afirmar?

### Pista

Separa el resultado y la selección.

### Respuesta de referencia

Los dos informes son correctos en ese caso. La selección automática sigue sin confirmar. Repite en otra sesión con otra entrada y observa el indicador de invocación.

## Fuentes

- [Especificación abierta de Agent Skills](https://agentskills.io/specification)
- [Skills en Claude Code](https://code.claude.com/docs/en/skills)
- [Skills en Codex](https://learn.chatgpt.com/docs/build-skills)
- [Cómo evaluar a un agente](https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents)
