# Velocidad de propagación y velocidad de vibración

Laboratorio de Física de 2.º de Bachillerato. Cuerda ideal de 20 m, excitada en x=0 mediante A sen(ωt), sin reflexión, con frente x=vt y cuerda en reposo por delante del frente. El tiempo se detiene al alcanzar 20 m. La velocidad instantánea del foco es Aω cos(ωt). Los ajustes físicos reinician el experimento; el ritmo de animación solo modifica el tiempo de reproducción.

## Estilo

Se utiliza `herramientas/estilos/v1/laboratorio.css` (v1), por predominar la simulación con controles y medidas. Azul (`--initial`) para propagación y registro 1; rojo (`--modified`) para foco y registro 2; gris para cuerda y partículas. El CSS local solo adapta gráficos, controles y disposición.

## Comprobaciones

JavaScript ejecutado con DOM simulado: propagación constante, captura de dos instantes, aproximación por diferencia finita con Δt=0,001 s, signo de la velocidad y reinicio. Catálogo único en `bach/fi2/recursos.json`, sección 2.2. Pendiente de comprobación visual en navegador real a 1280, 390 y 320 px y de despliegue de GitHub Pages; no se ha probado en Moodle.
