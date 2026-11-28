import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Cada nota es un archivo .md en src/content/notas/.
// El nombre del archivo define la URL: mi-nota.md -> elogis.cl/notas/mi-nota/
const notas = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/notas' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    categoria: z.enum([
      'Proyectos',
      'Ideas',
      'Tecnologías',
      'Metodologías',
      'Noticias',
    ]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { notas };
