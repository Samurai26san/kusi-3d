import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizarTelefonoBO,
  validarContacto,
  formatearBs,
  totalPedido,
  armarMensaje,
  urlWhatsApp,
  precioFinal,
} from '../js/pedido.js';

test('normalizarTelefonoBO acepta celulares bolivianos en varios formatos', () => {
  assert.equal(normalizarTelefonoBO('71234567'), '59171234567');
  assert.equal(normalizarTelefonoBO('6 123-4567'), '59161234567');
  assert.equal(normalizarTelefonoBO('+591 71234567'), '59171234567');
  assert.equal(normalizarTelefonoBO('591 7123 4567'), '59171234567');
});

test('normalizarTelefonoBO rechaza números inválidos', () => {
  assert.equal(normalizarTelefonoBO(''), null);
  assert.equal(normalizarTelefonoBO('1234'), null);
  assert.equal(normalizarTelefonoBO('81234567'), null); // no empieza con 6 o 7
  assert.equal(normalizarTelefonoBO('712345678'), null); // 9 dígitos
  assert.equal(normalizarTelefonoBO('hola'), null);
});

test('validarContacto exige nombre, celular válido y ciudad', () => {
  const r = validarContacto({ nombre: ' ', telefono: '123', ciudad: '' });
  assert.equal(r.ok, false);
  assert.ok(r.errores.nombre);
  assert.ok(r.errores.telefono);
  assert.ok(r.errores.ciudad);
});

test('validarContacto acepta datos correctos', () => {
  const r = validarContacto({ nombre: 'Ana', telefono: '71234567', ciudad: 'La Paz' });
  assert.deepEqual(r, { ok: true, errores: {} });
});

test('validarContacto limita el largo del mensaje', () => {
  const r = validarContacto({
    nombre: 'Ana', telefono: '71234567', ciudad: 'La Paz', mensaje: 'x'.repeat(1001),
  });
  assert.equal(r.ok, false);
  assert.ok(r.errores.mensaje);
});

test('formatearBs usa el formato de bolivianos', () => {
  assert.equal(formatearBs(85), 'Bs 85');
  assert.equal(formatearBs(1250), 'Bs 1.250');
});

const catalogo = [
  { id: 'a', nombre: 'Rompecabezas Bolivia', precio: 120 },
  { id: 'b', nombre: 'Ábaco', precio: 80 },
];

test('totalPedido suma precio × cantidad e ignora ids desconocidos', () => {
  assert.equal(totalPedido({ a: 2, b: 1, zz: 5 }, catalogo), 320);
  assert.equal(totalPedido({}, catalogo), 0);
});

test('armarMensaje incluye datos, productos y total', () => {
  const texto = armarMensaje({
    nombre: 'Ana', telefono: '71234567', ciudad: 'Cochabamba',
    interes: 'Colegio / kínder', mensaje: 'Para 30 niños',
    items: { a: 2 },
  }, catalogo);
  assert.match(texto, /Ana/);
  assert.match(texto, /Cochabamba/);
  assert.match(texto, /\+591 71234567/);
  assert.match(texto, /2 × Rompecabezas Bolivia — Bs 240/);
  assert.match(texto, /Total estimado: Bs 240/);
  assert.match(texto, /Colegio \/ kínder/);
  assert.match(texto, /Para 30 niños/);
});

test('armarMensaje sin productos no muestra total', () => {
  const texto = armarMensaje({ nombre: 'Ana', telefono: '71234567', ciudad: 'Sucre', items: {} }, catalogo);
  assert.doesNotMatch(texto, /Total/);
});

test('armarMensaje pide llamada cuando el cliente lo prefiere', () => {
  const base = { nombre: 'Ana', telefono: '71234567', ciudad: 'Tarija', items: {} };
  assert.match(armarMensaje({ ...base, contacto: 'llamada' }, catalogo), /Prefiero que me llamen/);
  assert.doesNotMatch(armarMensaje({ ...base, contacto: 'whatsapp' }, catalogo), /llamen/);
});

test('urlWhatsApp codifica el texto', () => {
  assert.equal(urlWhatsApp('59170000000', 'Hola & chau'), 'https://wa.me/59170000000?text=Hola%20%26%20chau');
});

test('precioFinal suma 20 % con factura y redondea a Bs enteros', () => {
  assert.equal(precioFinal(120, false), 120);
  assert.equal(precioFinal(120, true), 144);
  assert.equal(precioFinal(85, true), 102); // 102,0
  assert.equal(precioFinal(95, true), 114);
  assert.equal(precioFinal(63, true), 76); // 75,6 → 76
});

test('totalPedido con factura usa el precio unitario con recargo', () => {
  assert.equal(totalPedido({ a: 2, b: 1 }, catalogo, true), 384); // 144×2 + 96
});

test('armarMensaje indica si el pedido es con factura y ajusta montos', () => {
  const con = armarMensaje({ nombre: 'Ana', telefono: '71234567', ciudad: 'Sucre', factura: 'si', items: { a: 1 } }, catalogo);
  assert.match(con, /Con factura \(\+20 %\)/);
  assert.match(con, /1 × Rompecabezas Bolivia — Bs 144/);
  assert.match(con, /Total estimado: Bs 144/);
  const sin = armarMensaje({ nombre: 'Ana', telefono: '71234567', ciudad: 'Sucre', items: { a: 1 } }, catalogo);
  assert.match(sin, /Sin factura/);
  assert.match(sin, /Total estimado: Bs 120/);
});
