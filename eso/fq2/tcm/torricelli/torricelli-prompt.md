# Simulación de Torricelli · Física y Química 2.º ESO
Crea una aplicación web en español con HTML, CSS y JavaScript, responsive y sin servidor, para ilustrar el experimento de Torricelli.
- Dibuja una cubeta con mercurio y un tubo invertido, cerrado por arriba y abierto por debajo de la superficie. Representa el mercurio mediante bolas grises próximas y el aire mediante bolas azules en movimiento.
- Controla la presión de 0 a 1,2 atm con un deslizador y botones para vacío, baja, normal y alta. Aumenta el número de partículas azules con la presión, sin variar la temperatura.
- Anima la redistribución del mercurio conservando su volumen idealizado. La diferencia de niveles es h = 76 cm × presión en atmósferas. La superficie de la cubeta baja al subir el nivel del tubo y viceversa. No dibujes aire en el espacio superior del tubo.
- Muestra la presión en kPa, la altura en cm, el número de partículas y una explicación cualitativa. Dibuja flechas de presión exterior y la cota vertical h. Incluye pausa y reanudación, leyenda y limitaciones del modelo.
- Incluye enlace al índice de FQ 2.º ESO y botones Más info e IA que permitan consultar instrucciones y copiar o descargar este prompt.

- Utiliza 200 partículas representativas por atmósfera; ajusta los botones Baja a 0,15 atm y Alta a 1,2 atm. Resalta cada choque descendente con un destello azul breve sobre el mercurio. Al cambiar la presión, modifica inmediatamente las partículas, espera 0,9 s y anima el mercurio durante 7,1 s con interpolación suave. Muestra mensajes de fase y conserva el progreso al pausar.
