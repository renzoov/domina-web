// Índice del buscador (Pagefind). Se arma al terminar cada compilación, dentro de la misma
// carpeta de salida, y el servidor de desarrollo sirve el último índice compilado en /pagefind/,
// así el buscador también funciona con `astro dev` (con el contenido de la última compilación).
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const TIPOS = { '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.wasm': 'application/wasm' };

/** @returns {import('astro').AstroIntegration} */
export function buscador() {
  let salida = '';
  return {
    name: 'domina-buscador',
    hooks: {
      'astro:config:done': ({ config }) => {
        salida = fileURLToPath(config.outDir);
      },
      'astro:build:done': async ({ dir, logger }) => {
        const pagefind = await import('pagefind');
        const sitio = fileURLToPath(dir);
        const { index, errors } = await pagefind.createIndex();
        if (!index) throw new Error(`Pagefind no arrancó: ${errors.join(', ')}`);
        const { page_count } = await index.addDirectory({ path: sitio });
        await index.writeFiles({ outputPath: join(sitio, 'pagefind') });
        await pagefind.close();
        logger.info(`Índice del buscador: ${page_count} páginas`);
      },
      'astro:server:setup': ({ server, logger }) => {
        const raiz = join(salida, 'pagefind');
        if (!existsSync(raiz)) logger.warn('No hay índice del buscador: corre «npm run build» una vez para que funcione en desarrollo.');
        server.middlewares.use('/pagefind', (req, res, next) => {
          const ruta = normalize(join(raiz, decodeURIComponent((req.url ?? '/').split('?')[0])));
          if (!ruta.startsWith(raiz + sep) || !existsSync(ruta) || !statSync(ruta).isFile()) return next();
          res.setHeader('Content-Type', TIPOS[extname(ruta)] ?? 'application/octet-stream');
          res.setHeader('Cache-Control', 'no-store');
          createReadStream(ruta).pipe(res);
        });
      },
    },
  };
}
