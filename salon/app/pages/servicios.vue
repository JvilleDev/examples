<script setup lang="ts">
useSeoMeta({
  title: 'Servicios | GlowUp Studio',
  ogTitle: 'Servicios | GlowUp Studio',
  description: 'Cortes, coloración, manicura y tratamientos en GlowUp Studio, con precio y duración.',
  ogDescription: 'Cortes, coloración, manicura y tratamientos en GlowUp Studio, con precio y duración.'
})
</script>

<template>
  <div>
    <section class="list page-top">
      <h1 v-reveal>Servicios y precios</h1>
      <ServiceTable class="table" />
      <img v-reveal class="aside" src="/gallery-3.webp" alt="Manicura en GlowUp Studio" width="600" height="750" loading="lazy">
    </section>
  </div>
</template>
