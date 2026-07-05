import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // During local dev, forward /api/* to `vercel dev` on port 3000
      // Run `vercel dev` in a second terminal, then `npm run dev` here.
      '/api': 'http://localhost:3000',
    },
  },
});
