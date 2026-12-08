/* Piloto FI2. Identidad por nombre curricular, no por posición en el catálogo. */
(()=>{
"use strict";
const main=document.getElementById("content");if(!main)return;
const script=document.currentScript;
const base=new URL("fi2/",script.src);
const themes={"fi2":{"label":"Física","color":"#07345B"},"t00":{"label":"Repaso de cinemática y dinámica","color":"#466678"},"t01":{"label":"Campo gravitatorio","color":"#514D86"},"t02":{"label":"Vibraciones y ondas","color":"#007C82"},"t03":{"label":"Interacción electromagnética","color":"#B74636"},"t04":{"label":"Óptica","color":"#90610B"},"t05":{"label":"Física moderna","color":"#603D73"}};
const normalize=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();
function themeId(s){const n=normalize(s);const k=n.match(/^tema\s*0?([0-5])\b/);if(k)return "t0"+k[1];if(/cinematica|dinamica|vectores/.test(n))return "t00";if(/gravit/.test(n))return "t01";if(/vibraciones|ondas/.test(n))return "t02";if(/electromagnet/.test(n))return "t03";if(/optica/.test(n))return "t04";if(/fisica moderna/.test(n))return "t05";return null}
function icon(id){const img=document.createElement("img");img.className="fi2-symbol";img.src=new URL(id+".svg",base).href;img.alt="";img.width=48;img.height=48;img.setAttribute("aria-hidden","true");return img}
function paint(el,id){el.dataset.fi2Symbol=id;el.style.setProperty("--fi2-color",themes[id].color);if(!el.querySelector(".fi2-symbol"))el.prepend(icon(id))}
function decorate(){
const p=new URLSearchParams(location.search),s=p.get("s");if(p.get("q"))return;
if(s==="bach"){for(const a of main.querySelectorAll(".year .resource[data-route]")){if(new URL(a.href,location.href).searchParams.get("s")==="fi2")paint(a,"fi2")}return}
if(s!=="fi2")return;
for(const a of main.querySelectorAll("a.resource:not([data-route])")){
const u=new URL(a.href,location.href);
if(u.origin===location.origin&&u.pathname.replace(/\/?(?:index\.html)?$/,"/")==="/iesmajuelo/bach/fi2/t02/modos_vibracion_cuerda/"){
a.href=new URL("pilotos/modos-vibracion/",script.src).href;
const meta=a.querySelector(".rmeta");if(meta)meta.textContent="Simulación · piloto C.2";
}}

const h=main.querySelector("h1");if(!h)return;
const id=p.has("g")?themeId(h.textContent):null;
const mark=id||"fi2";const stage=h.querySelector(".emblema");if(stage)stage.remove();h.classList.add("fi2-heading");paint(h,mark);
main.dataset.fi2Theme=mark;main.style.setProperty("--fi2-color",themes[mark].color);
for(const a of main.querySelectorAll(".topics .topic")){const name=a.querySelector(".tname");const t=themeId(name?.textContent);if(t)paint(a,t)}
}
new MutationObserver(()=>{if(new URLSearchParams(location.search).get("s")!=="fi2"){delete main.dataset.fi2Theme;main.style.removeProperty("--fi2-color")}decorate()}).observe(main,{childList:true});
decorate();
})();