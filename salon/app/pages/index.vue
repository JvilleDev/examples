<script setup lang="ts">
const slides = ['/hero-salon.webp', '/gallery-2.webp', '/gallery-1.webp']
const current = ref(0)

const panels = [
  { src: '/gallery-1.webp', alt: 'Cabello castaño con ondas marcadas' },
  { src: '/gallery-2.webp', alt: 'Balayage con ondas suaves' },
  { src: '/gallery-3.webp', alt: 'Manicura sobre una toalla junto a aceites' },
  { src: '/gallery-4.webp', alt: 'Maquillaje natural con delineado' }
]

const quotes = [
  { name: 'Lucía M.', photo: '/avatar-1.webp', text: 'Mi cabello nunca se vio tan brillante. ¡Totalmente recomendadas!' },
  { name: 'Andrea Gómez', photo: '/avatar-2.webp', text: 'El ambiente es relajante y el servicio es de primera.' },
  { name: 'Mariana T.', photo: '/avatar-3.webp', text: 'Amé mis uñas, me duraron muchísimo. Definitivamente volveré.' }
]

let timer: ReturnType<typeof setInterval> | undefined
onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  timer = setInterval(() => {
    if (!document.hidden) current.value = (current.value + 1) % slides.length
  }, 5500)
})
onBeforeUnmount(() => clearInterval(timer))

useSeoMeta({
  title: 'GlowUp Studio | Inicio',
  ogTitle: 'GlowUp Studio | Inicio',
  description: 'Corte, color y uñas en GlowUp Studio. Arma tu cita, mira el precio y resérvala por WhatsApp.',
  ogDescription: 'Corte, color y uñas en GlowUp Studio. Arma tu cita, mira el precio y resérvala por WhatsApp.',
  ogImage: '/hero-salon.webp',
  twitterCard: 'summary_large_image'
})
</script>

<template>
  <div>
    <section class="hero">
      <h1>Eleva tu belleza</h1>
      <div class="hero-copy">
        <p>Corte, color y uñas en GlowUp Studio. Elige, mira cuánto es y reserva por WhatsApp.</p>
        <a class="action" href="#servicios">Armar mi cita</a>
      </div>
      <div class="frame">
        <img v-for="(src, i) in slides" :key="src" :src="src" :class="{ on: i === current }" :alt="i === 0 ? 'Interior del salón GlowUp Studio' : ''" width="1200" height="750">
      </div>
    </section>

    <section class="work">
      <h2 v-reveal>Nuestro trabajo</h2>
      <div class="band">
        <img v-for="(panel, i) in panels" :key="panel.src" v-reveal="i * 80" :src="panel.src" :alt="panel.alt" width="800" height="800" loading="lazy">
      </div>
    </section>

    <section id="servicios" class="list">
      <h2 v-reveal>Servicios y precios</h2>
      <ServiceTable class="table" />
    </section>

    <section class="quotes">
      <h2 v-reveal>Lo que dicen</h2>
      <img v-reveal class="portrait" :src="quotes[0]!.photo" :alt="quotes[0]!.name" width="600" height="800" loading="lazy">
      <div class="words">
        <blockquote v-reveal="80">
          <p>“{{ quotes[0]!.text }}”</p>
          <footer>{{ quotes[0]!.name }}</footer>
        </blockquote>
        <blockquote v-for="(quote, i) in quotes.slice(1)" :key="quote.name" v-reveal="160 + i * 80" class="small">
          <img :src="quote.photo" alt="" width="96" height="96" loading="lazy">
          <p>“{{ quote.text }}”</p>
          <footer>{{ quote.name }}</footer>
        </blockquote>
      </div>
    </section>

    <section id="reserva" class="reserve">
      <div v-reveal class="invite">
        <h2>Reserva tu momento</h2>
        <p>Te confirmamos por WhatsApp.</p>
        <p class="where">Av. Principal 123, Plaza Central, Local 4B.<br>Lunes a sábado, 9:00 a. m. a 8:00 p. m.</p>
      </div>
      <BookingForm v-reveal="100" />
    </section>
  </div>
</template>
