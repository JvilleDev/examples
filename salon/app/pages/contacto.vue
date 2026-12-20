<script setup lang="ts">
useSeoMeta({
  title: 'Contacto | GlowUp Studio',
  ogTitle: 'Contacto | GlowUp Studio',
  description: 'Agenda tu cita en GlowUp Studio por WhatsApp. Dirección y horarios.',
  ogDescription: 'Agenda tu cita en GlowUp Studio por WhatsApp. Dirección y horarios.'
})
</script>

<template>
  <div>
    <section class="reserve page-top">
      <div v-reveal class="invite">
        <h1>Pide tu cita</h1>
        <p>Cuéntanos qué quieres y te respondemos por WhatsApp.</p>
        <p class="where">Av. Principal 123, Plaza Central, Local 4B.<br>Lunes a sábado, 9:00 a. m. a 8:00 p. m.</p>
        <img src="/hero-salon.webp" alt="Interior del salón" width="600" height="750">
      </div>
      <BookingForm v-reveal="100" />
    </section>
  </div>
</template>
