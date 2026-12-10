import { defineConfig } from 'astro/config';

// Dirección pública (GitHub Pages). Si compran dominio propio, cambiala acá (se usa para Open Graph y la URL canónica).
export default defineConfig({
  site: 'https://alfilo-patagonia.github.io',
  build: { inlineStylesheets: 'always' },
});
