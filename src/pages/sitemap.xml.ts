// Sitemap para los buscadores: la portada, las líneas, las páginas para el camino y cada lección y reto.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { LINEAS, APOYO, ruta } from '../data/temario';

export const GET: APIRoute = async ({ site }) => {
  const lecciones = await getCollection('lecciones');
  const rutas = ['/', ...LINEAS.map((l) => `/${l.slug}`), ...APOYO.map((a) => a.ruta).filter((r) => r !== '/buscar' && r !== '/progreso'),
    ...lecciones.map((x) => ruta(x.data.linea, x.data.tramo, x.data.tema))];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${rutas.map((r) => `  <url><loc>${new URL(r, site).href}</loc></url>`).join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
