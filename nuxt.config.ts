// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  modules: ['@vite-pwa/nuxt'],

  devServer: {
    host: '127.0.0.1',
    port: 3000
  },

  runtimeConfig: {
    public: {
      isDev: process.env.NODE_ENV === 'development'
    }
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Mundus Minor',
      short_name: 'Mundus Minor',
      description: 'Ouvrez des boosters, découvrez des insectes, constituez votre index entomologique.',
      theme_color: '#08080a',
      background_color: '#08080a',
      display: 'standalone',
      orientation: 'portrait',
      scope: '/',
      start_url: '/',
      icons: [
        {
          src: '/icon-192.png?v=2',
          sizes: '192x192',
          type: 'image/png',
        },
        {
          src: '/icon-512.png?v=2',
          sizes: '512x512',
          type: 'image/png',
        },
        {
          src: '/icon-512.png?v=2',
          sizes: '512x512',
          type: 'image/png',
          purpose: 'maskable',
        },
      ],
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,svg,ico,woff2}'],
      globIgnores: ['holo.png', 'holo.jpg'],
      runtimeCaching: [
        {
          // Cache les appels API GET (statut booster, collection, stats)
          urlPattern: /^\/api\/(booster|cards|stats)$/,
          handler: 'NetworkFirst',
          options: {
            cacheName: 'api-cache',
            networkTimeoutSeconds: 5,
            expiration: {
              maxEntries: 20,
              maxAgeSeconds: 60 * 5, // 5 min
            },
          },
        },
        {
          // Cache les polices Google
          urlPattern: /^https:\/\/fonts\.(googleapis|gstatic)\.com\/.*/,
          handler: 'CacheFirst',
          options: {
            cacheName: 'google-fonts',
            expiration: {
              maxEntries: 10,
              maxAgeSeconds: 60 * 60 * 24 * 365, // 1 an
            },
          },
        },
      ],
    },
    client: {
      installPrompt: true,
    },
    devOptions: {
      enabled: false, // On évite le SW en dev pour ne pas perturber le HMR
    },
  },
})
