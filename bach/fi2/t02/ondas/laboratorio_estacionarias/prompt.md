# Prompt de reconstrucción — Resonancia de una cuerda bajo tensión

Crea una aplicación didáctica en español para Física de 2.º de Bachillerato, tema Ondas, en un index.html autónomo.

## Modelo
Cuerda bajo tensión T=mg, v=√(T/μ), fₙ=n v/(2L). Respuesta modal aproximada, con excitación periódica y pequeño desplazamiento en el extremo del generador. Tres cuerdas (μ=0,00100; 0,00180; 0,00320 kg/m). Balanza simulada con incertidumbre.

## Interfaz
- Variar frecuencia: T y L fijas (L=1 m); frecuencia inicial 30 Hz, rango 0–8f₁, ajuste ±0,1 Hz.
- Variar tensión: f y L fijas (L=1 m); conserva la frecuencia elegida, salvo valores inferiores a 1 Hz, en cuyo caso utiliza 30 Hz. Rango adaptativo desde 0,98 T₈ hasta 1,05 T₁; deslizador logarítmico y ajuste fino de hasta 0,001 N.
- Variar longitud: T fija correspondiente a 100 g; L=0,400–1,100 m; frecuencia ajustable para buscar el fundamental.
- Deshabilita realmente los controles bloqueados. Botones para saltar exactamente a cada armónico 1–8 y flechas anterior/siguiente.
- Gráficas y medidas: f frente a n, T frente a 1/n² y 1/f frente a L (solo fundamental). Ajuste lineal y estimación de μ. Registra los valores seleccionados cerca de la resonancia, sin sustituirlos por valores teóricos ocultos.
- No mezcles datos de ensayos con condiciones constantes diferentes. Diseño científico adaptable y accesible, conserva atribución al simulador original.

## Verificación
fₙ=n f₁; Tₙ=4μL²f²/n²; los ocho armónicos deben ser alcanzables con los botones, sin alterar la variable bloqueada.
