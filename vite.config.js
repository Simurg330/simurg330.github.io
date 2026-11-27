import { defineConfig } from 'vite';
import { createApiMiddleware } from './server/api.js';

export default defineConfig({
  base: './',
  server: {
    port: 5173,
    host: true
  },
  plugins: [
    {
      name: 'simurg-node-api-layer',
      configureServer(server) {
        server.middlewares.use(createApiMiddleware());
      }
    }
  ]
});
