import { CONFIG } from './config.js';
import { PRODUCTOS, CATEGORIAS } from './productos.js';
import { validarContacto, formatearBs, totalPedido, precioFinal, armarMensaje, urlWhatsApp } from './pedido.js';

const $ = (sel, raiz = document) => raiz.querySelector(sel);
const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

/* ---------- Ilustraciones SVG de producto (contenido estático y confiable) ---------- */
const T = 'var(--c-tinta)', M = 'var(--c-magenta)', N = 'var(--c-naranja)', A = 'var(--c-amarillo)', V = 'var(--c-verde)', Q = 'var(--c-turquesa)', B = '#fff';
const ARTE = {
  mapa: `<path d="M20 14h34v20a6 6 0 1 1 0 10v14H20Z" fill="${M}" stroke="${T}" stroke-width="2.5"/><path d="M54 14h40v32H74a6 6 0 1 0-10 0H54V44a6 6 0 1 0 0-10Z" fill="${A}" stroke="${T}" stroke-width="2.5"/><path d="M20 58h34v18H20Z" fill="${V}" stroke="${T}" stroke-width="2.5"/><path d="M54 46h10a6 6 0 1 0 10 0h20v30H54Z" fill="${N}" stroke="${T}" stroke-width="2.5"/>`,
  llama: `<path d="M34 80V58h-6V40c0-8 5-12 12-12h34V14c0-6 3-9 8-9l3-5 3 6c4 1 6 4 6 9v51c0 3-2 5-5 5v9h-8V58H50v22h-7V58h-3v22Z" fill="${B}" stroke="${T}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="86" cy="16" r="2.4" fill="${T}"/><path d="M38 44h30M38 51h30" stroke="${M}" stroke-width="5" stroke-linecap="round"/>`,
  yupana: `<rect x="14" y="10" width="92" height="70" rx="8" fill="${B}" stroke="${T}" stroke-width="2.5"/><path d="M37 10v70M60 10v70M83 10v70M14 33h92M14 56h92" stroke="${T}" stroke-width="2"/>${[[25,21,M],[48,21,A],[48,44,V],[71,44,N],[94,67,Q],[25,67,A],[71,21,V]].map(([x,y,c])=>`<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="${T}" stroke-width="2"/>`).join('')}`,
  letras: [['A',M,10],['B',A,44],['Ñ',V,78]].map(([l,c,x])=>`<rect x="${x}" y="22" width="32" height="40" rx="7" fill="${c}" stroke="${T}" stroke-width="2.5"/><text x="${x+16}" y="52" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="28" fill="${l==='B'?T:B}">${l}</text>`).join(''),
  engranaje: `<g stroke="${T}" stroke-width="2.5" stroke-linejoin="round"><path d="M44 18l5-1 2 7 6 2 6-4 4 3-3 7 3 5h7v6l-7 2-1 6 5 5-3 5-7-2-5 4 1 7-6 2-4-6h-6l-3 6-6-2v-7l-5-4-7 3-3-5 5-5-1-6-7-2v-6h7l3-5-3-7 4-3 6 4 6-2Z" fill="${N}"/><circle cx="44" cy="45" r="8" fill="${B}"/><path d="M88 46l4 1v5l4 2 3-3 4 3-2 4 2 4h4v5l-4 1-1 4 3 3-3 4-4-2-3 2v4h-5l-1-4-4-2-3 3-4-3 2-4-2-4h-4v-5l4-1 1-4-3-3 3-4 4 2 3-2Z" fill="${Q}"/><circle cx="88" cy="63" r="5" fill="${B}"/></g>`,
  puerta: `<rect x="12" y="14" width="96" height="64" rx="4" fill="#C9B79C" stroke="${T}" stroke-width="2.5"/><rect x="12" y="14" width="96" height="22" fill="#B39F80" stroke="${T}" stroke-width="2.5"/>${[22,34,46,74,86,98].map(x=>`<rect x="${x-4}" y="19" width="8" height="12" rx="1.5" fill="none" stroke="${T}" stroke-width="1.6"/>`).join('')}<circle cx="60" cy="25" r="7" fill="${A}" stroke="${T}" stroke-width="2"/><rect x="46" y="44" width="28" height="34" fill="${T}"/>`,
  fracciones: `<g stroke="${T}" stroke-width="2.5"><circle cx="38" cy="45" r="28" fill="${A}"/><path d="M38 17v56M10 45h56" /><path d="M38 45 18 25" stroke-width="2"/><path d="M38 45V17A28 28 0 0 1 66 45Z" fill="${M}"/><circle cx="92" cy="45" r="18" fill="${V}"/><path d="M92 27v36M74 45h36"/></g>`,
  planetas: `<circle cx="22" cy="45" r="16" fill="${A}" stroke="${T}" stroke-width="2.5"/><g fill="none" stroke="${T}" stroke-width="1.5" stroke-dasharray="3 4"><path d="M22 18a38 27 0 0 1 0 54"/><path d="M22 6a62 39 0 0 1 0 78"/></g><circle cx="58" cy="30" r="6" fill="${Q}" stroke="${T}" stroke-width="2"/><circle cx="82" cy="56" r="9" fill="${N}" stroke="${T}" stroke-width="2"/><ellipse cx="82" cy="56" rx="16" ry="4" fill="none" stroke="${T}" stroke-width="2"/><circle cx="104" cy="28" r="5" fill="${M}" stroke="${T}" stroke-width="2"/>`,
  torre: `<g stroke="${T}" stroke-width="2.5" stroke-linejoin="round"><rect x="56" y="6" width="8" height="74" rx="3" fill="#C9B79C"/><rect x="28" y="64" width="64" height="16" rx="8" fill="${M}"/><rect x="34" y="48" width="52" height="16" rx="8" fill="${N}"/><rect x="40" y="32" width="40" height="16" rx="8" fill="${A}"/><rect x="46" y="16" width="28" height="16" rx="8" fill="${V}"/></g>`,
  nombre: `<rect x="8" y="58" width="104" height="16" rx="5" fill="#C9B79C" stroke="${T}" stroke-width="2.5"/>${[['A',M,14],['N',Q,46],['A',N,78]].map(([l,c,x])=>`<text x="${x+14}" y="60" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="46" fill="${c}" stroke="${T}" stroke-width="2.5" paint-order="stroke">${l}</text>`).join('')}`,
};
const FONDO_CATEGORIA = { bolivia: '#FFE3EC', mates: '#FFF1CC', lenguaje: '#E3F4E8', stem: '#DDF1F5', peques: '#FFE6D6' };

