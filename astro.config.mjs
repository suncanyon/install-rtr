// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://install-rtr.ext.suncanyontech.com',
  output: 'static',
  integrations: [tailwind()],
});
