<script setup lang="ts">
import { usePersonalData } from '~/composables/usePersonalData'
const personalData = usePersonalData()
</script>

<template>
  <div class="fixed bottom-8 right-8 z-100 group">
    <!-- Tooltip -->
    <div class="absolute right-full mr-4 top-1/2 -translate-y-1/2 bg-white text-black text-sm font-medium py-2 px-4 rounded-xl shadow-xl opacity-0 translate-x-4 transition-all group-hover:opacity-100 group-hover:translate-x-0 pointer-events-none whitespace-nowrap">
      ¿En qué podemos ayudarte? ✨
    </div>
    
    <!-- Button -->
    <a 
      :href="personalData.generateWhatsappUrl()" 
      target="_blank" 
      class="flex items-center justify-center w-16 h-16 bg-[#25D366] text-white rounded-full shadow-[0_8px_24px_rgba(37,211,102,0.4)] transition-all hover:scale-110 active:scale-95 animate-bounce-subtle"
      aria-label="Contactar por WhatsApp"
    >
      <Icon name="lucide:message-circle" class="w-8 h-8" />
      
      <!-- Pulse Effect -->
      <span class="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-20"></span>
    </a>
  </div>
</template>

<style scoped>
@keyframes bounce-subtle {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-5px); }
}
.animate-bounce-subtle {
  animation: bounce-subtle 3s ease-in-out infinite;
}
</style>
