/* ===== EDITA AQUÍ ===== */
// Fecha en que se abre la web (año, mes 0-11, día, hora, minuto)
const APERTURA=new Date(2026,11,31,23,55);
const ANIO_NUEVO=new Date(2027,0,1,0,0);
// El contenido se edita en index.html
const M=[...document.querySelectorAll("#contenido article")].map(a=>({foto:a.dataset.foto,fecha:a.dataset.fecha,titulo:a.querySelector("h2").textContent,texto:a.querySelector("p").textContent}));
/* ====================== */
const ensayo=new URLSearchParams(location.search).has("ensayo");
const $=id=>document.getElementById(id);
const audio=document.getElementById("bgMusic");
let vistos=0;try{if(!ensayo)vistos=+localStorage.getItem("mapa2027")||0}catch(e){}

const P=[[120,900],[275,790],[135,665],[270,540],[125,410],[265,290]];
function dibujar(){
 let s='<svg viewBox="0 0 400 1000"><rect width="400" height="1000" fill="#69c93f"/><path d="M0 0H400V120Q300 175 200 130T0 150Z" fill="#5fd0e8"/><path d="M0 150Q100 100 200 130T400 120" fill="none" stroke="#fbe9a6" stroke-width="16"/>';
 [[20,240],[370,190],[355,395],[35,545],[370,660],[30,790],[345,915],[85,985],[210,185],[200,975]].forEach(([x,y],i)=>{
  const w=48+i%3*12;
  s+=`<ellipse cx="${x+8}" cy="${y+42}" rx="${w}" ry="18" fill="#0003"/><path d="M${x-w} ${y}v26q${w} 34 ${w*2} 0v-26Z" fill="#8fa392"/><ellipse cx="${x}" cy="${y}" rx="${w}" ry="27" fill="#a6e344" stroke="#d6f56a" stroke-width="5"/><circle cx="${x-14}" cy="${y-9}" r="17" fill="#2f9e44"/><circle cx="${x+9}" cy="${y-4}" r="12" fill="#45b84d"/><circle cx="${x+24}" cy="${y+8}" r="4" fill="#ff9ec4"/>`});
 const d="M-20 965Q60 950 120 900C180 850 290 870 275 790S140 750 135 665S280 620 270 540S120 500 125 410S270 370 265 290S150 220 160 205";
 s+=`<path d="${d}" fill="none" stroke="#e9d98a" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fffbe0" stroke-width="4"/>`;
 s+='<g transform="translate(290 90)"><path d="M0 62C-85 12-62-52-28-48Q-6-45 0-24Q6-45 28-48C62-52 85 12 0 62Z" fill="#ff5c7a" stroke="#fff" stroke-width="5"/><path d="M-20 45L-22 84M20 45L22 84" stroke="#7a4a20" stroke-width="3"/><path d="M-36 82H36L24 108H-24Z" fill="#b96b22"/></g></svg>';
 P.forEach(([x,y],i)=>s+=`<button class="nv ${i<vistos?"visto":i==vistos?"abierto":""}" style="left:${x/4}%;top:${y/10}%" data-i="${i}" aria-label="Nivel ${i+1}">${i<=vistos?i+1:"🔒"}${i<vistos?"<b>★★★</b>":""}</button>`);
 s+='<div class="pronto" style="left:40%;top:19%">🔒 2027: próximamente</div>';
 $("mapa").innerHTML=s;$("hud").textContent=`⭐ ${vistos*3}/18`;
 $("mapa").querySelectorAll(".nv").forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(i<=vistos)ver(i)});
}
let actual=0,espera;
function ver(i){
 actual=i;const m=M[i];audio&&audio.play().catch(()=>{});
 $("foto").style.backgroundImage=`url("${m.foto}"),radial-gradient(circle,#8a4a66,#140b18 75%)`;
 $("titulo").textContent=m.titulo;$("frase").textContent=m.texto;$("fecha").textContent=m.fecha;
 $("cine").classList.add("on");$("seguir").style.visibility="hidden";
 clearTimeout(espera);espera=setTimeout(()=>$("seguir").style.visibility="visible",ensayo?1500:15000);
}
$("seguir").onclick=()=>{
 $("cine").classList.remove("on");
 if(actual==vistos){vistos++;try{if(!ensayo)localStorage.setItem("mapa2027",vistos)}catch(e){}}
 dibujar();
 if(actual==5)finalizar();else $("mapa").querySelector(".abierto")?.scrollIntoView({behavior:"smooth",block:"center"});
};
$("cartas").innerHTML=M.map((m,i)=>`<div class="carta" style="--r:${(i%3-1)*5}deg;background-image:url('${m.foto}')">${m.titulo}</div>`).join("");
const cartas=[...$("cartas").children];
let reloj,anim,timers=[];
function finalizar(){
 $("final").classList.add("on");cartas.forEach(c=>c.classList.remove("sale"));
 const paso=()=>{
  const falta=ensayo?0:ANIO_NUEVO-Date.now();
  if(falta>0){const s=Math.ceil(falta/1000);$("saludo").textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,"0")}`;$("sub").textContent="Quédate conmigo, ya casi llega 2027…";$("pronto").textContent="";return}
  clearInterval(reloj);$("saludo").textContent="¡Feliz año nuevo, mi amor! ♥";$("sub").textContent="2027";
  $("pronto").textContent="Próximamente: los recuerdos que haremos en este 2027.";
  cartas.forEach((c,i)=>timers.push(setTimeout(()=>c.classList.add("sale"),600+i*500)));fuegos();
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
$("volver").onclick=()=>{$("final").classList.remove("on");clearInterval(reloj);cancelAnimationFrame(anim);timers.forEach(clearTimeout)};

let abierta=false;
function puerta(){
 if(abierta)return;
 if(!ensayo&&Date.now()<APERTURA){$("caida").classList.add("on");return}
 abierta=true;$("caida").classList.remove("on");$("juego").style.display="block";$("musicToggle").style.display="block";document.title="Nuestro mapa 2027";
 dibujar();setTimeout(()=>$("mapa").querySelector(".nv.abierto,.nv")?.scrollIntoView({block:"center"}),100);
}
puerta();setInterval(puerta,1000);

// Música: empieza con el primer toque y se puede silenciar
let silencio=false;
function sonar(){if(!silencio&&abierta&&audio.paused)audio.play().catch(()=>{})}
$("musicToggle").onclick=e=>{e.stopPropagation();silencio=!silencio;silencio?audio.pause():sonar();$("musicToggle").textContent=silencio?"🔇":"🔊"};
document.addEventListener("pointerdown",e=>{if(e.target!==$("musicToggle"))sonar()});
