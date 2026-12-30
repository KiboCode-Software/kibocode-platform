import { defineConfig } from 'vite';
import preact from '@preact/preset-vite';
import tailwindcss from '@tailwindcss/vite';

import { seoPlugin } from './vite-seo-plugin.js';

// En el EC2, nginx sirve el frontend y enruta `/api` a gunicorn en el mismo
// dominio. Este proxy reproduce ese montaje en local, de modo que desarrollo
// y producción usan exactamente el mismo camino (peticiones relativas, sin CORS).
const apiProxy = {
  '/api': {
    target: process.env.VITE_PROXY_TARGET || 'http://localhost:8000',
    changeOrigin: true,
  },
};

export default defineConfig({
  // El código importa de `react`; el preset lo resuelve con Preact, que hace lo
  // mismo con una fracción del peso.
  plugins: [preact(), tailwindcss(), seoPlugin()],
  // Lo lee el pre-renderizado para saber qué precargar, y luego lo borra.
  build: { manifest: true },
  server: { proxy: apiProxy },
  preview: { proxy: apiProxy },
});
