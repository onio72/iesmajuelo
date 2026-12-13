# ¿Sólido, líquido o gas? · Física y Química de 2.º ESO

Crea una aplicación web en español con HTML, CSS y JavaScript para que el alumnado identifique los estados de la materia a partir del movimiento de sus partículas y relacione lo que observa con las propiedades macroscópicas. Debe funcionar en GitHub Pages sin cuentas ni servidor de datos.

## Interfaz
- Incluye en la cabecera un enlace de regreso a Física y Química de 2.º ESO (../../) y los botones «Más info» e «IA». El primero abre las instrucciones y el segundo permite leer, copiar y descargar este prompt en Markdown. Al cerrar cada ventana, conserva la pregunta, la selección y la nota.
- Muestra la pregunta actual, una barra de progreso y la calificación acumulada sobre 10. Utiliza fondo claro, tarjetas blancas, títulos azul oscuro y controles táctiles. En móvil apila la animación y las respuestas. Mantén juntas las muestras A y B.
- Usa controles accesibles por teclado, etiquetas de texto, foco visible y avisos de corrección que no dependan solo del color.

## Ronda de 24 preguntas
Intercala nueve actividades animadas con quince preguntas de conceptos en orden aleatorio. Distribuye una o dos preguntas de conceptos después de cada actividad animada.
- Seis identificaciones. Presenta dos grupos de tres muestras con los tres estados en orden aleatorio en cada grupo. Evita repetir el estado al pasar de un grupo al siguiente. En el primero usa una temperatura común entre 15 y 30 °C y en el segundo varíala. Indica que las sustancias pueden ser distintas y que la presión es la misma. Pide elegir entre sólido, líquido y gas. Permite desplegar una descripción del movimiento.
- Tres comparaciones. Intercala una comparación entre cada par de identificaciones. Compara dos muestras de la misma sustancia en el mismo estado, una vez por estado. Oculta los valores de temperatura. Varía qué muestra está más caliente y si se pregunta por la temperatura mayor o menor. Incluye ambas clases de pregunta y ambas posiciones de la muestra más caliente en cada ronda.
- Quince preguntas de conceptos. Combina siete de opción única, cinco de selección múltiple, dos de ordenación y una de agrupación. Trabaja forma y volumen de un dado, agua y aire al cambiar de recipiente, separación entre partículas, libertad de movimiento, orden cristalino, fluidez, compresión en jeringas, temperatura y rapidez media, vibración de un cristal, fusión, condensación y expansión de un gas. Baraja las opciones conservando las soluciones asociadas a sus textos.

## Animaciones
Dibuja en canvas 72 partículas turquesas sobre fondo azul oscuro. Señala una con un punto blanco. En el sólido, haz que vibren alrededor de posiciones fijas en una red. En el líquido, mantenlas próximas en el fondo, con movimiento y cambios de vecinas. En el gas, distribúyelas por todo el recipiente con choques y rebotes. En las comparaciones, amplifica de forma cualitativa la diferencia de amplitud de vibración del sólido o de rapidez media del líquido y del gas. Usa requestAnimationFrame y actualiza solo las escenas visibles.

## Corrección y descarga
- Corrige de inmediato las respuestas únicas. Para las demás, habilita «Comprobar respuesta» al completar la selección. Al ordenar de menor a mayor exige tres valores distintos. Al agrupar por separación permite repetir categorías.
- Cuenta un acierto solo si toda la respuesta es correcta. Bloquea la respuesta corregida, explica el motivo y permite avanzar. Calcula la nota como 10 × aciertos / 24, con hasta dos decimales, en rojo por debajo de 5 y en verde a partir de 5.
- Conserva en memoria el enunciado, el contexto, las capturas de las animaciones al responder, la respuesta del alumno, la solución y la explicación de cada pregunta. Respeta las etiquetas y el orden de las opciones.
- Al corregir la última respuesta, ofrece «Descargar informe en PDF». Genera el archivo en el navegador, en A4 con cuatro preguntas por página, fecha, hora, paginación, aciertos, errores y nota. Incluye el historial completo y las capturas de las muestras con las letras A y B cuando proceda. Permite repetir la descarga sin cambiar la nota. Avisa de que se perderá el historial al salir o recargar.
