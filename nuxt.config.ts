// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  // Módulos
  modules: [],

  // CSS global
  css: ['~/assets/css/main.css'],

  // PostCSS para Tailwind
  postcss: {
    plugins: {
      '@tailwindcss/postcss': {},
    },
  },

  // Configuración de runtime
  // IMPORTANTE: Las variables de entorno se leen del archivo .env automáticamente
  // Los valores por defecto se usan si las variables no están definidas
  runtimeConfig: {
    // Claves privadas (solo servidor) - usar NUXT_* prefix en .env
    databaseUrl: '', // NUXT_DATABASE_URL o DATABASE_URL
    n8nWebhookAdmision: process.env.NODE_ENV === 'development' ? 'http://localhost:5678/webhook/nueva-admision' : '/api/system/n8n/admision', // NUXT_N8N_WEBHOOK_ADMISION
    n8nWebhookAptitud: process.env.NODE_ENV === 'development' ? 'http://localhost:5678/webhook/concepto-aptitud-finalizado' : '/api/system/n8n/aptitud', // NUXT_N8N_WEBHOOK_APTITUD
    jwtSecret: 'tu-secreto-jwt-super-seguro', // NUXT_JWT_SECRET

    // Claves públicas (cliente y servidor)
    public: {
      appName: 'Sistema de Salud Laboral',
      appVersion: '1.0.0',
    },
  },


  // Configuración de la aplicación
  app: {
    head: {
      title: 'Sistema de Salud Laboral',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Sistema Inteligente de Salud Laboral - Ley N° 29783' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap' },
      ],
    },
  },

  // Configuración de TypeScript
  typescript: {
    strict: true,
    typeCheck: false, // Desactivado para build, activar en desarrollo
  },

  // Configuración de Nitro (servidor)
  nitro: {
    experimental: {
      openAPI: true
    },
    openAPI: {
      meta: {
        title: 'API Sistema de Salud Laboral',
        description: 'API REST para el Sistema Inteligente de Salud Laboral - Cumplimiento de Ley N° 29783 de Seguridad y Salud en el Trabajo',
        version: '1.0.0'
      }
    }
  }
})
