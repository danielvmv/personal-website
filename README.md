# Daniel Villanueva - Personal Website

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen)](https://danielvmv.github.io/personal-website/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

Sitio web personal minimalista y profesional especializado en **Conversational AI**, **RCS**, **WhatsApp Business** y **Product Management**.

## Preview

| Light Mode | Dark Mode |
|------------|-----------|
| ![Light Mode](https://via.placeholder.com/400x300/fafafa/1a1a1a?text=Light+Mode) | ![Dark Mode](https://via.placeholder.com/400x300/0a0a0a/f5f5f5?text=Dark+Mode) |

## Caracteristicas

- **Responsive Design** - Mobile-first con breakpoints optimizados
- **Dark Mode** - Toggle manual + deteccion automatica del sistema
- **Zero Dependencies** - HTML, CSS y JS vanilla (solo Google Fonts externo)
- **RSS Integration** - Carga automatica de posts desde Substack
- **Accesibilidad** - Semantica HTML5, ARIA labels, reduced-motion support
- **Performance** - Lazy animations con Intersection Observer
- **Easter Eggs** - Escribe `hola` en la consola del navegador

## Estructura del Proyecto

```
personal-website/
├── index.html              # Pagina principal
├── css/
│   └── styles.css          # Estilos con CSS custom properties
├── js/
│   └── main.js             # Interactividad y modulos
├── images/                 # Assets e imagenes
├── robots.txt              # Configuracion SEO
├── sitemap.xml             # Mapa del sitio
├── CODE_REVIEW.html        # Documento de code review
├── RECOMMENDATIONS_LOG.md  # Log de mejoras pendientes
└── README.md               # Este archivo
```

## Secciones

| Seccion | Descripcion |
|---------|-------------|
| **Hero** | Introduccion con CTAs y animacion de scroll |
| **About** | Trayectoria profesional con estadisticas |
| **Expertise** | Conversational AI, RCS, WhatsApp, Product Management |
| **Writing** | Integracion automatica con Substack RSS |
| **Projects** | Portfolio: Citi-Banamex, Banca Global, Sinch Latam |
| **Contact** | Formulario + links de contacto |

## Desarrollo Local

```bash
# Clonar el repositorio
git clone https://github.com/danielvmv/personal-website.git
cd personal-website

# Opcion 1: Abrir directamente en navegador
start index.html          # Windows
open index.html           # macOS
xdg-open index.html       # Linux

# Opcion 2: Servidor local con Python
python -m http.server 8000

# Opcion 3: Servidor local con Node.js
npx serve

# Opcion 4: VS Code Live Server
# Instalar extension "Live Server" y click en "Go Live"
```

## Deployment

### GitHub Pages (Recomendado)

1. Fork o clona este repositorio
2. Ve a **Settings** > **Pages**
3. En **Source**, selecciona `main` branch y `/root`
4. El sitio estara disponible en `https://[usuario].github.io/personal-website/`

### Otras Plataformas

| Plataforma | Instrucciones |
|------------|---------------|
| **Netlify** | Arrastra la carpeta al dashboard o conecta el repo |
| **Vercel** | Importa el repositorio desde el dashboard |
| **Cloudflare Pages** | Conecta el repo y selecciona `main` branch |

## Personalizacion

### Colores y Tema
Edita las CSS custom properties en `css/styles.css`:

```css
:root {
    --color-primary: #2563eb;    /* Color principal */
    --color-accent: #7c3aed;     /* Color de acento */
    --color-bg: #fafafa;         /* Fondo light mode */
    /* ... */
}
```

### Contenido
Actualiza directamente en `index.html`:
- Textos y descripciones
- Links de redes sociales
- Proyectos destacados
- Informacion de contacto

### Substack Feed
Cambia la URL en `js/main.js`:

```javascript
const SubstackFeed = {
    SUBSTACK_URL: 'tu-usuario.substack.com',
    // ...
}
```

## Tech Stack

| Tecnologia | Uso |
|------------|-----|
| HTML5 | Estructura semantica |
| CSS3 | Custom Properties, Grid, Flexbox, Animations |
| JavaScript ES6+ | Modulos, Intersection Observer, Fetch API |
| Google Fonts | Inter (sans-serif), JetBrains Mono (monospace) |

## Licencia

MIT License - Sientete libre de usar este template como base para tu propio sitio.

---

## Contacto

- **Email:** dny.vmv@gmail.com
- **LinkedIn:** [/in/danielvmv](https://linkedin.com/in/danielvmv)
- **Instagram:** [@danielvmv](https://instagram.com/danielvmv)
- **Substack:** [danielvmv.substack.com](https://danielvmv.substack.com)

---

<p align="center">
  <sub>Desarrollado con Claude Code</sub>
</p>
