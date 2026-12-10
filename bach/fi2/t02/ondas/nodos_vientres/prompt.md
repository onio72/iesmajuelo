# Prompt de reconstrucción — Nodos y vientres · Entrenamiento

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
- Durante el cuestionario oculta la explicación inicial y los botones Info e IA para impedir que el estudiante consulte las fórmulas sin penalización. Solo vuelven al alcanzar 10 o abandonar el intento con confirmación. Al abandonar, conserva la nota y no permitas reanudar ese intento. Permite iniciar un nuevo entrenamiento desde cero.
- Mantén visible el progreso y el número de ejercicios correctos y realizados.

## Integración

- Incluye los botones Info e IA con los recursos locales. El entrenamiento es exclusivamente web y no envía notas a Moodle. Mantén la explicación y los ejercicios de práctica.
