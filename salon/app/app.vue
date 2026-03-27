<script setup lang="ts">
useHead({
  title: 'GlowUp Studio | Premium Beauty Salon',
  meta: [
    { name: 'description', content: 'Elevate your beauty at GlowUp Studio. Book your appointment today.' }
  ],
  link: [
    { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
    { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
    { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Outfit:wght@300;400;500;600;700&display=swap' }
  ],
  htmlAttrs: {
    class: 'dark' // Default to dark mode for premium look
  }
})
</script>

<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>

<style>
body {
  font-family: 'Outfit', sans-serif;
}
h1, h2, h3, h4, h5, h6, .font-serif {
  font-family: 'Playfair Display', serif;
}
</style>