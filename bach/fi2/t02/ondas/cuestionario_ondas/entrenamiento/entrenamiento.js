(function(){
"use strict";
const B=bank(), $=id=>document.getElementById(id), E=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let API=null,active=false,blocked=false,scormError="",state,selected=null,locked=false,questions=[],seen=new Set(),timer=0,phase=0,playing=false,saveFailed=false,student="",closedAPI=false;
function locate(w){for(let i=0;i<20&&w;i++){try{if(w.API)return w.API;if(w.parent===w)break;w=w.parent}catch(e){break}}return null}
// Training is intentionally web-only; never connect to the LMS.
function set(k,v){if(!active)return true;try{let result=API.LMSSetValue(k,String(v));if(String(result)!=="true"||String(API.LMSGetLastError())!=="0")throw Error(k+" ("+API.LMSGetLastError()+")");return true}catch(e){scormError="No se ha podido guardar en Moodle: "+e.message;return false}}
function get(k){try{return API.LMSGetValue(k)||""}catch(e){return ""}}
function commit(){if(!active)return true;try{if(String(API.LMSCommit(""))!=="true"||String(API.LMSGetLastError())!=="0")throw Error(API.LMSGetLastError());return true}catch(e){scormError="Moodle no ha confirmado el guardado ("+e.message+").";return false}}
function seed(){try{return crypto.getRandomValues(new Uint32Array(1))[0]}catch(e){return (Date.now()^Math.floor(Math.random()*4294967296))>>>0}}
function gradeFor(s,version){let n=Math.max(0,Math.min(10,(s.c-s.i)/(version>=2?4:3)));return version>=2&&s.cat.some(x=>x.c===0)?Math.min(4.99,n):n}
function grade(){let s=stats();return gradeFor({...s,cat:state.sel.map(i=>s.cat[i])},state.v)}
function covered(s){return s.cat.filter(x=>x.c>0).length}
function trainingIndex(seed,selection,i){const N=20,round=Math.floor(i/selection.length),r=B.rng(seed^Math.imul(round+1,0x9e3779b1)),order=Array.from({length:N},(_,j)=>j);for(let j=N-1;j>0;j--){let k=Math.floor(r()*(j+1));[order[j],order[k]]=[order[k],order[j]]}const allowed=order.map((cat,pos)=>({cat,pos})).filter(x=>selection.includes(x.cat));return round*N+allowed[i%selection.length].pos}
function qAt(i){while(questions.length<=i)questions.push(B.make(state.s,trainingIndex(state.s,state.sel,questions.length),seen,state.v));return questions[i]}
function stats(){let c=0,i=0;let cat=B.catsFor(state.v).map(()=>({c:0,i:0}));state.a.forEach((a,n)=>{let q=qAt(n);let ok=B.judge(q,a);if(ok){c++;cat[q.cat].c++}else{i++;cat[q.cat].i++}});return {c,i,cat}}
function scoreText(n){return n.toFixed(2).replace(".",",")}
function persist(final=false){try{sessionStorage.setItem("ondas-entrenamiento-v1",JSON.stringify(state))}catch(e){}return true}
function endAPI(){if(active&&!closedAPI){try{if(String(API.LMSFinish(""))!=="true"){scormError="Moodle no ha confirmado el cierre del intento.";return false}closedAPI=true;active=false;return true}catch(e){scormError="No se ha podido cerrar la sesión SCORM.";return false}}return true}
function status(){let s=stats(),g=grade();$("score").textContent=scoreText(g)+" / 10";$("score").style.color=g>=5?"#15803d":"#b91c1c";$("counts").textContent=`${s.c} aciertos · ${s.i} errores`;$("progress").value=g;$("progress").style.accentColor=g>=5?"#15803d":"#b91c1c";$("message").textContent="Entrenamiento libre · "+state.sel.length+" de "+TRAIN_COUNT+" categorías · Sin envío de nota a Moodle."}

const TRAIN_VERSION=4,TRAIN_COUNT=20;
const allCats=()=>Array.from({length:TRAIN_COUNT},(_,i)=>i);
function fresh(sel){return {v:TRAIN_VERSION,s:seed(),a:[],d:false,sel:sel.slice().sort((a,b)=>a-b)}}
function readState(raw){try{let s=JSON.parse(raw);if(s&&s.v===TRAIN_VERSION&&Number.isInteger(s.s)&&Array.isArray(s.a)&&s.a.every(x=>typeof x==="string")&&typeof s.d==="boolean"&&Array.isArray(s.sel)&&s.sel.length&&new Set(s.sel).size===s.sel.length&&s.sel.every(i=>Number.isInteger(i)&&i>=0&&i<TRAIN_COUNT))return s}catch(e){}return null}
function setupTraining(){
 const list=$("trainingCats"),labels=B.catsFor(TRAIN_VERSION);
 list.innerHTML=labels.map((label,i)=>'<label><input type="checkbox" value="'+i+'"'+(state.sel.includes(i)?' checked':'')+'><span class="training-id">'+(i+1)+'.</span><span>'+E(label)+'</span></label>').join("");
 const boxes=()=>Array.from(list.querySelectorAll('input[type="checkbox"]'));
 const chosen=()=>boxes().filter(b=>b.checked).map(b=>Number(b.value));
 const refresh=()=>{let a=chosen(),same=a.join(",")===state.sel.join(",");$("trainingPending").textContent=a.length+" seleccionadas de "+TRAIN_COUNT;$("trainingApply").disabled=!a.length||same;$("trainingHint").textContent=!a.length?"Selecciona al menos una categoría.":same?"Selección actual.":"Cambiar la selección inicia un entrenamiento nuevo."};
 $("trainingActive").textContent=state.sel.length+" de "+TRAIN_COUNT;
 list.onchange=refresh;
 $("trainingAll").onclick=()=>{boxes().forEach(b=>b.checked=true);refresh()};
 $("trainingNone").onclick=()=>{boxes().forEach(b=>b.checked=false);refresh()};
 $("trainingApply").onclick=()=>{let a=chosen();if(!a.length||a.join(",")===state.sel.join(","))return;if(state.a.length&&!confirm("Cambiar las categorías inicia un entrenamiento nuevo y sustituye los resultados actuales. ¿Continuar?"))return;restartTraining(a)};
 refresh()
}
function restartTraining(sel){stop();state=fresh(sel);questions=[];seen=new Set();locked=false;selected=null;saveFailed=false;scormError="";$("retry").hidden=true;persist();setupTraining();$("trainingFilter").open=false;render()}
function init(){let raw="";try{raw=sessionStorage.getItem("ondas-entrenamiento-v1")||""}catch(e){}state=readState(raw)||fresh(allCats());setupTraining();if(state.d){showReport();return}persist();render()}
function pointGraphsSVG(v){
 const c=v.curves[0],W=720,H=610,pi=Math.PI,colors=["#2563eb","#dc2626"];
 let s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Perfil espacial con puntos P y Q y cuatro alternativas de gráficas temporales"><rect width="'+W+'" height="'+H+'" fill="white"/>';
 const text=(x,y,label,size=13,color="#334155",anchor="start")=>'<text x="'+x+'" y="'+y+'" font-size="'+size+'" fill="'+color+'" text-anchor="'+anchor+'">'+label+'</text>';
 function line(x1,y1,x2,y2,stroke="#94a3b8",dash=""){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+stroke+'" stroke-dasharray="'+dash+'"/>'}
 function path(fn,x,y,w,h,span,col,dash=""){let d="";for(let i=0;i<=200;i++){let z=i/200;d+=(i?" L":"M")+(x+w*z).toFixed(2)+" "+(y-h*fn(z*span)).toFixed(2)}return '<path d="'+d+'" stroke="'+col+'" stroke-width="2.2" stroke-dasharray="'+dash+'" fill="none"/>'}
 s+=text(42,19,"Perfil en t = 0")+line(45,95,680,95)+line(45,30,45,158)+path(x=>Math.sin(-2*pi*c.dir*x/c.lam),45,95,635,55,2*c.lam,"#64748b");
 for(let j=0;j<2;j++){let pt=v.points[j],x=45+635*pt.x/(2*c.lam),y=95-55*Math.sin(-2*pi*c.dir*pt.x/c.lam);s+=line(x,30,x,158,"#cbd5e1","3 4")+'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+colors[j]+'"/>'+text(x+7,y-9,pt.label,15,colors[j])}
 s+=text(680,173,"x (m)",12,"#334155","end");
 for(let j=0;j<4;j++){let x=40+j%2*350,y=208+Math.floor(j/2)*195,w=290,h=56,mid=y+75;s+=text(x,y,"Gráfica "+"ABCD"[j],15)+line(x,mid,x+w,mid)+line(x,y+15,x,y+135);for(let z=0;z<=4;z++){let xx=x+w*z/4;s+=line(xx,y+16,xx,y+135,"#e2e8f0");if(z===0||z===4)s+=text(xx,y+153,z===0?"0":"T",12,"#334155","middle")}
 for(let k=0;k<2;k++){let pt=v.points[k],offset=v.offsets[j][k];s+=path(t=>Math.sin(2*pi*(t/c.T-c.dir*pt.x/c.lam)+offset),x,mid,w,h,c.T,colors[k],k?"5 3":"")}
 s+=text(x+w,y+153,"t (s)",11,"#334155","end");
 }
 s+=line(225,598,255,598,colors[0])+text(261,602,"P (continua)",12,colors[0])+line(390,598,420,598,colors[1],"5 3")+text(426,602,"Q (discontinua)",12,colors[1]);return s+"</svg>"
}
function waveSVG(v,t=0){if(v.kind==="pointGraphs")return pointGraphsSVG(v);
const W=720,H=v.kind==="compare"?410:340,L=62,R=690,top=26,bottom=H-52,span=v.kind==="mode"?v.L:Math.max(...v.curves.map(c=>v.kind==="temporal"?c.T:c.lam))*2,maxA=Math.max(...v.curves.map(c=>c.A)),compare=v.kind==="compare",standing=v.kind==="standing"||v.kind==="mode",scale=standing?2*maxA:maxA,colors=["#2563eb","#dc2626"],X=x=>L+x/span*(R-L);
let s='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="Representación de onda"><rect width="'+W+'" height="'+H+'" fill="white"/>';
const bands=compare?2:1,band=(bottom-top)/bands;
for(let j=0;j<bands;j++){let center=top+band*(j+.5),yr=Math.ceil(scale+.5),Y=y=>center-y/yr*(band/2-9);
for(let i=0;i<=Math.ceil(span*2);i++){let x=i/2;if(x>span)continue;s+='<line x1="'+X(x)+'" x2="'+X(x)+'" y1="'+(top+j*band)+'" y2="'+(top+(j+1)*band)+'" stroke="'+(i%2?"#edf1f5":"#dce4ec")+'"/>';if(j===bands-1&&(i%2===0||span<=4))s+='<text x="'+X(x)+'" y="'+(bottom+19)+'" font-size="12" text-anchor="middle" fill="#334155">'+x+'</text>'}
for(let n=-yr;n<=yr;n+=yr>8?2:1){let y=Y(n);s+='<line x1="'+L+'" x2="'+R+'" y1="'+y+'" y2="'+y+'" stroke="#e1e6ed"/><text x="'+(L-8)+'" y="'+(y+4)+'" text-anchor="end" font-size="12" fill="#334155">'+n+'</text>'}
s+='<path d="M'+L+' '+(top+j*band)+' V'+(top+(j+1)*band)+' M'+L+' '+center+' H'+R+'" stroke="#64748b" fill="none"/>';
let cs=compare?[v.curves[j]]:v.curves;cs.forEach((c,i)=>{let id=compare?j:i,fn=x=>standing?2*c.A*Math.sin(2*Math.PI*x/c.lam)*Math.cos(2*Math.PI*t/c.T):v.kind==="temporal"?c.A*Math.sin(2*Math.PI*x/c.T+c.p):c.A*Math.sin(2*Math.PI*(t/c.T-c.dir*x/c.lam)+c.p);
let d="";for(let n=0;n<=480;n++){let x=span*n/480;d+=(n?" L":"M")+X(x).toFixed(2)+" "+Y(fn(x)).toFixed(2)}s+='<path d="'+d+'" stroke="'+colors[id]+'" stroke-width="2.5" '+(id===1?'stroke-dasharray="7 2"':'')+' fill="none"/>';
if(compare||v.kind==="travel"){let x=Math.min(span,c.lam*.25);s+='<line x1="'+X(x)+'" x2="'+X(x)+'" y1="'+(top+j*band)+'" y2="'+(top+(j+1)*band)+'" stroke="#64748b" stroke-dasharray="3 4"/><circle cx="'+X(x)+'" cy="'+Y(fn(x))+'" r="4" fill="'+colors[id]+'"/>'}
if(v.points)v.points.forEach(o=>{s+='<circle cx="'+X(o.x)+'" cy="'+Y(fn(o.x))+'" r="4.5" fill="#172033"/><text x="'+X(o.x)+'" y="'+(Y(fn(o.x))-10)+'" text-anchor="middle" font-size="15" font-weight="bold" fill="#172033">'+o.label+'</text>'});
if(v.nodes)for(let x=0;x<=span+.001;x+=c.lam/2)s+='<circle cx="'+X(x)+'" cy="'+center+'" r="4" fill="#172033"/>';
if(standing){let env="";for(let n=0;n<=480;n++){let x=span*n/480;env+=(n?" L":"M")+X(x).toFixed(2)+" "+Y(2*c.A*Math.sin(2*Math.PI*x/c.lam)).toFixed(2)}s+='<path d="'+env+'" fill="none" stroke="#94a3b8" stroke-dasharray="4 4"/>'}
if(compare)s+='<text x="'+(R-6)+'" y="'+(top+j*band+15)+'" text-anchor="end" font-size="13" font-weight="bold" fill="'+colors[id]+'">'+(j?"Cuerda roja":"Cuerda azul")+'</text>';
});}
s+='<text x="12" y="16" font-size="13" fill="#334155">y (m)</text><text x="'+R+'" y="'+(bottom+38)+'" text-anchor="end" font-size="13" fill="#334155">'+(v.kind==="temporal"?"t (s)":"x (m)")+'</text>';
if(["travel","compare","standing","mode"].includes(v.kind))s+='<text x="'+L+'" y="'+(H-9)+'" font-size="13" fill="#334155">t = '+t.toFixed(2)+' s</text>';
return s+"</svg>"
}
function visualHTML(q,report=false){if(q.type==="formulaLabels")return report?'<div class="figure">'+formulaSVG(q)+'</div>':"";if(!q.visual)return "";let v=q.visual,animated=["travel","compare","standing"].includes(v.kind);let figure=waveSVG(v,report&&animated?Math.min(...v.curves.map(c=>c.T))/8:0);return '<div class="figure"><div '+(report?'':'id="scene"')+'>'+figure+'</div>'+(!report&&animated?'<div class="edu-actions simcontrols"><button type="button" class="edu-button edu-button-secondary" id="back">− paso</button><button type="button" class="edu-button edu-button-secondary" id="play">Reproducir</button><button type="button" class="edu-button edu-button-secondary" id="forward">+ paso</button><button type="button" class="edu-button edu-button-secondary" id="resetWave">Reiniciar</button><label>Tiempo <input id="scrub" type="range" min="0" max="'+(Math.max(...v.curves.map(c=>c.T))*4)+'" step=".025" value="0"></label></div>':'')+(v.kind==="temporal"&&v.curves.length>1?'<p>Azul: continua · Roja: discontinua</p>':'')+'</div>'}
function stop(){if(timer)cancelAnimationFrame(timer);timer=0;playing=false}
function simSetup(q){if(!q.visual||!["travel","compare","standing"].includes(q.visual.kind))return;phase=0;let max=Math.max(...q.visual.curves.map(c=>c.T))*4,last=0;
const paint=()=>{$("scene").innerHTML=waveSVG(q.visual,phase);$("scrub").value=phase};
const step=t=>{if(!playing)return;if(last)phase=Math.min(max,phase+(t-last)/1000);last=t;paint();if(phase>=max){stop();$("play").textContent="Reproducir";return}timer=requestAnimationFrame(step)};
$("play").onclick=()=>{playing=!playing;if(phase>=max&&playing)phase=0;$("play").textContent=playing?"Pausar":"Reproducir";last=0;if(playing)timer=requestAnimationFrame(step);else if(timer)cancelAnimationFrame(timer)};
$("scrub").oninput=e=>{phase=Number(e.target.value);paint()};$("back").onclick=()=>{phase=Math.max(0,phase-.1);paint()};$("forward").onclick=()=>{phase=Math.min(max,phase+.1);paint()};$("resetWave").onclick=()=>{stop();$("play").textContent="Reproducir";phase=0;paint()}}

// Render a real radical with a scalable overbar and a stacked fraction, without remote libraries.
function mathHTML(value){return E(value).replace(/√\(([a-zA-Z]+)\/([a-zA-Z]+)\)/g,(_,n,d)=>'<span class="mas-radical" role="math" aria-label="raíz cuadrada de '+n+' partido por '+d+'"><svg class="mas-radical-hook" viewBox="0 0 15 36" preserveAspectRatio="none" aria-hidden="true"><path d="M1 22 L5 20 L8 33 L14 1 H15" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="square" vector-effect="non-scaling-stroke"/></svg><span class="mas-radicand" aria-hidden="true"><span class="mas-fraction"><span>'+n+'</span><span>'+d+'</span></span></span></span>')}

function orderedOptions(q){
 const items=q.opts.map((label,index)=>({label,index}));
 const orders=[["Cuerda azul","Cuerda roja"],["Gráfica A","Gráfica B","Gráfica C","Gráfica D"],["Gráfica azul","Gráfica roja"],["Verdadero","Falso"],["Curva 1","Curva 2","Curva 3"],["Posición 1","Posición 2","Tiene la misma rapidez en ambas"]];
 const order=orders.find(o=>o.length===items.length&&o.every(label=>items.some(item=>item.label===label)));
 return order?order.map(label=>items.find(item=>item.label===label)):items;
}

// Structured mathematical layout, shared by the interactive board and the PDF.
function formulaLayout(q){
 const W=960,H=320,mid=160,targets=[];
 const esc=E,measure=(s,f)=>Array.from(s).reduce((a,c)=>a+(c===" "?0.30:/[il1ᵢᵣ₀₁₂ₙ]/.test(c)?.36:/[mwωμ]/.test(c)?.82:.61)*f,0);
 function width(a,f){return a.reduce((sum,z)=>sum+(typeof z==="string"?measure(z,f):z.frac?Math.max(width(z.frac[0],f*.78),width(z.frac[1],f*.78))+14:z.root?width(z.root,f)+25:measure(z.s,f)+5),0)}
 let font=42;while(width(q.parts,font)>W-100&&font>22)font--;
 let drawings="";
 function txt(s,x,y,f){drawings+='<text x="'+x+'" y="'+y+'" font-size="'+f+'" fill="#172033" text-anchor="middle" font-family="Cambria, Georgia, serif">'+esc(s)+'</text>'}
 function ln(x1,y1,x2,y2){drawings+='<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="#172033" stroke-width="2" fill="none"/>'}
 function draw(a,left,y,f,pref=null){let at=left;for(let z of a){let wid=width([z],f),cx=at+wid/2;if(typeof z==="string"){txt(z,cx,y,f)}else if(z.frac){let nf=f*.78;draw(z.frac[0],cx-width(z.frac[0],nf)/2,y-25,nf,"top");draw(z.frac[1],cx-width(z.frac[1],nf)/2,y+29,nf,"bottom");ln(at+3,y-12,at+wid-3,y-12)}
 else if(z.root){let top=y-(z.root.some(k=>k.frac)?63:40),bottom=y+(z.root.some(k=>k.frac)?34:8);drawings+='<path d="M'+(at+1)+' '+(y-5)+' l7 -3 L'+(at+14)+' '+bottom+' L'+(at+24)+' '+top+' H'+(at+wid)+'" stroke="#172033" stroke-width="2.4" fill="none" stroke-linejoin="round"/>';draw(z.root,at+25,y,f,pref)}
 else{txt(z.s,cx,y,f);if(Number.isInteger(z.id))targets.push({id:z.id,x:cx,upper:y-f*.82,lower:y+5,pref})}at+=wid}}
 draw(q.parts,(W-width(q.parts,font))/2,mid+14,font);
 let top=[],bottom=[];
 for(let z of targets){let a=z.pref==="top"?top:z.pref==="bottom"?bottom:top.length<=bottom.length?top:bottom;if(a.length>=4)a=a===top?bottom:top;a.push(z)}
 let slots=[];
 for(let [side,arr] of [["top",top],["bottom",bottom]]){arr.sort((a,b)=>a.x-b.x);let col=(W-32)/arr.length,w=Math.min(226,col-12);arr.forEach((z,i)=>slots.push({...z,bx:16+col*(i+.5)-w/2,by:side==="top"?12:H-62,bw:w,bh:50,side}))}
 return {W,H,drawings,slots}
}
function formulaSVG(q,answers=null,outline=true){
 const {W,H,drawings,slots}=formulaLayout(q);
 const wrap=(s,max)=>{let a=[],row="";for(let w of s.split(" ")){if(row&&(row+" "+w).length>max){a.push(row);row=w}else row+=(row?" ":"")+w}if(row)a.push(row);return a};
 let svg='<svg xmlns="http://www.w3.org/2000/svg" width="'+W+'" height="'+H+'" viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+E(q.expression)+'"><rect width="'+W+'" height="'+H+'" fill="white"/>';
 for(let z of slots){let start=z.by+(z.side==="top"?z.bh:0),end=z.side==="top"?z.upper:z.lower,cx=z.bx+z.bw/2;
 svg+='<path d="M'+cx+' '+start+' L'+z.x+' '+end+'" stroke="#64748b" stroke-width="1.5" fill="none"/><circle cx="'+z.x+'" cy="'+end+'" r="3" fill="#64748b"/>';
 if(outline){let a=answers==null?null:q.opts[Number(String(answers)[z.id])],label=a||String(z.id+1),rows=wrap(label,Math.max(14,Math.floor(z.bw/7.7)));svg+='<rect x="'+z.bx+'" y="'+z.by+'" width="'+z.bw+'" height="'+z.bh+'" rx="5" stroke="#94a3b8" stroke-dasharray="'+(a?"":"5 3")+'" fill="#f8fafc"/>';rows.forEach((r,i)=>svg+='<text x="'+cx+'" y="'+(z.by+z.bh/2+(i-(rows.length-1)/2)*15+5)+'" text-anchor="middle" font-size="15" font-family="Arial, sans-serif" fill="#172033">'+E(r)+'</text>')}
 }
 return svg+drawings+"</svg>"
}
let formulaAnswers=[],formulaChosen=null;
function placeFormula(q,slot,item){
 if(locked||!Number.isInteger(slot)||slot<0||slot>=q.rows.length||!Number.isInteger(item)||item<0||item>=q.opts.length)return false;
 let previous=formulaAnswers.indexOf(item),old=formulaAnswers[slot];
 if(previous!==-1&&previous!==slot)formulaAnswers[previous]=old;
 formulaAnswers[slot]=item;formulaChosen=null;return true
}
function setupFormula(q,box){
 formulaAnswers=Array(q.rows.length).fill(null);formulaChosen=null;
 const l=formulaLayout(q);
 box.innerHTML='<div class="formula-scroll"><div class="formula-board">'+formulaSVG(q,null,false)+l.slots.map(z=>'<button type="button" class="formula-slot" data-slot="'+z.id+'" style="left:'+(100*z.bx/l.W)+'%;top:'+(100*z.by/l.H)+'%;width:'+(100*z.bw/l.W)+'%;height:'+(100*z.bh/l.H)+'%" aria-label="Recuadro '+(z.id+1)+'">'+(z.id+1)+'</button>').join("")+'</div></div><p class="edu-note">Arrastra las etiquetas a los recuadros o selecciona una etiqueta y pulsa su recuadro. Puedes corregir la colocación antes de comprobar.</p><div class="formula-labels">'+q.opts.map((s,i)=>'<button type="button" class="edu-button edu-button-secondary formula-label" data-item="'+i+'" draggable="true" aria-pressed="false">'+E(s)+'</button>').join("")+'</div><button type="button" class="edu-button edu-button-secondary formula-reset">Restablecer etiquetas</button>';
 const slots=Array.from(box.querySelectorAll(".formula-slot")),tiles=Array.from(box.querySelectorAll(".formula-label"));
 function paint(){for(let b of slots){let i=Number(b.dataset.slot),a=formulaAnswers[i];b.textContent=a===null?String(i+1):q.opts[a];b.classList.toggle("filled",a!==null);b.setAttribute("aria-label","Recuadro "+(i+1)+(a===null?", vacío":", "+q.opts[a]));b.draggable=a!==null}
 for(let b of tiles){let i=Number(b.dataset.item);b.disabled=formulaAnswers.includes(i);b.setAttribute("aria-pressed",i===formulaChosen?"true":"false")}}
 const put=(slot,item)=>{if(placeFormula(q,slot,item))paint()};
 for(let b of tiles){let i=Number(b.dataset.item);b.onclick=()=>{if(!locked){formulaChosen=i;paint()}};b.ondragstart=e=>{if(locked){e.preventDefault();return}e.dataTransfer.setData("text/plain",String(i));e.dataTransfer.effectAllowed="move"}}
 for(let b of slots){let i=Number(b.dataset.slot);b.onclick=()=>{if(locked)return;if(formulaChosen!==null){put(i,formulaChosen)}else if(formulaAnswers[i]!==null){formulaChosen=formulaAnswers[i];paint()}};b.ondragstart=e=>{if(locked||formulaAnswers[i]===null){e.preventDefault();return}e.dataTransfer.setData("text/plain",String(formulaAnswers[i]));e.dataTransfer.effectAllowed="move"};b.ondragover=e=>{if(!locked)e.preventDefault()};b.ondrop=e=>{e.preventDefault();let s=e.dataTransfer.getData("text/plain");if(/^\d+$/.test(s))put(i,Number(s))}}
 box.querySelector(".formula-reset").onclick=()=>{if(!locked){formulaAnswers.fill(null);formulaChosen=null;paint()}};paint()
}

function render(){stop();locked=false;selected=null;$("work").hidden=false;$("report").hidden=true;$("feedback").textContent="";$("feedback").className="";$("feedback").hidden=true;$("next").hidden=true;$("check").hidden=false;$("check").disabled=saveFailed;let q=qAt(state.a.length);$("qnum").textContent="Pregunta "+(state.a.length+1)+" · "+B.catsFor(state.v)[q.cat];$("stem").innerHTML=mathHTML(q.stem);$("visual").innerHTML=visualHTML(q);let box=$("answers");if(q.type==="number"){box.innerHTML=`<div class="edu-field numeric-field"><label for="number">Respuesta</label><div class="numeric-row" style="display:flex;flex-flow:row nowrap;align-items:center;gap:.65rem;max-width:22rem;width:100%"><input style="flex:1 1 0;width:0;min-width:0" id="number" inputmode="decimal" autocomplete="off" placeholder="Valor numérico" maxlength="24"${q.unit?' aria-describedby="number-unit"':""}>${q.unit?`<span id="number-unit" class="numeric-unit" style="white-space:nowrap;flex:0 0 auto">${E(q.unit)}</span>`:""}</div></div><p class="edu-note">Si el resultado no es exacto, redondéalo a dos decimales. No es necesario añadir ceros. Se admite punto o coma decimal.</p>`;$("number").addEventListener("keydown",e=>{if(e.key==="Enter")check()})}
else if(q.type==="formulaLabels"){setupFormula(q,box)}
else if(q.type==="multi"){box.innerHTML=q.fields.map((f,i)=>`<div class="edu-field numeric-field"><label for="multi${i}">${E(f.label)}</label><div class="numeric-row"><input id="multi${i}" inputmode="decimal" autocomplete="off" maxlength="24" placeholder="Valor numérico"><span class="numeric-unit">${E(f.unit)}</span></div></div>`).join("");box.insertAdjacentHTML("beforeend",'<p class="edu-note">Completa los tres campos. Redondea a dos decimales si es necesario.</p>')}
else if(q.type==="match"){box.innerHTML=q.rows.map((v,i)=>`<label class="edu-field matchrow"><span class="edu-formula">${mathHTML(v)}</span><select id="match${i}"><option value="">Elegir…</option>${q.opts.map((o,j)=>`<option value="${j}">${E(o)}</option>`).join("")}</select></label>`).join("")}
else if(q.type==="drag"){box.innerHTML=`<div id="drop" class="drop" tabindex="0" aria-label="Etiqueta para ${E(q.symbol)}">${E(q.symbol)} → <span id="droptext">Coloca una etiqueta aquí</span></div><div class="edu-actions">${q.opts.map((o,i)=>`<button type="button" draggable="true" class="edu-button-secondary labeltile" data-i="${i}">${E(o)}</button>`).join("")}</div>`;const choose=i=>{selected=String(i);$("droptext").textContent=q.opts[i];box.querySelectorAll(".labeltile").forEach((el,j)=>el.setAttribute("aria-pressed",j===i?"true":"false"))};box.querySelectorAll(".labeltile").forEach(b=>{b.onclick=()=>choose(Number(b.dataset.i));b.ondragstart=e=>e.dataTransfer.setData("text/plain",b.dataset.i)});$("drop").ondragover=e=>e.preventDefault();$("drop").ondrop=e=>{e.preventDefault();let i=Number(e.dataTransfer.getData("text/plain"));if(Number.isInteger(i)&&i>=0&&i<q.opts.length)choose(i)}}
else{box.innerHTML=`<fieldset class="edu-options"><legend class="sr">Selecciona una respuesta</legend>${orderedOptions(q).map(({label,index})=>`<label class="edu-option"><input name="option" type="radio" value="${index}"> <span>${mathHTML(label)}</span></label>`).join("")}</fieldset>`}
simSetup(q);status()}
function current(q){if(q.type==="formulaLabels")return formulaAnswers.some(x=>x===null)?null:formulaAnswers.join("");if(q.type==="multi"){let a=q.fields.map((_,i)=>$("multi"+i).value.trim());return a.some(x=>!/^[-−+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[-+]?\d+)?$/i.test(x))?null:a.join("|")}if(q.type==="number"){let raw=$("number").value.trim();if(!raw||!/^[-−+]?(?:\d+(?:[.,]\d*)?|[.,]\d+)(?:e[-+]?\d+)?$/i.test(raw))return null;return raw}if(q.type==="drag")return selected;if(q.type==="match"){let a=q.rows.map((_,i)=>$("match"+i).value);return a.some(x=>x==="")?null:a.join("")}let r=document.querySelector('input[name="option"]:checked');return r?r.value:null}
function check(){if(locked||state.d||saveFailed)return;let q=qAt(state.a.length),a=current(q);if(a===null){$("feedback").textContent="Completa la respuesta antes de corregir.";$("feedback").className="edu-note";$("feedback").hidden=false;return}locked=true;state.a.push(a);let ok=B.judge(q,a);if(!persist(false)){saveFailed=true;$("retry").hidden=false}status();$("answers").querySelectorAll("input,select,button").forEach(x=>x.disabled=true);$("feedback").textContent=ok?"Bien":"Mal";$("feedback").className="edu-feedback "+(ok?"edu-ok":"edu-error");$("feedback").hidden=false;$("check").hidden=true;if(grade()>=10){finish(true);return}$("next").hidden=false;$("next").disabled=saveFailed}
function finish(auto=false){if(state.d)return;if(!auto&&!confirm("¿Finalizar el intento con la nota actual? No podrás modificarlo."))return;stop();state.d=true;if(!persist(true)){state.d=false;saveFailed=true;scormError=scormError||"No se pudo guardar la finalización.";status();$("retry").hidden=false;return}endAPI();showReport()}
const reportLevels=["No lo domina","En proceso","Lo domina"];
const reportColors=[["#b91c1c","#fee2e2"],["#b45309","#ffedd5"],["#15803d","#dcfce7"]];
function reportLevel(n){let total=n.c+n.i;if(!total)return -1;let p=n.c/total;return p>=.8?2:p>=.5?1:0}
function reportCount(n,i){if(!state.sel.includes(i))return "No seleccionada";let total=n.c+n.i;return total===0?"Sin evaluar":n.c+"/"+total+" aciertos"+(total===1?" · provisional":"")}
function reportTable(s){return '<h3>Contenidos evaluados</h3><div class="report-table-wrap"><table class="report-matrix"><thead><tr><th scope="col">ID</th><th scope="col">Contenido</th>'+reportLevels.map((v,j)=>'<th scope="col" class="level-'+j+'">'+E(v)+'</th>').join("")+'</tr></thead><tbody>'+s.cat.map((n,i)=>{let level=reportLevel(n);return '<tr><td class="matrix-id">'+(i+1)+'</td><th scope="row">'+E(B.catsFor(state.v)[i])+'<small>'+E(reportCount(n,i))+'</small></th>'+reportLevels.map((v,j)=>'<td class="matrix-cell '+(level===j?'matrix-mark level-'+j:'')+'">'+(level===j?'<span aria-label="'+E(v+(n.c+n.i===1?" (provisional)":""))+'">✓'+(n.c+n.i===1?"*":"")+'</span>':'')+'</td>').join("")+'</tr>'}).join("")+'</tbody></table></div><p class="edu-note">Rojo: menos del 50 % de aciertos. Naranja: del 50 % a menos del 80 %. Verde: al menos el 80 %. * Valoración provisional basada en una sola respuesta. Sin evaluar: ninguna respuesta; las tres casillas quedan vacías.</p>'}

function showReport(){stop();$("work").hidden=true;$("report").hidden=false;status();$("reportTitle").textContent=`Resultado final: ${scoreText(grade())}/10`;let s=stats();$("summary").innerHTML=`<p>${E(student||"")} ${s.c} aciertos, ${s.i} errores, ${s.c-s.i} netos. ${state.v>=2?`Categorías con algún acierto: ${covered(s)}/${state.sel.length}.`:""}</p>${reportTable(s)}`;$("history").innerHTML=state.a.map((a,i)=>{let q=qAt(i),ok=B.judge(q,a);return `<article class="resultitem"><h3>${i+1}. ${E(B.catsFor(state.v)[q.cat])}</h3><p>${mathHTML(q.stem)}</p>${visualHTML(q,true)}${q.type==="choice"||q.type==="drag"?`<p>Opciones: ${orderedOptions(q).map(x=>mathHTML(x.label)).join(" · ")}</p>`:""}<p>Respuesta del alumno: ${mathHTML(B.answer(q,a)).replace(/\n/g,"<br>")}</p><p class="${ok?"edu-ok":"edu-error"}">${ok?"Bien (+1)":"Mal (−1)"}</p><p>Respuesta correcta: ${mathHTML(B.answer(q,q.correct)).replace(/\n/g,"<br>")}</p><p>Corrección: ${mathHTML(q.why)}</p></article>`}).join("");$("newWeb").hidden=!!API}

function drawReportMatrix(ctx,s,labels,startY){
 const widths=[65,505,175,166,173],left=78,head=58,rowH=50,ink="#172033",grid="#cbd5e1";
 const xx=[left];widths.forEach(w=>xx.push(xx[xx.length-1]+w));
 function txt(t,x,y,size=23,bold=false,color=ink,align="left"){ctx.font=(bold?"bold ":"")+size+"px Arial";ctx.fillStyle=color;ctx.textAlign=align;ctx.textBaseline="middle";ctx.fillText(t,x,y)}
 function cell(i,y,h,fill){if(fill){ctx.fillStyle=fill;ctx.fillRect(xx[i],y,widths[i],h)}ctx.strokeStyle=grid;ctx.lineWidth=1;ctx.strokeRect(xx[i],y,widths[i],h)}
 function check(cx,cy,color,provisional){ctx.strokeStyle=color;ctx.lineWidth=4;ctx.lineCap="round";ctx.lineJoin="round";ctx.beginPath();ctx.moveTo(cx-13,cy);ctx.lineTo(cx-4,cy+9);ctx.lineTo(cx+15,cy-11);ctx.stroke();if(provisional)txt("*",cx+24,cy-7,20,true,color,"center")}
 ctx.save();
 let y=startY;for(let i=0;i<5;i++){cell(i,y,head,i<2?"#eef2f6":reportColors[i-2][1]);txt(["ID","Contenido",...reportLevels][i],i===1?xx[i]+12:xx[i]+widths[i]/2,y+head/2,i>=2?20:22,true,i<2?ink:reportColors[i-2][0],i===1?"left":"center")}
 y+=head;
 s.cat.forEach((n,i)=>{let level=reportLevel(n),bg=i%2?"#f8fafc":"#ffffff";for(let j=0;j<5;j++)cell(j,y,rowH,j>=2&&j-2===level?reportColors[level][1]:bg);
 txt(String(i+1),xx[0]+widths[0]/2,y+rowH/2,22,true,ink,"center");
 let label=labels[i];ctx.font="bold 22px Arial";let size=22;while(ctx.measureText(label).width>widths[1]-24&&size>15){size--;ctx.font="bold "+size+"px Arial"}
 txt(label,xx[1]+12,y+16,size,true);txt(reportCount(n,i),xx[1]+12,y+36,17,false,"#475569");
 if(level>=0)check(xx[level+2]+widths[level+2]/2,y+rowH/2,reportColors[level][0],n.c+n.i===1);y+=rowH});
 ctx.restore();return y;
}

async function pdf(){let button=$("pdf");button.disabled=true;button.textContent="Generando PDF…";try{
const pages=[],PW=1240,PH=1754,M=78;let cv,ctx,y,page=0;
function start(){cv=document.createElement("canvas");cv.width=PW;cv.height=PH;ctx=cv.getContext("2d");ctx.fillStyle="#fff";ctx.fillRect(0,0,PW,PH);ctx.fillStyle="#26354a";ctx.font="bold 25px Arial";ctx.fillText("Física · 2.º Bachillerato | Movimiento ondulatorio",M,52);ctx.strokeStyle="#cbd5e1";ctx.beginPath();ctx.moveTo(M,66);ctx.lineTo(PW-M,66);ctx.stroke();y=105;page++}
function close(){ctx.fillStyle="#64748b";ctx.font="20px Arial";ctx.fillText("Antonio González García · IES El Majuelo",M,PH-42);ctx.fillText(String(page),PW-M-35,PH-42);pages.push(cv.toDataURL("image/jpeg",.88).split(",")[1])}
function reserve(h){if(y+h>PH-95){close();start()}}
function line(t,size=26,bold=false,color="#172033"){
 let font=(bold?"bold ":"")+size+"px Arial",max=PW-2*M;
 function parts(s){return String(s).split(/(√\([a-zA-Z]+\/[a-zA-Z]+\))/g).filter(Boolean)}
 function radical(p){return p.match(/^√\(([a-zA-Z]+)\/([a-zA-Z]+)\)$/)}
 function layout(s,x,baseline,draw=false){let cursor=x;for(let p of parts(s)){let m=radical(p);ctx.font=font;if(!m){if(draw)ctx.fillText(p,cursor,baseline);cursor+=ctx.measureText(p).width;continue}
 let small=.8*size;ctx.font=(bold?"bold ":"")+small+"px Arial";let width=Math.max(ctx.measureText(m[1]).width,ctx.measureText(m[2]).width)+size*.22,hook=size*.48,top=baseline-size*1.04,right=cursor+hook+width;
 if(draw){ctx.save();ctx.strokeStyle=color;ctx.fillStyle=color;ctx.lineWidth=Math.max(1.4,size*.065);ctx.lineJoin="round";ctx.lineCap="square";ctx.beginPath();ctx.moveTo(cursor+size*.04,baseline-size*.06);ctx.lineTo(cursor+size*.16,baseline-size*.12);ctx.lineTo(cursor+size*.27,baseline+size*.40);ctx.lineTo(cursor+hook,top);ctx.lineTo(right,top);ctx.stroke();let cx=cursor+hook+width/2;ctx.textAlign="center";ctx.fillText(m[1],cx,baseline-size*.43);ctx.fillText(m[2],cx,baseline+size*.42);ctx.beginPath();ctx.moveTo(cursor+hook+size*.06,baseline-size*.24);ctx.lineTo(right-size*.06,baseline-size*.24);ctx.stroke();ctx.restore()}
 cursor=right+size*.09}
 ctx.font=font;return cursor-x}
 function emit(s){let extra=/√\(/.test(s)?size*.67:0;reserve(size+11+extra);ctx.font=font;ctx.fillStyle=color;layout(s,M,y+extra*.45,true);y+=size+10+extra}
 for(let para of String(t).split("\n")){let row="";for(let word of para.split(/\s+/)){let test=row?row+" "+word:word;if(layout(test,0,0)>max&&row){emit(row);row=word}else row=test}emit(row)}
}
async function figure(q){if(!q.visual&&q.type!=="formulaLabels")return;let v=q.visual,svg=q.type==="formulaLabels"?formulaSVG(q):waveSVG(v,["travel","compare","standing"].includes(v.kind)?Math.min(...v.curves.map(c=>c.T))/8:0);let im=new Image();await new Promise((resolve,reject)=>{im.onload=resolve;im.onerror=reject;im.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});let width=Math.min(PW-2*M,900),height=width*im.height/im.width;reserve(height+20);ctx.drawImage(im,M,y,width,height);y+=height+15}
start();line("Informe de entrenamiento",40,true);line(student||"Alumno/a: no identificado en vista web",25);line("Calificación: "+scoreText(grade())+" / 10",34,true,grade()>=5?"#15803d":"#b91c1c");let s=stats();line(`${s.c} aciertos · ${s.i} errores · ${s.c-s.i} netos`);if(state.v>=2)line(`Categorías con algún acierto: ${covered(s)}/${state.sel.length}.`);y+=12;line("Contenidos evaluados",30,true);y=drawReportMatrix(ctx,s,B.catsFor(state.v),y)+32;line("Rojo: menos del 50 %. Naranja: del 50 % a menos del 80 %. Verde: al menos el 80 %.",20);line("* Valoración provisional: una sola respuesta. Sin evaluar: ninguna respuesta; casillas vacías.",20);close();start();line("Corrección de las preguntas del alumno",36,true);line("Enunciados, respuestas del alumno y soluciones correctas",23,false,"#475569");y+=14;
for(let i=0;i<state.a.length;i++){let a=state.a[i],q=qAt(i),ok=B.judge(q,a);reserve(210);line(`Pregunta ${i+1} · ${B.catsFor(state.v)[q.cat]}`,29,true);line(q.stem);await figure(q);if(q.type==="choice"||q.type==="drag")line("Opciones: "+orderedOptions(q).map(x=>x.label).join(" · "),23);line("Respuesta del alumno: "+B.answer(q,a));line(ok?"Bien (+1)":"Mal (−1)",27,true,ok?"#15803d":"#b91c1c");line("Respuesta correcta: "+B.answer(q,q.correct),25,true);line("Corrección: "+q.why,24);y+=20}
close();const enc=new TextEncoder(),chunks=[],offset=[0];let len=0;function add(x){let b=typeof x==="string"?enc.encode(x):x;chunks.push(b);len+=b.length}function obj(n,x){offset[n]=len;add(n+" 0 obj\n");add(x);add("\nendobj\n")}add("%PDF-1.4\n");obj(1,"<< /Type /Catalog /Pages 2 0 R >>");obj(2,`<< /Type /Pages /Count ${pages.length} /Kids [${pages.map((_,i)=>`${3+i*3} 0 R`).join(" ")}] >>`);pages.forEach((data,i)=>{let n=3+i*3,img=n+1,content=n+2,b=Uint8Array.from(atob(data),c=>c.charCodeAt(0)),cmd="q 595.28 0 0 841.89 0 0 cm /Im0 Do Q\n";obj(n,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /XObject << /Im0 ${img} 0 R >> >> /Contents ${content} 0 R >>`);offset[img]=len;add(`${img} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${PW} /Height ${PH} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${b.length} >>\nstream\n`);add(b);add("\nendstream\nendobj\n");obj(content,`<< /Length ${cmd.length} >>\nstream\n${cmd}endstream`)});let xref=len;add(`xref\n0 ${offset.length}\n0000000000 65535 f \n`);for(let i=1;i<offset.length;i++)add(String(offset[i]).padStart(10,"0")+" 00000 n \n");add(`trailer\n<< /Size ${offset.length} /Root 1 0 R >>\nstartxref\n${xref}\n%%EOF\n`);let url=URL.createObjectURL(new Blob(chunks,{type:"application/pdf"})),a=document.createElement("a");a.href=url;a.download="Informe_Entrenamiento_Ondas.pdf";a.click();setTimeout(()=>URL.revokeObjectURL(url),5000)
}catch(e){alert("No se pudo generar el PDF automáticamente. Puedes usar Imprimir / guardar PDF.");console.error(e)}finally{button.disabled=false;button.textContent="Descargar informe PDF"}}
function showRules(){let s=stats(),missing=state.sel.filter(i=>s.cat[i].c===0).map(i=>B.catsFor(state.v)[i]);$("rulesText").innerHTML='<p>Entrenamiento libre, sin registro en Moodle. Cada acierto suma uno y cada error resta uno; nota orientativa = netos / 4 (0–10).</p><p>Para llegar a 5: 20 netos y al menos un acierto en cada categoría seleccionada. Para llegar a 10: 40 netos y todas las seleccionadas cubiertas. Las categorías no seleccionadas no cuentan para el requisito de cobertura.</p><p>Progreso: '+(s.c-s.i)+' netos; '+covered(s)+' de '+state.sel.length+' categorías seleccionadas con acierto.</p>'+(missing.length?'<p>Pendientes: '+missing.map(E).join('; ')+'.</p>':'');$("rules").hidden=false;$("closeRules").focus()}
function hideRules(){$("rules").hidden=true;$("openRules").focus()}
$("openRules").onclick=showRules;$("closeRules").onclick=hideRules;$("rules").onclick=e=>{if(e.target===$("rules"))hideRules()};document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("rules").hidden)hideRules()});
$("check").onclick=check;$("next").onclick=()=>{if(!saveFailed&&!state.d)render()};$("finish").onclick=()=>finish(false);$("retry").onclick=()=>{if(persist(false)){saveFailed=false;$("retry").hidden=true;scormError="";if(grade()>=10)finish(true);else if(locked)$("next").disabled=false;else $("check").disabled=false;status()}else status()};$("pdf").onclick=pdf;$("print").onclick=()=>window.print();$("newWeb").onclick=()=>{if(confirm("¿Iniciar un nuevo entrenamiento con las mismas categorías?"))restartTraining(state.sel)};window.addEventListener("pagehide",()=>{if(active&&!state.d&&!blocked){persist(false);endAPI()}});init();
})();
