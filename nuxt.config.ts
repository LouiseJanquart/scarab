// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  ssr: false,
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },

  devServer: {
    host: '127.0.0.1',
    port: 3000
  },

  runtimeConfig: {
    public: {
      isDev: process.env.NODE_ENV === 'development'
    }
  }
})
