/* =========================================================
   CONTENIDO REEMPLAZABLE
   - Para AGREGAR una hoja: copia un bloque { ... }, y pégalo dentro de "hojas".
   - Para QUITAR una hoja: borra su bloque { ... }, completo.
   - Para agregar o quitar un capítulo: igual, con el bloque { capitulo, hojas }.
   La numeración y el grosor del libro se ajustan solos.
   ========================================================= */

// Portada (pasta 1) reemplazable
const PORTADA = {
  etiqueta: "Una dedicatoria para ti",
  titulo: "Todo lo bonito que encuentro en ti",
  texto: "Para Lourdes",
  frase: "Hay personas que hacen más bonito hasta un día cualquiera.",
};

// Contraportada (pasta 2) reemplazable
const CONTRAPORTADA = {
  etiqueta: "Contraportada",
  titulo: "Hasta pronto, Lourdes",
  texto: "Cerrado a la inversa",
  frase: "Gira el libro para volver a la pasta 1.",
};

// Sonido: true = con música, false = en silencio
const SONIDO = true;
// Tu canción: guárdala como assets/audio/musica.mp3
// (si el archivo no existe, suena la melodía incluida)
const MUSIC_URL = "assets/audio/musica.mp3";

// Capítulos y hojas reemplazables
const CAPITULOS = [
  {
    capitulo: "Con cariño",
    hojas: [
      { etiqueta: "Con cariño",
        titulo: "Antes de comenzar",
        texto: "Algunas historias no necesitan ser perfectas para ser especiales. Solo necesitan tener momentos que valga la pena guardar.",
        frase: "Pasa la hoja cuando quieras." },
    ],
  },
  {
    capitulo: "Capítulo I",
    hojas: [
      { etiqueta: "Capítulo I · Tu esencia",
        titulo: "La forma en que eres",
        texto: "Me gusta que seas tú, con tus ocurrencias, tus ideas, tus días tranquilos y también esos días en los que el mundo parece ir demasiado rápido. No hace falta que intentes ser alguien distinta para resultar especial.",
        frase: "Lo bonito está en lo auténtico." },
      { etiqueta: "Capítulo I · Tu esencia",
        titulo: "Tus pequeños detalles",
        texto: "Me gusta descubrir esos gestos que quizá haces sin darte cuenta: la manera en que cuentas algo que te emociona, tus expresiones, tus cambios de tono y esa personalidad que hace que una conversación contigo nunca sea exactamente igual a otra.",
        frase: "Son detalles pequeños, pero se quedan." },
    ],
  },
  {
    capitulo: "Capítulo II",
    hojas: [
      { etiqueta: "Capítulo II · Tu sonrisa",
        titulo: "Ese instante",
        texto: "Hay sonrisas que aparecen y se olvidan; la tuya tiene esa manera de quedarse un ratito en la memoria. Me gusta imaginar que puedo ser parte de alguno de esos momentos que te hacen sonreír de verdad.",
        frase: "Ojalá la vida te dé muchos motivos." },
      { etiqueta: "Capítulo II · Tu mirada",
        titulo: "Lo que dicen tus ojos",
        texto: "A veces una mirada dice más que un mensaje largo. Me gusta cuando tus ojos acompañan lo que cuentas, cuando algo te ilusiona y cuando, sin decir demasiado, compartimos un instante bonito.",
        frase: "Hay cosas que se entienden sin palabras." },
    ],
  },
  {
    capitulo: "Capítulo III",
    hojas: [
      { etiqueta: "Capítulo III · Lo cotidiano",
        titulo: "Hasta un día normal",
        texto: "Me gusta pensar que lo especial no siempre necesita planes enormes. A veces basta una charla, una broma inesperada, compartir una canción o preguntarnos cómo estuvo el día. Contigo, lo sencillo también puede convertirse en recuerdo.",
        frase: "Lo cotidiano también merece un capítulo." },
      { etiqueta: "Capítulo III · Tus gustos",
        titulo: "Conocer tu mundo",
        texto: "Me gusta conocer las cosas que te encantan, escuchar por qué te gustan y descubrir qué historias hay detrás de ellas. Quiero seguir aprendiendo de tu mundo, sin prisa y con curiosidad, como quien encuentra páginas nuevas en su libro favorito.",
        frase: "Siempre hay algo nuevo por descubrir." },
    ],
  },
  {
    capitulo: "Capítulo IV",
    hojas: [
      { etiqueta: "Capítulo IV · Nosotros",
        titulo: "Nuestros recuerdos",
        texto: "Aquí guardaremos esos momentos que merecen quedarse: fotografías, salidas, bromas, conversaciones y pequeñas aventuras. No importa si fueron enormes o sencillas; si nos hicieron felices, tienen un lugar aquí.",
        frase: "Cada recuerdo tiene su espacio." },
    ],
  },
  {
    capitulo: "Galería de recuerdos",
    hojas: [
      { etiqueta: "Galería de recuerdos", titulo: "Pequeños instantes", frase: "Toca una fotografía para verla más grande.",
        // Fotos: guárdalas en assets/img/ con estos nombres (o cambia la ruta)
        fotos: [
          { src: "assets/img/foto1.jpg", pie: "Nuestro recuerdo" },
          { src: "assets/img/foto2.jpg", pie: "Un día bonito" },
          { src: "assets/img/foto3.jpg", pie: "Una aventura" },
          { src: "assets/img/foto4.jpg", pie: "Un instante favorito" },
        ] },
    ],
  },
  {
    capitulo: "Capítulo V",
    hojas: [
      { etiqueta: "Capítulo V · Cositas románticas",
        titulo: "Un abrazo pendiente",
        texto: "Si pudiera pedir algo para este momento, sería darte un abrazo de esos que no tienen prisa. De los que dicen “aquí estoy”, de los que hacen que por un instante todo lo demás pueda esperar.",
        frase: "Y después, muchos besitos." },
      { etiqueta: "Capítulo V · Cositas románticas",
        titulo: "Mis ganas de ti",
        texto: "Tengo ganas de compartir contigo tardes bonitas, canciones que luego nos recuerden a algo, risas por cualquier tontería y esos besitos que parecen poquitos incluso cuando son muchos.",
        frase: "Qué bonito sería coleccionar esos momentos." },
    ],
  },
  {
    capitulo: "Capítulo VI",
    hojas: [
      { etiqueta: "Capítulo VI · Lo que deseo",
        titulo: "Que te vaya bonito",
        texto: "Deseo que nunca te falten razones para sentirte orgullosa de ti, personas que te cuiden bonito y oportunidades para hacer lo que te hace feliz. Quiero verte crecer, cumplir tus sueños y celebrar cada paso que te acerque a ellos.",
        frase: "Tu felicidad también importa." },
      { etiqueta: "Capítulo VI · Lo que deseo",
        titulo: "Seguir coincidiendo",
        texto: "No puedo prometer que todos los días serán de película. Sí puedo decirte que valoro los momentos que compartimos y que me gustaría seguir creando recuerdos, respetando nuestros tiempos y cuidando lo bonito que exista entre nosotros.",
        frase: "Sin prisa. Con cariño. De verdad." },
    ],
  },
  {
    capitulo: "Último capítulo",
    hojas: [
      { etiqueta: "Último capítulo · Una carta",
        titulo: "Para ti, Lourdes",
        texto: "Gracias por ser parte de mis días y por dejarme conocer un poquito de tu mundo. Este libro no pretende describirte por completo —serían necesarias muchísimas páginas—, solo guardar algunas de las razones por las que me pareces alguien tan especial.",
        frase: "Y todavía me quedan muchas cosas bonitas por descubrir." },
    ],
  },
  {
    capitulo: "Fin… o quizá comienzo",
    hojas: [
      { etiqueta: "Fin… o quizá comienzo",
        titulo: "Si pudiera elegir",
        texto: "Volvería a elegir esos momentos sencillos que terminan significando mucho: una conversación más, una risa inesperada, un abrazo largo y la oportunidad de decirte otra vez que me encanta encontrar cosas bonitas en ti.",
        frase: "Con todo mi cariño, para ti.",
        adorno: "♡" },
    ],
  },
];
/* ------------- De aquí hacia abajo no hace falta cambiar nada ------------- */

