import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const siteUrl = (process.env.VITE_SITE_URL || 'https://ga-studio-seven.vercel.app').replace(/\/$/, '');

const injectSiteUrlPlugin = {
  name: 'inject-site-url',
  transformIndexHtml(html) {
    return html.replace(/%SITE_URL%/g, siteUrl);
  },
};

export default defineConfig({
  plugins: [react(), tailwindcss(), injectSiteUrlPlugin],
  server: {
    host: true,
    allowedHosts: true,
  },
  preview: {
    host: true,
    allowedHosts: true,
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          'vendor-react': ['react', 'react-dom', 'react-router-dom'],
          'vendor-motion': ['framer-motion'],
          'vendor-icons': ['lucide-react'],
          'vendor-three': ['three'],
        },
      },
    },
  },
});