/* ---------- Estado del pedido (persistencia opcional en este navegador) ---------- */
const CLAVE = 'kusi3d-pedido';
let pedido = {};
try { pedido = JSON.parse(localStorage.getItem(CLAVE) || '{}') || {}; } catch { pedido = {}; }
pedido = Object.fromEntries(Object.entries(pedido).filter(([id, n]) => PRODUCTOS.some((p) => p.id === id) && Number.isInteger(n) && n > 0 && n < 100));
const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(pedido)); } catch { /* sin almacenamiento: no pasa nada */ } };

const filtro = { edad: 'todas', tema: 'todos' };
const conFactura = () => $('#formulario').elements.factura.value === 'si';

function coincideEdad(p, rango) {
  if (rango === 'todas') return true;
  if (rango === '9+') return p.edadMax >= 9;
  const [min, max] = rango.split('-').map(Number);
  return p.edadMin <= max && p.edadMax >= min;
}

/* ---------- Render ---------- */
function el(tag, attrs = {}, ...hijos) {
  const nodo = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') nodo.className = v;
    else if (k === 'text') nodo.textContent = v;
    else nodo.setAttribute(k, v);
  }
  nodo.append(...hijos.filter(Boolean));
  return nodo;
}
const icono = (id) => {
  const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('aria-hidden', 'true'); s.classList.add('ico');
  s.innerHTML = `<use href="#${id}"/>`;
  return s;
};

const VISTAS = { iso: 'Vista 3D', frontal: 'Frente', trasera: 'Atrás' };

