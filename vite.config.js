import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['low-128.png', 'icon.svg', 'apple-touch-icon.png'],
      manifest: {
        name: 'Food for Budget',
        short_name: 'Food4Budget',
        description: 'Tell it your budget, get the exact order for the most protein.',
        theme_color: '#FFC72C',
        background_color: '#FFF8E1',
        display: 'standalone',
        start_url: '/',
        icons: [
          { src: 'pwa-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'pwa-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
    }),
  ],
});
