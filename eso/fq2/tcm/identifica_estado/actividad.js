'use strict';
const el = id => document.getElementById(id);
let ronda;
const ayudaMuestra = el('ayuda').textContent;
const canvas = el('scene');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height, radius = 7;
const descriptions = [
  'Las partículas están juntas. Cada una vibra alrededor de una posición y conserva sus vecinas.',
  'Las partículas están juntas en el fondo del recipiente. Se deslizan unas entre otras y cambian de vecinas.',
  'Las partículas están muy separadas. Atraviesan el recipiente en todas direcciones y rebotan al chocar.'
];
let current, score, answered, particles, elapsed, last;
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function start() {
  const preguntas = conceptos();
  const primerGrupo = shuffle([0,1,2]);
  const segundoGrupo = shuffle([0,1,2]);
  if (primerGrupo[2] === segundoGrupo[0])
    [segundoGrupo[0], segundoGrupo[1]] = [segundoGrupo[1], segundoGrupo[0]];
  const comun = 15 + Math.floor(Math.random()*16);
  const animaciones = [...primerGrupo,...segundoGrupo].map((state,i)=>({
    state, temp:i<3 ? comun : comun+(Math.random()<0.5?-1:1)*(12+Math.floor(Math.random()*22))
  }));
  ronda=[];
  // Distribuye todas las preguntas, con dos o tres de propiedades tras cada muestra.
  const base=Math.floor(preguntas.length/animaciones.length);
  const cantidades=shuffle(animaciones.map((_,i)=>base+Number(i<preguntas.length%animaciones.length)));
  animaciones.forEach((muestra,i)=>ronda.push(muestra,...preguntas.splice(0,cantidades[i])));
  current=0;
  score=0;
  el('meter').max=ronda.length;
  mostrarPregunta();
}
function mostrarPregunta() {
  const item=ronda[current];
  el('counter').textContent='Pregunta '+(current+1)+' de '+ronda.length;
  if(item.modo) mostrarConcepto(item);
  else showSample();
}
function showSample() {
  const {state,temp} = ronda[current];
  particles = [];
  const cols = state === 0 ? 8 : 24;
  for (let i = 0; i < 72; i++) {
    const row = Math.floor(i / cols), col = i % cols;
    let x = state === 0 ? W/2 + (col-3.5)*16 + (row%2)*8 : 14 + col*(W-28)/23;
    let y = H-radius-2-row*(state === 0 ? 14 : 16);
    if (state === 2) {
      x = 12 + (i%12 + Math.random()*0.5)*(W-32)/12;
      y = 12 + (Math.floor(i/12) + Math.random()*0.5)*(H-28)/6;
    }
    const angle = Math.random()*2*Math.PI;
    const speed = (state === 2 ? 80 : 39)*Math.sqrt((temp+273.15)/293.15)*(0.7+Math.random()*0.6);
    particles.push({x,y,x0:x,y0:y,vx:speed*Math.cos(angle),vy:speed*Math.sin(angle),phase:angle});
  }
  answered = false;
  elapsed = 0;
  if (state === 1) for (let i=0;i<100;i++) step(0.016);
  el('temp').textContent = temp+' °C';
  el('motion').textContent = descriptions[state];
  el('description').open = false;
  preparar('¿En qué estado está esta muestra?', ayudaMuestra);
  opcionesUnicas(estados, respuesta => {
    const correcto = respuesta === estados[state];
    corregir(correcto, (correcto ? '' : 'Es '+estados[state].toLowerCase()+'. ')+descriptions[state]);
  });
  draw();
}
function step(dt) {
  const {state,temp} = ronda[current];
  elapsed += dt;
  const amplitude = 1.6*Math.sqrt((temp+273.15)/293.15);
  for (const p of particles) {
    if (state === 0) {
      p.x = p.x0 + amplitude*Math.sin(elapsed*12+p.phase);
      p.y = p.y0 + amplitude*Math.cos(elapsed*10+p.phase);
    } else {
      p.x += p.vx*dt;
      p.y += p.vy*dt;
    }
  }
  if (state === 0) return;
  for (let i=0;i<particles.length;i++) {
    const a=particles[i];
    for (let j=i+1;j<particles.length;j++) {
      const b=particles[j], dx=b.x-a.x, dy=b.y-a.y;
      const d=Math.hypot(dx,dy);
      if (d>=2*radius || d===0) continue;
      const nx=dx/d, ny=dy/d, overlap=(2*radius-d)/2;
      a.x-=overlap*nx; a.y-=overlap*ny; b.x+=overlap*nx; b.y+=overlap*ny;
      const closing=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;
      if (closing>0) {
        a.vx-=closing*nx; a.vy-=closing*ny; b.vx+=closing*nx; b.vy+=closing*ny;
      }
    }
  }
  // Capa condensada con superficie libre ligeramente ondulada, en un modelo 2D.
  for (const p of particles) {
    const top = state === 2 ? radius : H-37+3*Math.sin(p.x/75+elapsed);
    if(p.x<radius){p.x=radius;p.vx=Math.abs(p.vx)}
    if(p.x>W-radius){p.x=W-radius;p.vx=-Math.abs(p.vx)}
    if(p.y<top){p.y=top;p.vy=Math.abs(p.vy)}
    if(p.y>H-radius){p.y=H-radius;p.vy=-Math.abs(p.vy)}
  }
}
function draw() {
  ctx.clearRect(0,0,W,H);
  ctx.fillStyle='#8de2dc';
  ctx.beginPath();
  for(const p of particles){ctx.moveTo(p.x+radius,p.y);ctx.arc(p.x,p.y,radius,0,2*Math.PI)}
  ctx.fill();
  const tracked = particles[37];
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#245163';
  ctx.beginPath();
  ctx.arc(tracked.x,tracked.y,3,0,2*Math.PI);
  ctx.fill();
  ctx.stroke();
}
function preparar(titulo, ayuda) {
  const teoria=Boolean(ronda[current].modo);
  answered=false;
  el('simulador').hidden=teoria;
  el('layout').classList.toggle('teoria',teoria);
  el('question').textContent=titulo;
  el('ayuda').textContent=ayuda;
  el('choices').replaceChildren();
  el('result').textContent='';
  el('result').className='';
  el('next').hidden=true;
  el('comprobar').hidden=true;
  updateScore();
}
function opcionesUnicas(opciones, comprobar) {
  for (const texto of opciones) {
    const boton=document.createElement('button');
    boton.className='edu-option';
    boton.textContent=texto;
    boton.onclick=()=>{boton.setAttribute('aria-pressed','true');comprobar(texto)};
    el('choices').append(boton);
  }
}
function mostrarConcepto(q) {
  const instrucciones={una:'Elige una respuesta.', varias:'Marca todas las respuestas correctas.', orden:'Elige un valor distinto en cada posición.', grupos:'Elige una separación para cada estado. Puedes repetir una categoría.'};
  preparar(q.texto,instrucciones[q.modo]);
  const opciones=shuffle([...q.opciones]);
  if(q.modo==='una'){
    opcionesUnicas(opciones,v=>corregir(v===q.solucion[0],q.exp));
    return;
  }
  const multiple=q.modo==='varias', grupos=q.modo==='grupos';
  const etiquetas=multiple || grupos ? opciones : ['1.º · Menor','2.º · Intermedio','3.º · Mayor'];
  const campos=etiquetas.map(texto=>{
    const label=document.createElement('label');
    label.className='edu-option';
    const campo=document.createElement(multiple?'input':'select');
    const nombre=document.createElement('span');
    nombre.textContent=texto;
    if(multiple){
      campo.type='checkbox'; campo.value=texto; label.append(campo,nombre);
    }else{
      campo.add(new Option('Elige…',''));
      for(const valor of grupos?['Próximas','Muy separadas']:opciones) campo.add(new Option(valor,valor));
      label.append(nombre,campo);
    }
    el('choices').append(label);
    return campo;
  });
  const revisar=el('comprobar');
  revisar.hidden=false;
  revisar.disabled=true;
  function valores(){return multiple?campos.filter(c=>c.checked).map(c=>c.value):campos.map(c=>c.value)}
  campos.forEach(c=>c.onchange=()=>{
    const valoresActuales=valores();
    revisar.disabled=multiple ? !valoresActuales.length : valoresActuales.includes('') || (!grupos && new Set(valoresActuales).size!==campos.length);
  });
  revisar.onclick=()=>{
    const v=valores();
    const correcto=multiple ? v.length===q.solucion.length && v.every(x=>q.solucion.includes(x)) :
      v.every((x,i)=>x===q.solucion[grupos?q.opciones.indexOf(etiquetas[i]):i]);
    corregir(correcto,q.exp);
  };
}
function updateScore() {
  const nota=10*score/ronda.length;
  el('nota').textContent=nota.toLocaleString('es-ES',{maximumFractionDigits:2});
  el('nota').classList.toggle('aprobado',nota>=5);
  el('meter').value=current+Number(answered);
}
function corregir(ok,explicacion) {
  if(answered) return;
  answered=true;
  if(ok) score++;
  el('choices').querySelectorAll('input,select,button').forEach(c=>c.disabled=true);
  el('comprobar').hidden=true;
  const final=current===ronda.length-1;
  el('result').className='edu-feedback '+(ok?'edu-ok':'edu-error');
  el('result').textContent=(ok?'Correcto. ':'Incorrecto. ')+explicacion+(final?' Cuestionario terminado. Aciertos: '+score+' de '+ronda.length+'.':'');
  el('next').textContent='Siguiente pregunta';
  el('next').hidden=final;
  if(final) el('result').focus();
  else el('next').focus();
  updateScore();
}
el('next').onclick=()=>{
  if(!answered || current>=ronda.length-1) return;
  current++;
  mostrarPregunta();
  el('question').focus();
};
function frame(now) {
  if(!ronda[current].modo){step(Math.min((now-(last??now))/1000,.033));draw()}
  last=now;
  requestAnimationFrame(frame);
}
start();
requestAnimationFrame(frame);
