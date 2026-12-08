
"use strict";
const ROOT=new URL("../../../",location.href), names={root:"Inicio",eso:"ESO",bach:"Bachillerato",fpb2:"Formación Profesional Básica",tools:"Herramientas",otros:"Otros recursos",cdd:"Competencia Digital Docente",equipo:"Equipo Directivo",departamento:"Departamento",varios:"Otros proyectos",fq2:"Física y Química",fq3:"Física y Química",fq4:"Física y Química",ing2:"Inglés",fr2:"Francés",mat2:"Matemáticas",tecnologia:"Tecnología",fq1:"Física y Química",fi2:"Física"};
const paths={fq2:"eso/fq2",fq3:"eso/fq3",fq4:"eso/fq4",ing2:"eso/ing2",fr2:"eso/fr2",mat2:"eso/mat2",tecnologia:"eso/tecnologia",fq1:"bach/fq1",fi2:"bach/fi2",fpb2:"fpb2",tools:"tools",cdd:"cdd",equipo:"equipo",departamento:"departamento",varios:"otros"};
const fpbEnOtros=document.body.dataset.variant==="propuesta-c2";
const parent={eso:"root",bach:"root",fpb2:fpbEnOtros?"otros":"root",tools:"root",otros:"root",cdd:"otros",equipo:"otros",departamento:"otros",varios:"otros",fq2:"eso",fq3:"eso",fq4:"eso",ing2:"eso",fr2:"eso",mat2:"eso",tecnologia:"eso",fq1:"bach",fi2:"bach"};
const years={fq2:"2.º ESO",fq3:"3.º ESO",fq4:"4.º ESO",ing2:"2.º ESO",fr2:"2.º ESO",mat2:"2.º ESO",tecnologia:"2.º ESO",fq1:"1.º Bachillerato",fi2:"2.º Bachillerato"};
const types={guiado:"Aprendizaje guiado",practica:"Práctica y evaluación",simulacion:"Simulaciones",deduccion:"Deducciones",laboratorio:"Laboratorios",repositorio:"Repositorios y documentación",planificacion:"Planificación",procesos:"Procedimientos",documentacion:"Gestión documental",evaluacion:"Evaluación y seguimiento",ocio:"Ocio"};
const curriculum=["fq2","fq3","fq4","ing2","fr2","mat2","tecnologia","fq1","fi2","fpb2"], data={},errors=new Set();
let loading=true;const main=document.getElementById("content"),crumb=document.getElementById("crumb"),search=document.getElementById("search"),scope=document.getElementById("scope");
const esc=x=>String(x??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const flat=g=>Array.isArray(g.sections)?g.sections.flatMap(flat):g.links||[];
const count=id=>data[id]?.reduce((n,g)=>n+flat(g).length,0)||0;
const groupCount=ids=>ids.some(id=>errors.has(id))||loading?null:ids.reduce((n,id)=>n+count(id),0);
const amount=n=>n===null?"":n+" "+(n===1?"recurso":"recursos");
function get(){const p=new URLSearchParams(location.search);return {s:names[p.get("s")]?p.get("s"):"root",g:p.has("g")?Number(p.get("g")):null,f:p.get("f")||"",q:p.get("q")||"",all:p.get("all")==="1"}}
function url(s,extra={}){const p=new URLSearchParams();if(s!=="root")p.set("s",s);for(const [k,v] of Object.entries(extra))if(v!==null&&v!==undefined&&v!=="")p.set(k,v);return location.pathname+(p.toString()?"?"+p.toString():"")}
function internal(s,label,extra={},cl=""){return '<a data-route class="'+cl+'" href="'+esc(url(s,extra))+'">'+esc(label)+'</a>'}
const actual=p=>new URL(p,ROOT).href;
function title(id){return names[id]+(years[id]?" · "+years[id]:"")}
function topicName(g,id){const names={"Campo gravitatorio":"Tema 1 · Campo gravitatorio","Vibraciones y ondas":"Tema 2 · Vibraciones y ondas","Interacción electromagnética":"Tema 3 · Interacción electromagnética","Física moderna":"Tema 5 · Física moderna"};return id==="fi2"?(names[g.name]||g.name):g.name}
function heading(t,desc=""){document.title=t+" · Antonio González García";return "<h1>"+esc(t)+"</h1>"+(desc?'<p class="intro">'+esc(desc)+"</p>":"")}
function stage(id,label,desc,ids){return '<a data-route class="stage" href="'+esc(url(id))+'"><h2><span class="arrow" aria-hidden="true">→</span>'+esc(label)+'</h2><p>'+esc(desc)+'</p><span class="count">'+esc(amount(groupCount(ids)))+'</span></a>'}
function row(s,label,meta=""){return '<li><a data-route class="resource" href="'+esc(url(s))+'"><span class="rname">'+esc(label)+'</span><span class="rmeta">'+esc(meta)+'</span><span class="arr" aria-hidden="true">→</span></a></li>'}
function resource(l,meta=""){let u;try{u=new URL(l.url);if(u.protocol!=="https:")return ""}catch{return ""}return '<li><a class="resource" href="'+esc(u.href)+'"><span class="rname">'+esc(l.name)+'</span><span class="rmeta">'+esc(meta||types[l.didactica]||"")+'</span><span class="arr" aria-hidden="true">→</span></a></li>'}
function list(ls,meta=""){return '<ul class="rows">'+ls.map(l=>resource(l,meta)).join("")+"</ul>"}
function sect(g){return (g.sections?g.sections.map(s=>'<section class="section"><h2>'+esc(s.name)+'</h2>'+sect(s)+"</section>").join(""):list(g.links||[]))}
function render(){
const st=get(),{s,g,f,q,all}=st;search.value=q;scope.checked=all;
const chain=[];let id=s;while(id){chain.unshift(id);id=parent[id]}const group=Number.isInteger(g)&&g>=0?data[s]?.[g]:null;
crumb.innerHTML=q?internal("root","Inicio")+'<span aria-hidden="true">/</span><span aria-current="page">Búsqueda</span>':chain.map((x,i)=>i===chain.length-1&&!group&&!f?'<span aria-current="page">'+esc(title(x))+'</span>':internal(x,title(x))).join('<span aria-hidden="true">/</span>')+(group?'<span aria-hidden="true">/</span><span aria-current="page">'+esc(topicName(group,s))+'</span>':f?'<span aria-hidden="true">/</span><span aria-current="page">'+esc(types[f]||"Función didáctica")+'</span>':"");
const back=q?internal("root","← Volver al inicio",{},"back"):group||f?internal(s,"← Volver a "+title(s),{},"back"):s!=="root"?internal(parent[s]||"root","← Volver a "+title(parent[s]||"root"),{},"back"):"";
document.getElementById("back").innerHTML=back;
document.querySelectorAll(".comparison a[data-variant]").forEach(a=>{a.href="../"+a.dataset.variant+"/"+location.search;if(a.dataset.variant===document.body.dataset.variant)a.setAttribute("aria-current","page")});
let html="";
if(q){html=heading("Resultados de búsqueda");const norm=x=>String(x||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();const words=norm(q).trim().split(/\s+/);let hits=[];for(const id of Object.keys(paths)){if(!all&&((!curriculum.includes(id)&&id!=="tools")||(fpbEnOtros&&id==="fpb2")))continue;for(const gr of data[id]||[])for(const l of flat(gr))if(words.every(w=>norm([l.name,gr.name,title(id),types[l.didactica]].join(" ")).includes(w)))hits.push({l,id,gr})}
html+='<p class="status" role="status">'+hits.length+' coincidencias'+(loading?' · Cargando catálogos…':'')+'</p><ul class="rows">'+hits.map(x=>resource(x.l,title(x.id)+" · "+topicName(x.gr,x.id))).join("")+"</ul>";if(!hits.length&&!loading)html+='<p>No se han encontrado recursos. Prueba con otro término.</p>';
}else if(s==="root"){
html=heading("Etapas educativas","Simulaciones, actividades interactivas y materiales de aprendizaje, organizados por etapa, curso y materia.");
html+='<div class="stages">'+stage("eso","Educación Secundaria Obligatoria","2.º, 3.º y 4.º ESO",curriculum.slice(0,7))+stage("bach","Bachillerato","1.º y 2.º Bachillerato",["fq1","fi2"])+(fpbEnOtros?"":stage("fpb2","Formación Profesional Básica","Geometría, volumen y estadística",["fpb2"]))+'</div><nav class="secondary" aria-label="Otros accesos">'+internal("tools","Herramientas transversales")+internal("otros","Otros recursos")+"</nav>";
}else if(s==="eso"||s==="bach"){
html=heading(names[s]);const groups=s==="eso"?[["2.º ESO",["fq2","mat2","tecnologia","ing2","fr2"]],["3.º ESO",["fq3"]],["4.º ESO",["fq4"]]]:[["1.º Bachillerato",["fq1"]],["2.º Bachillerato",["fi2"]]];
html+='<div class="directory">'+groups.map(([y,ids])=>'<section class="year"><h2>'+esc(y)+'</h2><ul class="rows">'+ids.map(x=>row(x,names[x],loading||errors.has(x)?"":amount(count(x)))).join("")+"</ul></section>").join("")+'</div>';
if(s==="bach")html+='<div class="extra"><a href="'+esc(actual("apuntes/fi2/"))+'">Apuntes de Física de 2.º de Bachillerato</a></div>';
}else if(s==="otros"){html=heading("Otros recursos",fpbEnOtros?"Formación Profesional Básica, recursos para el profesorado, organización del centro y otros proyectos.":"Recursos para el profesorado, la organización del centro y otros proyectos.");html+='<ul class="rows">'+(fpbEnOtros?["fpb2","cdd","equipo","departamento","varios"]:["cdd","equipo","departamento","varios"]).map(x=>row(x,names[x],loading||errors.has(x)?"":amount(count(x)))).join("")+"</ul>";
}else if(group){html=heading(topicName(group,s));html+='<p class="status">'+amount(flat(group).length)+"</p>"+sect(group);
}else if(f&&types[f]){const matches=(data[s]||[]).flatMap(flat).filter(l=>l.didactica===f);html=heading(types[f]);html+='<p class="status">'+amount(matches.length)+"</p>"+list(matches);
}else{
html=heading(title(s));if(s==="fi2")html+='<p class="extra"><a href="'+esc(actual("apuntes/fi2/"))+'">Consultar los apuntes de Física</a></p>';
if(!data[s]){html+='<p class="status '+(errors.has(s)?"error":"")+'" role="status">'+(errors.has(s)?"No se ha podido cargar este catálogo. Recarga la página para volver a intentarlo.":"Cargando catálogo…")+'</p>'}else{
html+='<p class="status">'+amount(count(s))+'</p><nav class="filter" aria-label="Clasificación"><a data-route href="'+esc(url(s))+'" aria-current="page">Por temas</a><a href="#funciones">Por función didáctica ↓</a></nav><div class="topics">'+data[s].map((gr,i)=>'<a data-route class="topic" href="'+esc(url(s,{g:i}))+'"><span class="tname">'+esc(topicName(gr,s))+'</span><span class="count">'+amount(flat(gr).length)+' →</span></a>').join("")+'</div><section class="section" id="funciones"><h2>Por función '+(["cdd","equipo","departamento","varios"].includes(s)?"":"didáctica")+'</h2><ul class="rows">'+Object.entries(types).map(([k,v])=>[k,v,data[s].flatMap(flat).filter(l=>l.didactica===k).length]).filter(x=>x[2]).map(([k,v,n])=>'<li><a data-route class="resource" href="'+esc(url(s,{f:k}))+'"><span class="rname">'+esc(v)+'</span><span class="rmeta">'+amount(n)+'</span><span class="arr" aria-hidden="true">→</span></a></li>').join("")+"</ul></section>";
}}
if(errors.size&&(q||s==="root"))html+='<p class="notice error" role="status">No se han podido cargar '+errors.size+' catálogos. Los recuentos pueden estar incompletos.</p>';
main.innerHTML=html; 
}
function go(href){history.pushState({}, "",href);render();window.scrollTo(0,0);main.focus({preventScroll:true})}
document.addEventListener("click",e=>{const a=e.target.closest("a[data-route]");if(a&&!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey&&e.button===0){e.preventDefault();go(a.href)}});
document.getElementById("searchform").addEventListener("submit",e=>{e.preventDefault();const q=search.value.trim();go(url("root",q?{q,all:scope.checked?"1":""}:{}))});
scope.addEventListener("change",()=>{const q=get().q;if(q)go(url("root",{q,all:scope.checked?"1":""}))});
window.addEventListener("popstate",render);
render();
Promise.all(Object.entries(paths).map(async([id,path])=>{try{const r=await fetch(actual(path+"/recursos.json"));if(!r.ok)throw Error(r.status);const j=await r.json();if(j.version!==1||!Array.isArray(j.groups))throw Error("Formato");data[id]=j.groups}catch(e){errors.add(id);console.warn(path,e)}})).then(()=>{loading=false;render()});
