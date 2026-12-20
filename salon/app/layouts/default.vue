<script setup lang="ts">
import { Toaster } from 'vue-sonner'
import 'vue-sonner/style.css'

const links = [
  { text: 'Inicio', to: '/' },
  { text: 'Servicios', to: '/servicios' },
  { text: 'Contacto', to: '/contacto' }
]
</script>

<template>
  <div class="shell">
    <Toaster position="top-center" rich-colors />
    <header class="top">
      <NuxtLink to="/" class="brand">GlowUp Studio</NuxtLink>
      <nav aria-label="Principal">
        <NuxtLink v-for="link in links" :key="link.to" :to="link.to">{{ link.text }}</NuxtLink>
      </nav>
    </header>

    <main>
      <slot />
    </main>

    <footer class="end">
      <img src="/gallery-2.webp" alt="" width="800" height="800" loading="lazy">
      <div>
        <p class="brand">GlowUp Studio</p>
        <nav aria-label="Pie de página">
          <NuxtLink v-for="link in links" :key="link.to" :to="link.to">{{ link.text }}</NuxtLink>
        </nav>
        <p class="legal">
          Web de demostración diseñada y desarrollada por <a href="https://jville.dev" target="_blank" rel="noopener">JvilleDev</a>.
          Fotografías generadas con IA. © 2026 GlowUp Studio.
        </p>
      </div>
    </footer>

    <WhatsappFab />
  </div>
</template>
