import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

const BASE = '/';

export default defineConfig({
  base: BASE,
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: 'prompt',
      includeAssets: [
        'icons/favicon-32.png', 'icons/apple-touch-icon.png',
        'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-512-maskable.png',
      ],
      manifest: {
        id: `${BASE}app`,
        name: "What's The Tea",
        short_name: 'Tea',
        description: "Log the tea you're drinking and see what everyone else is having.",
        start_url: BASE,
        scope: BASE,
        display: 'standalone',
        orientation: 'portrait',
        lang: 'en',
        dir: 'ltr',
        theme_color: '#f3f8f4',
        background_color: '#f3f8f4',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
          { src: 'icons/icon-512-maskable.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        navigateFallbackDenylist: [/^\/api\//, /^\/\.netlify\//],
        cleanupOutdatedCaches: true,
      },
    }),
  ],
});
