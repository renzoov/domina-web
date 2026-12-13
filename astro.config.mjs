// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { satteri } from '@astrojs/markdown-satteri';
import { inicioDePunto } from './src/lib/inicio-de-punto.mjs';
import { enlacesGlosario } from './src/lib/enlaces-glosario.mjs';
import { buscador } from './src/lib/pagefind.mjs';

// https://astro.build/config
export default defineConfig({
  // Dirección pública: la usan la URL canónica, las vistas previas al compartir y el sitemap
  site: 'https://domina-web.pages.dev',
  integrations: [mdx(), buscador()],
  // La negrita que abre un punto de lista lleva la clase «inicio» (se pinta en rosado), y la primera
  // aparición de cada término del glosario en una lección enlaza a su definición
  markdown: { processor: satteri({ hastPlugins: [inicioDePunto, enlacesGlosario] }) },
  // Cada página se genera como archivo (viaje/dns/resolvedor.html), así Cloudflare Pages
  // sirve /viaje/dns/resolvedor sin redirigir antes a la versión con barra final
  build: { format: 'file' },
  trailingSlash: 'never',
  // Al pasar el mouse (o el foco) sobre un enlace, el navegador ya descarga la página
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
