import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { VitePWA } from 'vite-plugin-pwa';
import path from 'path';

export default defineConfig({
  base: './',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['fixora-icon.svg', 'masked-icon.svg'],
      manifest: {
        name: 'Fixora - Civic Issue Reporting & Resolution',
        short_name: 'Fixora',
        description: 'Crowdsourced Civic Issue Reporting and Resolution Platform (SIH25031)',
        theme_color: '#2563EB',
        background_color: '#080D1A',
        display: 'standalone',
        orientation: 'portrait',
        icons: [
          {
            src: '/fixora-icon.svg',
            sizes: 'any',
            type: 'image/svg+xml',
            purpose: 'any maskable'
          }
        ]
      }
    })
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src')
    }
  }
});
