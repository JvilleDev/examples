import tailwind from "@tailwindcss/vite"
export default defineNuxtConfig({
  app: {
    pageTransition: { name: 'page', mode: 'out-in' },
    layoutTransition: { name: 'layout', mode: 'out-in' },
    head: {
      title: 'GlowUp Studio | Salón de Belleza Premium',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'GlowUp Studio: El salón de belleza premium donde elevamos tu belleza a otro nivel. Cortes, coloración, manicura y tratamientos especializados.' },
        { name: 'keywords', content: 'salón de belleza, peluquería, manicura, pedicura, balayage, coloración, estética, GlowUp Studio' },
        { name: 'author', content: 'GlowUp Studio' },
        { property: 'og:title', content: 'GlowUp Studio | Salón de Belleza Premium' },
        { property: 'og:description', content: 'Experimenta el lujo que mereces en cada detalle. Reserva tu cita hoy.' },
        { property: 'og:image', content: '/hero-salon.webp' },
        { property: 'og:type', content: 'website' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'GlowUp Studio | Salón de Belleza Premium' },
        { name: 'twitter:description', content: 'Experimenta el lujo que mereces en cada detalle. Reserva tu cita hoy.' },
        { name: 'twitter:image', content: '/hero-salon.webp' }
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' }
      ]
    }
  },
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  modules: ['@nuxt/icon', 'shadcn-nuxt'],
  css: ["~/assets/main.css"],
  shadcn: {
    prefix: '',
    componentDir: './app/components/ui'
  },
  vite: {
    plugins: [tailwind()]
  },
  ssr: false
})