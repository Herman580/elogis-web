# Sitio web elogis.cl

Sitio estático de Elogis SpA hecho con Astro. Se publica solo en Cloudflare Pages
cada vez que hay cambios en la rama `main` de GitHub. Cada rama o pull request
genera una vista previa en una dirección `*.pages.dev`.

## Reglas de contenido y marca
- Español de Chile, **trato formal de "usted"** hacia el visitante (no tutear).
- Marca Elogis: títulos `#1F4E79`, fondos oscuros `#15213F`, cuerpo `#1A1A1A`,
  grises `#64748B` y `#E9ECF2`. Tipografía Aptos / Aptos Display (con alternativas de sistema).
  Texto alineado a la izquierda, nunca justificado. Sin guiones largos dentro de párrafos.
  Registro profesional, sin adjetivos grandilocuentes.
- No inventar datos sobre Herman ni sobre proyectos; preguntar si falta información.

## Dónde está cada cosa
- `src/pages/index.astro`: página de inicio (portada, propósito, quiénes somos, notas recientes, contacto).
- `src/content/notas/*.md`: las Notas (blog). El nombre del archivo es la URL.
- `src/site.ts`: correo, textos generales y clave pública del formulario (Web3Forms).
- `src/styles/global.css`: colores y estilos de marca.
- `src/assets/`: imágenes (Astro las optimiza solo al compilar).
- `functions/_middleware.js`: redirige www.elogis.cl y notas.elogis.cl a elogis.cl.

## Publicar una nota nueva
1. Crear `src/content/notas/<slug-en-minusculas-con-guiones>.md` con este encabezado:
   ```
   ---
   title: "Título de la nota"
   description: "Resumen de una o dos líneas (se muestra en el listado y al compartir)."
   date: AAAA-MM-DD
   categoria: "Metodologías"   # Proyectos | Ideas | Tecnologías | Metodologías | Noticias
   draft: false                # true = no se publica
   ---
   ```
2. Escribir el cuerpo en Markdown (sin `[[enlaces]]` de Obsidian; usar `[texto](/notas/otra-nota/)`).
3. Imágenes de una nota: guardarlas junto a la nota y enlazarlas con ruta relativa `![texto](./imagen.jpg)`.

## Flujo de cambios
1. Trabajar en una rama nueva, `npm run build` debe pasar sin errores.
2. Abrir pull request; Cloudflare publica una vista previa. Enviar el enlace a Herman.
3. Solo con el visto bueno de Herman, hacer merge a `main` (eso publica en elogis.cl).

## Comandos
- `npm install` · `npm run dev` (local en http://localhost:4321) · `npm run build` (genera `dist/`).
- Cloudflare Pages: comando de build `npm run build`, carpeta de salida `dist`.
