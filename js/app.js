/* Vivienda Vallines · comportamiento de la web (fase 2) */
{
const C = window.CONTENIDO;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- menú ---------- */
const btnMenu = $('.menu-btn'), menu = $('#menu');
btnMenu.addEventListener('click', () => {
  const abierto = menu.classList.toggle('abierto');
  btnMenu.setAttribute('aria-expanded', abierto);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => { menu.classList.remove('abierto'); btnMenu.setAttribute('aria-expanded', false); }));
const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
const top = $('#top');
let ultimoY = 0;
const alScroll = () => {
  const y = scrollY, h = document.documentElement.scrollHeight - innerHeight;
  top.classList.toggle('solida', y > innerHeight * 0.6);
  top.classList.toggle('oculta', y > innerHeight && y > ultimoY + 4 && !menu.classList.contains('abierto'));
  if (y < ultimoY - 4) top.classList.remove('oculta');
  ultimoY = y;
  top.style.setProperty('--p', h > 0 ? (y / h).toFixed(4) : 0);
  if (!reducido) $$('[data-parallax]').forEach(img => {
    const r = img.parentElement.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    const k = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
    img.style.transform = `translateY(${(k * -5).toFixed(2)}%)`;
  });
};
addEventListener('scroll', () => requestAnimationFrame(alScroll), { passive: true });
alScroll();

/* aparición al entrar en pantalla + contadores */
const contar = el => {
  const de = Number(el.dataset.de), a = Number(el.dataset.a), t0 = performance.now(), dur = 1400;
  const paso = t => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
    el.textContent = Math.round(de + (a - de) * e); if (k < 1) requestAnimationFrame(paso); };
  requestAnimationFrame(paso);
};
const verObs = new IntersectionObserver(ents => ents.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add('visible'); verObs.unobserve(e.target);
  if (!reducido) $$('[data-de]', e.target).forEach(contar);
}), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
const observarRv = () => $$('.rv:not(.visible)').forEach(el => verObs.observe(el));

const secciones = $$('main > section[id]');
const marcar = new IntersectionObserver(ents => {
  ents.forEach(e => {
    if (!e.isIntersecting) return;
    $$('#menu a').forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + e.target.id));
  });
}, { rootMargin: '-45% 0px -50% 0px' });
secciones.forEach(s => marcar.observe(s));

/* ---------- tablas ---------- */
$('#tabla-actual').innerHTML = C.estancias_actual.map(([n, m]) => `<tr><td>${esc(n)}</td><td class="r">${esc(m)}</td></tr>`).join('');
const filaProg = ([n, m, a]) => `<tr><td>${esc(n)}</td><td class="r">${esc(m)}</td><td class="r${a === 'Nuevo' ? ' nuevo' : ''}">${esc(a)}</td></tr>`;
$('#tabla-noche').innerHTML = C.programa.noche.map(filaProg).join('');
$('#tabla-dia').innerHTML = C.programa.dia.map(filaProg).join('');

/* ---------- galerías + lightbox ---------- */
const listas = {};
const item = (lista, i, cls = '') => {
  const it = listas[lista][i];
  return `<button class="g-item ${cls}" data-lista="${lista}" data-i="${i}" aria-label="Ampliar: ${esc(it.titulo)}">
    <span class="g-img"><img src="${esc(it.src)}"${it.mini ? ` srcset="${esc(it.mini)} 640w, ${esc(it.src)} 1200w" sizes="(max-width: 760px) 100vw, 45vw"` : ''} alt="${esc(it.titulo)}" loading="lazy"></span>
    <span class="c">${esc(it.titulo)}</span></button>`;
};
listas.actual = C.galeria_actual;
{
  const g = $('#galeria-actual');
  const [primera, ...resto] = C.galeria_actual.map((_, i) => i);
  g.innerHTML = [primera, ...resto].map(i => item('actual', i)).join('');
}
listas.variante = C.variante;
$('#modelo').innerHTML = C.modelo.map((grupo, gi) => {
  const k = 'modelo' + gi; listas[k] = grupo.imagenes;
  return `<div class="modelo-grupo rv${grupo.foto ? ' foto' : ''}"><div class="g-hd"><div><p class="lbl">${esc(grupo.fecha)}</p><p class="c">${esc(grupo.nota)} · ${grupo.imagenes.length} ${grupo.imagenes.length === 1 ? 'imagen' : 'imágenes'}</p></div>
    <div class="tira-nav"><button data-tira="${gi}" data-dir="-1" aria-label="Anteriores"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><button data-tira="${gi}" data-dir="1" aria-label="Siguientes"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button></div></div>
    <div class="tira" id="tira-${gi}">${grupo.imagenes.map((_, i) => item(k, i)).join('')}</div></div>`;
}).join('');
$$('.tira-nav button').forEach(b => b.addEventListener('click', () => {
  const t = $('#tira-' + b.dataset.tira);
  t.scrollBy({ left: Number(b.dataset.dir) * t.clientWidth * 0.8, behavior: 'smooth' });
}));

