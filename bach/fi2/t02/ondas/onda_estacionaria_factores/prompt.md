# Prompt de reconstrucción — Factor espacial y temporal de una onda estacionaria

Crea una aplicación web didáctica en español para Física de 2.º de Bachillerato que permita visualizar la ecuación y(x,t) = 2A cos(kx) · sin(ωt). Utiliza HTML, CSS, JavaScript y SVG, sin bibliotecas de gráficos externas.

## Modelo físico

- Define k = 2π/λ y ω = 2π/T. Usa x/λ como coordenada y t/T como fase temporal.
- Cuerda ideal con extremos fijos en x/λ = −0,25 y 1,75, longitud 2λ, cuatro vientres y cinco nodos. El origen coincide con un vientre.
- Perfil fijo 2A cos(kx); perfil instantáneo 2A cos(kx) sin(ωt). Las ordenadas de ambas gráficas espaciales deben compartir exactamente la misma escala.
- El seno temporal es un único escalar en cada instante, no una segunda gráfica espacial. Su valor multiplica simultáneamente todas las ordenadas.
- Muestra ejemplos en P, R, Q y S, con x/λ = 0, 1/6, 1/2 y 2/3 y ordenadas espaciales +2A, +A, −2A y −A.

## Diseño e interacción

- Disposición principal: gráfica espacial fija azul × recuadro naranja con valor numérico grande de sin(ωt) = gráfica resultante verde.
- Superpón en el panel resultante el perfil espacial fijo 2A cos(kx), en gris, con línea discontinua fina de 1,6 (trazos de 6 y espacios de 4) y detrás de la curva verde de 3,3, usando idénticos ejes y escala. Conserva la referencia gris incluso cuando la cuerda queda horizontal; añade una leyenda discreta que distinga ambas curvas.
- Reserva espacio suficiente al multiplicador para sus signos y decimales; adapta la disposición en móviles. No permitas desbordamientos.
- Mantén una gráfica temporal secundaria pequeña con un único punto marcado y proyección sobre el eje vertical.
- Cuatro operaciones numéricas sincronizadas en unidades de A. Explica la inversión del perfil, la reducción de escala y la anulación total.
- Reproducir, pausar, reiniciar, deslizador temporal, velocidad visual y pasos ±T/8. Nueve botones de acceso directo: 0, T/8, T/4, 3T/8, T/2, 5T/8, 3T/4, 7T/8, T.
- Pausas opcionales de 650 ms en los valores 0 y ±1. Mantén exactos los ceros y los extremos del seno.
- Añade botones Info e IA con instrucciones y este prompt de reconstrucción. En el repositorio IES El Majuelo, utiliza el componente compartido recurso-ayuda.js con info.md y prompt.md.
- Conserva atribución: Antonio González García, profesor de Física y Química, IES El Majuelo.

## Comprobaciones

En 0, T/2 y T toda la cuerda debe estar horizontal; en T/4 coincide con el perfil espacial y en 3T/4 se invierte. En los cuatro octavos restantes la escala vertical es √2/2, positiva durante la primera mitad del ciclo y negativa durante la segunda. Los nodos nunca se desplazan. Comprueba los controles, el ajuste del multiplicador y la accesibilidad de los botones en escritorio y móvil.
