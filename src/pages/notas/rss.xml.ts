import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { notasPublicadas } from '../../utils';

export async function GET(context: APIContext) {
  const notas = await notasPublicadas();
  return rss({
    title: 'Notas de Elogis',
    description: 'Proyectos, ideas, tecnologías y metodologías aplicadas a logística y operaciones.',
    site: context.site!,
    items: notas.map((n) => ({
      title: n.data.title,
      description: n.data.description,
      pubDate: n.data.date,
      link: `/notas/${n.id}/`,
    })),
  });
}
