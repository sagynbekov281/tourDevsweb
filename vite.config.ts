import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
const DEFAULT_API = 'https://turbodevsback.onrender.com';
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'VITE_');
  const target = (env.VITE_API_URL || DEFAULT_API).replace(/\/$/, '');
  return {
    plugins: [react()],
    server: { port: 5173, proxy: { '/api': { target, changeOrigin: true } } }
  };
});