function tarjetaProducto(p) {
  const arte = el('div', { class: 'producto__arte', style: `background:${FONDO_CATEGORIA[p.categoria]}` });
  if (p.imagen) {
    arte.append(
      el('button', { type: 'button', class: 'producto__ver', 'data-ver': p.id, 'aria-label': `Ver las 3 vistas de ${p.nombre}` },
        el('img', { src: `${p.imagen}_iso.webp`, alt: '', loading: 'lazy', width: '1600', height: '1200' }),
        el('span', { class: 'producto__lupa', text: 'Ver 3 vistas' })),
      el('span', { class: 'producto__referencial', text: 'Imagen referencial' }),
    );
  } else arte.innerHTML = `<svg viewBox="0 0 120 90" aria-hidden="true">${ARTE[p.ilustracion] ?? ''}</svg>`;
  if (p.nuevo) arte.append(el('span', { class: 'producto__insignia', text: 'Nuevo' }));
  else if (p.destacado) arte.append(el('span', { class: 'producto__insignia', text: 'Favorito' }));
  if (p.personalizado) arte.append(el('span', { class: 'producto__insignia', text: 'Personalizado' }));

  const cantidad = pedido[p.id] || 0;
  let control;
  if (cantidad) {
    const menos = el('button', { type: 'button', 'aria-label': `Quitar uno de ${p.nombre}`, 'data-accion': 'menos', 'data-id': p.id }, icono('i-menos'));
    const mas = el('button', { type: 'button', 'aria-label': `Agregar uno más de ${p.nombre}`, 'data-accion': 'mas', 'data-id': p.id }, icono('i-mas'));
    control = el('div', { class: 'cantidad', role: 'group', 'aria-label': `Cantidad de ${p.nombre}` }, menos, el('output', { text: String(cantidad), 'aria-live': 'polite' }), mas);
  } else {
    control = el('button', { type: 'button', class: 'boton agregar', 'data-accion': 'mas', 'data-id': p.id, 'aria-label': `Agregar ${p.nombre} a mi pedido` }, icono('i-mas'), 'Agregar');
  }

  const precio = el('p', { class: 'precio' }, p.personalizado ? el('small', { text: 'desde ' }) : null, formatearBs(p.precio),
    el('small', { class: 'precio__factura', text: `Con factura: ${formatearBs(precioFinal(p.precio, true))}` }));
  return el('li', { class: 'producto' },
    arte,
    el('div', { class: 'producto__cuerpo' },
      el('div', { class: 'producto__meta' }, el('span', { text: `${p.edadMin} a ${p.edadMax} años` }), el('span', { text: CATEGORIAS[p.categoria] })),
      el('h3', { text: p.nombre }),
      el('p', { text: p.descripcion }),
      el('div', { class: 'producto__pie' }, precio, control),
    ));
}

function abrirVistas(p) {
  const dlg = $('#vistas');
  $('#vistas-titulo').textContent = p.nombre;
  $('#vistas-grilla').replaceChildren(...Object.entries(VISTAS).map(([v, texto]) => el('figure', {},
    el('img', { src: `${p.imagen}_${v}.webp`, alt: `${p.nombre}, ${texto.toLowerCase()}`, width: '1600', height: '1200' }),
    el('figcaption', { text: texto }))));
  dlg.showModal();
}

function iniciarVistas() {
  const dlg = $('#vistas');
  dlg.querySelector('.vistas__cerrar').addEventListener('click', () => dlg.close());
  // Clic en el fondo oscuro (fuera del cuadro) también cierra.
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}

function renderCatalogo() {
  const lista = $('#lista-productos');
  const visibles = PRODUCTOS.filter((p) => coincideEdad(p, filtro.edad) && (filtro.tema === 'todos' || p.categoria === filtro.tema));
  lista.replaceChildren(...(visibles.length
    ? visibles.map(tarjetaProducto)
    : [el('li', { class: 'vacio', text: 'No hay juguetes con esos filtros. Escríbenos y lo diseñamos para ti.' })]));
  $('#conteo').textContent = `${visibles.length} juguetes mostrados`;
}

function renderPedido() {
  const factura = conFactura();
  const total = totalPedido(pedido, PRODUCTOS, factura);
  const unidades = Object.values(pedido).reduce((a, b) => a + b, 0);
  const flotante = $('#flotante');
  flotante.hidden = unidades === 0;
  $('#flotante-cantidad').textContent = `${unidades} ${unidades === 1 ? 'juguete' : 'juguetes'}`;
  $('#flotante-total').textContent = formatearBs(total);

  const resumen = $('#resumen-pedido');
  resumen.hidden = unidades === 0;
  $('#resumen-lista').replaceChildren(...Object.entries(pedido).map(([id, n]) => {
    const p = PRODUCTOS.find((x) => x.id === id);
    return el('li', { text: `${n} × ${p.nombre} — ${formatearBs(precioFinal(p.precio, factura) * n)}` });
  }));
  $('#resumen-total').textContent = formatearBs(total);
  $('#resumen-factura').textContent = factura ? 'Con factura (+20 %)' : 'Sin factura';
}

function cambiarCantidad(id, delta) {
  const nuevo = Math.max(0, Math.min(99, (pedido[id] || 0) + delta));
  if (nuevo) pedido[id] = nuevo; else delete pedido[id];
  guardar();
  renderCatalogo();
  renderPedido();
}

