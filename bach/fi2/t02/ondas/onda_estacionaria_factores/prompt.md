# Prompt de reconstrucción — Factor espacial y temporal de una onda estacionaria

Crea una aplicación web didáctica en español para Física de 2.º de Bachillerato que permita visualizar la ecuación y(x,t) = 2A cos(kx) · sin(ωt). Utiliza HTML, CSS, JavaScript y SVG, sin bibliotecas de gráficos externas.

## Introducción guiada obligatoria

- Empieza con la cuerda horizontal, foco izquierdo oscilante y una onda armónica causal que se propaga hacia la derecha. En la primera experiencia no hay reflexión; en la segunda hay un extremo derecho fijo y reflexión con inversión de fase. Usa L = 2,25λ en la introducción, con onda incidente A sin[2π(t/T − x/λ)] solo tras su llegada y onda reflejada −A sin[2π(t/T − (2L − x)/λ)] solo tras su llegada. El foco ideal no produce reflexiones adicionales a la izquierda.
- Presenta tres preguntas de la onda viajera una vez que la perturbación recorra la región visible (tipo de onda, puntos inmóviles, diferencias de frecuencia). Después de la reflexión completa, cuatro preguntas sobre la onda estacionaria (si es viajera, puntos inmóviles, nombre de los nodos y equilibrio simultáneo). Feedback explicativo tanto si aciertan como si fallan. Pausa y repetición. Tras la séptima pregunta, muestra la transición a la ecuación.
- Añade un selector de cuatro variantes: seno/coseno espacial combinado con seno/coseno temporal. Actualiza fórmulas, curvas, posiciones de nodos, ejes y ejemplos; para seno espacial desplaza el intervalo y los puntos λ/4. Conserva la longitud 2λ y extremos fijos. Con coseno temporal los extremos y ceros están intercambiados respecto al seno temporal.

## Modelo físico

- Define k = 2π/λ y ω = 2π/T. Usa x/λ como coordenada y t/T como fase temporal.
- Cuerda ideal con extremos fijos en x/λ = −0,25 y 1,75, longitud 2λ, cuatro vientres y cinco nodos. El origen coincide con un vientre.
- Perfil fijo 2A cos(kx); perfil instantáneo 2A cos(kx) sin(ωt). Las ordenadas de ambas gráficas espaciales deben compartir exactamente la misma escala.
- La función temporal, seno o coseno, es un único escalar en cada instante, no una segunda gráfica espacial. Su valor multiplica simultáneamente todas las ordenadas.
- Muestra ejemplos en P, R, Q y S, con x/λ = 0, 1/6, 1/2 y 2/3 y ordenadas espaciales +2A, +A, −2A y −A.

## Diseño e interacción

- Disposición principal: gráfica espacial fija azul × recuadro naranja con valor numérico grande de la función temporal = gráfica resultante verde.
- Superpón en el panel resultante el perfil espacial fijo 2A cos(kx) o 2A sin(kx), en gris, con línea discontinua fina de 1,6 (trazos de 6 y espacios de 4) y detrás de la curva verde de 3,3, usando idénticos ejes y escala. Conserva la referencia gris incluso cuando la cuerda queda horizontal; añade una leyenda discreta que distinga ambas curvas.
- Reserva espacio suficiente al multiplicador para sus signos y decimales; adapta la disposición en móviles. No permitas desbordamientos.
- Mantén una gráfica temporal secundaria pequeña con un único punto marcado y proyección sobre el eje vertical.
- Cuatro operaciones numéricas sincronizadas en unidades de A. Explica la inversión del perfil, la reducción de escala y la anulación total.
- Reproducir, pausar, reiniciar, deslizador temporal, velocidad visual y pasos ±T/8. Nueve botones de acceso directo: 0, T/8, T/4, 3T/8, T/2, 5T/8, 3T/4, 7T/8, T.
- Pausas opcionales de 650 ms en los valores 0 y ±1. Mantén exactos los ceros y los extremos del seno.
- Añade botones Info e IA con instrucciones y este prompt de reconstrucción. En el repositorio IES El Majuelo, utiliza el componente compartido recurso-ayuda.js con info.md y prompt.md.
- Conserva atribución: Antonio González García, profesor de Física y Química, IES El Majuelo.

## Comprobaciones

Para seno temporal, en 0, T/2 y T toda la cuerda debe estar horizontal; en T/4 coincide con el perfil espacial y en 3T/4 se invierte. En los cuatro octavos restantes la escala vertical es √2/2, positiva durante la primera mitad del ciclo y negativa durante la segunda. Los nodos nunca se desplazan. Comprueba los controles, el ajuste del multiplicador y la accesibilidad de los botones en escritorio y móvil.

## Orientación y presentación

Destaca las preguntas con fondo cálido y una pulsación suave y temporal de sus opciones, desactivada tras responder y con respeto a preferencias de movimiento reducido. Permite saltar ambas experiencias directamente al simulador en cualquier momento. Baraja las opciones de todas las preguntas de la introducción y de la autoevaluación final cada vez que se presentan, mediante Fisher–Yates, conservando el índice original de cada respuesta para la corrección y el feedback. Mantén el orden didáctico de las preguntas. Selector de ecuaciones inicialmente plegado, con llamada de atención breve, sin abrirlo ni enfocarlo automáticamente. Guía contextual no modal de siete pasos: selector, factor espacial, factor temporal, cuerda, instantes, Más info, autoevaluación; controles anterior, siguiente, cerrar y reabrir. Dibuja la cuerda verde con grosor 5,5, conserva el perfil gris discontinuo de 1,6. Sitúa los controles inmediatamente tras las gráficas, destaca los nueve instantes y oculta inicialmente los ejemplos y la gráfica temporal, accesibles mediante Más info.

## Autoevaluación final

Añade una pantalla de cierre accesible desde el simulador mediante el botón Comprueba lo que has aprendido. Ocho preguntas de opción única, una por pantalla, alternativas barajadas y feedback explicativo tras cada respuesta. Evalúa el producto F(x)·G(t), la amplitud local |F(x)|, la frecuencia y el periodo comunes, la variación espacial de la amplitud, el nodo permanente si F(x)=0, la cuerda horizontal si G(t)=0, la diferencia entre nodo y equilibrio instantáneo, y la repetición del equilibrio cada T/2. Muestra la expresión elegida como referencia. Resultado de aciertos sobre ocho, resumen conceptual, temas fallados y opción de repetir o regresar a la animación sin perder el estado. No requiere almacenamiento ni calificación externa.
