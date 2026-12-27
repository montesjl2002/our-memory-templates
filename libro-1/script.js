/* =========================================================
   CONTENIDO REEMPLAZABLE
   - Para AGREGAR una hoja: copia un bloque { ... }, y pégalo dentro de "hojas".
   - Para QUITAR una hoja: borra su bloque { ... }, completo.
   - Para agregar o quitar un capítulo: igual, con el bloque { capitulo, hojas }.
   La numeración y el grosor del libro se ajustan solos.
   ========================================================= */

// El contenido se edita en index.html
const texto = (el, sel) => el.querySelector(sel)?.textContent.trim() || '';
const tapaPagina = (id, extra) => { const t = document.getElementById(id); return { kind: 'cover', kicker: texto(t, '.etiqueta'), title: texto(t, '.titulo'), body: texto(t, '.texto'), sub: texto(t, '.frase'), ...extra }; };
const pages = [
  tapaPagina('portada'),
  ...[...document.querySelectorAll('#contenido section')].flatMap(c =>
    [...c.querySelectorAll('article')].map(h => ({ kicker: h.dataset.etiqueta || c.dataset.capitulo, html: h.innerHTML }))),
  tapaPagina('contraportada', { isBack: true }),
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
  } else {
    inner = `<div class="page-kicker">${safeText(data.kicker)}</div>${data.html}`;
  }

  const label = idx === 0
    ? 'Lourdes'
    : (data.isBack ? 'Pasta 2' : `Página ${idx} de ${CONTENT_PAGES}`);

  el.innerHTML = `
    ${includeShadow ? '<div class="page-shadow"></div>' : ''}
    <div class="page-content">${inner}</div>
    <div class="page-no">${label}</div>
  `;

  el.querySelectorAll('.photo').forEach(p => {
    p.addEventListener('pointerdown', ev => ev.stopPropagation());
    p.addEventListener('click', ev => { ev.stopPropagation(); showPhoto(p.querySelector('img')); });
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

function showPhoto(img){
  $('modalText').innerHTML = `<img src="${img.getAttribute('src')}" alt="" style="max-width:100%;max-height:60vh">`;
  $('modal').classList.add('show');
}
$('closeModal').onclick = () => $('modal').classList.remove('show');
$('modal').addEventListener('click', e => { if (e.target === $('modal')) $('modal').classList.remove('show'); });

const cancion = $('bgMusic'), botonSonido = $('musicToggle');
let silencio = false;
function tryAutoMusic(){
  if (!silencio && cancion.paused) cancion.play().catch(() => {});
}
botonSonido.addEventListener('click', ev => {
  ev.stopPropagation();
  silencio = !silencio;
  if (silencio) cancion.pause(); else tryAutoMusic();
  botonSonido.textContent = silencio ? '🔇' : '🔊';
});

window.addEventListener('DOMContentLoaded', () => {
  tryAutoMusic();
});
document.addEventListener('pointerdown', ev => { if (ev.target !== botonSonido) tryAutoMusic(); }, {once:true, passive:true});

const back = pages[LAST_PAGE];
const backHTML = `<div class="back-text"><div class="page-kicker">${safeText(back.kicker)}</div><h2>${safeText(back.title)}</h2><p>${safeText(back.body)}</p><p>♡</p><p>${safeText(back.sub)}</p><div class="page-kicker">Pasta 2</div></div>`;
document.querySelector('.bv-blank').classList.add('page', 'cover', 'backskin');
document.querySelectorAll('.bv-blank, .flip-back').forEach(el => el.innerHTML = backHTML);
buildPageContent($('backFront'), 0, false);
buildPageContent($('topPage'), 0, false);
buildPageContent($('underPage'), 1, true);
updateUI();
