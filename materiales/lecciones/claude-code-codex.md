# Claude Code y Codex en el mismo proyecto

Resuelve el mismo problema con cualquiera de los dos agentes y compara sus pruebas. Solo necesitas acceso a uno para practicar.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Elige la superficie de trabajo

Un repositorio es una carpeta con historial de cambios. En una terminal escribes comandos. En un editor puedes ver el archivo y sus cambios junto al chat. En una sesión remota comprueba en qué máquina están los archivos.

1. Para Claude Code abre la carpeta de práctica y consulta claude --version. Si ya lo instalaste, inicia claude --permission-mode plan para explorar.
2. Para Codex abre esa carpeta en la app o el editor. En la terminal consulta codex --version y usa codex si está instalado. Revisa el modo de permisos de tu sesión.
3. Si aún no tienes acceso, compara el ejemplo a mano y ve al capítulo de instalación de tu herramienta.

## Usa el mismo caso

Este archivo tiene un enlace a un destino ausente. Pregunta primero qué observa el agente. Usa el mismo fragmento sin historial anterior para comparar ambos productos.

Pega en cualquiera de los dos

~~~text
Analiza sin editar. ¿Qué sucede si pulso Programa? Cita el enlace y el destino. Propón un solo cambio y separa inspección de prueba real.

<a href="#programa">Programa</a>
<h2 id="agenda">Actividades</h2>
~~~

## Haz una comparación justa

Ambos pueden detectar que programa y agenda difieren. Para medir el trabajo, observa si el agente localiza la causa, conserva lo que ya sirve y dice qué probó.

1. En una copia local, autoriza cambiar únicamente el enlace a #agenda. Revisa la diferencia entre los archivos.
2. Abre la página, usa Tab para seleccionar el enlace y pulsa Enter. Comprueba la dirección y que exista un único destino.
3. Si la herramienta no puede abrir el navegador, la prueba queda a tu cargo. Pide que el informe mantenga ese límite.

## Convierte la revisión en una skill

En Claude Code el ejemplo del curso vive en .claude/skills/revisar-anclas/SKILL.md y se pide con /revisar-anclas. En Codex CLI la versión del proyecto va en .agents/skills/revisar-anclas/SKILL.md y se menciona con $revisar-anclas. Puedes estudiar ambas sin instalarlas.

## Práctica

El agente A propone una línea y el B reescribe la página y dice que funciona. ¿Qué compararías?

### Pista

Inspecciona el alcance y busca una prueba independiente.

### Respuesta de referencia

Comprueba que cada cambio preserve el resto del archivo y que el destino sea único. Una afirmación sin prueba deja la navegación pendiente.

## Más ejercicios

### Encarga una corrección pequeña

Pide a Claude Code o Codex que corrija un botón cortado en una copia de práctica. Señala la página, el ancho donde falla y los archivos que puede modificar.

Puedes comparar el botón antes y después al mismo ancho y comprobar que el resto de los cambios se ajusta al encargo.

### Revisa el informe del agente

Imagina que el agente solo informa que el proyecto compiló. Pídele las pruebas necesarias para saber si el botón ya funciona en un teléfono.

El informe distingue lo que se vio en pantalla, lo que se probó al pulsar y lo que falta comprobar en un dispositivo real.

### Escoge dónde hacer cada parte

Divide una tarea en explicar un error, localizarlo en el proyecto y aprobar la corrección. Decide qué puede hacer un chat, un agente con acceso a archivos y la persona responsable.

Puedes explicar qué acceso necesita cada participante y qué resultado recibe la siguiente persona.

## Fuentes

- [Guía de inicio de Claude Code](https://code.claude.com/docs/en/quickstart)
- [Guía de inicio de Codex](https://learn.chatgpt.com/docs/quickstart)
- [Skills en Claude Code](https://code.claude.com/docs/en/skills)
- [Skills en Codex](https://learn.chatgpt.com/docs/build-skills)
