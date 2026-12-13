'use strict';

// Informe A4 sin servicios externos. Las fuentes estándar del PDF admiten
// los textos en español de la actividad mediante WinAnsi.
function descargarInforme(historial, aciertos, nota, fin) {
  const total=historial.length;
  const errores=total-aciertos;
  const resumen=[aciertos===1?'1 acierto':aciertos+' aciertos',
    errores===1?'1 error':errores+' errores',total+' preguntas'].join('   ·   ');
  const fecha=fin.toLocaleDateString('es-ES',{day:'2-digit',month:'2-digit',year:'numeric'});
  const hora=fin.toLocaleTimeString('es-ES',{hour:'2-digit',minute:'2-digit'});
  const objetos=[
    '<< /Type /Catalog /Pages 2 0 R /Lang (es-ES) >>','',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
    '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>'
  ];
  const paginas=[];
  const tinta='0.09 0.19 0.26', azul='0.07 0.32 0.46', gris='0.26 0.34 0.4';
  const verde='0.04 0.39 0.27', rojo='0.68 0.15 0.12';
  const medida=document.createElement('canvas').getContext('2d');
  let comandos, imagenes;

  function texto(x,y,tam,valor,color=tinta,negrita=false) {
    const seguro=valor.replace(/[\\()]/g,'\\$&');
    comandos.push(`BT /${negrita?'B':'R'} ${tam} Tf ${color} rg ${x} ${842-y} Td (${seguro}) Tj ET`);
  }
  function caja(x,y,w,h,color) {
    comandos.push(`${color} rg ${x} ${842-y-h} ${w} ${h} re f`);
  }
  function parrafo(x,y,ancho,tam,valor,color,negrita=false) {
    medida.font=(negrita?'bold ':'')+tam+'px Arial, sans-serif';
    let linea='';
    for(const palabra of valor.split(' ')) {
      const propuesta=linea ? linea+' '+palabra : palabra;
      if(linea && medida.measureText(propuesta).width>ancho-5) {
        texto(x,y,tam,linea,color,negrita);
        y+=tam+3;
        linea=palabra;
      } else linea=propuesta;
    }
    texto(x,y,tam,linea,color,negrita);
    return y+tam+3;
  }
  function muestra(canvas,x,y,ancho) {
    const jpeg=atob(canvas.toDataURL('image/jpeg',0.9).split(',')[1]);
    const id=objetos.push(`<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.length} >>\nstream\n${jpeg}\nendstream`);
    imagenes.push(`/M${id} ${id} 0 R`);
    const alto=ancho*canvas.height/canvas.width;
    comandos.push(`q ${ancho} 0 0 ${alto} ${x} ${842-y-alto} cm /M${id} Do Q`);
  }
  function pregunta(item,indice,y) {
    const color=item.ok?verde:rojo;
    caja(34,y,527,21,'0.93 0.96 0.97');
    caja(34,y,3,21,color);
    texto(45,y+14,9.5,'PREGUNTA '+String(indice+1).padStart(2,'0'),azul,true);
    texto(479,y+14,10,item.ok?'Correcto':'Incorrecto',color,true);
    const ancho=item.imagenes.length ? 388 : 510;
    let fila=parrafo(43,y+39,ancho,11.5,item.pregunta,tinta,true);
    if(item.contexto) fila=parrafo(43,fila,ancho,10.5,item.contexto,gris);
    fila+=5;
    for(const [etiqueta,valor,tono] of [
      ['Tu respuesta',item.respuesta,color],
      ['Solución',item.solucion,verde],
      ['Explicación',item.explicacion,gris]
    ]) {
      texto(43,fila,10,etiqueta,azul,true);
      fila=parrafo(120,fila,ancho-77,10.5,valor,tono)+3;
    }
    if(item.imagenes.length===1) muestra(item.imagenes[0],439,y+36,118);
    if(item.imagenes.length===2) {
      item.imagenes.forEach((canvas,i)=>{
        const arriba=y+27+i*65;
        texto(440,arriba+32,11,i?'B':'A',azul,true);
        muestra(canvas,455,arriba,102);
      });
    }
  }

  const porPagina=4, cantidad=Math.ceil(total/porPagina);
  for(let pagina=0;pagina<cantidad;pagina++) {
    comandos=[];
    imagenes=[];
    texto(34,35,10,'FÍSICA Y QUÍMICA   /   2.º ESO',azul,true);
    texto(34,63,21,'¿Sólido, líquido o gas?',tinta,true);
    texto(34,84,11,resumen,gris);
    caja(431,24,130,65,'0.91 0.95 0.97');
    texto(444,44,9,'NOTA FINAL',azul,true);
    texto(444,72,20,nota+' / 10',azul,true);
    const inicio=pagina*porPagina;
    historial.slice(inicio,inicio+porPagina).forEach((item,i)=>pregunta(item,inicio+i,107+172*i));
    caja(34,797,527,1,'0.8 0.85 0.88');
    texto(34,816,9.5,'Fin de la práctica   ·   '+fecha+'   ·   '+hora,gris);
    texto(483,816,9.5,`Página ${pagina+1} de ${cantidad}`,azul,true);
    const flujo=comandos.join('\n');
    const contenido=objetos.push(`<< /Length ${flujo.length} >>\nstream\n${flujo}\nendstream`);
    const id=objetos.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /R 3 0 R /B 4 0 R >> /XObject << ${imagenes.join(' ')} >> >> /Contents ${contenido} 0 R >>`);
    paginas.push(id+' 0 R');
  }
  objetos[1]=`<< /Type /Pages /Count ${cantidad} /Kids [${paginas.join(' ')}] >>`;
  // Un carácter por byte, incluidos los datos JPEG y los acentos.
  let pdf='%PDF-1.4\n%âãÏÓ\n';
  const offsets=['0000000000 65535 f '];
  objetos.forEach((obj,i)=>{
    offsets.push(String(pdf.length).padStart(10,'0')+' 00000 n ');
    pdf+=`${i+1} 0 obj\n${obj}\nendobj\n`;
  });
  const xref=pdf.length;
  pdf+=`xref\n0 ${offsets.length}\n${offsets.join('\n')}\ntrailer\n<< /Size ${offsets.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF`;
  const archivo=new Blob([Uint8Array.from(pdf,c=>c.charCodeAt(0))],{type:'application/pdf'});
  const enlace=document.createElement('a');
  enlace.href=URL.createObjectURL(archivo);
  enlace.download='Estados-materia-2ESO-'+fecha.split('/').reverse().join('-')+'-'+hora.replace(':','')+'.pdf';
  document.body.append(enlace);
  enlace.click();
  enlace.remove();
  setTimeout(()=>URL.revokeObjectURL(enlace.href),60000);
}
