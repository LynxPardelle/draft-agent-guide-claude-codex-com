# Reparte una revisión entre dos agentes

Un agente comprueba los destinos de los enlaces. Otro intenta recorrer la página con teclado. Aprende a combinar sus hallazgos y a evitar ediciones incompatibles.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Separa preguntas independientes

Un subagente trabaja en una parte del encargo y devuelve su resultado al agente principal. Úsalo si cada pregunta tiene sentido por separado. Para corregir una sola palabra, el trabajo extra y el consumo de contexto rara vez compensan.

1. Anota qué página vas a revisar y qué versión verá cada agente.
2. Asigna un objetivo distinto a cada uno. Pide que ambos trabajen en modo de solo lectura.
3. Si tu versión no permite delegar, ejecuta las dos revisiones en turnos separados y conserva ambos resultados.

## Delega con un criterio de aceptación

Utiliza el index.html del taller de dibujo o una página local equivalente. La revisión de teclado necesita un navegador. Un agente que no pueda abrirlo debe explicarte qué falta comprobar.

En la CLI interactiva puedes consultar los hilos con /subagents.

~~~text
Revisa index.html en paralelo con dos subagentes de solo lectura.
A compara cada enlace interno con los identificadores y cita el HTML relevante.
B abre la página si tiene navegador y usa Tab y Enter para comprobar foco visible y activación del enlace. Si no puede, entrega pasos manuales.
Espera a ambos. Agrupa los hallazgos por enlace, separa lo observado de lo pendiente y propón una única corrección. No edites ni publiques.
~~~

## Aísla las ediciones que sí deban hacerse en paralelo

Dos subagentes pueden trabajar sobre los mismos archivos. Si necesitas comparar dos soluciones, un worktree de Git ofrece otra carpeta de trabajo vinculada al mismo repositorio. Ese aislamiento de archivos no separa los servicios externos, los puertos ni las bases de datos.

1. En un proyecto Git, abre un chat nuevo en la app de escritorio y elige Worktree. Comprueba la rama de partida y si la copia contiene los archivos esperados.
2. Usa una carpeta para la variante de texto y otra para la de presentación. Mantén una sola persona o agente responsable de integrar cambios en archivos compartidos.
3. Compara cada cambio con la misma versión inicial. Integra la propuesta elegida y repite las pruebas sobre el resultado combinado.

## Práctica

A informa que falta el destino #horas. B informa que el enlace recibe foco y la dirección cambia al pulsar Enter. ¿Se contradicen?

### Pista

Recibir foco, activar un enlace y encontrar el destino son tres comprobaciones distintas.

### Respuesta de referencia

Ambos pueden tener razón. El teclado activa el enlace aunque no exista la sección. Pide una única corrección del destino y repite la comparación de identificadores y la prueba con teclado. Confirma también qué elemento quedó como destino.

## Fuentes

- [Delegar y supervisar subagentes](https://learn.chatgpt.com/docs/agent-configuration/subagents)
- [Worktrees y cambios en paralelo](https://learn.chatgpt.com/docs/environments/git-worktrees)
