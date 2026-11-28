# Prompt de reconstrucción — Evaluador universal por competencias

Crea una aplicación en español que reproduzca la herramienta descrita. Prompt reconstruido a partir de la versión vigente, no original.

## Modelo e interacción

Evaluador local V4: materias, curso, prefijo, 1–15 competencias específicas y número de criterios por competencia, tareas con criterios asociados mediante arrastre. Peso de cada CE evaluada=100/n CE evaluadas; peso de criterio activo= peso CE/n criterios activos de esa CE; peso tarea=sum(peso criterio/n tareas que lo evalúan). Criterios no evaluados 0, suma pesos 100 si hay tareas evaluadas. Actualización inmediata, informe imprimible PDF, importar/exportar JSON y persistencia localStorage, confirmaciones de borrado. Modelo de ponderación configurable del recurso, no afirmación de cumplimiento normativo universal; no usar datos personales reales en ejemplos.

## Requisitos

Entrega HTML, CSS y JavaScript funcionales, diseño adaptable, controles accesibles, etiquetas claras y botón Info en flujo normal. Conserva la finalidad, criterios de evaluación y orden de contenidos; comprueba los casos indicados.
