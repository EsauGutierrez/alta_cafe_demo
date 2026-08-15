import type { PhotoKey } from './photos';

export const site = {
  name: 'Alta Caffè',
  title: 'Alta Caffè — Café & Matcha en Centro, Tlaxcala',
  description:
    'Café y matcha de especialidad en Centro, Tlaxcala. Abrimos todos los días de 8 AM a 9 PM y llevamos la barra a bodas, cumpleaños y activaciones de marca.',
  locale: 'es_MX',
  instagramHandle: '@alta___cafe',
  instagram: 'https://www.instagram.com/alta___cafe/',
  maps: 'https://maps.app.goo.gl/eLaeTLMXLPRorsu47',
  hours: '8 AM – 9 PM',
  hoursLong: 'Todos los días · 8:00 AM – 9:00 PM',
  area: 'Centro, Tlaxcala',
} as const;

/**
 * Bandera de contenido, no hardcode disperso: apaga la caja "Martes de Matcha"
 * del menú sin tocar el markup. Si más adelante entra un CMS, este es el campo.
 */
export const showPromo = true;

export const nav = [
  { label: 'Eventos', href: '#eventos' },
  { label: 'Menú', href: '#menu' },
  { label: 'Galería', href: '#galeria' },
  { label: 'La barra', href: '#visita' },
] as const;

export const marqueeTerms = [
  'Bodas',
  'Cumpleaños',
  'Marcas',
  'Baby showers',
  'Despedidas',
  'Café de especialidad',
  'Matcha',
  'Centro, Tlaxcala',
] as const;

export const eventos: {
  slot: PhotoKey;
  titulo: string;
  pov: string;
  desc: string;
  placeholder: string;
  alt: string;
}[] = [
  {
    slot: 'evBodas',
    titulo: 'Bodas',
    pov: 'pov: los novios son coffee lovers',
    desc: 'Barra de bienvenida o para la tornaboda. Café y matcha servidos con la estética que tu boda merece.',
    placeholder: 'Foto: barra en boda',
    alt: 'Barra de café de Alta Caffè montada en una boda',
  },
  {
    slot: 'evCumple',
    titulo: 'Cumpleaños',
    pov: 'pov: nos llevas a tu fiesta',
    desc: 'Del baby shower a la despedida de soltera: un carrito que consiente a los tuyos toda la tarde.',
    placeholder: 'Foto: carrito en cumpleaños',
    alt: 'Carrito de café de Alta Caffè en una fiesta de cumpleaños',
  },
  {
    slot: 'evMarcas',
    titulo: 'Marcas',
    pov: 'pov: tu activación huele a espresso',
    desc: 'Experiencias de café para lanzamientos, oficinas y activaciones. Vasos y menú personalizados con tu logo.',
    placeholder: 'Foto: evento de marca',
    alt: 'Activación de marca con barra de café de Alta Caffè',
  },
];

export const menuCols = [
  {
    titulo: 'Café',
    dot: 'bg-gold-deep',
    items: [
      { nombre: 'Espresso', nota: 'doble, siempre' },
      { nombre: 'Latte', nota: 'clásico de la casa' },
      { nombre: 'Off-white', nota: 'el favorito del feed' },
      { nombre: 'Horchatita', nota: 'café + horchata' },
      { nombre: 'Cold brew', nota: 'frío, directo' },
    ],
  },
  {
    titulo: 'Matcha',
    dot: 'bg-matcha',
    items: [
      { nombre: 'Matcha latte', nota: 'ceremonial' },
      { nombre: 'Matcha pistache', nota: 'cremoso' },
      { nombre: 'Matcha horchata', nota: 'muy Tlaxcala' },
      { nombre: 'Matcha lemonade', nota: 'para el sol' },
      { nombre: 'Matcha frappé', nota: 'para llevar' },
    ],
  },
] as const;

export const galeria: {
  slot: PhotoKey;
  span: 1 | 2;
  caption: string;
  placeholder: string;
  alt: string;
}[] = [
  {
    slot: 'g1',
    span: 2,
    caption: 'the coffee cart',
    placeholder: 'Foto vertical: carrito',
    alt: 'Carrito de café de Alta Caffè',
  },
  {
    slot: 'g2',
    span: 1,
    caption: 'martes de matcha',
    placeholder: 'Foto: matcha',
    alt: 'Matcha latte preparado en la barra',
  },
  {
    slot: 'g3',
    span: 1,
    caption: 'en la boda',
    placeholder: 'Foto: evento',
    alt: 'Invitados sirviéndose café durante una boda',
  },
  {
    slot: 'g4',
    span: 2,
    caption: 'baristas al servicio',
    placeholder: 'Foto vertical: barista',
    alt: 'Barista de Alta Caffè preparando una bebida',
  },
  {
    slot: 'g5',
    span: 1,
    caption: 'para llevar',
    placeholder: 'Foto: vasos para llevar',
    alt: 'Vasos para llevar de Alta Caffè',
  },
  {
    slot: 'g6',
    span: 1,
    caption: 'café de especialidad',
    placeholder: 'Foto: bebidas',
    alt: 'Bebidas de café de especialidad servidas en barra',
  },
];
