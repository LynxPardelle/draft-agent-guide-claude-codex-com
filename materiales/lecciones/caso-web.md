# Un botón que se corta en móvil

Reproduce un fallo pequeño, pídele una corrección a tu agente y comprueba que la solución conserve el texto y el destino del botón.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Monta una página que falla a propósito

En una carpeta vacía de práctica guarda este ejemplo como taller.html y ábrelo en tu navegador. Si solo tienes un chat, pega el ejemplo allí y pide una predicción. Reserva la palabra «comprobado» para cuando lo veas funcionar.

Página de ensayo sin dependencias externas

~~~text
<!doctype html>
<html lang="es">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Taller de acuarela</title>
<style>
  body { margin: 24px; font: 18px system-ui; }
  a { display: block; width: 460px; padding: 16px;
      background: #153a53; color: white; }
</style>
<h1>Taller de acuarela</h1>
<a href="#programa">Explorar horarios y actividades del taller de acuarela</a>
<h2 id="programa">Programa</h2>
<p>Sábado a las 11 h. Mezcla de colores.</p>
</html>
~~~

## Mide el problema antes de editar

El enlace usa 460 píxeles de ancho más 32 de relleno. En una pantalla de 390, los dos márgenes del documento dejan solo 342 píxeles. Esa diferencia explica por qué parte del botón queda fuera de la vista.

1. Abre las herramientas de desarrollo del navegador y activa el modo de pantalla adaptable. Empieza con 390 × 844 y luego compara con 1440 × 900.
2. En ambas vistas intenta leer todo el botón sin mover la página a los lados. Usa Tab para enfocarlo y Enter para abrir el programa.
3. Anota qué ves en cada tamaño. Una pantalla simulada permite comprobar el diseño. Un teléfono real añade pruebas de interacción táctil.

## Pide el cambio más pequeño que resuelva el fallo

Entrega el archivo de ensayo o pega su contenido. Primero pide una propuesta. Rechaza una solución que oculte la parte sobrante, recorte el texto o reduzca la letra hasta que sea difícil leerla.

Encargo que sirve en un chat o con un agente local

~~~text
En taller.html, el enlace ocupa más que el ancho disponible a 390 px. Propón una modificación solo en la regla CSS del enlace. Mantén su texto, su destino, los colores, el relleno y su ancho exterior actual en escritorio. Explica cómo harás que el relleno cuente dentro del ancho. Muéstrame el cambio antes de aplicarlo.
~~~

## Comprueba el resultado y ensaya la vuelta atrás

Tras revisar la propuesta, puedes sustituir la línea de ancho por estas dos propiedades. La primera incluye el relleno dentro del ancho. La segunda usa el menor valor entre el espacio disponible y los 492 píxeles originales.

1. Recarga a 390 y 1440 píxeles. Comprueba que el texto salta de línea cuando hace falta y que el botón conserva su tamaño original en escritorio.
2. Prueba también a 320 píxeles. Con el teclado, confirma que aparece el foco, que la dirección termina en #programa al pulsar Enter y que el horario sigue ahí.
3. En la copia de práctica, restaura la línea de ancho original en lugar de estas dos propiedades. Comprueba que reaparece el fallo y vuelve a aplicar el arreglo.

Sustituye únicamente width: 460px; dentro de la regla del enlace

~~~text
box-sizing: border-box;
width: min(100%, 492px);
~~~

## Práctica

Un agente sugiere ocultar el desplazamiento horizontal de toda la página. Decide si aceptas el cambio y prepara una prueba que detecte el recorte.

### Pista

Mira la última palabra del enlace y su borde derecho en la vista más estrecha.

### Respuesta de referencia

Pide una corrección del ancho del enlace. A 320 y 390 px deben verse «acuarela» y el extremo derecho del botón sin desplazamiento lateral. En escritorio el botón debe conservar los 492 px exteriores. En las tres vistas verifica el enlace con teclado.

## Fuentes

- [W3C · Adaptar el contenido al ancho disponible](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html)
- [Playwright · Simular pantallas y dispositivos](https://playwright.dev/docs/emulation)
