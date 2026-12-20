<script setup lang="ts">
import { usePersonalData } from '~/composables/usePersonalData'
const personalData = usePersonalData()
</script>

<template>
  <a class="fab" :href="personalData.generateWhatsappUrl()" target="_blank" rel="noopener" aria-label="Contactar por WhatsApp">
    <Icon name="lucide:message-circle" />
  </a>
</template>
