const $ = id => document.getElementById(id);
const frases = [...document.querySelectorAll('#frases li')].map(l => l.textContent.trim());
const total = frases.length;
const guardados = [];
let estado = 'listo', mudo = false;

const suena = n => { if (!mudo) $('s-' + n).cloneNode().play().catch(() => {}); };
const pantalla = t => $('lcd').textContent = t;
const actualizar = () => $('cuenta').textContent = `${guardados.length}/${total}`;

function ticket(i) {
  const t = $('molde').content.firstElementChild.cloneNode(true);
  const dos = n => String(n).padStart(2, '0');
  t.querySelector('.numero').textContent = `N.º ${dos(i + 1)} de ${total}`;
  t.querySelector('.razon').textContent = `RAZÓN #${i + 1}`;
  t.querySelector('.frase').textContent = frases[i];
  return t;
}

function insertar(moneda) {
  if (estado !== 'listo') return false;
  estado = 'imprimiendo';
  moneda.remove();
  const i = total - $('monedas').children.length - 1;
  suena('moneda');
  pantalla('Imprimiendo tu ticket…');
  [350, 650, 950, 1250].forEach(ms => setTimeout(() => suena('imprimir'), ms));
  const salida = $('impreso');
  salida.replaceChildren(ticket(i));
  salida.dataset.i = i;
  salida.hidden = false;
  setTimeout(() => { estado = 'esperando'; pantalla('Toca el ticket para tomarlo'); }, 1700);
  return true;
}

$('impreso').onclick = () => {
  if (estado !== 'esperando') return;
  estado = 'viendo';
  const i = +$('impreso').dataset.i;
  if (!guardados.includes(i)) guardados.push(i);
  $('impreso').hidden = true;
  suena('ticket');
  abrir(i);
  actualizar();
};

function abrir(i) { $('grande').replaceChildren(ticket(i)); $('visor').hidden = false; $('visor').scrollTop = 0; }

$('guardar').onclick = () => {
  $('visor').hidden = true;
  if (estado !== 'viendo') return;
  if ($('monedas').children.length) { estado = 'listo'; pantalla('Inserta otra moneda'); }
  else { estado = 'fin'; pantalla($('final').content.textContent); suena('final'); }
};

$('coleccion').onclick = () => {
  $('lista').replaceChildren(...frases.map((_, i) => {
    const b = document.createElement('button'), tiene = guardados.includes(i);
    b.textContent = tiene ? `♥ ${i + 1}` : '?';
    b.disabled = !tiene;
    b.onclick = () => abrir(i);
    return b;
  }));
  // el visor queda encima del álbum
  $('album').hidden = false;
};
$('cerrar').onclick = () => $('album').hidden = true;
$('sonido').onclick = () => { mudo = !mudo; $('sonido').textContent = `Sonido: ${mudo ? 'no' : 'sí'}`; };

// Monedas: se tocan o se arrastran hasta la ranura
function crearMoneda() {
  const m = document.createElement('button');
  let inicio = null;
  m.className = 'moneda'; m.textContent = '♥'; m.setAttribute('aria-label', 'Depositar moneda');
  const sobre = e => { const r = $('ranura').getBoundingClientRect(), k = 24;
    return e.clientX > r.left - k && e.clientX < r.right + k && e.clientY > r.top - k && e.clientY < r.bottom + k; };
  const soltar = () => { inicio = null; m.style.transform = ''; m.classList.remove('arrastrando'); $('ranura').classList.remove('cerca'); };
  m.onpointerdown = e => { if (estado !== 'listo') return; inicio = [e.clientX, e.clientY]; m.setPointerCapture(e.pointerId); m.classList.add('arrastrando'); };
  m.onpointermove = e => { if (!inicio) return; m.style.transform = `translate(${e.clientX - inicio[0]}px,${e.clientY - inicio[1]}px)`; $('ranura').classList.toggle('cerca', sobre(e)); };
  m.onpointerup = e => {
    if (!inicio) return;
    const toque = Math.hypot(e.clientX - inicio[0], e.clientY - inicio[1]) < 10, acierto = sobre(e);
    soltar();
    if (toque || acierto) insertar(m);
  };
  m.onpointercancel = soltar;
  m.onclick = e => { if (e.detail === 0) insertar(m); }; // teclado
  return m;
}
$('monedas').append(...frases.map(crearMoneda));
pantalla('Inserta una moneda');
actualizar();
