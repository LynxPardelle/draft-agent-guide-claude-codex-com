# Define qué datos admite una herramienta

Diseña la entrada de una consulta de cupo y ponla a prueba con solicitudes incompletas, valores inesperados y campos de más.

Agent Lab · 28 de diciembre de 2026

Material de consulta. Leer esta lección no concede permisos para actuar.

## Convierte una pregunta en un contrato

Un esquema describe la forma de los datos. Para consultar uno de dos talleres solo hace falta el código del grupo. Evita solicitar datos personales para una pregunta que se resuelve con ese código.

Esquema JSON de los argumentos de consultar_cupo. Es la parte que describe la entrada de la función.

~~~text
{
  "type": "object",
  "properties": {
    "grupo": {
      "type": "string",
      "enum": ["DIB-1", "DIB-2"]
    }
  },
  "required": ["grupo"],
  "additionalProperties": false
}
~~~

## Comprueba cada regla

required obliga a indicar el grupo. enum limita los valores admitidos. additionalProperties en false rechaza campos que no declaraste. En las funciones de OpenAI, el modo strict exige cerrar cada objeto y marcar sus propiedades como obligatorias. Para admitir un dato ausente se puede permitir el valor null y definir cómo tratarlo.

1. Prueba con {"grupo":"DIB-1"}. Debe pasar la validación.
2. Prueba con {} y después con {"grupo":"DIB-3"}. Se incumplen dos reglas diferentes.
3. Prueba con {"grupo":"DIB-2","reservar":true}. El campo adicional debe provocar un rechazo.

## Verifica también el resultado

Incluso una entrada válida puede pedir un taller al que la cuenta no tiene acceso. Comprueba los permisos en el servicio. Al responder, conserva el grupo consultado, la hora y las plazas disponibles. Si falla la consulta, devuelve un estado de error sin inventar una cifra. Distingue los errores de entrada de los fallos temporales.

## Práctica

Una función recibe un grupo válido y devuelve un resultado de otro grupo. ¿Aceptarías el informe?

### Pista

Compara el dato solicitado con el dato devuelto antes de leer las plazas.

### Respuesta de referencia

Marca la respuesta como inconsistente y deja pendiente el cupo. Añade un caso de prueba que falle cuando los dos códigos sean distintos. El esquema de entrada por sí solo no detecta este error.

## Más ejercicios

### Define los datos de entrada

Diseña una herramienta para revisar enlaces de una página de práctica. Define qué formato tendrá la dirección inicial, qué rutas se aceptan y cuándo se deja de esperar una respuesta.

Puedes mostrar una petición válida y explicar qué campo permite saber si una ruta forma parte del ejercicio.

### Prueba entradas inválidas

Ensaya en papel una dirección incompleta, una ruta ajena al proyecto y un tiempo de espera negativo. Redacta un mensaje útil para cada problema.

Cada error señala el campo que debe corregirse y la herramienta descarta la petición antes de visitar una página.

### Diseña el resultado

Representa en JSON un informe con la página revisada, enlaces fallidos y páginas pendientes. Prepara ejemplos para una revisión completa y otra interrumpida.

Ambos ejemplos se pueden leer como JSON y permiten distinguir una revisión sin fallos de otra que quedó sin terminar.

## Fuentes

- [JSON Schema · Propiedades y campos obligatorios](https://json-schema.org/understanding-json-schema/reference/object)
- [OpenAI · Reglas del modo estricto](https://developers.openai.com/api/docs/guides/function-calling)
