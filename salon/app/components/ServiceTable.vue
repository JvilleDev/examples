<script setup lang="ts">
const { selected, chosen, total, minutes, toggle } = useBooking()
</script>

<template>
  <div>
    <ul class="services">
      <li v-for="(service, i) in services" :key="service.name" v-reveal="i * 60">
        <button type="button" :aria-pressed="selected.includes(service.name)" @click="toggle(service.name)">
          <span class="name">{{ service.name }}</span>
          <span class="about">{{ service.description }}</span>
          <span class="time">{{ duration(service.minutes) }}</span>
          <span class="price">{{ money(service.price) }}</span>
        </button>
      </li>
    </ul>
    <p class="total" aria-live="polite">
      <template v-if="chosen.length">
        Tu cita: <strong>{{ money(total) }}</strong> en {{ duration(minutes) }}.
        <NuxtLink to="/#reserva">Reservarla</NuxtLink>
      </template>
      <template v-else>Toca los servicios que quieras y ves cuánto cuesta y cuánto dura.</template>
    </p>
  </div>
</template>
