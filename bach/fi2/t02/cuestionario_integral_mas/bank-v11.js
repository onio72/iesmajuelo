const bank = function(){
const cats=["Magnitudes características","Comparación de ecuaciones","Comparación de gráficas","Lectura de gráficas","Equivalencia seno/coseno","Ecuaciones del mismo MAS","Identificación de símbolos","Identificación de fórmulas","Cinemática y simulación","Dinámica del MAS","Energía del MAS","Condiciones iniciales","Construcción de ecuaciones","Magnitudes máximas","Control de variables","Proyección del MCU y desfase"];
const cats7=cats.concat(["Fundamentos y tipos de movimiento","Velocidad en función de la elongación","Desfases y gráficas de x, v y a","Péndulo simple"]);
const cats11=cats7.map((s,i)=>i===6?'Magnitudes en expresiones matemáticas':s);
function catsFor(v){return v>=11?cats11:v>=7?cats7:cats}
const pi=Math.PI;
function rng(seed){let s=seed>>>0;return ()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return ((t^(t>>>14))>>>0)/4294967296}}
function sh(a,r){a=a.slice();for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function fmt(n){return String(Math.round((n+Number.EPSILON)*100)/100).replace("-","−")}
function eq(A,w,p,fn="sen"){return `x(t) = ${fmt(A)} ${fn}(${fmt(w)}t ${p<0?"−":"+"} ${fmt(Math.abs(p))})`}
function gcd(a,b){return b?gcd(b,a%b):Math.abs(a)}
function piFrac(n,d=4){if(n===0)return "0";let sign=n<0?"−":"";n=Math.abs(n);let g=gcd(n,d);n/=g;d/=g;return sign+(n===1?"":n)+"π"+(d===1?"":"/"+d)}
function exact(n){return String(Math.round(n*1000000)/1000000).replace("-","−")}
function motion(coef,fn,w,p,mode,d=4){let a=mode==="pi"?piFrac(w,d):exact(w),t=mode==="pi"&&a.includes("/")?"("+a+")t":a==="1"?"t":a+"t";return coef+" "+fn+"("+t+(p===0?"":(p<0?" − ":" + ")+(mode==="pi"?piFrac(Math.abs(p),d):exact(Math.abs(p))))+")"}
function sym(n,d,power){let sign=n<0?"−":"";n=Math.abs(n);let g=gcd(n,d);n/=g;d/=g;return sign+(n===1?"":n)+(power===2?"π²":"π")+(d===1?"":"/"+d)}
function gen(seed,index,attempt=0,version=11){
const cats=catsFor(version);
const cat=sh(cats.map((_,i)=>i),rng(seed^Math.imul(Math.floor(index/cats.length)+1,0x9e3779b1)))[index%cats.length];
const r=rng(seed^Math.imul(index+1,0x85ebca6b)^Math.imul(attempt+1,0xc2b2ae35));
const int=(a,b)=>a+Math.floor(r()*(b-a+1)), pick=a=>a[int(0,a.length-1)];
let A=int(1,20)/2,w=int(2,20)/2,p=int(-12,12)/4, B=A+int(1,8)/2,W=w+int(1,8)/2, P=p+int(1,8)/4;
let m=int(1,12),k=m*w*w, q={cat,type:"choice",visual:null};
function choice(stem,correct,wrong,why,visual=null){let opts=sh([correct,...wrong.filter(x=>x!==correct).filter((x,i,a)=>a.indexOf(x)===i)],r);return {...q,stem,opts,correct:opts.indexOf(correct),why,visual}}
function num(stem,val,unit,why,visual=null){return {...q,type:"number",stem,correct:version>=4?round2(val):Math.round(val*100)/100,unit,why,visual,...(version>=4?{exactValue:val}:{})}}
function tf(stem,truth,why,visual=null){return choice(stem,truth?"Verdadero":"Falso",[truth?"Falso":"Verdadero"],why,visual)}
function numericChoice(stem,val,wrong,unit,why,visual=null){let f=x=>fmt(x)+(unit?" "+unit:"");return choice(stem,f(val),wrong.map(f),why,visual)}
const graph=(curves)=>({kind:"graph",curves});
const metrics=[["amplitud",A,"m"],["frecuencia angular",w,"rad/s"],["fase inicial",p,"rad"],["frecuencia",w/(2*pi),"Hz"],["período",2*pi/w,"s"]];
const fn=pick(["sen","cos"]);

function family(tag,ids){let cycle=Math.floor(index/cats.length);return sh(ids,rng(seed^tag))[cycle%ids.length]}
function tagged(q,f){return {...q,subfamily:f}}
switch(cat){
case 0:{if(version>=7){
let mode=family(0x93aa21,["equation","cycles","omega"]);
if(mode==="cycles"){let n=int(2,30),t=pick([2,4,5,8,10,12,15,20]),what=pick(["frecuencia","frecuencia angular","período"]);return tagged(num("Un oscilador completa "+n+" oscilaciones en "+t+" s. Calcula "+(what==="período"?"el ":"la ")+what+".",what==="frecuencia"?n/t:what==="frecuencia angular"?2*pi*n/t:t/n,what==="frecuencia"?"Hz":what==="frecuencia angular"?"rad/s":"s","f = N/t; T = t/N; ω = 2πf."),"cycles")}
if(mode==="omega"){let n=int(1,20),what=pick(["frecuencia","período"]);return tagged(num("Un movimiento armónico simple tiene una frecuencia angular de "+piFrac(n,2)+" rad/s. Calcula "+(what==="período"?"el ":"la ")+what+".",what==="período"?4/n:n/4,what==="período"?"s":"Hz","T = 2π/ω; f = ω/(2π)."),"omega")}}if(version>=3){let mode=pick(["pi","decimal"]),ww=mode==="pi"?int(1,16):w,pp=mode==="pi"?int(0,7):p,omega=mode==="pi"?ww*pi/4:ww,phi=mode==="pi"?pp*pi/4:pp;let data=pick([["la amplitud",A,"m"],["la frecuencia angular",omega,"rad/s"],["la fase inicial",phi,"rad"],["la frecuencia",omega/(2*pi),"Hz"],["el período",2*pi/omega,"s"]]);return num("La ecuación de la elongación de un movimiento armónico simple, expresada en unidades del SI, es x(t) = "+motion(exact(A),fn,ww,pp,mode)+". Calcula "+data[0]+".",data[1],data[2],"Identifica A, ω y φ₀. f = ω/(2π), T = 2π/ω.");}let [n,v,u]=pick(metrics);return num(`La elongación, en el SI, viene dada por ${eq(A,w,p,fn)}. ¿Cuál es su ${n}?`,v,u,`${n}: ${fmt(v)} ${u}. Se identifica A, ω y φ₀; f = ω/(2π), T = 2π/ω.`)}
case 1:{if(version>=3){let mode=pick(["pi","decimal"]),ww=mode==="pi"?int(1,12):w,ww2=ww+(mode==="pi"?int(1,8):int(1,4)/2),pp=mode==="pi"?int(0,6):p,pp2=pp+(mode==="pi"?int(1,6):int(1,8)/4),kind=pick(["amplitud","frecuencia","frecuencia angular","período","fase inicial"]),higher=pick([true,false]);let values=sh([[A,ww,pp],[B,ww2,pp2]],r),j=kind==="amplitud"?0:kind==="fase inicial"?2:1,first=(values[0][j]>values[1][j])===(kind==="período"?!higher:higher);return choice("Las ecuaciones de elongación de dos movimientos armónicos simples, expresadas en unidades del SI, son: x₁(t) = "+motion(exact(values[0][0]),fn,values[0][1],values[0][2],mode)+"; x₂(t) = "+motion(exact(values[1][0]),fn,values[1][1],values[1][2],mode)+". ¿Cuál de los dos movimientos tiene "+(higher?"mayor":"menor")+" "+kind+"?","MAS "+(first?1:2),["MAS "+(first?2:1)],"Compara A, φ₀ o ω según corresponda; f aumenta con ω y T disminuye con ω.");}let kind=pick(["amplitud","frecuencia","frecuencia angular","período","fase inicial"]), higher=pick([true,false]);let values=sh([[A,w,p],[B,W,P]],r), correct=(kind==="período"?values[0][1]<values[1][1]:values[0][kind==="amplitud"?0:kind==="fase inicial"?2:1]>values[1][kind==="amplitud"?0:kind==="fase inicial"?2:1])===higher?0:1;return choice(`MAS 1: ${eq(...values[0],fn)}. MAS 2: ${eq(...values[1],fn)}. ¿Cuál tiene ${higher?"mayor":"menor"} ${kind}?`,"MAS "+(correct+1),["MAS "+(2-correct)],"Compara A, φ₀ o ω según corresponda; f aumenta con ω y T disminuye con ω.")}
case 2:{if(version>=6){
 const cycle=Math.floor(index/cats.length),metrics=["amplitud","período","frecuencia","frecuencia angular"],kind=sh(metrics,rng(seed^0x51c4d985))[cycle%4],higher=pick([true,false]);
 const vals=Array.from({length:15},(_,i)=>1+i/2),phases=[0,pi/4,pi/2,3*pi/4,pi,5*pi/4,3*pi/2,7*pi/4];
 let a=pick(vals),T=pick(vals),b=kind==="amplitud"?pick(vals.filter(x=>x!==a)):pick([a,a,...vals]),U=kind==="amplitud"?pick([T,T,...vals]):pick(vals.filter(x=>x!==T));
 const curves=sh([{A:a,T,p:pick(phases)},{A:b,T:U,p:pick(phases)}],r),prop=kind==="amplitud"?"A":"T",first=(curves[0][prop]>curves[1][prop])===(kind==="frecuencia"||kind==="frecuencia angular"?!higher:higher);
 return {...choice("En la gráfica se representa la elongación de dos movimientos armónicos simples en función del tiempo. ¿Cuál de los dos tiene "+(higher?"mayor":"menor")+" "+kind+"?",first?"Gráfica azul":"Gráfica roja",[first?"Gráfica roja":"Gráfica azul"],"La amplitud se lee en vertical y el período es el tiempo de una oscilación. f = 1/T; ω = 2π/T.",{kind:"graph",curves,grid:6,span:pick([2,2.5,3])}),graphMetric:kind};
}let T=int(2,5),U=T+int(1,3),a=int(2,6),b=a+int(1,4),kind=pick(["amplitud","período","frecuencia","frecuencia angular"]),higher=pick([true,false]),c=sh([{A:a,T:U,p:0},{A:b,T:T,p:pi/2}],r),key=kind==="amplitud"?"A":"T",first=(c[0][key]>c[1][key])===(kind==="frecuencia"||kind==="frecuencia angular"?!higher:higher);return choice(`Observa las dos gráficas de elongación frente al tiempo. ¿Cuál tiene ${higher?"mayor":"menor"} ${kind}?`,first?"Gráfica azul":"Gráfica roja",[first?"Gráfica roja":"Gráfica azul"],"La amplitud se lee en vertical; el período es el tiempo de una oscilación. f = 1/T y ω = 2π/T.",graph(c))}
case 3:{if(version>=6){
 const cycle=Math.floor(index/cats.length),metrics=["amplitud","período","frecuencia","frecuencia angular","elongación inicial"],kind=sh(metrics,rng(seed^0x6da85b39))[cycle%5];
 const values=Array.from({length:15},(_,i)=>1+i/2),amps=sh(values,rng(seed^0x2c8471ed)),periods=sh(values,rng(seed^0x9ea1f321)),j=cycle%15;
 const a=amps[j],T=periods[(j+Math.floor(cycle/15))%15],phase=pick(kind==="elongación inicial"?[0,pi/2,pi,3*pi/2]:[0,pi/4,pi/2,3*pi/4,pi,5*pi/4,3*pi/2,7*pi/4]);
 const v=kind==="amplitud"?a:kind==="período"?T:kind==="frecuencia"?1/T:kind==="frecuencia angular"?2*pi/T:a*Math.sin(phase),u=kind==="período"?"s":kind==="frecuencia"?"Hz":kind==="frecuencia angular"?"rad/s":"m",article=kind==="período"?"el":"la";
 return {...num("En la gráfica se representa la elongación de un movimiento armónico simple en función del tiempo. Calcula "+article+" "+kind+".",v,u,"A = "+fmt(a)+" m; T = "+fmt(T)+" s; f = 1/T; ω = 2π/T; x(0) = "+fmt(a*Math.sin(phase))+" m.",{kind:"graph",curves:[{A:a,T,p:phase}],grid:6,span:pick([2,2.5,3])}),graphMetric:kind};
}let a=int(1,8),T=int(2,8),phase=pick([0,pi/2,pi,3*pi/2]),kind=pick(["amplitud","período","frecuencia","frecuencia angular","elongación inicial"]),v=kind==="amplitud"?a:kind==="período"?T:kind==="frecuencia"?1/T:kind==="frecuencia angular"?2*pi/T:a*Math.sin(phase),u=kind==="período"?"s":kind==="frecuencia"?"Hz":kind==="frecuencia angular"?"rad/s":"m";return num(`Lee la gráfica de x frente a t. Calcula ${kind==="elongación inicial"?"la elongación inicial":"el valor de "+kind}.`,v,u,`A = ${a} m; T = ${T} s; f = 1/T; ω = 2π/T; x(0) = ${fmt(a*Math.sin(phase))} m.`,graph([{A:a,T,p:phase}]))}
case 4:{if(version>=4){
  const cycle=Math.floor(index/cats.length);
  const combinations=sh([["sen","cos"],["cos","sen"],["sen","sen"],["cos","cos"]],rng(seed^0x4c3f4a19));
  const [first,second]=combinations[cycle%4];
  const base=first===second?0:first==="sen"?-2:2;
  const equivalent=diff=>((diff-base)%8+8)%8===0;
  const trueOffsets=first===second?[0,-8,8,-16,16]:base===-2?[-2,6,-10,14]:[2,-6,10,-14];
  const falseOffsets=[-16,-12,-10,-8,-6,-4,-3,-2,-1,0,1,2,3,4,6,8,10,12,16].filter(d=>!equivalent(d));
  const truth=pick([true,false]);
  const fault=truth?"none":pick(["phase","phase","phase","amplitude","frequency"]);
  let omega=int(1,20),phase=int(-12,12),offset=pick(fault==="phase"?falseOffsets:trueOffsets),phase2=phase+offset;
  let amp2=fault==="amplitude"?A+int(1,8)/2:A,omega2=fault==="frequency"?omega+int(1,6):omega;
  let why="Para que ambas ecuaciones representen la misma elongación, deben tener la misma amplitud y frecuencia angular. ";
  why+=first===second?"Si ambas funciones son "+(first==="sen"?"seno":"coseno")+", sus fases deben diferir en un múltiplo entero de 2π. ":first==="sen"?"sen θ = cos(θ − π/2); las fases del coseno equivalentes son −π/2 + 2nπ respecto al seno. ":"cos θ = sen(θ + π/2); las fases del seno equivalentes son π/2 + 2nπ respecto al coseno. ";
  why+="En este caso, Δφ = "+piFrac(offset)+". "+(fault==="amplitude"?"Las amplitudes son diferentes.":fault==="frequency"?"Las frecuencias angulares son diferentes.":truth?"Se cumple la condición de equivalencia.":"No se cumple la condición de equivalencia.");
  return tf("Las ecuaciones x₁(t) = "+motion(exact(A),first,omega,phase,"pi")+" y x₂(t) = "+motion(exact(amp2),second,omega2,phase2,"pi")+" describen la misma elongación en todos los instantes.",truth,why);
}if(version>=3){let omega=int(1,16),phase=int(0,7),first=pick(["sen","cos"]),second=first==="sen"?"cos":"sen",truth=pick([true,false]),delta=first==="sen"?-2:2,offset=truth?delta:pick([0,-delta,delta+1,delta-1,4]),phase2=((phase+offset)%8+8)%8;return tf("Las ecuaciones x₁(t) = "+motion(exact(A),first,omega,phase,"pi")+" y x₂(t) = "+motion(exact(A),second,omega,phase2,"pi")+" describen la misma elongación en todos los instantes.",truth,"sen θ = cos(θ − π/2) y cos θ = sen(θ + π/2). Las fases equivalentes pueden diferir en 2π; aquí "+(truth?"se cumple":"no se cumple")+" la identidad correspondiente.");}let shift=pick([-1,1]),truth=shift===-1;return tf(`Las expresiones x₁ = ${fmt(A)} sen(${fmt(w)}t + (${fmt(p)})) y x₂ = ${fmt(A)} cos(${fmt(w)}t + (${fmt(p)}) ${shift===1?"+":"−"} π/2) describen el mismo MAS.`,truth,"sen θ = cos(θ − π/2). El desplazamiento de fase con el signo contrario invierte la elongación.")}
case 5:{if(version>=7){
if(family(0x51921,["verify","derive"])==="derive"){let kind=pick(["velocidad","aceleración","fuerza recuperadora"]),arg="(ωt + φ₀)",f=fn,g=f==="sen"?"cos":"sen",main=kind==="velocidad"?(f==="sen"?"":"−")+"Aω "+g+arg:kind==="aceleración"?"−Aω² "+f+arg:"−mAω² "+f+arg;
let wrong=kind==="velocidad"?[ "Aω "+f+arg,(f==="sen"?"−":"")+"Aω "+g+arg,"−Aω² "+f+arg]:[main.slice(1),kind==="aceleración"?"−Aω² "+g+arg:"−mAω² "+g+arg,kind==="aceleración"?"−Aω "+f+arg:"−mAω "+f+arg];
return tagged(choice("Un oscilador de masa m tiene una elongación x(t) = A "+f+arg+". ¿Cuál es la expresión de la "+kind+" en función del tiempo?",main,wrong,"Deriva x(t) para obtener v(t) y dos veces para a(t); F = ma."),"derive")}}if(version>=3){let mode=pick(["pi","decimal"]),ww=mode==="pi"?int(1,16):w,pp=mode==="pi"?int(0,7):p,type=pick(["v","a","F"]),fault=pick([0,0,0,1,2,3]),ww2=fault===1?ww+(mode==="pi"?2:1):ww,pp2=fault===3?pp+(mode==="pi"?1:.5):pp,df=type==="v"?(fn==="sen"?"cos":"sen"):fn,sign=type==="v"?(fn==="sen"?1:-1):-1,power=type==="v"?1:2,fac=type==="F"?m:1;function coef(wv,sg){return mode==="pi"?sym(sg*fac*Math.round(A*2)*Math.pow(wv,power),2*Math.pow(4,power),power):exact(sg*fac*A*Math.pow(wv,power))}return tf((type==="F"?"La masa del oscilador es de "+m+" kg. ":"")+"Las ecuaciones x(t) = "+motion(exact(A),fn,ww,pp,mode)+" y "+type+"(t) = "+motion(coef(ww2,fault===2?-sign:sign),df,ww2,pp2,mode)+" corresponden al mismo movimiento armónico simple.",fault===0,"v = dx/dt, a = d²x/dt² y F = ma. La expresión correcta es "+type+"(t) = "+motion(coef(ww,sign),df,ww,pp,mode)+".");}let type=pick(["v","a"]),fault=int(0,3),ww=fault===1?w+1:w,am=type==="v"?A*w:-A*w*w,coef=fault===2?-am:am,pp=fault===3?p+1:p;return tf(`Las ecuaciones ${eq(A,w,p)} y ${type}(t) = ${fmt(coef)} ${type==="v"?"cos":"sen"}(${fmt(ww)}t + (${fmt(pp)})) corresponden al mismo MAS.`,fault===0,`Derivando se obtiene v = ${fmt(A*w)} cos(${fmt(w)}t + (${fmt(p)})) y a = ${fmt(-A*w*w)} sen(${fmt(w)}t + (${fmt(p)})).`)}
case 6:{if(version>=11){
 const id=family(0x5f7931,Array.from({length:30},(_,i)=>i));
 const S=(s,label)=>({s,label}), F=(n,d)=>({frac:[n,d]}), R=a=>({root:a}), half=F(["1"],["2"]);
 const x=S("x","Elongación"),amp=S("A","Amplitud"),om=S("ω","Frecuencia angular"),t=S("t","Tiempo"),p0=S("φ₀","Fase inicial"),vel=S("v","Velocidad"),acc=S("a","Aceleración"),T=S("T","Período"),freq=S("f","Frecuencia"),force=S("F","Fuerza recuperadora"),kk=S("k","Constante elástica"),mass=S("m","Masa"),Ec=S("E꜀","Energía cinética"),Ep=S("Eₚ","Energía potencial elástica"),Em=S("Eₘ","Energía mecánica"),L=S("L","Longitud del péndulo"),g=S("g","Aceleración de la gravedad");
 // Use a standard subscript c glyph drawn as a separate smaller character by the renderer.
 Ec.s="E_c";
 const trig=pick(["sen","cos"]),other=trig==="sen"?"cos":"sen",arg=["(",om,t," + ",p0,")"];
 let parts,context="Movimiento armónico simple.";
 switch(id){
 case 0:parts=[x," = ",amp," "+trig,...arg];break;
 case 1:parts=[vel," = ",trig==="sen"?"":"−",amp,om," "+other,...arg];break;
 case 2:parts=[acc," = −",amp,om,"² "+trig,...arg];break;
 case 3:parts=[acc," = −",om,"²",x];break;
 case 4:parts=[S("v_máx","Rapidez máxima")," = ",amp,om];break;
 case 5:parts=[S("a_máx","Módulo máximo de la aceleración")," = ",amp,om,"²"];break;
 case 6:parts=[vel," = ±",om,R([amp,"² − ",x,"²"])];break;
 case 7:parts=[S("φ","Fase")," = ",om,t," + ",p0];break;
 case 8:parts=[om," = ",F(["2π"],[T])];break;
 case 9:parts=[om," = 2π · ",freq];break;
 case 10:parts=[freq," = ",F([S("N","Número de oscilaciones completas")],[S("t","Tiempo transcurrido")])];context="N oscilaciones completas en un intervalo de tiempo.";break;
 case 11:parts=[T," = ",F(["1"],[freq])];break;
 case 12:parts=[force," = −",kk,x];break;
 case 13:parts=[force," = −",mass,om,"²",x];break;
 case 14:parts=[kk," = ",mass,om,"²"];break;
 case 15:parts=[om," = ",R([F([kk],[mass])])];break;
 case 16:parts=[T," = 2π",R([F([mass],[kk])])];break;
 case 17:parts=[S("F_máx","Módulo máximo de la fuerza")," = ",kk,amp];break;
 case 18:parts=[acc," = −",F([kk],[mass]),x];break;
 case 19:parts=[Ec," = ",half,mass,vel,"²"];break;
 case 20:parts=[Ep," = ",half,kk,x,"²"];break;
 case 21:parts=[Em," = ",half,kk,amp,"²"];break;
 case 22:parts=[Em," = ",half,mass,om,"²",amp,"²"];break;
 case 23:parts=[Ec," = ",half,kk,"(",amp,"² − ",x,"²)"];break;
 case 24:parts=[Em," = ",Ec," + ",Ep];break;
 case 25:parts=[Ec," = ",half,mass,amp,"²",om,"² "+other+"²",...arg];context="Oscilador masa-muelle ideal. Se toma x(t) = A "+trig+"(ωt + φ₀). La energía potencial es nula en el equilibrio.";break;
 case 26:parts=[Ep," = ",half,kk,amp,"² "+trig+"²",...arg];context="Oscilador masa-muelle ideal. Se toma x(t) = A "+trig+"(ωt + φ₀). La energía potencial es nula en el equilibrio.";break;
 case 27:parts=[T," = 2π",R([F([L],[g])])];break;
 case 28:parts=[om," = ",R([F([g],[L])])];break;
 case 29:parts=[freq," = ",F(["1"],["2π"]),R([F([g],[L])])];break;
 }
 if(id>=12&&id<=18)context="Oscilador masa-muelle ideal.";
 if(id>=19&&id<=24)context="Oscilador masa-muelle ideal. Se toma la energía potencial nula en el equilibrio.";
 if(id>=27)context="Péndulo simple en la aproximación de pequeñas oscilaciones.";
 // Mark only the first occurrence of a repeated magnitude.
 parts=JSON.parse(JSON.stringify(parts));let targets=[],seenLabels=new Set();
 function scan(a){for(let z of a){if(typeof z==="string")continue;if(z.frac)z.frac.forEach(scan);else if(z.root)scan(z.root);else if(!seenLabels.has(z.label)){seenLabels.add(z.label);z.id=targets.length;targets.push(z)}else z.repeat=true}}
 scan(parts);
 function plain(a){return a.map(z=>typeof z==="string"?z:z.frac?"("+plain(z.frac[0])+")/("+plain(z.frac[1])+")":z.root?"√("+plain(z.root)+")":z.s).join("")}
 const opts=sh(targets.map(z=>z.label),r),rows=targets.map(z=>z.s);
 return {...q,type:"formulaLabels",stem:context+" Identifica las magnitudes que intervienen en la expresión. Coloca cada etiqueta en su recuadro. Todas las correspondencias deben ser correctas.",parts,expression:plain(parts),rows,opts,correct:targets.map(z=>opts.indexOf(z.label)).join(""),why:targets.map(z=>z.s+" → "+z.label).join("; "),formulaFamily:id};
}let forms=[["E_c = ½ m ω²(A² − x²)",[["E_c","Energía cinética"],["m","Masa"],["ω","Frecuencia angular"],["A","Amplitud"],["x","Elongación"]]],["a = −Aω² sen(ωt + φ₀)",[["a","Aceleración"],["A","Amplitud"],["ω","Frecuencia angular"],["t","Tiempo"],["φ₀","Fase inicial"]]],["f = 1/T",[["f","Frecuencia"],["T","Período"]]],["E_c máx = ½ mω²A²",[["E_c máx","Energía cinética máxima"],["m","Masa"],["ω","Frecuencia angular"],["A","Amplitud"]]],["F = −kx",[["F","Fuerza recuperadora"],["k","Constante elástica"],["x","Elongación"]]]];let [formula,pairs]=pick(forms),[symbol,label]=pick(pairs);let a=choice(`En la fórmula ${formula}, identifica el símbolo ${symbol}. Arrastra la etiqueta correcta al recuadro o selecciónala con el teclado.`,label,sh(pairs.filter(x=>x[0]!==symbol).map(x=>x[1]),r).slice(0,3),`${symbol}: ${label}.`);return {...a,type:"drag",symbol}}
case 7:{if(version>=5){
 const cycle=Math.floor(index/cats.length),sine=(cycle+(seed&1))%2===0,f=sine?"sen":"cos",g=sine?"cos":"sen",arg="(ωt + φ₀)";
 const pairs=[
 [["A "+f+arg],"Elongación en función del tiempo"],
 [[(sine?"":"−")+"Aω "+g+arg],"Velocidad en función del tiempo"],
 [["−Aω² "+f+arg],"Aceleración en función del tiempo"],
 [["−mAω² "+f+arg],"Fuerza recuperadora en función del tiempo"],
 [["½ kA² "+f+"²"+arg],"Energía potencial en función del tiempo"],
 [["½ mA²ω² "+g+"²"+arg],"Energía cinética en función del tiempo"],
 [["√(k/m)","2πω/(2π)","2πf"].filter(x=>x!=="2πω/(2π)"),"Frecuencia angular"],
 [["2π√(m/k)","2π/ω","1/f"],"Período"],
 [["½ k(A² − x²)","½ mω²(A² − x²)"],"Energía cinética en función de la elongación"],
 [["½ kx²","½ mω²x²"],"Energía potencial en función de la elongación"],
 [["½ kA²","½ mω²A²"],"Energía mecánica (igual a las energías máximas)"],
 [["1/T","ω/(2π)"],"Frecuencia"],
 [["Aω"],"Rapidez máxima"],
 [["Aω²"],"Módulo máximo de la aceleración"],
 [["kA","mAω²"],"Módulo máximo de la fuerza recuperadora"],
 [["ωt + φ₀"],"Fase del movimiento"],
 [["−ω²x","−kx/m"],"Aceleración en función de la elongación"],
 [["−kx","−mω²x"],"Fuerza recuperadora en función de la elongación"]
 ];
 const deckR=rng(seed^0x391ec0f1),ids=sh(pairs.map((_,i)=>i),deckR),first=[];
 for(let i=0;i<ids.length;i+=3)first.push(ids.slice(i,i+3));
 const canonical=a=>a.slice().sort((x,y)=>x-y).join(",");
 const initial=new Set(first.map(canonical)),rest=[];
 for(let i=0;i<pairs.length;i++)for(let j=i+1;j<pairs.length;j++)for(let k=j+1;k<pairs.length;k++)if(!initial.has(canonical([i,j,k])))rest.push([i,j,k]);
 const deck=first.concat(sh(rest,deckR)),trip=deck[cycle%deck.length],sel=sh(trip,r).map(i=>[pick(pairs[i][0]),pairs[i][1]]),opts=sh(sel.map(x=>x[1]),r);
 return {...q,type:"match",stem:"Un oscilador masa-muelle ideal tiene una elongación dada por x(t) = A "+f+arg+". La energía potencial se toma nula en el equilibrio. Empareja cada expresión con la magnitud que representa. Las tres correspondencias deben ser correctas.",rows:sel.map(x=>x[0]),opts,correct:sel.map(x=>opts.indexOf(x[1])).join(""),why:sel.map(x=>x.join(" → ")).join("; "),family:"match",triplet:canonical(trip)};
}if(version>=3){let sine=pick([true,false]),f=sine?"sen":"cos",g=sine?"cos":"sen",arg="(ωt + φ₀)",pairs=[["A "+f+arg,"Elongación en función del tiempo"],[(sine?"":"−")+"Aω "+g+arg,"Velocidad en función del tiempo"],["−Aω² "+f+arg,"Aceleración en función del tiempo"],["−mAω² "+f+arg,"Fuerza recuperadora en función del tiempo"],["½ kA² "+f+"²"+arg,"Energía potencial en función del tiempo"],["½ mA²ω² "+g+"²"+arg,"Energía cinética en función del tiempo"],["√(k/m)","Frecuencia angular"],["2π√(m/k)","Período"],["½ k(A² − x²)","Energía cinética en función de la elongación"],["½ kx²","Energía potencial en función de la elongación"],["½ kA²","Energía mecánica (igual a las energías máximas)"]];let sel=sh(pairs,r).slice(0,3),opts=sh(sel.map(x=>x[1]),r);return {...q,type:"match",stem:"Un oscilador masa-muelle ideal tiene una elongación dada por x(t) = A "+f+arg+". La energía potencial se toma nula en el equilibrio. Empareja cada expresión con la magnitud que representa. Las tres correspondencias deben ser correctas.",rows:sel.map(x=>x[0]),opts,correct:sel.map(x=>opts.indexOf(x[1])).join(""),why:sel.map(x=>x.join(" → ")).join("; ")};}let pairs=[["A sen(ωt + φ₀)","Elongación en función del tiempo"],["Aω cos(ωt + φ₀)","Velocidad en función del tiempo"],["−Aω² sen(ωt + φ₀)","Aceleración en función del tiempo"],["−mAω² sen(ωt + φ₀)","Fuerza en función del tiempo"],["½ kA² sen²(ωt + φ₀)","Energía potencial en función del tiempo"],["½ mA²ω² cos²(ωt + φ₀)","Energía cinética en función del tiempo"],["√(k/m)","Frecuencia angular"],["2π√(m/k)","Período"],["½ k(A² − x²)","Energía cinética en función de x"],["½ kx²","Energía potencial en función de x"],["E_c + E_p = ½ kA²","Energía mecánica constante"],["E_p,máx = ½ kA²","Energía potencial máxima"],["E_c,máx = ½ mω²A²","Energía cinética máxima"]];let sel=sh(pairs,r).slice(0,3),opts=sh(sel.map(x=>x[1]),r);return {...q,type:"match",stem:"Empareja cada fórmula con la magnitud que representa. Se concede un acierto si las tres correspondencias son correctas.",rows:sel.map(x=>x[0]),opts,correct:sel.map(x=>opts.indexOf(x[1])).join(""),why:sel.map(x=>x.join(" → ")).join("; ")}}
case 8:{if(version>=5){
 const cycle=Math.floor(index/cats.length),families=sh(["direction","positionEnergy","relationships","variation","positionMagnitude","comparison"],rng(seed^0x712ca40d)),family=families[cycle%families.length];
 const place=pick(["P","Q","R"]),side=pick(["P","R"]),direction=pick([-1,1]),dirText=direction>0?"derecha":"izquierda";
 const visual={kind:"sim",A:int(2,6),T:int(3,8),dir:direction,at:place};
 const intro="En el simulador, un objeto unido a un muelle ideal oscila entre los extremos P y R. Q es la posición de equilibrio. ";
 const energyRef=" Se toma la energía potencial nula en el equilibrio.";
 const why="En los extremos, la rapidez y la energía cinética son nulas; el módulo de la aceleración, de la fuerza recuperadora y la energía potencial son máximos. En el equilibrio ocurre lo contrario. La energía mecánica permanece constante.";
 const levels=["Máximo","Nulo","Intermedio"];
 function ask(stem,answer,options,reason,v){return {...choice(stem,answer,options.filter(x=>x!==answer),reason,v),family}}
 if(family==="direction"){
  let kind=pick(["velocidad","aceleración","fuerza recuperadora"]),sign=kind==="velocidad"?(place==="Q"?direction:0):place==="P"?1:place==="R"?-1:0;
  let answer=sign===0?"Nula":sign>0?"Hacia la derecha":"Hacia la izquierda";
  return ask(intro+(kind==="velocidad"&&place==="Q"?"El objeto pasa por Q hacia la "+dirText+". ":"")+"¿Cuál es el sentido de la "+kind+" al encontrarse en "+place+"?",answer,["Hacia la izquierda","Nula","Hacia la derecha"],why,visual);
 }
 if(family==="positionEnergy"){
  let kind=pick(["cinética","potencial","mecánica"]),answer=kind==="mecánica"?"Igual a la energía mecánica total":kind==="cinética"?(place==="Q"?"Igual a la energía mecánica total":"Nula"):(place==="Q"?"Nula":"Igual a la energía mecánica total");
  return ask(intro+energyRef+" ¿Qué valor tiene la energía "+kind+" cuando el objeto se encuentra en "+place+"?",answer,["Nula","Igual a la mitad de la energía mecánica total","Igual a la energía mecánica total"],why,visual);
 }
 if(family==="relationships"){
  let conditions=[["el módulo de la elongación es máximo","end"],["la rapidez es máxima","eq"],["el módulo de la aceleración es máximo","end"],["la fuerza recuperadora es nula","eq"],["la energía cinética es máxima","eq"],["la energía potencial es máxima","end"],["la elongación es nula","eq"],["la velocidad es nula","end"]];
  let [condition,where]=pick(conditions),eq=where==="eq",groups=[["módulo de la elongación",eq?0:1,0],["rapidez",eq?1:0,1],["módulo de la aceleración",eq?0:1,2],["módulo de la fuerza recuperadora",eq?0:1,3],["energía cinética",eq?1:0,4],["energía potencial",eq?0:1,5]];
  const excludes=condition.includes("elongación")?0:condition.includes("rapidez")||condition.includes("velocidad")?1:condition.includes("aceleración")?2:condition.includes("fuerza")?3:condition.includes("cinética")?4:5;
  let [target,isMax]=pick(groups.filter(x=>x[2]!==excludes)),fem=["rapidez","energía cinética","energía potencial"].includes(target),options=fem?["Máxima","Nula","Intermedia"]:levels;
  return ask("Un objeto realiza un movimiento armónico simple. Se toma la energía potencial nula en la posición de equilibrio. Cuando "+condition+", ¿qué valor tiene "+(fem?"la ":"el ")+target+"?",options[isMax?0:1],options,why,null);
 }
 if(family==="variation"){
  let toward=pick([true,false]),from=toward?side:"Q",to=toward?"Q":side,kind=pick(["rapidez","módulo de la aceleración","módulo de la fuerza recuperadora","energía cinética","energía potencial","energía mecánica"]),increase=kind==="rapidez"||kind==="energía cinética",answer=kind==="energía mecánica"?"Permanece constante":increase===toward?"Aumenta":"Disminuye",dir=from==="P"||to==="R"?1:-1;
  return ask(intro+energyRef+" Mientras el objeto se desplaza de "+from+" hacia "+to+", ¿cómo varía "+(["rapidez","energía cinética","energía potencial","energía mecánica"].includes(kind)?"la ":"el ")+kind+"?",answer,["Aumenta","Disminuye","Permanece constante"],"Al acercarse al equilibrio disminuyen |x|, |a|, |F| y Ep, mientras aumentan la rapidez y Ec. Al alejarse sucede lo contrario. Em se conserva.",{...visual,dir,at:from});
 }
 if(family==="positionMagnitude"){
  let kind=pick(["rapidez","módulo de la aceleración","módulo de la fuerza recuperadora","módulo de la elongación"]),eq=place==="Q",rapid=kind==="rapidez",isMax=rapid===eq,options=rapid?["Máxima","Nula","Intermedia"]:levels;
  return ask(intro+"¿Qué valor tiene "+(rapid?"la ":"el ")+kind+" cuando el objeto pasa por "+place+"?",options[isMax?0:1],options,why,visual);
 }
 let mode=pick(["directions","energyFraction","energyEquality","speedChange"]);
 if(mode==="directions"){
  let toward=pick([true,false]),from=toward?side:"Q",to=toward?"Q":side,kind=pick(["aceleración","fuerza recuperadora"]),dir=from==="P"||to==="R"?1:-1;
  return ask(intro+"Durante el desplazamiento de "+from+" hacia "+to+", sin considerar los extremos de ese recorrido, ¿qué relación hay entre los sentidos de la velocidad y la "+kind+"?",toward?"Mismo sentido":"Sentidos opuestos",["Mismo sentido","Sentidos opuestos","Una de las dos es nula"],"La aceleración y la fuerza siempre apuntan hacia el equilibrio. La velocidad apunta en el sentido del movimiento.",{...visual,dir,at:from});
 }
 if(mode==="energyFraction"){
  let kind=pick(["cinética","potencial"]),sign=pick([-1,1]),x=sign>0?"A/2":"−A/2";
  return ask("Un oscilador masa-muelle ideal se encuentra en una posición de elongación "+x+". Se toma la energía potencial nula en el equilibrio. ¿Qué fracción de su energía mecánica es energía "+kind+"?",kind==="cinética"?"3/4":"1/4",["1/4","1/2","3/4","1"],"Ep/Em = x²/A² = 1/4 y Ec/Em = 1 − 1/4 = 3/4.",null);
 }
 if(mode==="energyEquality"){
  return ask("En un oscilador masa-muelle ideal, con energía potencial nula en el equilibrio, ¿para qué módulo de la elongación coinciden la energía cinética y la potencial?","A/√2",["A/2","A/√2","A","0"],"½k x² = ½k(A² − x²), de donde |x| = A/√2.",null);
 }
 let toward=pick([true,false]),from=toward?side:"Q",to=toward?"Q":side;
 return ask(intro+"Al desplazarse de "+from+" hacia "+to+", ¿el objeto aumenta o disminuye su rapidez?",toward?"Aumenta":"Disminuye",["Aumenta","Disminuye","Permanece constante"],"El objeto aumenta su rapidez al acercarse al equilibrio y la disminuye al alejarse.",{...visual,dir:from==="P"||to==="R"?1:-1,at:from});
}let part=int(0,4),moving=pick([-1,1]),kind=pick(["velocidad","aceleración","fuerza","rapidez"]),pos=pick([-1,0,1]),at=pos===-1?"P":pos===0?"Q":"R",val=kind==="velocidad"?(pos!==0?0:moving):kind==="rapidez"?(pos!==0?0:1):-pos;let visual={kind:"sim",A:int(2,6),T:int(3,8),dir:moving,at};if(part>=3){let from=pick(["P","R"]),sign=from==="P"?1:-1;return choice(`Observa la simulación. Cuando la masa se desplaza desde ${from} hacia Q, sin llegar a Q, ¿qué relación existe entre los sentidos de la velocidad y la aceleración?`,"Mismo sentido",["Sentidos opuestos","La aceleración es nula","La velocidad es nula"],"Al acercarse al equilibrio, la aceleración recuperadora tiene el mismo sentido que la velocidad.",{...visual,dir:sign,at:from})}let answer=kind==="rapidez"?(val?"Máxima":"Nula"):val===0?"Nula":val>0?"Hacia la derecha":"Hacia la izquierda";let options=kind==="rapidez"?["Máxima","Nula","Intermedia"]:["Nula","Hacia la derecha","Hacia la izquierda"];return choice(`La masa oscila entre P y R, con equilibrio en Q. ${pos===0&&kind==="velocidad"?`Cruza Q hacia la ${moving>0?"derecha":"izquierda"}. `:""}¿Cómo es la ${kind} en ${at}?`,answer,options.filter(x=>x!==answer),"En los extremos v = 0 y |a| es máxima; en el equilibrio |v| es máxima y a = F = 0. La aceleración y la fuerza apuntan hacia Q.",visual)}
case 9:{if(version>=7){
let mode=family(0x1af52,["numeric","laws","force"]);
if(mode==="laws")return tagged(choice("¿Qué leyes permiten deducir directamente la ecuación a = −(k/m)x para un oscilador masa-muelle ideal?","La segunda ley de Newton y la ley de Hooke",["La conservación de la cantidad de movimiento y la ley de Hooke","La ley de gravitación universal y la primera ley de Newton","La conservación de la energía y la ley de Coulomb"],"F = ma y F = −kx; por tanto a = −kx/m."),"laws");
if(mode==="force"){let kind=pick([0,1]);return tagged(kind===0?choice("En un MAS, fuera de la posición de equilibrio, ¿qué relación existe entre el vector fuerza recuperadora y el vector elongación?","Tienen sentidos opuestos",["Tienen el mismo sentido","Son perpendiculares","La fuerza tiene siempre el mismo sentido"],"F = −kx, con k > 0."):choice("¿Qué propiedad debe tener una fuerza para producir un MAS alrededor de una posición de equilibrio?","Ser proporcional a la elongación y de sentido opuesto",["Ser constante y apuntar hacia el equilibrio","Ser proporcional a la velocidad","Tener siempre el sentido de la velocidad"],"La condición es F = −kx con k > 0."),"force")}}if(version>=3){let what=pick(["fuerza","constante","frecuencia angular","aceleración"]),x=pick([-1,1])*A/2,kv=Number(k.toFixed(2)),s="Un oscilador de masa "+exact(m)+" kg está unido a un muelle ideal de constante elástica "+exact(kv)+" N/m. ";if(what==="fuerza")return num(s+"Calcula la componente de la fuerza recuperadora cuando la elongación es de "+exact(x)+" m.",-kv*x,"N","F = −kx.");if(what==="constante")return num("Un oscilador de masa "+exact(m)+" kg realiza un MAS con una frecuencia angular de "+exact(w)+" rad/s. Calcula la constante elástica del muelle.",m*w*w,"N/m","k = mω².");if(what==="aceleración")return num(s+"Calcula la componente de la aceleración cuando la elongación es de "+exact(x)+" m.",-kv*x/m,"m/s²","a = −kx/m.");return num(s+"Calcula la frecuencia angular de su movimiento.",Math.sqrt(kv/m),"rad/s","ω = √(k/m).");}let what=pick(["fuerza","constante","frecuencia","aceleración"]),x=pick([-1,1])*A/2;let s=`Un oscilador de masa ${fmt(m)} kg está unido a un muelle ideal de constante ${fmt(k)} N/m. `;if(what==="fuerza")return num(s+`Calcula la fuerza recuperadora cuando x = ${fmt(x)} m.`, -k*x,"N","F = −kx.");if(what==="constante")return num(`Un oscilador de masa ${fmt(m)} kg tiene frecuencia angular ${fmt(w)} rad/s. Calcula k.`,k,"N/m","k = mω².");if(what==="aceleración")return num(s+`Calcula la aceleración cuando x = ${fmt(x)} m.`,-w*w*x,"m/s²","a = −kx/m = −ω²x.");return num(s+"Calcula ω.",w,"rad/s","ω = √(k/m).")}
case 10:{if(version>=3){let x=A*pick([0,.5,1,-.5,-1]),kv=Number(k.toFixed(2)),E=.5*kv*A*A,Ep=.5*kv*x*x,Ec=.5*kv*(A*A-x*x),kind=pick(["cinética","potencial","mecánica","cinética máxima","potencial máxima","cualitativa"]);if(kind==="cualitativa"){let point=pick(["extremos","equilibrio"]),ans=point==="equilibrio"?"Cinética":"Potencial";return choice("En un MAS ideal, tomando la energía potencial nula en el equilibrio, ¿qué energía coincide con la energía mecánica al pasar por "+(point==="extremos"?"los extremos":"el equilibrio")+"?",ans,[ans==="Cinética"?"Potencial":"Cinética","Ninguna de las dos"],"En el equilibrio x = 0 y Ep = 0; en los extremos v = 0 y Ec = 0.")}let intro="Un objeto unido a un muelle ideal de constante elástica "+exact(kv)+" N/m realiza un movimiento armónico simple de amplitud "+exact(A)+" m. ";if(kind==="cinética"||kind==="potencial")return num(intro+"Calcula su energía "+kind+" cuando su elongación es de "+exact(x)+" m."+(kind==="potencial"?" Toma como referencia de energía potencial nula la posición de equilibrio.":""),kind==="cinética"?Ec:Ep,"J",kind==="cinética"?"Ec = ½k(A² − x²).":"Ep = ½kx².");return num(intro+"Calcula su energía "+kind+"."+(kind!=="cinética máxima"?" Toma como referencia de energía potencial nula la posición de equilibrio.":""),E,"J","Em = Ec,máx = Ep,máx = ½kA².");}let x=A*pick([0,0.5,1,-0.5,-1]),E=.5*k*A*A,Ep=.5*k*x*x,Ec=E-Ep,kind=pick(["cinética","potencial","mecánica"]);if(r()<.4){let point=pick(["extremos","equilibrio"]),ans=point==="equilibrio"?"Cinética":"Potencial";return choice(`En un MAS ideal de amplitud ${fmt(A)} m, ¿qué energía coincide con la energía mecánica al pasar por ${point==="extremos"?"los extremos":"el equilibrio"}?`,ans,[ans==="Cinética"?"Potencial":"Cinética","Ninguna de las dos"],"E = ½kA²; en equilibrio x = 0 y Ep = 0; en extremos v = 0 y Ec = 0.")}return num(`Muelle ideal: k = ${fmt(k)} N/m, A = ${fmt(A)} m, x = ${fmt(x)} m. Calcula la energía ${kind}.`,kind==="cinética"?Ec:kind==="potencial"?Ep:E,"J","E = ½kA²; Ep = ½kx²; Ec = E − Ep.")}
case 11:{if(version>=7){
if(family(0xa6c21,["numeric","phase"])==="phase"){let i=int(0,3),phase=i*pi/2,xx=fn==="sen"?Math.sin(phase):Math.cos(phase),vv=fn==="sen"?Math.cos(phase):-Math.sin(phase),ans=xx>.5?0:xx<-.5?1:vv>0?2:3,opts=["En el extremo de elongación positiva, con velocidad nula","En el extremo de elongación negativa, con velocidad nula","En el equilibrio, con velocidad positiva","En el equilibrio, con velocidad negativa"];
return tagged(choice("La elongación de un MAS es x(t) = A "+fn+"(ωt + φ₀), con A y ω positivas. Su fase inicial es "+piFrac(i,2)+". ¿Cuál es su estado inicial?",opts[ans],opts.filter((_,j)=>j!==ans),"Sustituye t = 0 en x y en su derivada; la fase determina la posición y la velocidad."),"phase")}}if(version>=3){let mode=pick(["pi","decimal"]),ww=mode==="pi"?int(1,16):w,pp=mode==="pi"?pick([0,2,4,6]):int(-12,12)/4,omega=mode==="pi"?ww*pi/4:ww,phi=mode==="pi"?pp*pi/4:pp,x=A*(fn==="sen"?Math.sin(phi):Math.cos(phi)),v=A*omega*(fn==="sen"?Math.cos(phi):-Math.sin(phi)),a=-omega*omega*x,what=pick(["elongación inicial","velocidad inicial","aceleración inicial"]);return num("La ecuación de la elongación de un movimiento armónico simple, expresada en unidades del SI, es x(t) = "+motion(exact(A),fn,ww,pp,mode)+". Calcula la "+what+".",what==="elongación inicial"?x:what==="velocidad inicial"?v:a,what==="elongación inicial"?"m":what==="velocidad inicial"?"m/s":"m/s²","Sustituye t = 0 en x(t), v(t) o a(t), derivando cuando sea necesario.");}let phi=pick([0,pi/2,pi,3*pi/2]),label=phi===0?"0":phi===pi/2?"π/2":phi===pi?"π":"3π/2",x=A*Math.sin(phi),v=A*w*Math.cos(phi),a=-w*w*x,what=pick(["elongación inicial","velocidad inicial","aceleración inicial"]);return num(`x(t) = ${fmt(A)} sen(${fmt(w)}t + ${label}). Calcula la ${what}.`,what==="elongación inicial"?x:what==="velocidad inicial"?v:a,what==="elongación inicial"?"m":what==="velocidad inicial"?"m/s":"m/s²","Sustituye t = 0 en x, v o a.")}
case 12:{if(version>=3){let T=int(2,8),a=int(1,8),i=int(0,3),condition=["En el instante inicial, su elongación es de 0 m y su velocidad es positiva.","En el instante inicial, se encuentra en el extremo de elongación positiva ("+a+" m).","En el instante inicial, su elongación es de 0 m y su velocidad es negativa.","En el instante inicial, se encuentra en el extremo de elongación negativa (−"+a+" m)."][i];let opts=[0,1,2,3].map(j=>"x(t) = "+motion(String(a),"sen",4,j*T,"pi",2*T));return choice("Un objeto realiza un movimiento armónico simple de amplitud "+a+" m y período "+T+" s. "+condition+" ¿Cuál de las siguientes ecuaciones corresponde a su elongación, expresada en unidades del SI?",opts[i],opts.filter((_,j)=>j!==i),"ω = 2π/T. La fase se deduce de x(0) y del signo de v(0).");}let T=int(2,8),a=int(1,8),phases=["0","π/2","π","3π/2"],i=int(0,3),condition=["x(0) = 0 y v(0) > 0","x(0) = +A","x(0) = 0 y v(0) < 0","x(0) = −A"][i];let opts=phases.map(p=>`x = ${a} sen((2π/${T})t + ${p})`);return choice(`A = ${a} m, T = ${T} s y ${condition}. Selecciona la ecuación de elongación.`,opts[i],opts.filter((_,j)=>j!==i),"ω = 2π/T. La fase se deduce de x(0) y del signo de v(0).")}
case 13:{if(version>=7){
if(family(0x7291,["direct","equation"])==="equation"){let mode=pick(["pi","decimal"]),ww=mode==="pi"?int(1,20):w,pp=mode==="pi"?int(0,7):p,omega=mode==="pi"?ww*pi/4:ww,what=pick(["rapidez máxima","módulo máximo de la aceleración"]);return tagged(num("Un objeto realiza un MAS cuya elongación en el SI es x(t) = "+motion(exact(A),fn,ww,pp,mode)+". Calcula "+(what==="rapidez máxima"?"la ":"el ")+what+".",what==="rapidez máxima"?A*omega:A*omega*omega,what==="rapidez máxima"?"m/s":"m/s²","v_máx = Aω; |a|_máx = Aω²."),"equation")}}if(version>=3){let data=pick([["la rapidez máxima",A*w,"m/s","Aω"],["el módulo máximo de la aceleración",A*w*w,"m/s²","Aω²"],["el módulo máximo de la fuerza recuperadora",k*A,"N","kA"],["la energía cinética máxima",.5*k*A*A,"J","½mω²A²"],["la energía potencial máxima",.5*k*A*A,"J","½kA²"]]);return num("Un objeto de masa "+exact(m)+" kg realiza un movimiento armónico simple con una amplitud de "+exact(A)+" m y una frecuencia angular de "+exact(w)+" rad/s. Calcula "+data[0]+"."+(data[0].includes("potencial")?" Toma como referencia de energía potencial nula la posición de equilibrio.":""),data[1],data[2],data[0]+" = "+data[3]+".");}let data=pick([["rapidez máxima",A*w,"m/s","Aω"],["módulo máximo de la aceleración",A*w*w,"m/s²","Aω²"],["módulo máximo de la fuerza",k*A,"N","kA"],["energía cinética máxima",.5*k*A*A,"J","½mω²A²"],["energía potencial máxima",.5*k*A*A,"J","½kA²"]]);return num(`Un MAS tiene A = ${fmt(A)} m, m = ${fmt(m)} kg y ω = ${fmt(w)} rad/s. Calcula ${data[0]}.`,data[1],data[2],`${data[0]} = ${data[3]}.`)}
case 14:{if(version>=9){
 const names={m:"la masa del objeto",k:"la constante elástica del muelle",A:"la amplitud de la oscilación",w:"la frecuencia angular",x:"el módulo de la elongación"};
 const specs=[
 ["T","el período",[[["m","k","A"],[.5,-.5,0],"T = 2π√(m/k)"]]],
 ["f","la frecuencia",[[["m","k","A"],[-.5,.5,0],"f = √(k/m)/(2π)"]]],
 ["omega","la frecuencia angular",[[["m","k","A"],[-.5,.5,0],"ω = √(k/m)"]]],
 ["vmax","la rapidez máxima",[[["m","k","A"],[-.5,.5,1],"v_máx = A√(k/m)"],[["A","w"],[1,1],"v_máx = Aω"]]],
 ["amax","el módulo máximo de la aceleración",[[["m","k","A"],[-1,1,1],"|a|_máx = kA/m"],[["A","w"],[1,2],"|a|_máx = Aω²"]]],
 ["Fmax","el módulo máximo de la fuerza recuperadora",[[["k","A"],[1,1],"|F|_máx = kA"],[["m","w","A"],[1,2,1],"|F|_máx = mω²A"]]],
 ["Em","la energía mecánica",[[["k","A"],[1,2],"Em = ½kA²"],[["m","w","A"],[1,2,2],"Em = ½mω²A²"]]],
 ["Ecmax","la energía cinética máxima",[[["k","A"],[1,2],"Ec,máx = ½kA²"],[["m","w","A"],[1,2,2],"Ec,máx = ½mω²A²"]]],
 ["Epmax","la energía potencial máxima",[[["k","A"],[1,2],"Ep,máx = ½kA²"],[["m","w","A"],[1,2,2],"Ep,máx = ½mω²A²"]]],
 ["F","el módulo de la fuerza recuperadora",[[["k","x"],[1,1],"|F| = k|x|"],[["m","w","x"],[1,2,1],"|F| = mω²|x|"]]],
 ["a","el módulo de la aceleración",[[["m","k","x"],[-1,1,1],"|a| = k|x|/m"],[["w","x"],[2,1],"|a| = ω²|x|"]]],
 ["Ep","la energía potencial",[[["k","x"],[1,2],"Ep = ½kx²"],[["m","w","x"],[1,2,2],"Ep = ½mω²x²"]]],
 ["Ec","la energía cinética",[[["k"],[1],"Ec = ½k(A² − x²)"],[["m","w"],[1,2],"Ec = ½mω²(A² − x²)"]]],
 ["v","la rapidez",[[["w"],[1],"|v| = ω√(A² − x²)"],[["m","k"],[-.5,.5],"|v| = √(k/m)√(A² − x²)"]]]
 ];
 const cycle=Math.floor(index/cats.length),slot=cycle%15,deck=sh(specs,rng(seed^0x46bc213)),[id,label,variants]=deck[slot%14];
 const verb=n=>n===.5?"se reduce a la mitad":n===2?"se duplica":n===3?"se triplica":n===4?"se cuadruplica":"se multiplica por "+fmt(n);
 const join=a=>a.length===1?a[0]:a.slice(0,-1).join(", ")+" y "+a[a.length-1];
 const factors=[.5,2,3,4],inverses=[["el período",.5,-.5,"T = 2π√(m/k)"],["la frecuencia",-.5,.5,"f = √(k/m)/(2π)"],["la frecuencia angular",-.5,.5,"ω = √(k/m)"]];
 if(slot===14){let [target,em,ek,formula]=pick(inverses),j=pick(["m","k"]),desired=pick([.5,2,3]),exp=j==="m"?em:ek,fixed=j==="m"?["k","A"]:["m","A"];
 return {...num("En un oscilador masa-muelle ideal se quiere "+(desired===.5?"reducir a la mitad":desired===2?"duplicar":"triplicar")+" "+target+", manteniendo constantes "+join(fixed.map(v=>names[v]))+". ¿Por qué factor debe multiplicarse "+names[j]+"?",Math.pow(desired,1/exp),"",formula+". Se despeja la magnitud que debe cambiar."),subfamily:"inverse",controlTarget:target,controlChanges:[j],controlFixed:fixed}}
 const [vars,powers,formula]=pick(variants);
 const special=id==="Ec"||id==="v",count=vars.length===3&&r()<.28?2:1,changed=sh(vars,r).slice(0,count),fixed=vars.filter(v=>!changed.includes(v)),ratios=Object.fromEntries(vars.map(v=>[v,changed.includes(v)?pick(factors):1]));
 let value=vars.reduce((v,k,i)=>v*Math.pow(ratios[k],powers[i]),1);
 let stem="En un oscilador masa-muelle ideal, "+join(changed.map(v=>names[v]+" "+verb(ratios[v])));
 if(fixed.length)stem+=", mientras "+(fixed.length===1?"permanece constante ":"permanecen constantes ")+join(fixed.map(v=>names[v]));
 stem+=".";
 if(special)stem+=" Compara ambos estados con la misma amplitud y en la misma elongación, situada entre los extremos.";
 else if(vars.includes("x")&&fixed.includes("x"))stem+=" La elongación es distinta de cero.";
 else if(vars.includes("x")&&changed.includes("x"))stem+=" Ambas elongaciones son distintas de cero y pertenecen a la trayectoria.";
 if(["Em","Epmax","Ep"].includes(id))stem+=" La energía potencial es nula en el equilibrio.";
 stem+=" ¿Por qué factor se multiplica "+label+"?";
 let why=formula+". "+join(changed.map(v=>names[v]+" "+verb(ratios[v])))+". Cociente final/inicial = "+fmt(value)+".";
 return {...num(stem,value,"",why),subfamily:count===1?"single":"double",controlTarget:id,controlChanges:changed,controlFixed:fixed.concat(special?["A","x"]:[]),controlRatios:ratios,controlPowers:powers,controlVars:vars};
}if(version>=8){
 const specs=[
 ["T","el período","T = 2π√(m/k)",(M,K,H)=>Math.sqrt(M/K),false],
 ["f","la frecuencia","f = (1/2π)√(k/m)",(M,K,H)=>Math.sqrt(K/M),false],
 ["omega","la frecuencia angular","ω = √(k/m)",(M,K,H)=>Math.sqrt(K/M),false],
 ["vmax","la rapidez máxima","v_máx = A√(k/m)",(M,K,H)=>H*Math.sqrt(K/M),false],
 ["amax","el módulo máximo de la aceleración","|a|_máx = kA/m",(M,K,H)=>H*K/M,false],
 ["Fmax","el módulo máximo de la fuerza recuperadora","|F|_máx = kA",(M,K,H)=>K*H,false],
 ["Em","la energía mecánica","Em = ½kA²",(M,K,H)=>K*H*H,false],
 ["Ecmax","la energía cinética máxima","Ec,máx = ½kA²",(M,K,H)=>K*H*H,false],
 ["Epmax","la energía potencial máxima","Ep,máx = ½kA²",(M,K,H)=>K*H*H,false],
 ["F","el módulo de la fuerza recuperadora","|F| = k|x|",(M,K,H)=>K,true],
 ["a","el módulo de la aceleración","|a| = k|x|/m",(M,K,H)=>K/M,true],
 ["Ep","la energía potencial","Ep = ½kx²",(M,K,H)=>K,true],
 ["Ec","la energía cinética","Ec = ½k(A² − x²)",(M,K,H)=>K*(H*H-1/16)/(1-1/16),true],
 ["v","la rapidez","|v| = √(k/m)√(A² − x²)",(M,K,H)=>Math.sqrt(K/M)*Math.sqrt((H*H-1/16)/(1-1/16)),true]
 ];
 const cycle=Math.floor(index/cats.length),targetDeck=sh(specs,rng(seed^0x46bc213)),slot=cycle%15,[id,label,formula,calc,atX]=targetDeck[slot%specs.length];
 const mode=slot===14?"inverse":sh(["single","double","triple","comparison"],rng(seed^0x571abd^Math.floor(cycle/15)))[slot%4];
 const names=["la masa del objeto","la constante elástica del muelle","la amplitud de la oscilación"],factors=[.5,2,3,4,9],f=[1,1,1];
 const readable=n=>n===.5?"se reduce a la mitad":n===2?"se duplica":n===3?"se triplica":n===4?"se cuadruplica":"se multiplica por "+fmt(n);
 const join=a=>a.length===1?a[0]:a.slice(0,-1).join(", ")+" y "+a[a.length-1];
 const unchanged=a=>a.length===1?"permanece constante "+a[0]:"permanecen constantes "+join(a);
 const changeIds=sh([0,1,2],r);
 let actualMode=mode;
 if(mode==="inverse"){
   // Cálculo inverso con una sola variable; los objetivos T, f, ω son apropiados para despejar.
   const inv=pick([["el período",.5,-.5],["la frecuencia",-.5,.5],["la frecuencia angular",-.5,.5]]);
   const j=pick([0,1]),desired=pick([.5,2,3]),exp=inv[j+1],answer=Math.pow(desired,1/exp),fixed=names.filter((_,i)=>i!==j);
   return {...num("En un oscilador masa-muelle ideal se quiere "+(desired===.5?"reducir a la mitad":desired===2?"duplicar":"triplicar")+" "+inv[0]+", manteniendo constantes "+join(fixed)+". ¿Por qué factor debe multiplicarse "+names[j]+"?",answer,"","T = 2π√(m/k); f = 1/T; ω = √(k/m). Se despeja la magnitud que se desea modificar."),subfamily:"inverse",controlTarget:inv[0],controlFactors:null};
 }
 let count=mode==="single"?1:mode==="double"?2:mode==="triple"?3:pick([1,2,3]);
 for(let j of changeIds.slice(0,count))f[j]=pick(factors);
 let changes=names.map((n,j)=>[n,j]).filter(([n,j])=>f[j]!==1),fixed=names.filter((n,j)=>f[j]===1);
 let answer=calc(...f);
 let initial="En un oscilador masa-muelle ideal, ",stem;
 if(mode==="comparison"){
  stem="Se comparan dos osciladores masa-muelle ideales. En el oscilador 2, "+join(changes.map(([n,j])=>n+" es "+(f[j]===.5?"la mitad de":fmt(f[j])+" veces")+" la del oscilador 1"))+".";
  if(fixed.length)stem+=" Ambos tienen "+join(fixed.map(n=>n.replace(/^la /,"la misma ")))+".";
 }else{
  stem=initial+join(changes.map(([n,j])=>n+" "+readable(f[j])))+(fixed.length?", mientras "+unchanged(fixed):"")+".";
 }
 if(atX)stem+=" Compara ambos estados para la misma elongación no nula, de módulo igual a la cuarta parte de la amplitud "+(mode==="comparison"?"del oscilador 1":"inicial")+".";
 if(["Em","Epmax","Ep"].includes(id))stem+=" Toma como referencia de energía potencial nula la posición de equilibrio.";
 stem+=mode==="comparison"?" ¿Qué cociente se obtiene al dividir "+label+" del oscilador 2 entre su valor en el oscilador 1?":" ¿Por qué factor se multiplica "+label+"?";
 let why=formula+". Factores de cambio: m₂/m₁ = "+fmt(f[0])+", k₂/k₁ = "+fmt(f[1])+", A₂/A₁ = "+fmt(f[2])+"."+(atX?" La elongación permanece fija: |x| = A₁/4.":"")+" Cociente final/inicial = "+fmt(answer)+".";
 return {...num(stem,answer,"",why),subfamily:actualMode,controlTarget:id,controlFactors:f};
}if(version>=7){
let kind=family(0x172b3,["one","simultaneous","inverse","energyCompare","qualitative"]);
if(kind==="simultaneous"){let M=pick([.5,2,3,4,9]),K=pick([.5,2,3,4,9]),H=pick([.5,1,2,3]),target=pick(["período","frecuencia","frecuencia angular","energía mecánica","rapidez máxima","módulo máximo de la aceleración"]),ratio=target==="período"?Math.sqrt(M/K):target==="frecuencia"||target==="frecuencia angular"?Math.sqrt(K/M):target==="energía mecánica"?K*H*H:target==="rapidez máxima"?H*Math.sqrt(K/M):H*K/M;return tagged(num("En un sistema masa-muelle ideal, la masa se multiplica por "+fmt(M)+", la constante elástica por "+fmt(K)+" y la amplitud por "+fmt(H)+". ¿Por qué factor queda multiplicado el valor de "+(target==="período"||target.startsWith("módulo")?"el ":"la ")+target+"?",ratio,"","T'/T = √(m'/m ÷ (k'/k)); ω'/ω = √(k'/k ÷ (m'/m)); E'/E = (k'/k)(A'/A)²; v_máx = Aω; |a|_máx = Aω²."),"simultaneous")}
if(kind==="inverse"){let target=pick(["masa","constante elástica"]),rT=pick([.5,2,3,4]),ratio=target==="masa"?rT*rT:1/(rT*rT);return tagged(num("Un sistema masa-muelle tiene período T. Se quiere que el nuevo período sea "+fmt(rT)+" veces T modificando solo la "+target+". ¿Por qué factor debe multiplicarse esta magnitud?",ratio,"","T ∝ √m y T ∝ 1/√k."),"inverse")}
if(kind==="energyCompare"){let ratio=pick([2,3,4,.5]),what=pick(["frecuencia","constante elástica","amplitud"]),v=what==="constante elástica"?ratio:ratio*ratio,constant=what==="frecuencia"?"la misma masa y amplitud":what==="constante elástica"?"la misma masa y amplitud":"la misma masa y constante elástica";return tagged(num("Dos osciladores ideales 1 y 2 tienen "+constant+". La "+what+" del oscilador 1 es "+fmt(ratio)+" veces la del oscilador 2. Calcula el cociente entre sus energías mecánicas E₁/E₂.",v,"","Em = ½kA² = ½mω²A², con ω = 2πf."),"energyCompare")}
if(kind==="qualitative"){let factor=pick([2,3,4,9]),target=pick(["energía potencial máxima","período"]);if(target==="energía potencial máxima")return tagged(num("La amplitud de un oscilador masa-muelle ideal se multiplica por "+factor+", sin variar la masa ni la constante elástica. ¿Por qué factor se multiplica la energía potencial máxima?",factor*factor,"","Ep,máx = ½kA²."),"qualitative");return tagged(choice("¿Qué cambio hace que un oscilador masa-muelle ideal oscile más lentamente, si solo se modifica una magnitud?","Aumentar la masa",["Aumentar la constante elástica","Aumentar la amplitud","Disminuir la masa"],"T = 2π√(m/k); la amplitud no afecta al período."),"qualitative")}}let factor=pick([2,3,4,9]),variable=pick(["masa","constante elástica","amplitud"]),target=pick(["período","frecuencia angular","energía mecánica"]),v=target==="período"?(variable==="masa"?Math.sqrt(factor):variable==="constante elástica"?1/Math.sqrt(factor):1):target==="frecuencia angular"?(variable==="masa"?1/Math.sqrt(factor):variable==="constante elástica"?Math.sqrt(factor):1):variable==="masa"?1:variable==="constante elástica"?factor:factor*factor;return num(`En un muelle ideal se multiplica la ${variable} por ${factor}, manteniendo las otras dos magnitudes constantes. ¿Por qué factor se multiplica el valor de ${target==="período"?"período":target}?`,v,"","T = 2π√(m/k); ω = √(k/m); E = ½kA².")}
case 15:{let v=int(1,7),phase=pick([0,pi/2,pi,3*pi/2]);if(r()<.5){let degree=pick([30,60,90,120,180,270]);return num(`Dos MAS de igual ω presentan una diferencia de fase de ${degree}°. Exprésala en radianes.`,degree*pi/180,"rad","Δφ (rad) = Δφ (°) · π/180.")}return num(`Un punto recorre un MCU de radio ${fmt(A)} m y velocidad angular ${v} rad/s. Su proyección en el eje x realiza un MAS. Calcula ${phase===0?"su período":phase===pi/2?"su amplitud":phase===pi?"su frecuencia":"su rapidez máxima"}.`,phase===0?2*pi/v:phase===pi/2?A:phase===pi?v/(2*pi):A*v,phase===0?"s":phase===pi/2?"m":phase===pi?"Hz":"m/s","El MAS proyectado tiene A = R y ω igual a la del MCU.")}

case 16:{
let mode=family(0x27153,["periodic","oscillatory","mas","damped","phase","law","extremes"]);
if(mode==="periodic")return tagged(choice("¿Cuál de los siguientes movimientos es periódico pero no oscilatorio, en el modelo ideal indicado?","La rotación uniforme de una rueda",["Una masa que oscila unida a un muelle ideal","Un péndulo ideal que oscila sin rozamiento","Una masa que vibra en un MAS"],"Un movimiento periódico se repite en intervalos iguales; no necesariamente oscila alrededor de un equilibrio."),mode);
if(mode==="oscillatory")return tagged(choice("¿Qué caracteriza a un movimiento oscilatorio?","El movimiento de ida y vuelta alrededor de una posición de equilibrio",["La trayectoria necesariamente circular","La rapidez constante durante todo el movimiento","La aceleración necesariamente constante"],"Un movimiento oscilatorio se realiza alrededor de un equilibrio; no tiene por qué ser armónico ni periódico si hay amortiguamiento."),mode);
if(mode==="mas")return tagged(choice("¿Qué relación caracteriza al movimiento armónico simple, siendo x la elongación respecto al equilibrio?","a = −ω²x",["a = ω²x","a = −ωv","a = constante"],"La aceleración es proporcional a la elongación y apunta hacia el equilibrio."),mode);
if(mode==="damped")return tagged(choice("Un oscilador débilmente amortiguado pierde energía debido al rozamiento. ¿Qué magnitud disminuye progresivamente de una oscilación a la siguiente?","La amplitud",["La constante elástica del muelle","La masa del oscilador","La frecuencia natural del sistema"],"La disipación de energía reduce la amplitud. Para un amortiguamiento lineal constante la frecuencia amortiguada no disminuye ciclo a ciclo."),mode);
if(mode==="phase")return tagged(choice("En un MAS de amplitud y frecuencia angular fijas, ¿qué determina la fase ωt + φ₀ en un instante dado?","La elongación y la velocidad",["Solo la amplitud","Solo la energía mecánica","La constante elástica del muelle"],"La fase fija el estado de oscilación: posición y velocidad."),mode);
if(mode==="law")return tagged(choice("Un cuerpo experimenta una fuerza recuperadora que apunta hacia el equilibrio. ¿Es suficiente esta condición para que realice un MAS?","No; además debe ser proporcional a la elongación",["Sí; cualquier fuerza recuperadora produce un MAS","No; debe ser proporcional a la velocidad","Sí; siempre que la fuerza tenga módulo constante"],"Una fuerza recuperadora no tiene por qué ser lineal. Para un MAS, F = −kx."),mode);
return tagged(choice("¿En qué posiciones de la trayectoria de un MAS la velocidad es nula y el módulo de la aceleración es máximo?","En los dos extremos",["En el equilibrio","A mitad de camino entre equilibrio y extremo","En las posiciones donde coinciden las energías cinética y potencial"],"En x = ±A, v = 0 y |a| = ω²A."),mode)
}
case 17:{
let mode=family(0x627ac,version>=8?["two","speed","signed","inverse","compare"]:["two","speed","signed","inverse","graph"]);
let ratio=pick([.25,.5,.75]),x=A*ratio,sign=pick([-1,1]),omega=w,v=omega*Math.sqrt(A*A-x*x);
if(mode==="two")return tagged(choice("Una partícula realiza un MAS. Su velocidad cumple vₓ = ±ω√(A²−x²). ¿Qué significa el doble signo para una elongación situada entre los dos extremos?","Puede pasar por esa posición con dos velocidades opuestas de igual módulo",["La velocidad es siempre positiva","Su rapidez depende del sentido en que se mueva","En cada posición solo existe una velocidad posible"],"En una oscilación completa pasa dos veces por cualquier posición interior, con sentidos opuestos y la misma rapidez."),mode);
if(mode==="speed"||mode==="signed")return tagged(num("Un objeto realiza un MAS de amplitud "+exact(A)+" m y frecuencia angular "+exact(omega)+" rad/s. Calcula "+(mode==="speed"?"su rapidez":"la componente de su velocidad")+" cuando su elongación es "+exact(sign*x)+" m"+(mode==="signed"?", sabiendo que se mueve hacia "+(sign>0?"la derecha":"la izquierda")+" (sentido "+(sign>0?"positivo":"negativo")+")":"")+".",mode==="speed"?v:sign*v,"m/s","|v| = ω√(A² − x²); el signo de v depende del sentido del movimiento."),mode);
if(mode==="inverse"){let n=pick([3,4,5]),a=5*n,ww=pick([1,2,3,4]),speed=ww*4*n;return tagged(num("Un MAS tiene amplitud "+a+" m y frecuencia angular "+ww+" rad/s. En cierto instante su rapidez es "+speed+" m/s. Calcula el módulo de su elongación.",3*n,"m","|x| = √(A² − v²/ω²)."),mode)}
if(version>=8){let r1=pick([0,.25,.5]),r2=pick([.75,1]),a=exact(r1*A),b=exact(r2*A);return tagged(choice("Un objeto realiza un MAS de amplitud "+exact(A)+" m. ¿En cuál de las dos posiciones tiene mayor rapidez: x₁ = "+a+" m o x₂ = "+b+" m?","Posición 1",["Posición 2","Tiene la misma rapidez en ambas"],"La rapidez es mayor cuanto menor es el módulo de la elongación: |v| = ω√(A² − x²)."),"compare")}
return tagged(choice("La gráfica representa la velocidad de una partícula en función de su elongación durante una oscilación completa. ¿Qué indica la existencia de dos ramas de la curva?","Para una elongación interior existen dos velocidades de sentidos opuestos",["La partícula tiene dos amplitudes distintas","El período depende del sentido del movimiento","La aceleración cambia de signo al cambiar el sentido del movimiento"],"v = ±ω√(A² − x²). La trayectoria en el plano x-v es una elipse.",{kind:"phaseSpace",A:int(2,6),w:pick([1,2,3])}),mode)
}
case 18:{if(version>=10){
 const mode=family(0x415ac,["difference","phasePairs","extrema","timeFraction","graphs","energyGraphs"]);
 const pairs=[
 ["elongación","velocidad",1],["velocidad","aceleración",1],["velocidad","fuerza recuperadora",1],
 ["elongación","aceleración",2],["elongación","fuerza recuperadora",2],["aceleración","fuerza recuperadora",0]
 ];
 const relation="La aceleración y la fuerza recuperadora están en fase entre sí y en oposición de fase con la elongación. La velocidad presenta un desfase mínimo de π/2 respecto a las otras tres magnitudes.";
 const pairLabel=p=>p[0][0].toUpperCase()+p[0].slice(1)+" y "+p[1];
 function ask(stem,answer,wrong,why,visual=null){return tagged(choice(stem,answer,wrong,why,visual),mode)}
 if(mode==="difference"){let [a,b,d]=pick(pairs),opts=["0","π/2","π","π/4"];return ask("En un MAS, ¿cuál es el módulo del desfase mínimo entre la "+a+" y la "+b+"?",opts[d],opts.filter((_,i)=>i!==d),relation)}
 if(mode==="phasePairs"){let d=pick([0,2]),correct=pick(pairs.filter(p=>p[2]===d)),wrong=sh(pairs.filter(p=>p[2]!==d),r).slice(0,3);
 return ask("En un movimiento armónico simple, ¿qué pareja de magnitudes se encuentra "+(d===0?"en fase":"en oposición de fase")+"?",pairLabel(correct),wrong.map(pairLabel),relation)}
 if(mode==="extrema"){
 const pos=pick([1,-1,0]),what=pick(["v","a","both"]),where=pos===1?"se encuentra en el extremo de elongación positiva (x = +A)":pos===-1?"se encuentra en el extremo de elongación negativa (x = −A)":"pasa por la posición de equilibrio (x = 0)";
 const start="En un movimiento armónico simple, cuando el objeto "+where+", ";
 const why="En los extremos, v = 0 y a = −ω²x: el módulo de la aceleración es máximo y su sentido apunta al equilibrio. En el equilibrio, a = 0 y la rapidez es máxima.";
 if(what==="v")return ask(start+"¿qué ocurre con la rapidez?",pos===0?"Es máxima":"Es nula",pos===0?["Es nula","Tiene un valor intermedio"]:["Es máxima","Tiene un valor intermedio"],why);
 if(what==="a"){let opts=["Tiene módulo máximo y signo positivo","Tiene módulo máximo y signo negativo","Es nula"];return ask(start+"¿cómo es la componente de la aceleración en el eje del movimiento?",opts[pos===1?1:pos===-1?0:2],opts.filter((_,i)=>i!==(pos===1?1:pos===-1?0:2)),why)}
 let opts=["Rapidez nula y módulo de la aceleración máximo","Rapidez máxima y aceleración nula","Rapidez y aceleración nulas","Rapidez y módulo de la aceleración máximos"];
 return ask(start+"¿qué ocurre con la rapidez y el módulo de la aceleración?",opts[pos===0?1:0],opts.filter((_,i)=>i!==(pos===0?1:0)),why)
 }
 if(mode==="timeFraction"){
 let [a,b,d]=pick(pairs.filter(p=>p[2]!==0));if(r()<.5)[a,b]=[b,a];
 let opts=["T/4","T/2","3T/4","T"],ans=d===1?"T/4":"T/2";
 return ask("En un movimiento armónico simple de período T, ¿cuál es el menor intervalo de tiempo entre un máximo positivo de la "+a+" y el máximo positivo más próximo de la "+b+"?",ans,opts.filter(x=>x!==ans),"El intervalo temporal mínimo entre máximos positivos es Δt = T·|Δφ|/(2π). "+relation)}
 if(mode==="graphs"){let order=sh(["x","v","a"],r),target=pick(["v","a"]),names={x:"elongación",v:"velocidad",a:"aceleración"},opts=["Curva 1","Curva 2","Curva 3"],reference=order.indexOf("x")+1;return ask("La gráfica representa las curvas normalizadas de elongación, velocidad y aceleración de un mismo MAS. La curva "+reference+" corresponde a la elongación. ¿Cuál corresponde a la "+names[target]+"?",opts[order.indexOf(target)],opts.filter((_,i)=>i!==order.indexOf(target)),"La velocidad es nula en los extremos y máxima en módulo en el equilibrio. La aceleración está en oposición de fase con la elongación.",{kind:"phasePlot",order,p:pick([0,pi/2,pi,3*pi/2]),T:pick([2,3,4,5,6])})}
 let order=sh(["Ec","Ep","Em"],r),target=pick(order),labels={Ec:"cinética",Ep:"potencial",Em:"mecánica"},opts=["Curva 1","Curva 2","Curva 3"],p0=pick([0,pi/2]);
 return ask("Las curvas representan las energías de un MAS ideal, normalizadas respecto a su energía mecánica. La energía potencial se toma nula en el equilibrio. En el instante inicial el cuerpo "+(p0===0?"pasa por el equilibrio":"se encuentra en un extremo")+". ¿Qué curva representa la energía "+labels[target]+"?",opts[order.indexOf(target)],opts.filter((_,i)=>i!==order.indexOf(target)),"Ec y Ep se intercambian; Em permanece constante. En equilibrio Ec = Em, en extremos Ep = Em.",{kind:"energyPlot",order,p:p0,T:pick([2,3,4,5,6])})
}
let mode=family(0x415ac,["difference","lead","graphs","energyGraphs"]);
if(mode==="difference"){let pairs=[["elongación","velocidad",1],["velocidad","aceleración",1],["elongación","aceleración",2],["aceleración","fuerza recuperadora",0],["elongación","fuerza recuperadora",2]], [a,b,d]=pick(pairs),opts=["0","π/2","π","π/4"];return tagged(choice("En un MAS, ¿cuál es el módulo de la menor diferencia de fase entre "+a+" y "+b+"?",opts[d],opts.filter((_,i)=>i!==d),"Cada derivación temporal adelanta π/2 la fase; la fuerza está en fase con la aceleración."),mode)}
if(mode==="lead"){let [a,b]=pick([["velocidad","elongación"],["aceleración","velocidad"],["fuerza recuperadora","velocidad"]]);return tagged(choice("En un MAS, al comparar "+a+" y "+b+" como funciones sinusoidales de igual frecuencia, ¿cuál de ellas está adelantada π/2 respecto a la otra?",a,[b,"Ninguna: están en fase","Ninguna: están en oposición de fase"],"La derivación temporal de una sinusoide de frecuencia angular positiva adelanta su fase en π/2; F = ma."),mode)}
if(mode==="graphs"){let order=sh(["x","v","a"],r),target=pick(["v","a"]),names={x:"elongación",v:"velocidad",a:"aceleración"},opts=["Curva 1","Curva 2","Curva 3"],reference=order.indexOf("x")+1;return tagged(choice("La gráfica representa las curvas normalizadas de elongación, velocidad y aceleración de un mismo MAS. La curva "+reference+" corresponde a la elongación. ¿Cuál corresponde a la "+names[target]+"?",opts[order.indexOf(target)],opts.filter((_,i)=>i!==order.indexOf(target)),"La velocidad está adelantada π/2 respecto a la elongación y la aceleración está en oposición de fase con ella.",{kind:"phasePlot",order,p:pick([0,pi/2,pi,3*pi/2]),T:pick([2,3,4,5,6])}),mode)}
let order=sh(["Ec","Ep","Em"],r),target=pick(order),labels={Ec:"cinética",Ep:"potencial",Em:"mecánica"},opts=["Curva 1","Curva 2","Curva 3"],p0=pick([0,pi/2]);return tagged(choice("Las curvas representan las energías de un MAS ideal, normalizadas respecto a su energía mecánica. En el instante inicial el cuerpo "+(p0===0?"pasa por el equilibrio":"se encuentra en un extremo")+". ¿Qué curva representa la energía "+labels[target]+"?",opts[order.indexOf(target)],opts.filter((_,i)=>i!==order.indexOf(target)),"Ec y Ep se intercambian; Em permanece constante. En equilibrio Ec = Em, en extremos Ep = Em.",{kind:"energyPlot",order,p:p0,T:pick([2,3,4,5,6])}),mode)
}
case 19:{
let mode=family(0x62a71,["formula","gravity","length","inverse","independence","comparison"]);
if(mode==="formula"){let L=pick([.25,.5,1,1.5,2,3,4]),g=pick([9.8,10,1.6]),kind=pick(["período","frecuencia"]);return tagged(num("Un péndulo simple de longitud "+fmt(L)+" m oscila con pequeña amplitud en un lugar donde g = "+fmt(g)+" m/s². Calcula "+(kind==="período"?"el período":"la frecuencia")+".",kind==="período"?2*pi*Math.sqrt(L/g):Math.sqrt(g/L)/(2*pi),kind==="período"?"s":"Hz","T = 2π√(L/g); f = 1/T."),mode)}
if(mode==="gravity"){let g=pick([.25,1/6,.5,2,4]),str=g===1/6?"1/6":fmt(g),kind=pick(["período","frecuencia"]);return tagged(num("Un péndulo simple de pequeña amplitud se traslada a un lugar en el que la gravedad es "+str+" veces la original, sin cambiar su longitud. ¿Por qué factor se multiplica "+(kind==="período"?"el período":"la frecuencia")+"?",kind==="período"?1/Math.sqrt(g):Math.sqrt(g),"","T ∝ 1/√g; f ∝ √g."),mode)}
if(mode==="length"){let f=pick([.25,.5,2,4,9]);return tagged(num("La longitud de un péndulo simple que oscila con pequeña amplitud se multiplica por "+fmt(f)+", manteniendo la gravedad. ¿Por qué factor se multiplica su período?",Math.sqrt(f),"","T ∝ √L."),mode)}
if(mode==="inverse"){let g=pick([9.8,10,1.6]),T=pick([1,1.5,2,2.5,3]);return tagged(num("Un péndulo simple oscila con pequeña amplitud y período "+fmt(T)+" s en un lugar donde g = "+fmt(g)+" m/s². Calcula su longitud.",g*T*T/(4*pi*pi),"m","L = gT²/(4π²)."),mode)}
if(mode==="independence"){return tagged(choice("Dos péndulos simples tienen la misma longitud y están en el mismo lugar. Sus masas son distintas y ambos oscilan con amplitudes pequeñas. ¿Qué sucede con sus períodos?","Son iguales",["Es mayor el del péndulo de mayor masa","Es menor el del péndulo de mayor masa","Depende de la masa y de la constante elástica"],"En la aproximación de pequeñas oscilaciones T = 2π√(L/g), independiente de la masa."),mode)}
return tagged(choice("Se lleva un péndulo simple desde la Tierra a la Luna sin modificar su longitud. Para oscilaciones de pequeña amplitud, ¿cómo cambia su frecuencia?","Disminuye, porque disminuye la gravedad",["Aumenta, porque disminuye la gravedad","No cambia, porque la longitud es la misma","Aumenta, porque cambia la masa del péndulo"],"f = (1/2π)√(L⁻¹g); una gravedad menor implica una frecuencia menor."),mode)
}
}
}
function key(q){if(q.type==='formulaLabels')return 'formulaLabels|'+q.formulaFamily+'|'+q.expression;if(q.graphMetric)return 'graph|'+q.cat+'|'+JSON.stringify(q.visual.curves.map(c=>[c.A,c.T,c.p]));if(q.triplet)return 'match|'+q.triplet;if(q.cat===8&&q.family)return 'sim|'+q.stem;return q.stem+"|"+JSON.stringify(q.visual)+"|"+(q.type==="match"?q.rows.join("|"):"")}
function make(seed,index,previous,version=11){let q;for(let i=0;i<60;i++){q=gen(seed,index,i,version);if(!previous.has(key(q)))break}previous.add(key(q));if(q.cat===3&&!q.graphMetric){let asked=q.stem.split("Calcula ")[1];let wording=({"la elongación inicial.":"Calcula la elongación inicial.","el valor de amplitud.":"Calcula el valor de la amplitud.","el valor de período.":"Calcula el valor del período.","el valor de frecuencia.":"Calcula el valor de la frecuencia.","el valor de frecuencia angular.":"Calcula el valor de la frecuencia angular."})[asked];q={...q,stem:"En la gráfica se representa la elongación de un movimiento armónico simple en función del tiempo. "+(wording||asked)}}if(q.cat===2)q={...q,stem:q.stem.replace("Observa las dos gráficas de elongación frente al tiempo.","En la gráfica se representa la elongación de dos movimientos armónicos simples en función del tiempo.")};return q}
function round2(n){let a=Math.abs(n);return Math.sign(n)*Math.round((a+Number.EPSILON*Math.max(1,a)*2)*100)/100}
function judge(q,a){if(q.type==="number"){const raw=String(a).trim().replace(/,/g,".").replace(/−/g,"-");if(!/^[-+]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[-+]?\d+)?$/i.test(raw))return false;let n=Number(raw);if(!Number.isFinite(n))return false;if(Object.prototype.hasOwnProperty.call(q,"exactValue"))return round2(n)===q.correct||Math.abs(n-q.exactValue)<=1e-10*Math.max(1,Math.abs(q.exactValue));return Math.abs(n-q.correct)<0.005000001}return String(q.correct)===String(a)}
function answer(q,a){if(q.type==="number")return String(a)+(q.unit?" "+q.unit:"");if(q.type==="match"||q.type==="formulaLabels")return q.rows.map((v,i)=>v+" → "+(q.opts[Number(String(a)[i])]||"Sin responder")).join("\n");return q.opts[Number(a)]||"Sin responder"}
return {cats,catsFor,rng,gen,make,key,judge,answer,fmt}
};
