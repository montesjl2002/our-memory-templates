/* ===== EDITA AQUÍ ===== */
// Fecha en que se abre la web (año, mes 0-11, día, hora, minuto)
const APERTURA=new Date(2025,11,31,23,55);
const ANIO_NUEVO=new Date(2026,0,1,0,0);
// El contenido se edita en index.html
const M=[...document.querySelectorAll("#contenido article")].map(a=>({foto:a.dataset.foto,fecha:a.dataset.fecha,titulo:a.querySelector("h2").textContent,texto:a.querySelector("p").textContent}));
/* ====================== */
const ensayo=new URLSearchParams(location.search).has("ensayo");
const $=id=>document.getElementById(id);
const audio=document.getElementById("bgMusic");
let vistos=0;try{if(!ensayo)vistos=+localStorage.getItem("mapa2027")||0}catch(e){}
const espera=ms=>new Promise(r=>setTimeout(r,ms));
const P=[[120,900],[275,790],[135,665],[270,540],[125,410],[265,290]];
function dibujar(){
 let s='<svg viewBox="0 0 400 1000"><rect width="400" height="1000" fill="#69c93f"/><path d="M0 0H400V120Q300 175 200 130T0 150Z" fill="#5fd0e8"/><path d="M0 150Q100 100 200 130T400 120" fill="none" stroke="#fbe9a6" stroke-width="16"/>';
 [[20,240],[370,190],[355,395],[35,545],[370,660],[30,790],[345,915],[85,985],[210,185],[200,975]].forEach(([x,y],i)=>{
  const w=48+i%3*12;
  s+=`<ellipse cx="${x+8}" cy="${y+42}" rx="${w}" ry="18" fill="#0003"/><path d="M${x-w} ${y}v26q${w} 34 ${w*2} 0v-26Z" fill="#8fa392"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="27" fill="#a6e344" stroke="#d6f56a" stroke-width="5"/><circle cx="${x-14}" cy="${y-9}" r="17" fill="#2f9e44"/><circle cx="${x+9}" cy="${y-4}" r="12" fill="#45b84d"/><circle cx="${x+24}" cy="${y+8}" r="4" fill="#ff9ec4"/>`});
 const d="M-20 965Q60 950 120 900C180 850 290 870 275 790S140 750 135 665S280 620 270 540S120 500 125 410S270 370 265 290S150 220 160 205";
 s+=`<path d="${d}" fill="none" stroke="#e9d98a" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fffbe0" stroke-width="4"/>`;
 s+='<g transform="translate(290 90)"><path d="M0 62C-85 12-62-52-28-48Q-6-45 0-24Q6-45 28-48C62-52 85 12 0 62Z" fill="#ff5c7a" stroke="#fff" stroke-width="5"/><path d="M-20 45L-22 84M20 45L22 84" stroke="#7a4a20" stroke-width="3"/><path d="M-36 82H36L24 108H-24Z" fill="#b96b22"/></g></svg>';
 P.forEach(([x,y],i)=>s+=`<div class="nv ${i<vistos?"visto":i==vistos?"abierto":""}" style="left:${x/4}%;top:${y/10}%">${i<=vistos?i+1:"🔒"}${i<vistos?"<b>★★★</b>":""}</div>`);
 s+='<div class="pronto" style="left:40%;top:19%">🔒 2027: próximamente</div>';
 s+='<div id="muneco"><svg viewBox="0 0 60 60"><path d="M30 56C-8 34 4 4 20 7Q27 8 30 16Q33 8 40 7C56 4 68 34 30 56Z" fill="#ff3d68" stroke="#7a1030" stroke-width="3"/><g fill="#fff"><circle cx="22" cy="25" r="7"/><circle cx="39" cy="25" r="7"/></g><circle cx="24" cy="26" r="3"/><circle cx="37" cy="26" r="3"/><path d="M22 37q9 9 17 0" fill="none" stroke="#4a0818" stroke-width="3"/></svg></div>';
 $("mapa").innerHTML=s;$("hud").textContent=`⭐ ${vistos*3}/18`;
}
function poner(i){const m=$("muneco"),[x,y]=i<0?[30,975]:P[i];m.style.left=x/4+"%";m.style.top=y/10+"%"}
async function saltar(i){
 dibujar();poner(i-1);await espera(400);const m=$("muneco");m.scrollIntoView({block:"center",behavior:"smooth"});
 m.classList.add("salto");poner(i);await espera(1300);
}
// Juegos para descubrir cada foto
const img=m=>`<img src="${m.foto}" alt="" draggable="false">`;
function raspar(z,m,ganar){
 z.innerHTML=img(m)+'<canvas></canvas>';const c=z.querySelector("canvas"),x=c.getContext("2d"),vistas=new Set();
 c.width=z.clientWidth;c.height=z.clientHeight;x.fillStyle="#b96b8c";x.fillRect(0,0,c.width,c.height);x.fillStyle="#fff";x.font="20px sans-serif";x.textAlign="center";x.fillText("Raspa con tu dedo ✨",c.width/2,c.height/2);
 c.onpointermove=c.onpointerdown=e=>{const r=c.getBoundingClientRect(),px=e.clientX-r.left,py=e.clientY-r.top;x.globalCompositeOperation="destination-out";x.beginPath();x.arc(px,py,30,0,7);x.fill();
  vistas.add(Math.floor(px/r.width*6)+","+Math.floor(py/r.height*8));if(vistas.size>28)ganar()};
}
function atrapar(z,m,ganar,icono){
 z.innerHTML=img(m);const f=z.querySelector("img");let n=0;f.style.filter="blur(24px)";
 const mover=b=>{b.style.left=5+Math.random()*75+"%";b.style.top=5+Math.random()*80+"%"};
 for(let i=0;i<8;i++){const b=document.createElement("button");b.className="bicho";b.textContent=icono;mover(b);z.appendChild(b);
  const t=setInterval(()=>b.isConnected?mover(b):clearInterval(t),1100+i*90);
  b.onpointerdown=()=>{b.remove();n++;f.style.filter=`blur(${24-n*3}px)`;if(n==8)ganar()}}
}
function armar(z,m,ganar){
 const o=[4,0,7,2,8,1,3,5,6];let sel=null;
 const pintar=()=>{z.innerHTML='<div class="puzzle">'+o.map((p,i)=>`<div class="pieza ${i===sel?"sel":""}" data-i="${i}"><img src="${m.foto}" alt="" style="left:-${p%3*100}%;top:-${Math.floor(p/3)*100}%"></div>`).join("")+'</div>';
  z.querySelectorAll(".pieza").forEach(d=>d.onclick=()=>{const i=+d.dataset.i;if(sel===null)sel=i;else{[o[sel],o[i]]=[o[i],o[sel]];sel=null}pintar();if(o.every((v,k)=>v===k))ganar()})};
 pintar();
}
const JUEGOS=[[raspar,"Raspa para recordar ese día."],[atrapar,"Atrapa las 8 risas.","😂"],[armar,"Toca dos piezas para cambiarlas y arma la foto."],[atrapar,"Atrapa las 8 estrellas.","⭐"],[raspar,"Raspa para descubrirlo."],[armar,"Arma el último recuerdo."]];
function jugarNivel(i){return new Promise(fin=>{
 const m=M[i],[juego,pista,icono]=JUEGOS[i],z=$("zona"),sig=$("seguir");let ganado=false,auto,ayuda;
 $("titulo").textContent=`Nivel ${i+1}: ${m.titulo}`;$("frase").textContent=pista;sig.style.visibility="hidden";$("cine").classList.add("on");
 const salir=()=>{clearTimeout(auto);$("cine").classList.remove("on");fin()};
 const ganar=()=>{if(ganado)return;ganado=true;clearTimeout(ayuda);z.innerHTML=img(m);$("frase").textContent="★★★ "+m.texto;sig.textContent=i<5?"Siguiente nivel":"Ver el final";sig.style.visibility="visible";sig.onclick=salir;auto=setTimeout(salir,7000)};
 juego(z,m,ganar,icono);
 ayuda=setTimeout(()=>{sig.textContent="Mostrar la foto";sig.style.visibility="visible";sig.onclick=ganar},25000);
})}
async function partida(){
 $("inicio").classList.remove("on");sonar();
 while(vistos<6){await saltar(vistos);await jugarNivel(vistos);vistos++;try{if(!ensayo)localStorage.setItem("mapa2027",vistos)}catch(e){}}
 dibujar();poner(5);finalizar();
}
$("jugar").onclick=partida;
// Final: las fotos giran en el eje Z
$("rueda").innerHTML=M.map((m,i)=>`<div class="carta" style="--a:${i*60}deg;background-image:url('${m.foto}')"></div>`).join("");
let reloj,anim;
function finalizar(){
 $("final").classList.add("on");$("rueda").classList.remove("sale");
 const paso=()=>{
  const falta=ensayo?0:ANIO_NUEVO-Date.now();
  if(falta>0){const s=Math.ceil(falta/1000);$("saludo").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;$("sub").textContent="Quédate conmigo, ya casi llega 2027…";$("pronto").textContent="";return}
  clearInterval(reloj);$("saludo").textContent="¡Feliz año nuevo, mi amor! ♥";$("sub").textContent=$("mensajeFinal").textContent;
  $("pronto").textContent="Próximamente: los recuerdos que haremos en este 2027.";$("rueda").classList.add("sale");fuegos();
 };
 clearInterval(reloj);reloj=setInterval(paso,250);paso();
}
function fuegos(){
 const c=$("fuegos"),x=c.getContext("2d");c.width=innerWidth;c.height=innerHeight;let p=[],f=0;cancelAnimationFrame(anim);
 (function t(){
  x.fillStyle="rgba(5,3,10,.2)";x.fillRect(0,0,c.width,c.height);
  if(f++%35==0){const a=Math.random()*c.width,b=Math.random()*c.height*.6,h=Math.random()*360;for(let i=0;i<60;i++){const r=i/60*6.28,v=1+Math.random()*3;p.push({x:a,y:b,u:Math.cos(r)*v,v:Math.sin(r)*v,l:70,h})}}
  p=p.filter(q=>q.l-->0);p.forEach(q=>{q.x+=q.u;q.y+=q.v;q.v+=.03;x.fillStyle=`hsla(${q.h},100%,65%,${q.l/70})`;x.fillRect(q.x,q.y,3,3)});
  anim=requestAnimationFrame(t)})();
}
$("volver").textContent="Jugar otra vez";
$("volver").onclick=()=>{$("final").classList.remove("on");clearInterval(reloj);cancelAnimationFrame(anim);vistos=0;partida()};

let abierta=false;
function puerta(){
 if(abierta)return;
 if(!ensayo&&Date.now()<APERTURA){$("caida").classList.add("on");return}
 abierta=true;$("caida").classList.remove("on");$("juego").style.display="block";$("musicToggle").style.display="block";document.title="Nuestro mapa 2027";
 dibujar();poner(-1);$("inicio").classList.add("on");
}
puerta();setInterval(puerta,1000);

// Música: empieza con el primer toque y se puede silenciar
let silencio=false;
function sonar(){if(!silencio&&abierta&&audio.paused)audio.play().catch(()=>{})}
$("musicToggle").onclick=e=>{e.stopPropagation();silencio=!silencio;silencio?audio.pause():sonar();$("musicToggle").textContent=silencio?"🔇":"🔊"};
document.addEventListener("pointerdown",e=>{if(e.target!==$("musicToggle"))sonar()});
