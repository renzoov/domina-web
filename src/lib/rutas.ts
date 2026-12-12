// Rutas que existen al compilar: cada lección publicada y el ancla de cada tramo en el temario de su línea (/linea#tramo).
import { getCollection } from 'astro:content';
import { LINEAS, ruta } from '../data/temario';

export async function rutasValidas(): Promise<Set<string>> {
  const todas = await getCollection('lecciones');
  return new Set([
    ...todas.map((x) => ruta(x.data.linea, x.data.tramo, x.data.tema)),
    ...LINEAS.flatMap((l) => l.tramos.map((t) => `/${l.slug}#${t.slug}`)),
  ]);
}
