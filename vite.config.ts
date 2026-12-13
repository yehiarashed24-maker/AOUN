import { defineConfig, loadEnv, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import path from 'path';
import { createAssistantMiddleware } from './server/assistantMiddleware';

function aounAssistantPlugin(mode: string): Plugin {
  const env = loadEnv(mode, process.cwd(), '');
  const middleware = createAssistantMiddleware({
    apiKey: env.GEMINI_API_KEY || '',
    model: env.GEMINI_MODEL || 'gemini-3.1-flash-lite',
  });

  return {
    name: 'aoun-secure-assistant-proxy',
    configureServer(server) {
      server.middlewares.use(middleware);
    },
    configurePreviewServer(server) {
      server.middlewares.use(middleware);
    },
  };
}

export default defineConfig(({ mode }) => ({
  plugins: [react(), tailwindcss(), aounAssistantPlugin(mode)],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
}));
