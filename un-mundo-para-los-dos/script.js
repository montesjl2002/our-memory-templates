const $ = id => document.getElementById(id);
const ver = id => { document.querySelectorAll('.pantalla').forEach(p => p.classList.toggle('on', p.id === id)); rotular(); };
// Qué hay en la consola: una pantalla de inicio, un mensaje o el juego
const modo = () => document.querySelector('.pantalla.on')?.id || ($('nota').classList.contains('on') ? 'nota' : 'juego');
const rotular = () => $('accion').textContent = { carga: '...', menu: 'JUGAR', crear: 'ABRIR', nota: 'SEGUIR', juego: 'BRINCO' }[modo()];
const mensajes = [...document.querySelectorAll('#mensajes li')].map(l => l.textContent);
const cv = $('mundo'), g = cv.getContext('2d'), musica = $('musica');
let mudo = false, alto = 0, vel = 0, bloques = 0;
const suena = n => { if (mudo) return; const a = $('s-' + n).cloneNode(); a.play().catch(() => {}); };
const ponerMusica = () => { musica.volume = .5; if (!mudo) musica.play().catch(() => {}); };

requestAnimationFrame(() => $('avance').style.width = '100%');
setTimeout(() => ver('menu'), 2700);
$('sonido').onclick = () => { mudo = !mudo; mudo ? musica.pause() : ponerMusica(); $('sonido').textContent = mudo ? 'SONIDO: NO' : 'SONIDO: SÍ'; };

const PASO = 7, LARGO = PASO * (mensajes.length + 2), CASA = LARGO - 6;
const suelo = x => x > CASA - 4 ? 0 : Math.round(Math.sin(x / 4) + Math.sin(x / 9));
const corazones = mensajes.map((texto, i) => ({ x: PASO * (i + 1), texto, listo: false, alt: i % 3 === 1 ? 3.6 : 1.2 }));
const flores = [];
// Los colores del mundo se leen de style.css
const css = getComputedStyle(document.documentElement);
const C = n => css.getPropertyValue('--' + n).trim();

// Bloques con textura pixelada (8x8), generados una sola vez
function textura(base, arriba) {
  const c = document.createElement('canvas'); c.width = c.height = 8;
  const t = c.getContext('2d');
  t.fillStyle = base; t.fillRect(0, 0, 8, 8);
  for (let i = 0; i < 64; i++) {
    const r = (i * 37 + (i >> 3) * 11) % 13;
    if (r > 3) continue;
    t.fillStyle = r < 2 ? '#0003' : '#fff3'; t.fillRect(i % 8, i >> 3, 1, 1);
  }
  if (arriba) { t.fillStyle = arriba; t.fillRect(0, 0, 8, 2); [0, 2, 3, 6].forEach(i => t.fillRect(i, 2, 1, 1)); }
  t.fillStyle = '#0002'; t.fillRect(0, 7, 8, 1); t.fillRect(7, 0, 1, 8);
  return c;
}
const B = {
  pasto: textura(C('tierra'), C('pasto')), tierra: textura(C('tierra')), piedra: textura(C('piedra')),
  tronco: textura(C('tronco')), hojas: textura(C('hojas')),
  techo: textura(C('techo')), pared: textura(C('pared')), ventana: textura(C('ventana')), puerta: textura(C('tronco'))
};
let dir = 0;
let x = 2, meta = 2, ella = 0.6, T = 32, W, H, fin = 0, abierta = false;

