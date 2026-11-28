import { getCollection } from 'astro:content';

export function formatoFecha(d: Date) {
  return d.toLocaleDateString('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export async function notasPublicadas() {
  const notas = await getCollection('notas', ({ data }) => !data.draft);
  return notas.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}