const tapaPagina = (t, extra) => ({ kind: 'cover', kicker: t.etiqueta, title: t.titulo, body: t.texto, sub: t.frase, ...extra });
const pages = [
  tapaPagina(PORTADA),
  ...CAPITULOS.flatMap(c => c.hojas.map(h => ({ kicker: h.etiqueta || c.capitulo, title: h.titulo, body: h.texto, sub: h.frase, script: h.adorno, gallery: !!h.fotos, fotos: h.fotos }))),
  tapaPagina(CONTRAPORTADA, { isBack: true }),
];
const LAST_PAGE = pages.length - 1;
const CONTENT_PAGES = pages.length - 2;

let current = 0, animating = false, hasOpened = false, audioStarted = false, audioCtx = null, master = null, melodyTimer = null;
let dragStartX = null, isDragging = false, manualRotateY = 0;
const $ = id => document.getElementById(id);

function safeText(s){
  return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function getTiltX(){
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--tilt-x').trim();
  return raw || '19deg';
}

// Cada lado se actualiza por separado, cuando la hoja sale o aterriza
// grosor según el número de hojas (15 hojas = 6px)
const MAX_EDGE = Math.min(14, Math.max(3, Math.round(CONTENT_PAGES * 0.4)));
function rightT(idx){
  if (idx === 0 || idx >= LAST_PAGE) return MAX_EDGE;
  return +(1 + (MAX_EDGE - 1) * (LAST_PAGE - idx) / LAST_PAGE).toFixed(1);
}
function setRight(idx){
  $('book').style.setProperty('--stack-thickness', rightT(idx) + 'px');
  drawEdge('.edge-r', rightT(idx));
}
function setLeft(idx){
  drawEdge('.edge-l', +(MAX_EDGE + 1 - rightT(idx)).toFixed(1));
}
function showV(on){
  $('book').classList.toggle('v-r', on);
  $('book').classList.toggle('v-l', on);
}
function updateThickness(idx){
  $('book').style.setProperty('--grosor-total', MAX_EDGE + 'px');
  setRight(idx);
  setLeft(idx);
  showV(idx > 0 && idx < LAST_PAGE);
}

function drawEdge(sel, t){
  const el = document.querySelector(sel);
  const set = (c, d) => el.querySelector(c).setAttribute('d', d);
  // ambos lados llegan al MISMO punto en la unión (sin escalón)
  set('.paper', '');
  set('.stack', `M0,14 H100 v${t} H14 C8,${14+t} 4,17.5 0,17.5 Z`);
  set('.board', `M0,19 C4,19 8,${15.5+t} 14,${15.5+t} H100`);
}

function buildPageContent(el, idx, includeShadow = false){
  const data = pages[idx];
  const isCover = data.kind === 'cover';
  const face = el.id === 'topPage' ? 'flip-face ' : '';
  if (data.isBack) { el.className = face + 'page'; el.innerHTML = ''; return; }
  el.className = face + 'page' + (isCover ? ' cover' : '') + (el.id === 'backFront' ? ' bv-cover' : '');

  let inner = '';
  if (isCover) {
    const cue = (!hasOpened && !data.isBack)
      ? `<div class="cover-cue" aria-hidden="true"><span class="arrow">‹</span></div>`
      : '';
    inner = `
      <div class="page-kicker">${safeText(data.kicker)}</div>
      <h1>${safeText(data.title)}</h1>
      <p>${safeText(data.body)}</p>
      <div class="heart">♡</div>
      <p style="font-size:.9rem;opacity:.92">${safeText(data.sub)}</p>
      ${cue}
    `;
  } else if (data.gallery) {
    inner = `
      <div class="page-kicker">${safeText(data.kicker)}</div>
      <h2>${safeText(data.title)}</h2>
      <div class="photo-grid">${data.fotos.map((f, i) => `<div class="photo" data-src="${safeText(f.src)}" data-photo="${i}">${f.src ? `<img src="${safeText(f.src)}" alt="${safeText(f.pie)}">` : '<div class="photo-placeholder">＋<br>Agrega una foto</div>'}<small>${safeText(f.pie)}</small></div>`).join('')}</div>
      <p class="script" style="font-size:1.2rem!important;text-align:center">${safeText(data.sub)}</p>
    `;
  } else {
    inner = `
      <div class="page-kicker">${safeText(data.kicker)}</div>
      <h2>${safeText(data.title)}</h2>
      <p>${safeText(data.body)}</p>
      ${data.sub ? `<p class="script">${safeText(data.sub)}</p>` : ''}
      ${data.script ? `<div class="script" style="font-size:2.4rem!important;text-align:center">${data.script}</div>` : ''}
    `;
  }

  const label = idx === 0
    ? 'Lourdes'
    : (data.isBack ? 'Pasta 2' : `Página ${idx} de ${CONTENT_PAGES}`);

  el.innerHTML = `
    ${includeShadow ? '<div class="page-shadow"></div>' : ''}
    <div class="page-content">${inner}</div>
    <div class="page-no">${label}</div>
  `;

  // si la foto todavía no existe, muestra el recuadro
  el.querySelectorAll('.photo img').forEach(img => img.addEventListener('error', () => {
    img.parentElement.dataset.src = '';
    img.outerHTML = '<div class="photo-placeholder">＋<br>Agrega una foto</div>';
  }));

  el.querySelectorAll('[data-photo]').forEach(p => {
    p.addEventListener('pointerdown', e => e.stopPropagation());
    p.addEventListener('click', e => {
      e.stopPropagation();
      showPhoto(p.dataset.src, Number(p.dataset.photo));
    });
  });
}

function updateUI(){
  document.querySelector('.flip-back').classList.remove('page', 'cover', 'backskin');
  const book = $('book');
  const isBack = current === LAST_PAGE;
  const isClosed = current === 0 || isBack;
  manualRotateY = 0;
  book.style.transform = '';
  book.classList.remove('is-closing', 'is-dragging-flip');
  book.classList.toggle('is-open', !isClosed);
  book.classList.toggle('is-back', isBack);
  book.classList.toggle('has-left-stack', current > 0 && current < LAST_PAGE);
  updateThickness(current);
  if (current === 0) {
    $('counter').textContent = 'Portada';
  } else if (isBack) {
    $('counter').textContent = 'Contraportada: desliza para voltear el libro';
  } else {
    $('counter').textContent = `Página ${current} de ${CONTENT_PAGES}`;
  }
}

function go(n){
  if (animating || n < 0 || n >= pages.length || n === current) return;
  tryAutoMusic();
  animating = true;

  const book = $('book');
  const flipper = $('flipper');
  const topPage = $('topPage');
  const underPage = $('underPage');
  const isClosingAuto = n === LAST_PAGE;

  if (n > current && !isClosingAuto) {
    hasOpened = true;
  }

  if (n > current) {
    if (isClosingAuto) {
      book.classList.add('is-closing');
      flipper.querySelector('.flip-back').classList.add('page', 'cover', 'backskin');
      $('counter').textContent = 'Cerrando libro…';
    } else {
      book.classList.remove('is-closing', 'is-back');
      book.classList.add('is-open');
    }
    buildPageContent(topPage, current, false);
    buildPageContent(underPage, n, true);
    if (isClosingAuto) showV(false);
    else {
      setTimeout(() => setRight(n), 200);                      // la hoja se levanta
      setTimeout(() => { setLeft(n); showV(true); }, 820);     // y aterriza a la izquierda
    }
    const shadow = underPage.querySelector('.page-shadow');

    flipper.classList.remove('turn-next', 'turn-prev');
    void flipper.offsetWidth;
    flipper.classList.add('turn-next');
    if (shadow) shadow.classList.add('shadow-next');

    setTimeout(() => {
      current = n;
      buildPageContent(topPage, current, false);
      flipper.classList.remove('turn-next');
      if (shadow) shadow.classList.remove('shadow-next');
      book.style.transition = 'none';
      updateUI();
      void book.offsetWidth;
      book.style.transition = '';
      animating = false;
    }, 880);
  } else {
    const targetClosed = n === 0;
    book.classList.remove('is-closing', 'is-back');
    if (targetClosed) book.classList.remove('is-open', 'has-left-stack');
    buildPageContent(underPage, current, true);
    buildPageContent(topPage, n, false);
    if (targetClosed) showV(false);
    else {
      setTimeout(() => setLeft(n), 200);
      setTimeout(() => setRight(n), 820);
    }
    const shadow = underPage.querySelector('.page-shadow');

    flipper.classList.remove('turn-next', 'turn-prev');
    void flipper.offsetWidth;
    flipper.classList.add('turn-prev');
    if (shadow) shadow.classList.add('shadow-prev');

    setTimeout(() => {
      current = n;
      flipper.classList.remove('turn-prev');
      if (shadow) shadow.classList.remove('shadow-prev');
      updateUI();
      animating = false;
    }, 860);
  }
}

const bookEl = $('book');

function flipToFront(dir){
  animating = true;
  bookEl.style.transform = `rotateX(${getTiltX()}) rotateY(${dir * 180}deg)`;
  setTimeout(() => {
    bookEl.style.transition = 'none';
    current = 0;
    buildPageContent($('topPage'), 0, false);
    buildPageContent($('underPage'), 1, true);
    updateUI();
    void bookEl.offsetWidth;
    bookEl.style.transition = '';
    animating = false;
  }, 600);
}
window.addEventListener('pointercancel', () => { isDragging = false; dragStartX = null; if (!animating) { bookEl.classList.remove('is-dragging-flip'); bookEl.style.transform = ''; } });
bookEl.addEventListener('pointerdown', e => {
  if (animating) return;
  tryAutoMusic();
  isDragging = true;
  dragStartX = e.clientX;
  if (current === LAST_PAGE) {
    bookEl.classList.add('is-dragging-flip');
  }
});

window.addEventListener('pointermove', e => {
  if (!isDragging || dragStartX === null || current !== LAST_PAGE || animating) return;
  const dx = e.clientX - dragStartX;
  manualRotateY = Math.max(-180, Math.min(180, dx * 0.9));
  bookEl.style.transform = `rotateX(${getTiltX()}) translateX(0px) rotateY(${manualRotateY}deg)`;
});

window.addEventListener('pointerup', e => {
  if (!isDragging || dragStartX === null) return;
  const dx = e.clientX - dragStartX;
  isDragging = false;
  dragStartX = null;

  if (current === LAST_PAGE) {
    bookEl.classList.remove('is-dragging-flip');
    if (Math.abs(dx) > 65) flipToFront(Math.sign(dx));
    else bookEl.style.transform = '';
    return;
  }

  if (Math.abs(dx) > 35) {
    go(current + (dx < 0 ? 1 : -1));
  }
});

document.addEventListener('keydown', e => {
  if (animating) return;
  if (current === LAST_PAGE && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) {
    flipToFront(e.key === 'ArrowLeft' ? -1 : 1);
    return;
  }
  if (e.key === 'ArrowRight') go(current + 1);
  if (e.key === 'ArrowLeft') go(current - 1);
  if (e.key === 'Escape') $('modal').classList.remove('show');
});

function showPhoto(src, i){
  $('modalText').innerHTML = src
    ? `<img src="${safeText(src)}" alt="" style="max-width:100%;max-height:60vh">`
    : `Para poner la foto ${i + 1}, guárdala como assets/img/foto${i + 1}.jpg`;
  $('modal').classList.add('show');
}
$('closeModal').onclick = () => $('modal').classList.remove('show');
$('modal').addEventListener('click', e => { if (e.target === $('modal')) $('modal').classList.remove('show'); });

let cancion = null, sinArchivo = false;
function tryAutoMusic(){
  if (!SONIDO || audioStarted) return;
  if (MUSIC_URL && !sinArchivo) {
    cancion = cancion || Object.assign(new Audio(MUSIC_URL), { loop: true });
    audioStarted = true;
    cancion.play().catch(() => {
      audioStarted = false;
      if (cancion.error) { sinArchivo = true; tryAutoMusic(); }
    });
    return;
  }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    audioCtx = audioCtx || new AC();
    audioCtx.resume().then(() => {
      if (audioStarted) return;
      audioStarted = true;
      master = audioCtx.createGain();
      master.gain.value = .045;
      master.connect(audioCtx.destination);
      const notes = [261.63,329.63,392,329.63,293.66,349.23,440,349.23,246.94,329.63,392,329.63,220,293.66,369.99,293.66];
      let i = 0;
      const play = () => {
        if (!audioCtx || audioCtx.state !== 'running') return;
        let t = audioCtx.currentTime;
        let osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.value = notes[i++ % notes.length];
        gain.gain.setValueAtTime(.0001, t);
        gain.gain.exponentialRampToValueAtTime(.45, t + .12);
        gain.gain.exponentialRampToValueAtTime(.0001, t + 1.15);
        osc.connect(gain);
        gain.connect(master);
        osc.start(t);
        osc.stop(t + 1.2);
      };
      play();
      melodyTimer = setInterval(play, 720);
    }).catch(() => {});
  } catch (_) {}
}

window.addEventListener('DOMContentLoaded', () => {
  tryAutoMusic();
});
document.addEventListener('pointerdown', tryAutoMusic, {once:true, passive:true});

const back = pages[LAST_PAGE];
const backHTML = `<div class="back-text"><div class="page-kicker">${safeText(back.kicker)}</div><h2>${safeText(back.title)}</h2><p>${safeText(back.body)}</p><p>♡</p><p>${safeText(back.sub)}</p><div class="page-kicker">Pasta 2</div></div>`;
document.querySelector('.bv-blank').classList.add('page', 'cover', 'backskin');
document.querySelectorAll('.bv-blank, .flip-back').forEach(el => el.innerHTML = backHTML);
buildPageContent($('backFront'), 0, false);
buildPageContent($('topPage'), 0, false);
buildPageContent($('underPage'), 1, true);
updateUI();
