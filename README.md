# campesino-web

El sitio de Campesino: el catálogo de apps, las novedades, el manifiesto y los proyectos de Impacto. Es un sitio estático hecho con [Astro](https://astro.build) y publicado en GitHub Pages.

## De dónde salen los datos

| Dato | Archivo |
| --- | --- |
| Versión, tamaño, enlace de descarga, notas, plataformas | `catalogo.json` de [campesino-releases](https://github.com/horaciobosio/campesino-releases), que escribe el pipeline de cada app |
| Textos de venta de cada app (titular, beneficios, preguntas) | `src/data/apps.ts` |
| Colores de cada app | `src/data/brand.ts`, los mismos de `CampesinoSuite/generate.py` |
| Proyectos de Impacto | `impactProjects` en `src/data/apps.ts` |
| Soluciones y tecnologías | `src/data/solutions.ts` |
| Contacto de los botones «Hablemos» | `src/data/site.ts` |

El build lee el `catalogo.json` publicado; si GitHub no responde, usa la copia `src/data/catalogo.snapshot.json`. Además, cada página vuelve a leer el catálogo en el navegador: una versión publicada hace un minuto ya aparece con su botón de descarga, antes del próximo build.

## Cuándo se publica

El workflow `deploy.yml` compila y publica en cada push a `main`, cada hora y a mano desde la pestaña Actions.

## Cómo se trabaja

```sh
npm ci
npm run dev      # http://localhost:4321/campesino-web/
npm run check    # tipos
npm run build    # sitio en dist/
```

Para sumar una app: agregá su ficha en `campesino-releases/apps/<id>.json`, sus textos en `src/data/apps.ts`, sus colores en `src/data/brand.ts` y su ícono en `public/icons/<id>.svg`. La imagen para redes de la home se regenera con `node scripts/og-image.mjs`.

## Dominio propio

En el workflow, definí `SITE_URL` (por ejemplo `https://campesino.app`) y `SITE_BASE=/` como variables del paso Build, y configurá el dominio en Settings > Pages.
