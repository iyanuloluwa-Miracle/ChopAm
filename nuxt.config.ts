// https://nuxt.com/docs/api/configuration/nuxt-config
import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  css: ['~/assets/css/main.css'],
  runtimeConfig: {
    // Optional admin notify webhook (server-only)
    contactNotifyWebhook: '',
    public: {
      // Optional public contact channels — leave blank to hide from the UI
      contactEmail: '',
      contactWhatsapp: '2349016470826',
      contactInstagram: '',
      contactTwitter: '',
      contactTiktok: '',
      // GA4 measurement ID, e.g. G-XXXXXXXX. Leave blank until the property exists.
      gaMeasurementId: '',
    },
  },
  app: {
    head: {
      title: 'ChopAm | Nigerian Meal Planner & Budget-Friendly Recipes',
      meta: [
        { name: 'theme-color', content: '#ffa600' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/favicon-16x16.png' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-touch-icon.png' },
        { rel: 'manifest', href: '/site.webmanifest' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'preload',
          as: 'image',
          href: '/hero/chopam-hero-woman.webp',
          type: 'image/webp',
        },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,500&family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap',
        },
      ],
    },
  },
  vite: {
    plugins: [
      tailwindcss(),
    ],
  },
})
