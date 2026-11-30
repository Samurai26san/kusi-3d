// Lógica pura del pedido: sin DOM, testeable con `node --test tests/`.

const MAX_MENSAJE = 1000;

/** Devuelve el celular boliviano como "591XXXXXXXX" o null si no es válido. */
export function normalizarTelefonoBO(valor) {
  let digitos = String(valor ?? '').replace(/\D/g, '');
  if (digitos.length === 11 && digitos.startsWith('591')) digitos = digitos.slice(3);
  return /^[67]\d{7}$/.test(digitos) ? `591${digitos}` : null;
}

export function validarContacto({ nombre = '', telefono = '', ciudad = '', mensaje = '' } = {}) {
  const errores = {};
  if (String(nombre).trim().length < 2) errores.nombre = 'Escribe tu nombre.';
  if (!normalizarTelefonoBO(telefono)) errores.telefono = 'Escribe un celular válido (8 dígitos, empieza con 6 o 7).';
  if (!String(ciudad).trim()) errores.ciudad = 'Elige tu ciudad.';
  if (String(mensaje).length > MAX_MENSAJE) errores.mensaje = `Máximo ${MAX_MENSAJE} caracteres.`;
  return { ok: Object.keys(errores).length === 0, errores };
}

export function formatearBs(monto) {
  const entero = Math.round(Number(monto) || 0);
  return `Bs ${String(entero).replace(/\B(?=(\d{3})+(?!\d))/g, '.')}`;
}

export function totalPedido(items, catalogo) {
  return Object.entries(items ?? {}).reduce((suma, [id, cantidad]) => {
    const producto = catalogo.find((p) => p.id === id);
    return producto ? suma + producto.precio * cantidad : suma;
  }, 0);
}

export function armarMensaje({ nombre, telefono, ciudad, interes, contacto, mensaje, items = {} }, catalogo) {
  const tel = normalizarTelefonoBO(telefono);
  const lineas = [
    '¡Hola Kusi 3D! Quiero información sobre sus juguetes educativos.',
    '',
    `Nombre: ${String(nombre).trim()}`,
    `Celular: ${tel ? `+591 ${tel.slice(3)}` : telefono}`,
    `Ciudad: ${ciudad}`,
  ];
  if (interes) lineas.push(`Soy: ${interes}`);
  if (contacto === 'llamada') lineas.push('Prefiero que me llamen a mi celular.');

  const elegidos = Object.entries(items)
    .map(([id, cantidad]) => ({ producto: catalogo.find((p) => p.id === id), cantidad }))
    .filter(({ producto, cantidad }) => producto && cantidad > 0);

  if (elegidos.length) {
    lineas.push('', 'Me interesa:');
    for (const { producto, cantidad } of elegidos) {
      lineas.push(`• ${cantidad} × ${producto.nombre} — ${formatearBs(producto.precio * cantidad)}`);
    }
    lineas.push(`Total estimado: ${formatearBs(totalPedido(items, catalogo))}`);
  }

  const nota = String(mensaje ?? '').trim();
  if (nota) lineas.push('', `Mensaje: ${nota}`);
  return lineas.join('\n');
}

export function urlWhatsApp(numero, texto) {
  return `https://wa.me/${numero}?text=${encodeURIComponent(texto)}`;
}