const lb = $('#lightbox'); let lbLista = null, lbI = 0, lbVolver = null;
const lbMostrar = () => {
  const it = listas[lbLista][lbI];
  $('img', lb).src = it.src; $('img', lb).alt = it.titulo; $('figcaption', lb).textContent = it.titulo;
};
document.addEventListener('click', e => {
  const b = e.target.closest('.g-item'); if (!b) return;
  lbLista = b.dataset.lista; lbI = Number(b.dataset.i); lbVolver = b;
  lbMostrar(); lb.hidden = false; requestAnimationFrame(() => lb.classList.add('abierto')); $('.lb-cerrar', lb).focus();
});
const lbPaso = d => { const n = listas[lbLista].length; lbI = (lbI + d + n) % n; lbMostrar(); };
const lbCerrar = () => { lb.classList.remove('abierto'); setTimeout(() => { lb.hidden = true; }, 300); lbVolver && lbVolver.focus(); };
$('.lb-prev', lb).addEventListener('click', () => lbPaso(-1));
$('.lb-next', lb).addEventListener('click', () => lbPaso(1));
$('.lb-cerrar', lb).addEventListener('click', lbCerrar);
lb.addEventListener('click', e => { if (e.target === lb) lbCerrar(); });

/* ---------- comparador ---------- */
const VISTAS = {
  planta: ['img/comparativa/cmp-exist.png', 'img/comparativa/cmp-prop.png', 'Planta baja'],
  sur: ['img/comparativa/cmp-sur-e.png', 'img/comparativa/cmp-sur-p.png', 'Alzado sur'],
  este: ['img/comparativa/cmp-este-e.png', 'img/comparativa/cmp-este-p.png', 'Alzado este']
};
const sl = $('.slider'), chk = $('#resaltar');
const ponerVista = v => {
  const [a, p, t] = VISTAS[v];
  $('.s-base', sl).src = a; $('.s-base', sl).alt = t + ' · estado actual';
  $('.s-top img', sl).src = p; $('.s-top img', sl).alt = t + ' · propuesta';
  sl.classList.toggle('resaltar', v === 'planta' && chk.checked);
  chk.disabled = v !== 'planta';
  $$('.comp-tabs button').forEach(b => b.setAttribute('aria-selected', b.dataset.vista === v));
  ponerPos(50);
};
const ponerPos = pct => {
  pct = Math.max(0, Math.min(100, pct));
  $('.s-top', sl).style.clipPath = `inset(0 ${100 - pct}% 0 0)`;
  $('.s-handle', sl).style.left = pct + '%';
  sl.setAttribute('aria-valuenow', Math.round(pct)); posActual = pct;
};
let posActual = 50;
sl.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') { ponerPos(posActual - 3); e.preventDefault(); }
  if (e.key === 'ArrowRight') { ponerPos(posActual + 3); e.preventDefault(); }
});
$$('.comp-tabs button').forEach(b => b.addEventListener('click', () => ponerVista(b.dataset.vista)));
chk.addEventListener('change', () => sl.classList.toggle('resaltar', chk.checked));
let arrastre = false;
const posDesde = e => { const r = sl.getBoundingClientRect(); ponerPos((e.clientX - r.left) / r.width * 100); };
sl.addEventListener('pointerdown', e => { arrastre = true; sl.setPointerCapture(e.pointerId); posDesde(e); });
sl.addEventListener('pointermove', e => { if (arrastre) posDesde(e); });
sl.addEventListener('pointerup', () => { arrastre = false; });
ponerVista('planta'); ponerPos(50);