function medir() {
  W = cv.width = cv.clientWidth || 360; H = cv.height = cv.clientHeight || 420;
  T = Math.max(20, Math.floor(Math.min(H / 11, W / 11)));
  g.imageSmoothingEnabled = false;
}
new ResizeObserver(medir).observe(cv); medir();
// al construir la casa, la cámara se queda mirándola
let camX = 0;
const camara = () => camX;
const destinoCamara = () => Math.max(0, Math.min(LARGO * T - W, (fin && (!dibujar.carta || Math.abs(x - CASA + 3) < .5) ? CASA + 1.5 : x + .5) * T - W / 2));
const ocupado = () => modo() !== 'juego' || (fin && !dibujar.carta);
const piso = c => Math.floor(H * .72) - suelo(c) * T;
const caja = (px, py, w, h, color) => { g.fillStyle = color; g.fillRect(Math.round(px), Math.round(py), Math.ceil(w), Math.ceil(h)); };
const bloque = (px, py, tipo) => g.drawImage(B[tipo], Math.round(px), Math.round(py), T + 1, T + 1);
function corazon(px, py, t, color) {
  ['0110110', '1111111', '1111111', '0111110', '0011100', '0001000'].forEach((f, j) =>
    [...f].forEach((v, i) => v === '1' && caja(px + i * t, py + j * t, t, t, color)));
}
function persona(px, base, pelo, ropa, largo, camina) {
  const u = T / 8, paso = camina ? Math.sin(Date.now() / 90) * u : 0, y = base - 15 * u;
  caja(px + 2 * u + paso, y + 11 * u, 2 * u, 4 * u, '#3d3560');
  caja(px + 5 * u - paso, y + 11 * u, 2 * u, 4 * u, '#3d3560');
  caja(px + u, y + 6 * u, 7 * u, 5 * u, ropa);
  caja(px + u, y, 7 * u, 6 * u, '#f2c29b');
  caja(px + u, y - u, 7 * u, 2 * u, pelo);
  if (largo) { caja(px, y, 2 * u, 9 * u, pelo); caja(px + 7 * u, y, 2 * u, 9 * u, pelo); }
  caja(px + 3 * u, y + 2 * u, u, u, '#2a1838'); caja(px + 6 * u, y + 2 * u, u, u, '#2a1838');
  caja(px + 4 * u, y + 4 * u, 2 * u, u, '#c0566f');
}

const limite = v => Math.max(1, Math.min(LARGO - 2, v));
cv.addEventListener('pointerdown', e => { if (!ocupado()) meta = limite((e.clientX - cv.getBoundingClientRect().left + camara()) / T - .5); });

// Cruceta: se mantiene presionada y se puede deslizar el dedo de un lado al otro
const cruz = $('cruz'), dedos = new Map();
function actualizarCruz() {
  const lados = [...dedos.values()];
  dir = lados.length ? lados[lados.length - 1] : 0;
  $('izq').classList.toggle('activo', dir < 0); $('der').classList.toggle('activo', dir > 0);
  if (!dir) meta = x;
}
function tocarCruz(e) {
  const r = cruz.getBoundingClientRect();
  dedos.set(e.pointerId, e.clientX < r.left + r.width / 2 ? -1 : 1);
  actualizarCruz();
}
cruz.addEventListener('pointerdown', e => { cruz.setPointerCapture(e.pointerId); tocarCruz(e); });
cruz.addEventListener('pointermove', e => dedos.has(e.pointerId) && tocarCruz(e));
['pointerup', 'pointercancel', 'lostpointercapture'].forEach(n => cruz.addEventListener(n, e => { if (dedos.delete(e.pointerId)) actualizarCruz(); }));

function saltar() { if (!ocupado() && alto === 0) { vel = 13; suena('salto'); } }
function sembrar() {
  if (ocupado()) return;
  suena('flor');
  flores.push({ x: Math.round(x) + (flores.length % 3) * .3, color: C(['flor1', 'flor2', 'flor3'][flores.length % 3]) });
}
// Se brinca al tocar; los menús avanzan al soltar (así el celular permite iniciar la música)
$('salto').addEventListener('pointerdown', () => { alPulsar = modo(); if (alPulsar === 'juego') saltar(); });
$('salto').addEventListener('click', () => { if (alPulsar !== 'juego' && alPulsar === modo()) avanzar(alPulsar); });
$('flor').addEventListener('pointerdown', sembrar);
addEventListener('contextmenu', e => e.preventDefault());

// Teclado (para probar en computadora)
addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') dir = -1;
  if (e.key === 'ArrowRight') dir = 1;
  if (e.code === 'Space' || e.key === 'ArrowUp' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) modo() === 'juego' ? saltar() : avanzar(modo()); }
});
addEventListener('keyup', e => { if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { dir = 0; meta = x; } });
addEventListener('blur', () => { dedos.clear(); actualizarCruz(); });
document.addEventListener('visibilitychange', () => { if (document.hidden) musica.pause(); else if (!$('carga').classList.contains('on') && !$('menu').classList.contains('on')) ponerMusica(); });
function nota(texto) { suena(dibujar.carta ? 'ganar' : 'corazon'); abierta = true; meta = x; $('notaTexto').textContent = texto; $('nota').classList.add('on'); desde = performance.now(); rotular(); }

// El botón A hace todo: jugar, abrir el mundo, seguir y brincar
let desde = 0, alPulsar = 'juego';
function avanzar(m) {
  if (m === 'menu') { suena('boton'); ponerMusica(); ver('crear'); }
  else if (m === 'crear') { suena('boton'); $('titulo').textContent = $('nombre').textContent; ver(''); }
  else if (m === 'nota' && performance.now() - desde > 500) { abierta = false; $('nota').classList.remove('on'); rotular(); }
}

