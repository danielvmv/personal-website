# Log de Recomendaciones - Code Review

> Archivo interno para tracking de mejoras identificadas en el code review.
> Fecha: 2026-01-21
> Estado: Pendiente de revision

---

## Instrucciones de Uso

- [ ] Revisar cada recomendacion
- [ ] Marcar con [x] las que se implementaran
- [ ] Marcar con [~] las que se descartan (agregar razon)
- [ ] Actualizar estado despues de implementar

---

## PRIORIDAD ALTA

### REC-001: Implementar backend para formulario de contacto
- **Archivo:** `js/main.js:208-231`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 30 min
- **Opciones:**
  1. Formspree (gratis hasta 50 envios/mes) - Recomendado
  2. EmailJS (gratis hasta 200 envios/mes)
  3. Netlify Forms (si se despliega en Netlify)
- **Implementacion sugerida:**
```javascript
// Reemplazar simulateSubmission con:
async sendToFormspree(data) {
    const response = await fetch('https://formspree.io/f/TU_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
    });
    if (!response.ok) throw new Error('Failed to send');
    return response.json();
}
```

---

### REC-002: Agregar meta tags Open Graph
- **Archivo:** `index.html:3-12`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 10 min
- **Codigo a agregar:**
```html
<!-- Open Graph -->
<meta property="og:type" content="website">
<meta property="og:url" content="https://danielvillanueva.com/">
<meta property="og:title" content="Daniel Villanueva | Conversational AI & Product">
<meta property="og:description" content="Product Manager especializado en Conversational AI, RCS y WhatsApp">
<meta property="og:image" content="https://danielvillanueva.com/images/og-image.jpg">

<!-- Twitter Card -->
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Daniel Villanueva | Conversational AI & Product">
<meta name="twitter:description" content="Product Manager especializado en Conversational AI, RCS y WhatsApp">
<meta name="twitter:image" content="https://danielvillanueva.com/images/og-image.jpg">
```
- **Dependencia:** Crear imagen og-image.jpg (1200x630px recomendado)

---

### REC-003: Validar URLs del RSS feed
- **Archivo:** `js/main.js:419-433`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 15 min
- **Codigo a agregar:**
```javascript
// En renderPosts, antes de usar post.link:
validateUrl(url) {
    try {
        const parsed = new URL(url);
        return parsed.hostname.endsWith('substack.com') ? url : '#';
    } catch {
        return '#';
    }
}

// Uso:
<a href="${this.validateUrl(post.link)}" ...>
```

---

## PRIORIDAD MEDIA

### REC-004: Agregar favicon
- **Archivo:** `index.html:<head>`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 20 min
- **Archivos necesarios:**
  - favicon.ico (32x32)
  - favicon-16x16.png
  - favicon-32x32.png
  - apple-touch-icon.png (180x180)
- **Codigo a agregar:**
```html
<link rel="icon" type="image/x-icon" href="/favicon.ico">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png">
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">
```
- **Herramienta:** https://realfavicongenerator.net/

---

### REC-005: Proxy CORS propio para Substack
- **Archivo:** `js/main.js:319`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 1 hora
- **Opciones:**
  1. Cloudflare Worker (gratis 100k req/dia)
  2. Vercel Edge Function
  3. Cache estatico en build time
- **Razon:** api.allorigins.win puede tener downtime

---

### REC-006: Agregar sitemap.xml y robots.txt
- **Ubicacion:** Raiz del proyecto
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 15 min

**robots.txt:**
```
User-agent: *
Allow: /
Sitemap: https://danielvillanueva.com/sitemap.xml
```

**sitemap.xml:**
```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://danielvillanueva.com/</loc>
    <lastmod>2026-01-21</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

---

### REC-007: Minificar assets para produccion
- **Archivos:** `css/styles.css`, `js/main.js`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 30 min (setup)
- **Opciones:**
  1. Build script con esbuild/terser
  2. GitHub Action para minificar en deploy
  3. Usar CDN que minifique (Cloudflare)
- **Beneficio esperado:** ~40% reduccion de tamano

---

### REC-008: Agregar imagen de perfil real
- **Archivo:** `index.html:84-88`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 10 min
- **Recomendaciones:**
  - Tamano: 300x300px minimo
  - Formato: WebP con fallback JPG
  - Optimizar con squoosh.app

---

## PRIORIDAD BAJA

### REC-009: Corregir acentos en textos
- **Archivo:** `index.html` (multiple lineas)
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 15 min
- **Lista de correcciones:**
  - anos → años
  - tecnologia → tecnología
  - interseccion → intersección
  - implementacion → implementación
  - comunicacion → comunicación
  - organizacion → organización

---

### REC-010: Agregar skip-to-content link
- **Archivo:** `index.html` (inicio del body)
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 10 min
- **Codigo:**
```html
<a href="#main-content" class="skip-link">Saltar al contenido</a>
```
```css
.skip-link {
    position: absolute;
    top: -40px;
    left: 0;
    padding: 8px;
    background: var(--color-primary);
    color: white;
    z-index: 9999;
}
.skip-link:focus {
    top: 0;
}
```

---

### REC-011: Agregar .gitignore
- **Ubicacion:** Raiz del proyecto
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 5 min
- **Contenido:**
```
# Dependencies
node_modules/

# Build
dist/
*.min.js
*.min.css

# IDE
.vscode/
.idea/
*.swp

# OS
.DS_Store
Thumbs.db

# Env
.env
.env.local
```

---

### REC-012: Implementar schema.org JSON-LD
- **Archivo:** `index.html:<head>`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 20 min
- **Codigo:**
```html
<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Daniel Villanueva",
  "url": "https://danielvillanueva.com",
  "jobTitle": "Product Manager",
  "description": "Especializado en Conversational AI, RCS y WhatsApp",
  "sameAs": [
    "https://linkedin.com/in/danielvmv",
    "https://instagram.com/danielvmv",
    "https://danielvmv.substack.com"
  ]
}
</script>
```

---

### REC-013: Mejorar focus states
- **Archivo:** `css/styles.css`
- **Estado:** [ ] Pendiente
- **Esfuerzo estimado:** 20 min
- **Codigo a agregar:**
```css
/* Focus visible para navegacion por teclado */
:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 2px;
}

/* Remover outline solo para mouse */
:focus:not(:focus-visible) {
    outline: none;
}

.btn:focus-visible,
.nav__link:focus-visible {
    outline: 2px solid var(--color-primary);
    outline-offset: 4px;
}
```

---

## Resumen

| Prioridad | Total | Esfuerzo Total |
|-----------|-------|----------------|
| Alta      | 3     | ~1 hora        |
| Media     | 5     | ~2.5 horas     |
| Baja      | 5     | ~1.5 horas     |
| **Total** | **13**| **~5 horas**   |

---

## Historial de Cambios

| Fecha | Accion | REC-ID | Notas |
|-------|--------|--------|-------|
| 2026-01-21 | Creado | ALL | Code review inicial |