/* ---------- listas de planos ---------- */
const tarjeta = (num, tit, mini, datos) => `<div class="pl">
  <button class="pl-img" ${datos} aria-label="Abrir ${esc(num)} ${esc(tit)}"><img src="${esc(mini)}" alt="" loading="lazy"></button>
  <p class="pl-num">${esc(num)}</p><p class="pl-tit">${esc(tit)}</p>
  <div class="pl-acc"><button ${datos}>Ver</button><button ${datos} data-solo-descargar="1">Descargar</button></div></div>`;
$('#lista-A').innerHTML = C.paqueteA.map(g => `<p class="grupo-hd rv">${esc(g.grupo)} <i>${g.planos.length}</i></p><div class="planos">` +
  g.planos.map(([n, t, f]) => tarjeta(n, t, 'img/miniaturas/A_' + f.replace('.pdf', '.jpg'),
    `data-abrir="A" data-archivo="${esc(f)}" data-titulo="${esc(n + ' · ' + t)}"`)).join('') + '</div>').join('');
const B = C.paqueteB;
$('#lista-B').innerHTML = '<div class="planos">' + B.laminas.map(([n, t, p]) => tarjeta(n, t, `${B.miniPrefijo || 'img/miniaturas/B_p'}${p}.jpg`,
  `data-abrir="B" data-archivo="${esc(B.archivo)}" data-pagina="${p}" data-titulo="${esc(n + ' · ' + t)}"`)).join('') +
  B.pendientes.map(t => `<div class="pl pl-pend"><div class="pl-img">Pendiente</div><p class="pl-num">—</p><p class="pl-tit">${esc(t)}</p></div>`).join('') + '</div>';
