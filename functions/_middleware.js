// Cloudflare Pages: redirige www.elogis.cl y notas.elogis.cl al dominio principal.
export async function onRequest(context) {
  const url = new URL(context.request.url);
  if (url.hostname === 'www.elogis.cl') {
    url.hostname = 'elogis.cl';
    return Response.redirect(url.toString(), 301);
  }
  if (url.hostname === 'notas.elogis.cl') {
    return Response.redirect('https://elogis.cl/notas/', 301);
  }
  return context.next();
}
