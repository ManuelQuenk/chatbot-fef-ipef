# Asistente virtual para ingresantes

Prototipo local de chatbot en español (HTML + CSS + JavaScript, sin dependencias ni servidor).
La captura de la web de la facultad (`assets/fondo.png`) se usa solo como fondo de demostración.

## Cómo probarlo

Abrí `index.html` con doble clic en el navegador. No necesita instalación ni internet.

## Estructura

| Archivo | Para qué sirve |
|---|---|
| `index.html` | Página con el fondo y el widget del chat |
| `css/estilos.css` | Estilos (colores tomados de la web de la facultad) |
| `data/faq.js` | **Base de conocimiento**: preguntas, respuestas y pasos. Es el archivo que se edita con el contenido de los PDFs |
| `js/motor.js` | Lógica de búsqueda por palabras clave |
| `js/chatbot.js` | Interfaz del chat |

## Cómo agregar contenido de un PDF

Agregá una entrada en `data/faq.js` (el formato está explicado al inicio del archivo).
Cada respuesta lleva `fuente` (PDF y página) para que administración pueda verificarla.
Para guías paso a paso, usá el campo `pasos`.

## Seguridad (para la reunión con ciberseguridad)

- Todo corre en el navegador: no se envían ni guardan las consultas de los estudiantes.
- El texto escrito por el usuario se muestra con `textContent`, nunca con `innerHTML`.
- Solo responde con contenido de `data/faq.js` (documentos públicos aprobados).
- No accede a datos personales (notas, legajos, etc.).

## Próximos pasos posibles

1. Cargar los PDFs y convertirlos en entradas de `faq.js`.
2. Definir con ciberseguridad el hosting y quién aprueba actualizaciones de contenido.
3. Migrar el motor a un modelo de lenguaje con búsqueda sobre los documentos (requiere backend).
