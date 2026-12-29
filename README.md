# MiHamaca.top

Guía especializada en español sobre hamacas para jardines, terrazas, dormitorios, playas y actividades al aire libre. Cuenta con una portada inspirada en **Ravel Scroll Film** adaptada al tejido artesanal de hamacas (escenario fijado por scroll a 60fps con curva monótona cúbica de Hermite, riel rotatorio con ovillo de cuerda y trazo continuo carmesí SVG auto-dibujable), un **Selector Interactivo de Hamacas, Espacio y Carga Declarada** y **280 guías SEO verificadas** con monetización geolocalizada en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura Técnica y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`, capa `server-only`).
- **Selector Interactivo (`/selector-de-hamacas/` y Home `#selector`):** calcula altura exacta de anclaje ($H \approx 0{,}5 \times D$), ángulo ergonómico de $30^\circ$, longitud máxima compatible de hamaca, tracción lateral en `kgf` sobre paredes/árboles y recomienda modelos reales verificados en Amazon según espacio, carga (`120–300 kg`) y tejido.
- **280 Artículos Únicos (0% Canibalización · 7 Clusters):**
  - **150 artículos transaccionales** (`14 top-ranking`, `74 single-product`, `32 product-type`, `12 brand`, `18 vs-comparison`) con mínimo estricto de `1,100` palabras, tablas técnicas reales, pros/contras y tarjetas Amazon (`rel="nofollow sponsored"`).
  - **130 artículos informativos** basados en tendencias reales de búsqueda en español (instalación, ángulo 30°, anclajes en hormigón/ladrillo/vigas, nudos marineros, postura diagonal, tejidos, lavado/moho, camping/CBS/tarps y diseño de espacios) con mínimo estricto de `850` palabras y `0` imágenes.
- **Imágenes WebP (`< 100 KB`):** exactamente **20 fotografías realistas** (`840×560`, `gpt-image-2.5-flare`, `quality: "low"`, `output_format: "webp"`) asignadas exclusivamente a los 20 artículos transaccionales estrella de la Ola Inicial para la galería visual de la Home.
- **Bóveda ISR en Vercel (`revalidate = 86400`, costo `$0 USD`):** **56 artículos activos el Día 1 (20% = 8 por cada cluster)** + **224 artículos en bóveda (80%)** liberándose automáticamente en goteo diario (1–2/día, 20% mensual = 56/mes) durante 120 días en orden Round-Robin.
- **Chat IA en Español (`gpt-4o-mini`) + Rastreo Global de Clics Amazon (`0 ms`):** conectado a Supabase (`mihamaca-chat` / `mihamaca_chat_clicks`) y gestionable desde `charlielingan.com/es/admin`.
- **Google AdSense & Legal E-E-A-T:** Auto Ads limpio (`ca-pub-1070738569472471`), `public/ads.txt`, políticas legales completas, `/mapa-del-sitio/` y página oficial del propietario `/carlos-eden-lingan-borja/`.

## Comandos Útiles
- `npm run build` — Compilación de producción Next.js 16 (Turbopack)
- `node scripts/validate-seo-plan.mjs` — Auditoría anti-canibalización y calendario de goteo de `data/seo-plan.json`
- `node scripts/validate-articles.mjs --require-all` — Validación SEO, extensión mínima, tablas, productos Amazon y 0 clichés en los 280 artículos
- `node scripts/audit-site.mjs` — Auditoría técnica completa (280 artículos, 20 WebP `< 100 KB`, Amazon, AdSense, Footer, `/carlos-eden-lingan-borja/` y `server-only`)
- `node scripts/manage_vault.mjs status` — Estado de artículos activos vs bóveda y calendario mensual
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda
- `node scripts/generate-image.mjs --all-required` — Pipeline de imágenes con tope estricto de 20

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Peru · `info@charlielingan.com`).
