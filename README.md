# Kusi 3D — Juguetes educativos impresos en 3D

Página de venta para un emprendimiento boliviano de juguetes educativos hechos con impresión 3D.
Es un sitio estático (HTML, CSS y JavaScript), sin dependencias ni proceso de build.

## Antes de publicar (obligatorio)

1. **`js/config.js`**: pon el número real de WhatsApp (formato `591XXXXXXXX`), el teléfono, el correo, el horario y las redes sociales.
2. **`js/productos.js`**: ajusta los productos, las edades y los precios en Bs.
3. Si cambias la marca "Kusi 3D", búscala y reemplázala en `index.html`, `js/pedido.js` y `assets/favicon.svg`.
4. Opcional: cambia las ilustraciones SVG por fotos reales de los juguetes. Las fotos venden mucho más.

## Cómo funciona el contacto

- El cliente agrega juguetes a "Mi pedido" y llena el formulario con nombre, celular, ciudad, si es familia, colegio o tienda, y si prefiere WhatsApp o una llamada.
- Al enviar se abre WhatsApp con el mensaje ya armado: datos, productos, total estimado y preferencia de contacto.
- No hay servidor ni base de datos: la página no guarda datos personales. El pedido en curso se recuerda solo en el navegador del cliente.

## Ver en local

```bash
python3 -m http.server 8765 --bind 127.0.0.1
# abrir http://127.0.0.1:8765
```

## Pruebas

```bash
node --test tests/*.test.js           # lógica de pedido y validación (11 tests)
# prueba en navegador: http://127.0.0.1:8765/tests/smoke.html  (14 verificaciones)
```

## Publicar gratis

Al ser estático, se puede subir tal cual a GitHub Pages, Netlify o Cloudflare Pages. No subas la carpeta `vendor/`, que ya está en `.gitignore`.
