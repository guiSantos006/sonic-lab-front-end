import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [react(), tailwindcss()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modifyâfile watching is disabled to prevent flickering during agent edits.
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      hmr: process.env.DISABLE_HMR !== 'true',
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
      proxy: {
        '/auth': {
          target: process.env.VITE_API_URL || process.env.VITE_BACKEND_URL || `http://localhost:${process.env.VITE_BACKEND_PORT || '8080'}`,
          changeOrigin: true,
          secure: false,
        },
        '/soundkits': {
          target: process.env.VITE_API_URL || process.env.VITE_BACKEND_URL || `http://localhost:${process.env.VITE_BACKEND_PORT || '8080'}`,
          changeOrigin: true,
          secure: false,
        },
        '/uploads': {
          target: process.env.VITE_API_URL || process.env.VITE_BACKEND_URL || `http://localhost:${process.env.VITE_BACKEND_PORT || '8080'}`,
          changeOrigin: true,
          secure: false,
        },
        '/teste': {
          target: process.env.VITE_API_URL || process.env.VITE_BACKEND_URL || `http://localhost:${process.env.VITE_BACKEND_PORT || '8080'}`,
          changeOrigin: true,
          secure: false,
        },
      },
    },
  };
});
