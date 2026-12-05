'use strict';
const estados = ['Sólido', 'Líquido', 'Gas'];
function conceptos() {
  const propiedades = [
    'Conserva su forma.', 'Conserva su volumen.', 'Se expande hasta llenar todo el recipiente.'
  ];
  const casos = [
    ['un dado de metal', [0,1], 'El dado conserva su forma y su volumen cuando lo trasladas.'],
    ['una pequeña cantidad de agua', [1], 'El agua adopta la forma de la parte del recipiente que ocupa y conserva su volumen.'],
    ['una muestra de aire', [2], 'El aire se expande hasta llenar el recipiente y adopta su forma y su volumen.']
  ];
  const lista = casos.map(([muestra,indices,exp])=>({
    texto:'Pasas '+muestra+' a un recipiente vacío, más grande, y lo cierras. A temperatura constante, ¿qué propiedades tiene la muestra?',
    modo:'varias', opciones:propiedades, solucion:indices.map(i=>propiedades[i]), exp
  }));
  function pregunta(texto,modo,opciones,solucion,exp) {
    lista.push({texto,modo,opciones,solucion,exp});
  }
  pregunta('Agrupa los estados según la distancia habitual entre partículas vecinas.','grupos',estados,
    ['Próximas','Próximas','Muy separadas'],
    'En sólidos y líquidos las partículas están próximas entre sí. En un gas diluido la distancia media entre vecinas es mucho mayor que su tamaño.');
  pregunta('Ordena los estados de menor a mayor libertad de desplazamiento de sus partículas.','orden',estados,estados,
    'En un sólido vibran alrededor de posiciones fijas. En un líquido cambian de vecinas. En un gas recorren el recipiente entre choques.');
  pregunta('En el modelo de partículas, ¿qué estado presenta una disposición regular que se repite a larga distancia? Considera un sólido cristalino.','una',estados,[estados[0]],
    'En un sólido cristalino las posiciones forman una red que se repite, aunque las partículas estén vibrando.');
  pregunta('¿Qué estados carecen de una red regular a larga distancia? Compara un sólido cristalino, un líquido y un gas ordinarios.','varias',estados,estados.slice(1),
    'Tanto el líquido como el gas carecen de una red periódica a larga distancia. En el líquido las partículas siguen teniendo vecinas próximas.');
  const temperaturas=['10 °C','40 °C','70 °C'];
  pregunta('Tres muestras de agua líquida están a distintas temperaturas. Ordénalas de menor a mayor rapidez media de sus moléculas.','orden',temperaturas,temperaturas,
    'Para la misma sustancia, al subir la temperatura aumenta la agitación térmica. El orden es 10 °C, 40 °C y 70 °C.');
  pregunta('Comprimes aire en una jeringa cerrada. ¿Qué ocurre con la distancia media entre las partículas?','una',
    ['Disminuye','Aumenta','Se mantiene'],['Disminuye'],
    'Hay la misma cantidad de partículas en un volumen menor, por lo que su separación media disminuye.');
  return shuffle(lista);
}
