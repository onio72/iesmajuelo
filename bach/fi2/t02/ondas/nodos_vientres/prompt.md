# Prompt de reconstrucción — Nodos y vientres de una onda estacionaria

Crea una aplicación web didáctica en español para Física de 2.º de Bachillerato, con HTML, CSS, JavaScript y SVG, adaptable a pantallas de ordenador y móvil. El objetivo es aprender y practicar el cálculo de las posiciones de nodos y vientres de una onda estacionaria. Conserva la atribución: Antonio González García, profesor de Física y Química, IES El Majuelo, Gines (Sevilla).

## Explicación inicial

- Presenta una guía de estudio antes de iniciar el cuestionario, con botón visible para saltarla y botón de inicio al final.
- Muestra las cuatro formas y(x,t) = A sen(kx) cos(ωt), A sen(kx) sen(ωt), A cos(kx) cos(ωt), A cos(kx) sen(ωt). A > 0 y k > 0. El coeficiente A es la amplitud máxima de los vientres, no la amplitud de las ondas incidentes.
- Define nodo como punto permanentemente inmóvil, de amplitud cero; vientre como punto de amplitud máxima A, que no está siempre en elongación máxima.
- Explica que para calcular las posiciones solo importa el factor espacial. Para un nodo impón sen(kx) = 0 o cos(kx) = 0; para un vientre, sen(kx) = ±1 o cos(kx) = ±1.
- Numera nodos y vientres por separado desde x = 0 en sentido creciente, incluyendo el origen cuando corresponda. n = 1, 2, 3… es siempre el ordinal, nunca n = 0 ni el número de armónico.
- Deduce las cuatro expresiones paso a paso. Para los múltiplos enteros de π, la sucesión 0, π, 2π… se genera con (n−1)π. Para los múltiplos impares de π/2, la sucesión π/2, 3π/2, 5π/2… se genera con (2n−1)π/2. Despeja x dividiendo por k.
- Seno espacial: x_N,n = (n−1)π/k; x_V,n = (2n−1)π/(2k). Coseno espacial: x_N,n = (2n−1)π/(2k); x_V,n = (n−1)π/k.
- Termina con tabla resumen y ejemplo con k = 2π rad/m, seno espacial, nodo 3 en x = 1 m y vientre 2 en x = 0,75 m. Usa fracciones verticales y subíndices legibles.

## Generación aleatoria y corrección

- Alterna mediante barajas aleatorias las cuatro combinaciones espaciales/temporales y los cuatro tipos de parejas (N,N), (V,V), (N,V), (V,N). Varía el orden de los factores de la ecuación.
- Elige A entre 0,02 y 0,20 m; k como un coeficiente numérico positivo o como múltiplo de π; ω como valor positivo numérico o múltiplo de π. Usa valores sencillos.
- Pide dos posiciones con índices independientes entre 1 y 5. Si son del mismo tipo, deben ser índices diferentes.
- Acepta números no negativos con coma o punto decimal y notación científica con e. Rechaza datos inválidos sin penalización. Pide al menos tres decimales cuando proceda y admite tolerancia max(0,00051 m, 0,001·|x correcto|).
- Tras Comprobar, bloquea las respuestas, indica cada acierto o error, muestra la fórmula y el resultado, y dibuja mediante SVG el perfil espacial normalizado en un instante de amplitud máxima, señalando las dos posiciones. La gráfica no aparece antes de corregir. No se puede puntuar dos veces el mismo ejercicio.

## Puntuación y navegación

- Nota acumulada de 0 a 10, roja por debajo de 5 y verde desde 5. Dos respuestas correctas: +1. Si alguna falla: −1. Limita la nota al intervalo [0,10].
- Pista 1: identificar el factor espacial y las condiciones 0 y ±1; reduce la recompensa a 0,75. Pista 2: proporcionar las fórmulas generales; reduce la recompensa a 0,50. Confirma la penalización antes de cada pista.
- Durante el cuestionario oculta la explicación inicial y los botones Info e IA para impedir que el estudiante consulte las fórmulas sin penalización. Solo vuelven al alcanzar 10 o abandonar el intento con confirmación. Al abandonar, conserva la nota y no permitas reanudar ese intento. En modo web permite iniciar un nuevo cuestionario desde cero; en Moodle respeta la gestión de intentos del LMS.
- Mantén visible el progreso y el número de ejercicios correctos y realizados.

## Integración y SCORM

- En GitHub Pages integra los botones comunes ⓘ Info y ✦ IA con /iesmajuelo/shared/recurso-ayuda.js, data-info="info.md" y data-prompt="prompt.md". Info abre instrucciones; IA permite consultar, copiar y descargar el prompt reconstruido de la versión actual. No presentes este texto como el prompt original literal.
- No muestres ningún enlace ni botón de descarga del SCORM en la aplicación. Mantén el ZIP en el repositorio para el profesorado.
- Empaqueta una versión autónoma SCORM 1.2 con imsmanifest.xml en la raíz, index.html, info.md, prompt.md y copia local del componente recurso-ayuda.js; declara los recursos en el manifiesto.
- Detecta la API SCORM 1.2 en ventanas padre o opener, inicializa, comunica score.raw de 0 a 100 con mínimo 0 y máximo 100, aprobado desde 50, conserva el estado en suspend_data y realiza commit y finish. Si se abandona sin aprobar marca failed. La versión web debe funcionar sin Moodle.
- Comprueba que las cuatro fórmulas son correctas para los primeros cinco índices, la transición entre fases, el límite de nota, la ocultación de ayudas externas durante el intento y la coherencia entre la versión web y la versión empaquetada.
