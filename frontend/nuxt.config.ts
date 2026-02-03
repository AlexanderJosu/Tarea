export default defineNuxtConfig({
  devtools: { enabled: true },
  
  ssr: true,
  
  runtimeConfig: {
    // Internal (server-side) API base for SSR in container
    apiBase: process.env.API_URL_INTERNAL || 'http://backend:3000',
    // Public (client-side) API base for the browser
    public: {
      apiBase: process.env.API_URL_PUBLIC || 'http://localhost:3000'
    }
  },
  
  app: {
    head: {
      title: 'Gestión de Productos',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Sistema de gestión de productos con Vue SSR' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  
  css: ['~/assets/css/main.css'],
  
  compatibilityDate: '2024-01-01'
})
