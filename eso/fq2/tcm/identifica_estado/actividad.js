'use strict';
const el = id => document.getElementById(id);
const buttons = [...el('choices').querySelectorAll('button')];
const canvas = el('scene');
const ctx = canvas.getContext('2d');
const W = canvas.width, H = canvas.height, radius = 7;
const descriptions = [
  'Las partículas están juntas. Cada una vibra alrededor de una posición y conserva sus vecinas.',
  'Las partículas están juntas en el fondo del recipiente. Se deslizan unas entre otras y cambian de vecinas.',
  'Las partículas están muy separadas. Atraviesan el recipiente en todas direcciones y rebotan al chocar.'
];
let samples, current, score, answered, paused, particles, elapsed, last;
function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
function start() {
  // Tres sustancias modelo con intervalos de estabilidad distintos a la misma presión.
  // Una misma temperatura aparece en los tres estados para impedir clasificar por el termómetro.
  samples = [];
  const common = 15 + Math.floor(Math.random() * 16);
  for (let state = 0; state < 3; state++) {
    for (const temp of [common, common - 12 - Math.floor(Math.random()*22), common + 12 + Math.floor(Math.random()*22)])
      samples.push({state,temp});
  }
  shuffle(samples);
  current = 0;
  score = 0;
  showSample();
}
function showSample() {
  const {state,temp} = samples[current];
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
  paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  elapsed = 0;
  if (state === 1) for (let i=0;i<100;i++) step(0.016);
  el('pause').textContent = paused ? 'Reproducir' : 'Pausar';
  el('counter').textContent = 'Muestra '+(current+1)+' de '+samples.length;
  el('temp').textContent = temp+' °C';
  el('motion').textContent = descriptions[state];
  el('description').open = false;
  el('result').textContent = '';
  el('result').className = '';
  el('next').hidden = true;
  buttons.forEach(b => {b.disabled=false; b.removeAttribute('aria-pressed')});
  updateScore();
  draw();
}
function step(dt) {
  const {state,temp} = samples[current];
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
function updateScore() {
  const count = current + Number(answered);
  el('score').textContent = count ? 'Aciertos: '+score+' de '+count : 'Aún no has respondido.';
  el('meter').value=count;
}
buttons.forEach((button,index)=>button.onclick=()=>{
  if(answered) return;
  answered=true;
  const state=samples[current].state, ok=index===state;
  if(ok) score++;
  buttons.forEach(b=>b.disabled=true);
  button.setAttribute('aria-pressed','true');
  el('result').className='edu-feedback '+(ok?'edu-ok':'edu-error');
  el('result').textContent=(ok?'Correcto. ':'La respuesta correcta es '+buttons[state].textContent.toLowerCase()+'. ')+descriptions[state];
  const final=current===samples.length-1;
  if(final) el('result').textContent+=' Ronda terminada.';
  el('next').textContent=final?'Iniciar otra ronda':'Siguiente muestra';
  el('next').hidden=false;
  el('next').focus();
  updateScore();
});
el('next').onclick=()=>{
  if(current+1===samples.length) start();
  else {current++;showSample()}
  el('question').focus();
};
el('pause').onclick=()=>{paused=!paused;el('pause').textContent=paused?'Reproducir':'Pausar'};
function frame(now) {
  if(!paused){step(Math.min((now-(last??now))/1000,.033));draw()}
  last=now;
  requestAnimationFrame(frame);
}
start();
requestAnimationFrame(frame);
