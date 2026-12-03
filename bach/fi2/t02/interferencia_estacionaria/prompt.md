# Prompt de reconstrucción — Interferencia y formación de ondas estacionarias

Crea una aplicación web didáctica en español para Física de 2.º de Bachillerato. Este prompt reconstruye la versión vigente; no es necesariamente el original.

## Modelo físico
Representa y₁ = A sen(ωt − kx), y₂ = A sen(ωt + kx) e y_R = 2A cos(kx) sen(ωt), con k = 2π/λ, ω = 2πf, T = 1/f y v = λf. Las ondas viajan en sentidos opuestos. Distingue el refuerzo instantáneo (dos elongaciones del mismo signo) de la compensación instantánea (signos opuestos); si alguna elongación es cero a la precisión mostrada, no clasifiques el caso como constructivo ni destructivo. No introduzcas categorías parciales ni totales en la evaluación.

## Interfaz y exploración
Tres gráficas SVG alineadas, azul, roja y verde, con escalas verticales comunes, cursor espacial vertical arrastrable, envolvente opcional de la resultante, valores instantáneos y flechas estrechas de suma algebraica, con punta triangular fina situada exactamente en el extremo de la elongación, y etiqueta y_R con R como subíndice. Deslizadores de x (0 a 2λ, paso 0,01λ), t (0 a T, paso 0,005T), A (0,5 a 2 m), λ (2 a 8 m) y f (0,25 a 2 Hz). Controles de reproducción, pausa, velocidad, pasos temporales y reinicio. Ejemplos guiados agrupados: máxima elongación en un vientre, constructiva fuera de vientre, cancelación en nodo y fuera de nodo.

## Evaluación
Sortea cuatro combinaciones sin repetición por ronda: buscar interferencia constructiva o destructiva variando solamente x o solamente t. En los retos espaciales, anima las ondas brevemente y congela un instante aleatorio; bloquea t. En los temporales, fija una posición aleatoria y bloquea x, incluido el arrastre en las gráficas. Elige valores fijos que permitan encontrar ambos tipos de interferencia con el deslizador activo; comienza en un estado del tipo contrario al solicitado. Bloquea parámetros y controles que permitan alterar la variable fija. Oculta la clasificación hasta comprobar. Exige mover el deslizador antes de comprobar, puntúa según los signos y ofrece explicación y un ejemplo válido en caso de error. Contador de aciertos y botón Nuevo reto. Conserva la exploración libre.

## Requisitos técnicos
HTML, CSS y JavaScript para GitHub Pages; interfaz adaptable, accesible, con unidades y valores legibles. Botón Info de instrucciones y botón IA que abre el prompt de reconstrucción mediante el componente común /iesmajuelo/shared/recurso-ayuda.js, con copia, descarga Markdown y cierre accesible. Verifica los casos de signos, el bloqueo de controles y la existencia de soluciones.
