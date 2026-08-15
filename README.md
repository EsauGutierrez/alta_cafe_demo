# Alta Caffè — Landing

Landing de una sola vista para Alta Caffè (café & matcha de especialidad, Centro,
Tlaxcala), que además renta barra de café para eventos.

Implementada a partir de `design_handoff_landing/` — ver ese README para los
tokens, la escala tipográfica y el detalle de cada sección.

## Stack

Astro 7 (estático/SSG) + Tailwind CSS 4. Sin JS de framework: la única pieza
interactiva es el menú móvil, ~20 líneas de JS vanilla.

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # → dist/
npm run check    # tipos y diagnósticos de Astro
```

## Estructura

```
src/
  data/site.ts      Todo el copy, los enlaces y la bandera showPromo
  data/photos.ts    Registro único de fotografía (hoy vacío, ver abajo)
  layouts/Base.astro  <head>, SEO, Open Graph y JSON-LD CafeOrCoffeeShop
  components/       Una por sección, en el orden de la página
  styles/global.css Tokens de diseño (@theme), reset y focus
```

Editar textos, horarios o enlaces se hace en `src/data/site.ts`; ningún copy vive
dentro de los componentes.

## Fotografía — pendiente

El cliente todavía no entrega las fotos. Mientras un slot valga `undefined` en
`src/data/photos.ts`, `<Photo>` dibuja un placeholder con las mismas dimensiones,
así que el layout no se mueve cuando lleguen.

Para conectar una foto: guardarla en `src/assets/`, importarla en
`src/data/photos.ts` y apuntar su llave. Astro genera WebP/AVIF y `srcset`
responsive por su cuenta; el hero ya va en `eager` + `fetchpriority=high` y el
resto en `loading="lazy"`.

Se necesitan 11: 1 hero horizontal, 3 de eventos, 6 de galería (`g1` y `g4`
verticales) y 1 de la barra. Al cargar la del hero, `og:image` empieza a
emitirse solo.

## Decisiones que se apartan del prototipo

El prototipo `.dc.html` es la fuente de verdad visual, pero no traía reset de CSS
ni varias cosas obligatorias en producción. Lo que cambió y por qué:

- **`line-height: normal` en `html`.** Preflight de Tailwind lo forzaría a 1.5 y
  cada fila del menú crecería ~5px respecto a la referencia. Los line-heights que
  sí especifica el handoff van declarados elemento por elemento.
- **`box-sizing: content-box` en la caja de promo** y gutter fuera del cap de
  ancho en el hero. El prototipo no tiene reset, así que sus `max-width`
  conviven con el padding en vez de incluirlo.
- **`rel="noopener noreferrer"`** en los nueve enlaces externos.
- **Focus visible** de 2px (matcha sobre claro, matcha-soft sobre oscuro) con 2px
  de offset. El prototipo no lo definía; el handoff lo marca como obligatorio.
- **`prefers-reduced-motion`** pausa el marquee y desactiva el scroll suave.
- **`scroll-padding-top`** para que las anclas no queden bajo el header sticky.
- **Nav móvil** con hamburguesa, `aria-expanded`, cierre con Escape y al navegar.
- **SEO**: `lang="es-MX"`, meta description, Open Graph y JSON-LD
  `CafeOrCoffeeShop` con `openingHours` Mo–Su 08:00–21:00 e Instagram en
  `sameAs`.
- El runtime del prototipo (`support.js`, `<x-dc>`, `<sc-for>`, `<image-slot>`)
  no se portó, como indica el handoff.

## Pendientes conocidos

- **Formulario de cotización.** Hoy los CTAs "Cotiza tu barra" y "Agenda tu
  evento" van a Instagram, igual que el prototipo. El handoff describe el
  formulario que debería reemplazarlos (tipo de evento, fecha, invitados, sede,
  contacto + estado `idle → submitting → success | error`), pero no hay diseño
  para esa sección todavía. Requiere además pasar el sitio a `output: 'server'` o
  añadir un endpoint, porque hoy es 100% estático.
- **Dirección exacta.** El JSON-LD lleva `streetAddress: "Centro"`. Cuando el
  cliente confirme calle y número conviene completarlo y añadir `geo` con
  lat/lng: es lo que alimenta el panel local de Google.
- **`site` en `astro.config.mjs`** apunta a `https://altacaffe.mx` como
  marcador; cambiar al dominio real antes de publicar (afecta canonical y OG).
- **Logotipo.** No hay archivo: el monograma "Ac" es texto en Pinyon Script. El
  favicon usa un serif de sistema como aproximación.
- Opcional: sustituir o acompañar la foto de "La barra" con un mapa embebido.
