# Prompt de reconstrucción — Nodos y vientres · Cuestionario

Crea una aplicación web didáctica en español para Física de 2.º de Bachillerato, con HTML, CSS, JavaScript y SVG, adaptable a pantallas de ordenador y móvil. El objetivo es aprender y practicar el cálculo de las posiciones de nodos y vientres de una onda estacionaria. Conserva la atribución: Antonio González García, profesor de Física y Química, IES El Majuelo, Gines (Sevilla).

## Inicio directo

- No incluyas pantalla de explicación, tabla resumen ni guía de estudio. Muestra directamente el primer ejercicio y conserva las pistas penalizadas y la corrección posterior.

## Generación aleatoria y corrección

- Alterna mediante barajas aleatorias las cuatro combinaciones espaciales/temporales y los cuatro tipos de parejas (N,N), (V,V), (N,V), (V,N). Varía el orden de los factores de la ecuación.
- Elige A entre 0,02 y 0,20 m; k como un coeficiente numérico positivo o como múltiplo de π; ω como valor positivo numérico o múltiplo de π. Usa valores sencillos.
- Pide dos posiciones con índices independientes entre 1 y 5. Si son del mismo tipo, deben ser índices diferentes.
- Acepta números no negativos con coma o punto decimal y notación científica con e. Rechaza datos inválidos sin penalización. Pide al menos tres decimales cuando proceda y admite tolerancia max(0,00051 m, 0,001·|x correcto|).
- Tras Comprobar, bloquea las respuestas, indica cada acierto o error, muestra la fórmula y el resultado, y dibuja mediante SVG el perfil espacial normalizado en un instante de amplitud máxima, señalando las dos posiciones. La gráfica no aparece antes de corregir. No se puede puntuar dos veces el mismo ejercicio.

## Puntuación y navegación

- Nota acumulada de 0 a 10, roja por debajo de 5 y verde desde 5. Dos respuestas correctas: +1. Si alguna falla: −1. Limita la nota al intervalo [0,10].
- Pista 1: identificar el factor espacial y las condiciones 0 y ±1; reduce la recompensa a 0,75. Pista 2: proporcionar las fórmulas generales; reduce la recompensa a 0,50. Confirma la penalización antes de cada pista.
- Durante el cuestionario oculta Info e IA. Al alcanzar 10 o abandonar con confirmación, muestra un resumen final sin guía de estudio. En web permite un nuevo cuestionario; en Moodle solo mediante el LMS. Cerrar sin finalizar conserva el intento incompleto.
- Mantén visible el progreso y el número de ejercicios correctos y realizados.

## Integración y SCORM

- En GitHub Pages integra los botones comunes ⓘ Info y ✦ IA con recurso-ayuda.js local, data-info="info.md" y data-prompt="prompt.md". Info abre instrucciones; IA permite consultar, copiar y descargar el prompt reconstruido de la versión actual. No presentes este texto como el prompt original literal.
- No muestres ningún enlace ni botón de descarga del SCORM en la aplicación. Mantén el ZIP en el repositorio para el profesorado.
- Empaqueta una versión autónoma SCORM 1.2 con imsmanifest.xml en la raíz, index.html, info.md, prompt.md y copia local del componente recurso-ayuda.js; declara los recursos en el manifiesto.
- Detecta la API SCORM 1.2 en ventanas padre o opener, inicializa, comunica score.raw de 0 a 10 con mínimo 0 y máximo 10, aprobado desde 5, conserva el estado en suspend_data y realiza commit y finish. Si se abandona sin aprobar marca failed. La versión web debe funcionar sin Moodle.
- Comprueba que las cuatro fórmulas son correctas para los primeros cinco índices, el inicio directo y la transición al resultado final, el límite de nota, la ocultación de ayudas externas durante el intento y la coherencia entre la versión web y la versión empaquetada.
