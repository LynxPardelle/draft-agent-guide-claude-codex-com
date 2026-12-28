# Cuándo seguir una lista y cuándo explorar

Combina una secuencia de pasos conocidos con una investigación acotada para descubrir por qué desapareció la portada de un artículo.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Empieza con un procedimiento repetible

Un flujo de trabajo define qué paso sigue. Cada vez que preparamos una portada comprobamos el listado, abrimos el artículo y revisamos ambas vistas en pantalla grande y pequeña. Una lista o una prueba automática sirve para repetir ese recorrido.

1. Entrada. Una vista previa con un artículo de práctica.
2. Secuencia. Abrir listado, localizar tarjeta, entrar al artículo e inspeccionar la portada.
3. Salida. Una fila por vista con el resultado y el primer punto donde falló.

## Delega la parte que exige decidir

Si el listado muestra la portada y el artículo la pierde, aparecen varias hipótesis. El agente puede comparar la dirección de la imagen, su respuesta y los estilos. Cada observación debería cambiar lo que decide comprobar después.

Investigación acotada a una decisión

~~~text
Investiga este caso ficticio con los datos disponibles. En el listado se ve la portada. En el artículo, la misma imagen se descarga correctamente pero su contenedor mide cero píxeles de alto. Propón dos posibles causas y una comprobación que las distinga. Detente tras esa propuesta. No edites archivos.
~~~

## Combina ambos enfoques

Puedes repartir dos revisiones independientes entre agentes, por ejemplo la imagen y el texto alternativo. Después una sola persona integra los hallazgos. Si la causa sigue sin estar clara tras las comprobaciones acordadas, entrega las dudas en lugar de encadenar cambios a ciegas.

1. Fija un límite de intentos y aclara qué herramientas están permitidas.
2. Tras cada corrección autorizada, repite el recorrido completo.
3. Si el fallo reaparece, conserva el caso para la siguiente prueba.

## Práctica

Decide qué parte automatizarías si hubiera cien artículos y solo dos fallaran en móvil.

### Pista

Las mismas comprobaciones sirven para localizar excepciones. Investigar la causa requiere observar cada excepción.

### Respuesta de referencia

Ejecuta la revisión repetible en los cien artículos y reserva la investigación para los dos fallos. Compara dimensiones, carga y estilos de cada caso. Tras un arreglo compartido, repite la revisión del conjunto.

## Más ejercicios

### Decide qué automatizar

Compara revisar todos los enlaces de una página con investigar por qué algunos alumnos abandonan una lección. Elige qué pasos puede repetir un programa y dónde hace falta investigar.

Identificas qué resultados se pueden medir directamente y qué explicaciones siguen siendo hipótesis.

### Combina reglas y criterio

Diseña una revisión en la que un programa detecta destinos ausentes y el agente sugiere dónde debería llevar cada enlace.

Cada propuesta remite al texto del enlace y a un destino existente. Los casos ambiguos quedan pendientes de decisión.

### Prepara una consulta al responsable

Un enlace promete «Temario» y existen dos programas vigentes. Escribe una nota para que quien dirige el curso elija el correcto.

La nota incluye las dos opciones, a qué público corresponde cada una y qué cambio depende de la respuesta.

## Fuentes

- [Anthropic · Diseño de flujos de trabajo y agentes](https://www.anthropic.com/research/building-effective-agents)
- [Playwright · Pruebas centradas en la experiencia del usuario](https://playwright.dev/docs/best-practices)
