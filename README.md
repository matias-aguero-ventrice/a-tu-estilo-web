# A tu estilo · web de la barbería (maqueta)

Sitio estático (HTML + JS), publicado en Vercel.

## SEO: qué está hecho
- Título, descripción, canonical, Open Graph y Twitter Card (imagen `og.jpg`).
- Datos estructurados `BarberShop` (JSON-LD) en `index.html`.
- Servicios escritos en el HTML (no dependen de JavaScript para que Google los lea).
- `sitemap.xml`, `robots.txt`, favicon y cabeceras de caché para los videos.

## Antes de publicar con datos reales (checklist)
1. **Activar la indexación**: en `robots.txt` cambiar `Disallow: /` por `Allow: /` y borrar la línea `<meta name="robots" content="noindex, nofollow">` de `index.html`. Hoy está desactivada a propósito: la maqueta tiene precios y datos de ejemplo.
2. Cambiar la URL `https://a-tu-estilo-matias-projects-d0f859b4.vercel.app` por el dominio definitivo en `index.html` (canonical, og:url, og:image, JSON-LD), `sitemap.xml` y `robots.txt`.
3. Completar el JSON-LD con los datos reales: `telephone`, `address` (PostalAddress), `geo`, `openingHoursSpecification`, `sameAs` (Instagram), `priceRange`.
4. Dar de alta el dominio en Google Search Console y enviar el sitemap; crear la ficha de Google Business Profile (es lo que más pesa para búsquedas locales).
5. Reemplazar los precios y servicios de ejemplo (`app.js` y el bloque de servicios de `index.html`).

## Hosting: Cloudflare Pages
- Framework preset: None. Build command: (vacío). Output directory: `/`
- Las cabeceras de caché están en `_headers` (Cloudflare no lee `vercel.json`).
- Al tener dominio propio, actualizar canonical/og/JSON-LD/sitemap/robots con la URL nueva.
