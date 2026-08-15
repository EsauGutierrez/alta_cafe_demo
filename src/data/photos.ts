/**
 * Registro único de fotografía.
 *
 * La fotografía está PENDIENTE de entrega por el cliente (handoff → "Assets").
 * Mientras un slot valga `undefined`, `<Photo>` renderiza el placeholder con las
 * mismas dimensiones, así que el layout no se mueve cuando lleguen las fotos.
 *
 * Para conectar una foto: guárdala en `src/assets/`, descomenta su import y
 * apunta la llave aquí. Astro genera WebP/AVIF y srcset responsive por su cuenta.
 *
 *   import hero from '../assets/hero.jpg';
 *   export const photos = { hero, ... };
 *
 * Se necesitan: 1 hero horizontal (carrito en evento), 3 de eventos, 6 de
 * galería (g1 y g4 verticales, el resto cuadradas) y 1 de la barra en Centro.
 */

export type PhotoKey =
  | 'hero'
  | 'evBodas'
  | 'evCumple'
  | 'evMarcas'
  | 'g1'
  | 'g2'
  | 'g3'
  | 'g4'
  | 'g5'
  | 'g6'
  | 'barra';

export const photos: Record<PhotoKey, ImageMetadata | undefined> = {
  hero: undefined,
  evBodas: undefined,
  evCumple: undefined,
  evMarcas: undefined,
  g1: undefined,
  g2: undefined,
  g3: undefined,
  g4: undefined,
  g5: undefined,
  g6: undefined,
  barra: undefined,
};
