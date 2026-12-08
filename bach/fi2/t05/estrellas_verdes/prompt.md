# Prompt de reconstrucción — ¿Por qué no hay estrellas verdes?

Crea una aplicación web interactiva en español para Física de 2.º de Bachillerato (tema 5, radiación del cuerpo negro). Entrega un HTML con CSS y JavaScript, sin WebGL ni dependencias de cálculo externas, adaptable a ordenador y móvil. Este prompt reconstruye las especificaciones de la versión actual, no es una transcripción literal del prompt original.

## Física y color
- Usa la ley de Planck para emitancia espectral Mλ = 2πhc²/[λ⁵(exp(hc/(λkBT))−1)], en W·m⁻²·nm⁻¹ al convertir a nm. Para λ=0 utiliza el límite cero y evita desbordamientos de la exponencial.
- Calcula λ máx = 2,897771955·10⁻³/T m y P/S = 5,670374419·10⁻⁸ T⁴ W/m².
- Representa la curva desde 0 hasta 1 000 nm, con divisiones cada 100 nm, por defecto normalizada a su máximo físico; ofrece escala absoluta fija referida a 10 000 K. La cola infrarroja nunca debe cerrarse artificialmente contra el eje X. Si el máximo físico queda fuera de 1 000 nm, muestra su valor real y un aviso de que está fuera de escala, sin dibujar un máximo falso.
- Integra el espectro visible con las funciones CIE 1931 de 2° (puedes usar la aproximación analítica de Wyman, Sloan y Shirley, 2013), convierte XYZ a sRGB lineal, normaliza al máximo, recorta la gama y aplica gamma sRGB. Explica que los canales relativos de pantalla no son porcentajes de energía.
- Ofrece T de 2 500 a 10 000 K, inicialmente 5 772 K; ejemplos Próxima Centauri 3 042 K, Arturo 4 286 K, Sol 5 772 K y Vega 9 600 K.

## Escena y controles
- Fondo estrellado oscuro y una sola escena Canvas 2D. Estrella grande arriba a la izquierda, con halo y manchas grises de aspecto granular; color calculado, brillo y tamaño ilustrativos.
- Termómetro vertical grande a la derecha, 0–10 000 K, graduado cada 2 000 K con marcas intermedias cada 1 000 K. Columna roja y etiqueta pequeña a su derecha a la altura del nivel del líquido.
- Gráfica de Planck abajo, curva blanca y ejes legibles. Colorea únicamente el área de 380–780 nm bajo la curva con franjas saturadas, dejando unos píxeles por encima del eje X. Identifica UV, visible e IR.
- Tres discos aditivos RGB pequeños entre la gráfica y la estrella. Atenúa las contribuciones débiles. Alinea los centros de los discos azul, verde y rojo con 475, 550 y 625 nm, respectivamente; sitúa el verde ligeramente más abajo y conserva la intersección triple. Usa flechas finas, verticales y con puntas triangulares desde 460, 550 y 650 nm, respectivamente, evitando que las exteriores atraviesen el disco verde. Separa el disco azul de la superficie de la estrella. Una flecha desde la mezcla hacia la estrella indica el color resultante. Coloca λ máx dinámicamente evitando las flechas y añade fondo oscuro discreto cuando sea necesario.
- En escritorio sitúa controles y resultados en un lateral y limita la altura de la escena al espacio disponible. En móvil apila la escena y controles. Incluye deslizador, reproducir/pausar, reiniciar, los cuatro botones estelares, escala fija y resultados alineados de λ máx, potencia por superficie y región del máximo.
- Incluye una explicación dinámica y una sección de interpretación física. Añade botones Info e IA: Info muestra propuesta didáctica y límites del modelo; IA permite consultar, copiar y descargar el prompt de reconstrucción.
- Para integración en el repositorio IES El Majuelo usa laboratorio.css v1 y el componente común shared/recurso-ayuda.js con info.md y prompt.md.

## Validación
Comprueba los cuatro ejemplos y todos los valores de T: curva y máximo correctos, sin solapamiento entre etiqueta y flechas, flechas sin zigzags, colores estelares físicamente plausibles, controles accesibles y funcionamiento de Info/IA. Prueba en escritorio y móvil; no afirmes haber hecho pruebas que no hayas realizado.

## Fuente de inspiración
Recreación didáctica interactiva inspirada en el vídeo publicado en X por Cosmos Archive (@cosmosarcive). El código y los controles interactivos se han desarrollado de forma independiente a partir de esa referencia visual.

Vídeo de referencia: https://x.com/cosmosarcive/status/2129952823039398391
