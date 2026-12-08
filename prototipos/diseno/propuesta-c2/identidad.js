/* Complemento visual de C.2. El catálogo, sus rutas y los recursos no se alteran. */
(()=>{
"use strict";
const main=document.getElementById("content");
if(!main)return;
const areas={eso:"eso",fq2:"eso",fq3:"eso",fq4:"eso",ing2:"eso",fr2:"eso",mat2:"eso",tecnologia:"eso",bach:"bach",fq1:"bach",fi2:"bach",fpb2:"fpb2",tools:"tools",otros:"otros",cdd:"otros",equipo:"otros",departamento:"otros",varios:"otros"};
function symbol(id){const e=document.createElement("span");e.className="emblema emblema-"+id;e.setAttribute("aria-hidden","true");return e}
function areaOf(a){try{return areas[new URL(a.href,location.href).searchParams.get("s")]}catch{return null}}
function decorate(){
const p=new URLSearchParams(location.search), area=p.has("q")?null:areas[p.get("s")];document.body.dataset.area=area||"root";
for(const a of main.querySelectorAll(".stages .stage, .secondary a")){const id=areaOf(a);if(id&&!a.querySelector(".emblema"))a.prepend(symbol(id))}
if(p.get("s")==="otros"&&!p.has("q"))for(const a of main.querySelectorAll(".rows a[data-route]")){if(areaOf(a)==="fpb2"&&!a.querySelector(".emblema")){a.classList.add("fpb-entry");a.prepend(symbol("fpb2"))}}
const heading=main.querySelector("h1");if(heading&&area&&p.get("s")!=="fi2"&&!heading.querySelector(".emblema")){heading.classList.add("with-emblema");heading.prepend(symbol(area))}
}
new MutationObserver(decorate).observe(main,{childList:true});
decorate();
})();