$$('.tabs button').forEach(b => b.addEventListener('click', () => {
  $$('.tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
  $('#paquete-A').hidden = b.dataset.paquete !== 'A';
  $('#paquete-B').hidden = b.dataset.paquete !== 'B';
}));

/* ---------- visor de planos (PDF.js, PDF vectorial original) ---------- */
const V = $('#visor'), lienzo = $('.v-lienzo', V), canvas = $('canvas', V), estado = $('.v-estado', V);
const lib = window.pdfjsLib;
if (lib) lib.GlobalWorkerOptions.workerSrc = 'js/vendor/pdf.worker.min.js';
let doc = null, pag = 1, escala = 1, ajustada = true, actual = null, volverA = null, tarea = null;
const rutaDe = (paq, archivo) => `planos/${paq === 'A' ? 'estado-actual' : 'propuesta'}/${archivo}`;
const MAX_PX = 6.0e7;

async function pintar() {
  if (!doc) return;
  const p = await doc.getPage(pag);
  const base = p.getViewport({ scale: 1 });
  if (ajustada) escala = Math.min((lienzo.clientWidth - 32) / base.width, (lienzo.clientHeight - 32) / base.height);
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  let s = escala * dpr;
  if (base.width * base.height * s * s > MAX_PX) s = Math.sqrt(MAX_PX / (base.width * base.height));
  const vp = p.getViewport({ scale: s });
  if (tarea) { try { tarea.cancel(); } catch (e) {} }
  canvas.width = Math.floor(vp.width); canvas.height = Math.floor(vp.height);
  canvas.style.width = Math.floor(base.width * escala) + 'px'; canvas.style.height = Math.floor(base.height * escala) + 'px';
  tarea = p.render({ canvasContext: canvas.getContext('2d'), viewport: vp });
  try { await tarea.promise; } catch (e) { return; }
  estado.hidden = true;
  $('.v-pag', V).textContent = `${pag} / ${doc.numPages}`;
  $('.v-zoom', V).textContent = Math.round(escala * 100) + ' %';
  $('[data-acc=prev]', V).disabled = pag <= 1; $('[data-acc=next]', V).disabled = pag >= doc.numPages;
}

async function abrir(b) {
  volverA = b;
  actual = { paq: b.dataset.abrir, archivo: b.dataset.archivo, titulo: b.dataset.titulo };
  $('#visor-titulo').textContent = actual.titulo;
  V.hidden = false; requestAnimationFrame(() => V.classList.add('abierto')); document.body.style.overflow = 'hidden';
  estado.hidden = false; estado.textContent = 'Cargando plano…';
  canvas.width = canvas.height = 0;
  pag = Number(b.dataset.pagina || 1); ajustada = true;
  if (!lib) { estado.textContent = 'No se ha podido cargar el visor de PDF.'; return; }
  try {
    doc = await lib.getDocument(rutaDe(actual.paq, actual.archivo)).promise;
    await pintar();
    lienzo.focus();
  } catch (e) { estado.textContent = 'No se ha podido abrir el plano.'; }
}
function cerrar() { V.classList.remove('abierto'); V.hidden = true; document.body.style.overflow = ''; doc = null; volverA && volverA.focus(); }

async function descargar(paq, archivo) {
  const nombre = paq === 'B' ? B.nombreOriginal : archivo;
  try {
    const dl = await window.claude?.use?.('downloads');
    if (!dl) throw new Error('no');
    const r = await fetch(rutaDe(paq, archivo));
    await dl.save({ filename: nombre, data: await r.blob() });
  } catch (e) {
    if (e && e.code === 'declined') return;
    const a = document.createElement('a'); a.href = rutaDe(paq, archivo); a.download = nombre; a.target = '_blank'; a.click();
  }
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-abrir]'); if (!b) return;
  if (b.dataset.soloDescargar) descargar(b.dataset.abrir, b.dataset.archivo); else abrir(b);
});
$('.v-ctrl', V).addEventListener('click', e => {
  const acc = e.target.closest('button')?.dataset.acc; if (!acc) return;
  if (acc === 'cerrar') return cerrar();
  if (acc === 'descargar') return descargar(actual.paq, actual.archivo);
  if (acc === 'prev' && pag > 1) { pag--; ajustada = true; }
  if (acc === 'next' && doc && pag < doc.numPages) { pag++; ajustada = true; }
  if (acc === 'mas') { escala = Math.min(escala * 1.4, 8); ajustada = false; }
  if (acc === 'menos') { escala = Math.max(escala / 1.4, 0.1); ajustada = false; }
  if (acc === 'ajustar') ajustada = true;
  pintar();
});
/* arrastrar para desplazarse */
let px = null;
lienzo.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse') return; px = [e.clientX, e.clientY, lienzo.scrollLeft, lienzo.scrollTop]; lienzo.classList.add('arrastrando'); });
window.addEventListener('pointermove', e => { if (!px) return; lienzo.scrollLeft = px[2] - (e.clientX - px[0]); lienzo.scrollTop = px[3] - (e.clientY - px[1]); });
window.addEventListener('pointerup', () => { px = null; lienzo.classList.remove('arrastrando'); });
window.addEventListener('resize', () => { if (!V.hidden && ajustada) pintar(); });

/* teclado */
document.addEventListener('keydown', e => {
  if (!lb.hidden) {
    if (e.key === 'Escape') lbCerrar();
    if (e.key === 'ArrowLeft') lbPaso(-1);
    if (e.key === 'ArrowRight') lbPaso(1);
  } else if (!V.hidden) {
    if (e.key === 'Escape') cerrar();
    if (e.key === '+' || e.key === '=') { escala = Math.min(escala * 1.4, 8); ajustada = false; pintar(); }
    if (e.key === '-') { escala = Math.max(escala / 1.4, 0.1); ajustada = false; pintar(); }
    if (e.key === 'PageDown' && doc && pag < doc.numPages) { pag++; ajustada = true; pintar(); }
    if (e.key === 'PageUp' && pag > 1) { pag--; ajustada = true; pintar(); }
  }
});
observarRv();
}


/* ---------- índice: vista previa al explorar ---------- */
(() => {
  const vista = document.querySelector('.ix-vista'); if (!vista) return;
  const img = vista.querySelector('img'); let ultimo = img.getAttribute('src');
  const mostrar = f => {
    const src = f.dataset.img; if (!src || src === ultimo) return; ultimo = src;
    vista.classList.add('cambia');
    setTimeout(() => { img.src = src; vista.classList.toggle('contener', f.dataset.fit === 'contain'); vista.classList.remove('cambia'); }, 180);
  };
  document.querySelectorAll('.ix-fila').forEach(f => { f.addEventListener('mouseenter', () => mostrar(f)); f.addEventListener('focus', () => mostrar(f)); });
})();
