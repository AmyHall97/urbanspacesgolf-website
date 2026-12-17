import { defineConfig } from 'vite';
import { resolve } from 'node:path';

// Rewrites /price-guide and /guide-price to /price-guide.html so Page 2
// works in the dev server and `vite preview` (e.g. Bolt's preview).
// In production, Cloudflare's html_handling does this.
function prettyRoutes() {
  const rewrite = (req, _res, next) => {
    const [path, query] = req.url.split('?');
    const clean = path.replace(/\/+$/, '');
    if (clean === '/price-guide' || clean === '/guide-price') {
      req.url = '/price-guide.html' + (query ? `?${query}` : '');
    }
    next();
  };
  return {
    name: 'pretty-routes',
    configureServer(server) {
      server.middlewares.use(rewrite);
    },
    configurePreviewServer(server) {
      server.middlewares.use(rewrite);
    },
  };
}

export default defineConfig({
  root: '.',
  publicDir: false,
  plugins: [prettyRoutes()],
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        priceGuide: resolve(__dirname, 'price-guide.html'),
        guidePrice: resolve(__dirname, 'guide-price.html'),
        notFound: resolve(__dirname, '404.html'),
      },
    },
  },
});