const plano = ['..rrr..', '.rrrrr.', 'rrrrrrr', '.mwmwm.', '.mmpmm.', '.mmpmm.'];
let antes = performance.now();
function dibujar(ahora) {
  const dt = Math.min(.05, (ahora - antes) / 1000); antes = ahora;
  if (dir && !ocupado()) meta = x = limite(x + dir * 5 * dt);
  const d = meta - x, camina = Math.abs(d) > .05 || (dir && !ocupado());
  if (camina) x += Math.sign(d) * Math.min(Math.abs(d), 5 * dt);
  ella += (x - 1.2 - ella) * Math.min(1, 3 * dt);
  // brinco
  if (vel || alto) { alto = Math.max(0, alto + vel * dt); vel = alto ? vel - 32 * dt : 0; }
  camX += (destinoCamara() - camX) * Math.min(1, 4 * dt);
  const cam = camX, noche = fin > 0;
  const cielo = g.createLinearGradient(0, 0, 0, H);
  cielo.addColorStop(0, noche ? C('noche') : C('cielo')); cielo.addColorStop(1, noche ? C('atardecer') : C('horizonte'));
  caja(0, 0, W, H, cielo);
  if (noche) for (let i = 0; i < 60; i++) caja((i * 137) % W, (i * 89) % (H * .5), 3, 3, '#fff');
  caja(W * .74, H * .14, T * 1.8, T * 1.8, noche ? '#fdf6d8' : C('sol'));
  for (let i = 0; i < 4; i++) {
    const ancho = W + 6 * T, nx = ((i * T * 6.5 + ahora / 90 - cam * .25) % ancho + ancho) % ancho - 4 * T, ny = H * (.12 + (i % 2) * .13);
    g.globalAlpha = noche ? .25 : .9;
    caja(nx, ny, T * 3, T * .7, '#fff'); caja(nx + T * .6, ny - T * .5, T * 1.6, T * .5, '#fff');
    g.globalAlpha = 1;
  }
  for (let c = Math.floor(cam / T); c <= (cam + W) / T; c++) {
    const px = c * T - cam, y = piso(c);
    for (let j = 0; y + j * T < H; j++) bloque(px, y + j * T, j === 0 ? 'pasto' : j < 3 ? 'tierra' : 'piedra');
    if (c % 7 === 3 && c < CASA - 5) {
      bloque(px, y - T, 'tronco'); bloque(px, y - 2 * T, 'tronco');
      [[-1, 3], [0, 3], [1, 3], [0, 4]].forEach(([i, j]) => bloque(px + i * T, y - j * T, 'hojas'));
    }
  }
  flores.forEach(f => { const px = f.x * T - cam, y = piso(Math.round(f.x)); caja(px + T * .45, y - T * .5, T * .1, T * .5, C('hojas')); corazon(px + T * .25, y - T * .85, T / 14, f.color); });
  corazones.forEach(c => {
    if (c.listo) return;
    corazon(c.x * T - cam, piso(c.x) - T * (c.alt + .4) + Math.sin(ahora / 300 + c.x) * 5, T / 7, C('corazon'));
    if (!abierta && Math.abs(c.x - x) < .6 && c.alt > alto - .2 && c.alt < alto + 2) { c.listo = true; nota(c.texto); }
  });
  const listos = corazones.filter(c => c.listo).length;
  $('cuenta').textContent = `❤ ${listos}/${corazones.length}`;
  if (listos === corazones.length && !abierta) {
    if (!fin) { fin = ahora; meta = CASA - 3; }
    const n = Math.floor((ahora - fin) / 90);
    let k = 0;
    if (bloques < 30 && n > bloques) { bloques = Math.min(30, n); suena('bloque'); }
    for (let j = plano.length - 1; j >= 0; j--) [...plano[j]].forEach((v, i) => {
      if (v !== '.' && k++ < n) bloque((CASA - 2 + i) * T - cam, piso(CASA) - (plano.length - j) * T, { r: 'techo', m: 'pared', w: 'ventana', p: 'puerta' }[v]);
    });
    if (n > 60 && fin > 0 && !dibujar.carta) { dibujar.carta = true; nota($('carta').content.textContent); }
  }
  persona(ella * T - cam, piso(Math.round(ella)) - alto * T * .8, '#8a4b2f', C('ropa-ella'), true, camina);
  persona(x * T - cam, piso(Math.round(x)) - alto * T, '#2b1d1a', C('ropa-el'), false, camina);
  requestAnimationFrame(dibujar);
}
requestAnimationFrame(dibujar);
