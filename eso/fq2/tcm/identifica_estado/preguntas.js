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
  pregunta('Se cierra con el dedo la salida de una jeringa llena de agua. ¿Por qué cuesta tanto empujar el émbolo?','una',
    ['Las partículas están muy próximas','Las partículas tienen posiciones fijas','El agua se ha vuelto sólida'],['Las partículas están muy próximas'],
    'En el líquido hay poco espacio libre entre partículas. Para reducir su volumen de forma apreciable haría falta una presión muy elevada.');
  pregunta('Un cristal de sal está quieto sobre la mesa. ¿Qué hacen sus partículas?','una',
    ['Vibran alrededor de posiciones fijas','Permanecen inmóviles','Se desplazan por todo el cristal'],['Vibran alrededor de posiciones fijas'],
    'El cristal permanece quieto en conjunto mientras sus partículas vibran alrededor de sus posiciones en la red.');
  pregunta('¿Qué estados pueden fluir por una tubería en condiciones habituales?','varias',estados,estados.slice(1),
    'Los líquidos y los gases pueden fluir porque sus partículas se desplazan unas respecto a otras.');
  pregunta('Tras fundirse por completo un trozo de cera, ¿qué ha cambiado en sus partículas?','una',
    ['Pueden deslizarse y cambiar de vecinas','Cada partícula se ha derretido','Ahora están tan separadas como en un gas'],['Pueden deslizarse y cambiar de vecinas'],
    'En la cera líquida las partículas siguen próximas, pero pueden cambiar de vecinas. El cambio de estado afecta al conjunto.');
  pregunta('Cuando el vapor de agua se condensa en el espejo, ¿qué sucede con sus moléculas?','una',
    ['Se acercan y forman gotas','Se hacen más pequeñas','Se separan todavía más'],['Se acercan y forman gotas'],
    'Al pasar de gas a líquido disminuye mucho la separación entre las moléculas de agua.');
  pregunta('Abres una llave que comunica un recipiente con gas con otro vacío. ¿Dónde habrá gas al cabo de un tiempo?','una',
    ['En ambos recipientes','Solo en el recipiente inicial','Solo en el que estaba vacío'],['En ambos recipientes'],
    'Las partículas se desplazan en todas direcciones y el gas acaba ocupando todo el volumen comunicado.');
  return shuffle(lista);
}
