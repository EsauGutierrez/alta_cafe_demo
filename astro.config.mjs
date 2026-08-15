// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://esaugutierrez.github.io',
  base: '/alta_cafe_demo/',
  vite: {
    plugins: [tailwindcss()],
  },
});
