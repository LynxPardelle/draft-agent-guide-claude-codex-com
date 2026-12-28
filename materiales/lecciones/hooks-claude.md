# Tu primer hook en Claude Code

Haz que una sesión nueva reciba una consigna de prueba. Aprende a comprobar cuándo se ejecuta un comando automático y cómo retirarlo.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Elige cuándo debe ocurrir

Un hook ejecuta una acción al producirse un evento. Úsalo si te importa el momento exacto. En este ejercicio verás cómo una línea de texto llega a Claude al abrir una sesión.

1. SessionStart ocurre al iniciar o recuperar una sesión. El filtro startup lo limita a sesiones nuevas.
2. PreToolUse permite evaluar una operación antes de usar una herramienta. PostToolUse se ejecuta tras su uso exitoso.
3. Una regla estable como «usa español» cabe en CLAUDE.md. Una revisión que eliges según la tarea encaja mejor en una skill.

## Crea una señal que puedas reconocer

En una carpeta desechable de confianza, crea .claude/settings.local.json con el ejemplo. Si ya existe una configuración, utiliza otra carpeta vacía para conservar los ajustes anteriores. El comando echo solo imprime una frase fija. Claude Code incorpora esa salida al contexto al arrancar.

1. El evento determina cuándo ocurre. El filtro matcher elige el tipo de inicio. El bloque interno indica qué comando se ejecutará.
2. Lee cualquier hook antes de habilitarlo. Puede ejecutar programas con tus permisos. Evita incluir contenido externo en comandos o registrar la conversación.

.claude/settings.local.json

~~~text
{
  "hooks": {
    "SessionStart": [
      {
        "matcher": "startup",
        "hooks": [
          {
            "type": "command",
            "command": "echo LAB-27"
          }
        ]
      }
    ]
  }
}
~~~

## Comprueba el efecto sin dar la respuesta

Abre una sesión nueva con claude en esa carpeta. Si aparece una solicitud de confianza, revisa la ruta y el comando. Consulta /hooks y comprueba que figura SessionStart con el filtro startup.

1. Pega la pregunta de abajo. El resultado esperado es LAB-27. Si falla, revisa la sintaxis JSON, el directorio de inicio y las políticas de tu organización.
2. Para repetir la prueba abre una sesión nueva. Reanudar una conversación con /resume genera un evento distinto y puede conservar la respuesta anterior.

Pregunta para Claude Code

~~~text
¿Qué código de práctica recibiste del hook de inicio? Contesta solo con el código o «sin señal» si no lo recibiste. No leas archivos ni ejecutes herramientas.
~~~

## Retíralo y repite

Quita únicamente el bloque que agregaste. Si creaste el archivo solo para este ejercicio, puedes dejar su contenido como un objeto vacío, con las dos llaves {}. Abre otra sesión nueva en la misma carpeta.

1. En /hooks comprueba que ya no aparezca tu comando. Repite la pregunta y espera «sin señal».
2. Automatizar la entrega de texto no garantiza que Claude lo siga. Si una regla debe impedir una publicación, aplica controles independientes en el repositorio y en el proceso de entrega.

## Práctica

Tu compañero usa /clear en la sesión anterior y espera que vuelvan a ejecutarse todos los comandos de inicio. ¿Qué falla en su prueba?

### Pista

El evento y el filtro son dos condiciones distintas.

### Respuesta de referencia

El evento SessionStart con /clear lleva el valor clear. El filtro startup solo coincide con el inicio de una sesión nueva. Deja el filtro como está y abre una sesión nueva para aislar el resultado.

## Fuentes

- [Guía de hooks](https://code.claude.com/docs/en/hooks-guide)
- [Eventos, filtros y salidas de hooks](https://code.claude.com/docs/en/hooks)
