import 'dotenv/config';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

function kairoLocalApiPlugin(): Plugin {
  return {
    name: 'kairo-local-api',
    configureServer(server) {
      server.middlewares.use('/api/kairo', async (req, res) => {
        const mod = await server.ssrLoadModule('/src/server/kairoHandler.ts');
        await mod.handleKairoHttp(req, res);
      });
    },
    configurePreviewServer(server) {
      let ssrLoader: Promise<Record<string, unknown>> | null = null;
      server.middlewares.use('/api/kairo', async (req, res) => {
        if (!ssrLoader) {
          const { createServer } = await import('vite');
          const tempVite = await createServer({
            server: { middlewareMode: true },
            appType: 'custom',
            optimizeDeps: { noDiscovery: true }
          });
          ssrLoader = tempVite.ssrLoadModule('/src/server/kairoHandler.ts');
        }
        const mod = (await ssrLoader) as {
          handleKairoHttp: (req: unknown, res: unknown) => Promise<void>;
        };
        await mod.handleKairoHttp(req, res);
      });
    }
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), kairoLocalApiPlugin()]
});
