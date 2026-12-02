# La ley de Snell sobre ruedas

Crea una animación interactiva en español para Física de 2.º de Bachillerato. Un coche de juguete con motor de muelle cruza oblicuamente entre dos superficies. El alumnado debe ver qué rueda entra primero, cómo cambia su velocidad y por qué gira el frontal.

## Escena y cámaras

Dibuja un coche tridimensional con neumáticos, llantas con marca de giro, carrocería, cristales, luces y sombra. Representa las texturas de alfombra de pelo largo, alfombra de pelo corto, madera y mármol. Ofrece cuatro cámaras sincronizadas: oblicua, cenital, lateral izquierda y lateral derecha. Modela un cupé deportivo clásico de carrocería redondeada, franjas claras, cristales oscuros, parrilla y paragolpes cromados. Ofrece un desplegable con Rojo, Verde, Fucsia y Negro que repinte la carrocería sin modificar el tiempo ni las condiciones del ensayo. Usa en oblicua y cenital un aumento del 60 % sobre la escala original. En las vistas oblicua y cenital usa un plano intermedio con seguimiento parcial del coche para apreciar el cruce. Reserva el primer plano para las laterales. Dibuja la frontera, la normal discontinua, la trayectoria y el vector velocidad. Resalta la línea transversal del frontal como frente de onda.

## Modelo físico

Utiliza dos ruedas delanteras independientes separadas 10 cm, de radio 2,1 cm. Las traseras son apoyos pasivos. Cada rueda motriz avanza a la velocidad efectiva de la superficie que pisa. Usa la media de ambas velocidades para el avance del centro del eje y la diferencia (derecha menos izquierda) dividida por la separación para su velocidad angular. Integra por tramos de velocidad constante hasta cada contacto. Calcula la fase de giro de cada rueda con la distancia que ha recorrido dividida por su radio.

Permite elegir ambas superficies por separado, invertir los medios y ajustar cada velocidad de 10 a 60 cm/s. Usa como valores iniciales de cada material 18, 28, 40 y 52 cm/s, respectivamente. Inicia el ensayo de alfombra corta a madera con incidencia de −25°. Admite incidencia con ambos signos y limita el ángulo para que exista un rayo transmitido. Compara la dirección medida con la predicción sen θ₂ = (v₂/v₁) sen θ₁. Explica en INFO que estas velocidades son valores didácticos y cuáles son las idealizaciones mecánicas.

## Observación del cruce

Muestra dos lupas simultáneas de las ruedas motrices, cada una desde su lado exterior. Sincroniza las marcas de las lupas con el giro de las ruedas del coche. Indica el sentido aparente de rotación, el material, la velocidad en cm/s y la rapidez angular en rad/s. Resalta la rueda más rápida y explica hacia qué lado gira el coche.

Entre las dos lupas coloca un detalle ampliado del eje delantero sin carrocería, con sus dos ruedas, sus marcas giratorias y una pequeña zona del suelo real de la escena. La cámara sigue la posición del eje y mantiene la orientación inicial durante el cruce. Dibuja la orientación inicial discontinua y dos vectores de avance proporcionales a las velocidades de las ruedas.

Incluye Soltar/Pausa/Continuar, Reiniciar, Paso +, Ver cruce y una barra de tiempo simulado. Ver cruce debe detener la escena en el punto medio entre los dos contactos. En el modo inicial Ralentizar el cruce, reproduce a velocidad normal salvo desde 0,04 s simulados antes del primer contacto hasta 0,04 s después del segundo; en ese intervalo usa ×0,05. Permite elegir velocidad normal durante toda la escena. El cambio de cámara o ritmo debe conservar el instante del ensayo.

## Entrega y comprobación

Prepara una página HTML adaptable a Safari de escritorio y móvil. Coloca INFO e IA juntos en la cabecera. INFO abre la guía didáctica. IA abre este prompt con opciones para copiarlo y descargarlo en Markdown. En el repositorio del IES El Majuelo utiliza el componente compartido recurso-ayuda.js y guarda el prompt junto al HTML como prompt.md.

Comprueba ambos signos de incidencia, los medios invertidos, velocidades iguales y entrada perpendicular. En estos dos últimos casos el coche debe mantener su dirección. Verifica que las lupas, el movimiento, las lecturas y la barra temporal coincidan al pausar, avanzar un paso o retroceder.
