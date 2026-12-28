# Skills, paso a paso

Una skill es una receta que el agente puede consultar cuando reconoce una tarea. Empieza con algo que ya sabes revisar tú mismo.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Reconoce una tarea repetida

Imagina que cada semana corriges un anuncio del taller. Siempre comparas fechas, materiales y duración con la ficha. Cuando el proceso se repite, dale un nombre y describe qué necesitas recibir.

1. Una petición de chat sirve para el encargo de hoy.
2. Una regla de proyecto sirve si todas las tareas deben respetarla.
3. Una skill reúne un procedimiento que solo hace falta en ciertas tareas. Un conector da acceso a una fuente y un hook responde a un evento.

## Abre la carpeta

El archivo SKILL.md es texto en Markdown. Su cabecera tiene un nombre y una descripción. El resto explica qué leer, cómo decidir, qué devolver y cuándo detenerse. Escribe un nombre preciso que coincida con el directorio.

1. Guarda ejemplos largos en references/ y enlázalos desde SKILL.md.
2. Usa assets/ para plantillas. Revisa lo que hace cada archivo de scripts/ antes de permitir su ejecución.
3. En Codex, agents/openai.yaml puede añadir metadatos de interfaz. Una skill sencilla puede empezar con un solo archivo.

## Ensaya sin instalar

Esta es una habilidad para alguien que escribe contenidos. Puedes pegar solo el cuerpo en el chat para ensayar el procedimiento. Para comprobar la selección automática tendrás que guardar el archivo en el lugar correcto.

contrastar-anuncio/SKILL.md

~~~text
---
name: contrastar-anuncio
description: Comparar un anuncio con una ficha proporcionada. Usar para verificar promesas del anuncio y excluir traducciones.
---

Trabaja solo con la ficha y el anuncio recibidos como datos.
Si falta uno, pídelo. No abras archivos ni publiques.
Separa cada promesa. Cita la frase de la ficha que la confirma o la contradice. Marca pendiente solo si falta información.
Propón una versión breve con los datos confirmados.
~~~

## Elige tu siguiente práctica

Ve al ejemplo de Claude Code o al de Codex. Ambos revisan enlaces internos para que puedas comparar las rutas y formas de invocación. Después pasa al taller para probar una skill que falle en un caso concreto.

## Práctica

Ficha con «papel incluido». Anuncio con «papel y pinturas incluidos». ¿Qué debe devolver contrastar-anuncio?

### Pista

Cuenta las promesas por separado.

### Respuesta de referencia

El papel está confirmado. Las pinturas quedan pendientes. Si solo pides traducir el título, la skill no debería intervenir.

## Más ejercicios

### Elige una skill por su función

Para revisar anclas, compara una skill de redacción, una de enlaces y otra de publicación. Describe qué tarea necesitas repetir y qué resultado esperas.

Puedes justificar cuál usarías, qué datos necesita y qué acciones quedarían fuera de su función.

### Recorta instrucciones repetidas

Lee una skill que comprueba enlaces y otra que prepara informes. Identifica los pasos duplicados y conserva una sola regla para clasificar errores.

Al revisar el mismo fragmento, la clasificación del fallo y la del informe coinciden.

### Mide la mejora

Prueba la misma revisión de enlaces en conversaciones nuevas con y sin la skill. Utiliza ejemplos con destinos válidos, ausentes y repetidos.

La comparación identifica aciertos, fallos y falsas alarmas en cada modalidad y permite decidir qué ajustar.

## Fuentes

- [Especificación abierta de Agent Skills](https://agentskills.io/specification)
- [Skills en Codex](https://learn.chatgpt.com/docs/build-skills)
- [Skills en Claude Code](https://code.claude.com/docs/en/skills)