/* ---------- Filtros ---------- */
function iniciarFiltros() {
  const temas = $('#filtros-tema');
  const opciones = [['todos', 'Todos los temas'], ...Object.entries(CATEGORIAS)];
  temas.append(...opciones.map(([valor, texto]) => el('button', { type: 'button', class: 'chip', 'data-tema': valor, 'aria-pressed': String(valor === 'todos'), text: texto })));

  document.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    const tipo = 'edad' in chip.dataset ? 'edad' : 'tema';
    filtro[tipo] = chip.dataset[tipo];
    $$(`.chip[data-${tipo}]`).forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    renderCatalogo();
  });

  $('#lista-productos').addEventListener('click', (e) => {
    const ver = e.target.closest('[data-ver]');
    if (ver) { abrirVistas(PRODUCTOS.find((p) => p.id === ver.dataset.ver)); return; }
    const boton = e.target.closest('[data-accion]');
    if (!boton) return;
    const { id, accion } = boton.dataset;
    cambiarCantidad(id, accion === 'mas' ? 1 : -1);
    // Mantener el foco en el control de la misma tarjeta tras re-renderizar.
    const destino = $(`[data-id="${CSS.escape(id)}"][data-accion="${accion}"]`) || $(`[data-id="${CSS.escape(id)}"]`);
    destino?.focus();
  });
}

/* ---------- Formulario ---------- */
function iniciarFormulario() {
  const form = $('#formulario');
  const campos = ['nombre', 'telefono', 'ciudad', 'mensaje'];

  const mostrarErrores = (errores) => {
    for (const c of campos) {
      const input = form.elements[c];
      $(`#e-${c}`).textContent = errores[c] || '';
      if (errores[c]) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const datos = Object.fromEntries(new FormData(form));
    const { ok, errores } = validarContacto(datos);
    mostrarErrores(errores);
    if (!ok) {
      form.elements[campos.find((c) => errores[c])].focus();
      return;
    }
    const texto = armarMensaje({ ...datos, items: pedido }, PRODUCTOS);
    window.open(urlWhatsApp(CONFIG.whatsapp, texto), '_blank', 'noopener');
    $('#estado').textContent = '¡Listo! Abrimos WhatsApp con tu mensaje. Solo presiona enviar.';
  });

  // Validación al salir del campo, solo si ya tiene un error mostrado.
  form.addEventListener('focusout', (e) => {
    if (!campos.includes(e.target.name) || e.target.getAttribute('aria-invalid') !== 'true') return;
    const { errores } = validarContacto(Object.fromEntries(new FormData(form)));
    mostrarErrores(errores);
  });

  form.addEventListener('change', (e) => { if (e.target.name === 'factura') renderPedido(); });

  $('#vaciar').addEventListener('click', () => {
    pedido = {};
    guardar();
    renderCatalogo();
    renderPedido();
    form.elements.nombre.focus();
  });

  // Botones que preseleccionan "Soy: Colegio / kínder".
  $$('[data-interes]').forEach((a) => a.addEventListener('click', () => { form.elements.interes.value = a.dataset.interes; }));
}

/* ---------- Datos del negocio y menú ---------- */
function iniciarDatos() {
  $$('[data-wa]').forEach((a) => { a.href = urlWhatsApp(CONFIG.whatsapp, a.dataset.wa); });
  $$('[data-correo]').forEach((a) => { a.href = `mailto:${CONFIG.correo}`; });
  $$('[data-dato]').forEach((b) => { b.textContent = CONFIG[b.dataset.dato] ?? ''; });
  $('#anio').textContent = String(new Date().getFullYear());

  const redes = [['Facebook', CONFIG.facebook], ['Instagram', CONFIG.instagram], ['TikTok', CONFIG.tiktok]]
    .filter(([, url]) => /^https:\/\//.test(url || ''));
  $('#redes').append(...redes.map(([nombre, url]) => el('a', { href: url, target: '_blank', rel: 'noopener', text: nombre })));
}

function iniciarMenu() {
  const boton = $('.menu-boton');
  const menu = $('#menu');
  const cerrar = () => { menu.classList.remove('abierto'); boton.setAttribute('aria-expanded', 'false'); };
  boton.addEventListener('click', () => {
    const abierto = menu.classList.toggle('abierto');
    boton.setAttribute('aria-expanded', String(abierto));
  });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) cerrar(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && menu.classList.contains('abierto')) { cerrar(); boton.focus(); } });
}

iniciarDatos();
iniciarMenu();
iniciarFiltros();
iniciarFormulario();
iniciarVistas();
renderCatalogo();
renderPedido();
