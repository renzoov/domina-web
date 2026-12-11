import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const lecciones = defineCollection({
  loader: glob({ pattern: '**/*.mdx', base: './src/content/lecciones' }),
  schema: z.object({
    titulo: z.string(),
    /** slug de la línea en src/data/temario.ts */
    linea: z.enum(['viaje', 'infraestructura', 'protocolos']),
    /** slug del tramo dentro de la línea */
    tramo: z.string(),
    /** slug de la lección dentro del tramo (fin-del-tramo para el reto) */
    tema: z.string(),
    minutos: z.number(),
    resumen: z.string(),
    /** Reto «Fin del tramo», no una lección */
    reto: z.boolean().default(false),
    /** Párrafo inicial (HTML simple), va arriba, antes del visualizador */
    intro: z.string(),
    /** Qué mirar en el mapa */
    guia: z.object({ titulo: z.string(), texto: z.string() }).optional(),
  }),
});

export const collections = { lecciones };
