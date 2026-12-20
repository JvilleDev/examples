<script setup lang="ts">
import { toast } from 'vue-sonner'
import { usePersonalData } from '~/composables/usePersonalData'

const personalData = usePersonalData()
const route = useRoute()
const { selected, chosen, total, minutes, toggle } = useBooking()
const name = ref('')
const phone = ref('')
const note = ref('')

onMounted(() => {
  const wanted = services.find((s) => s.name === route.query.service)
  if (wanted && !selected.value.includes(wanted.name)) toggle(wanted.name)
})

const ready = computed(() => name.value.trim() !== '' && phone.value.trim() !== '' && chosen.value.length > 0)

const send = () => {
  const list = chosen.value.map((s) => s.name).join(', ')
  const message = `Quiero una cita para: ${list} (${money(total.value)}, ${duration(minutes.value)}). Mi nombre es ${name.value} y mi teléfono ${phone.value}.${note.value ? ` ${note.value}` : ''}`
  toast.success('¡Reserva lista!', { description: 'Te llevamos a WhatsApp para confirmarla.' })
  setTimeout(() => window.open(personalData.generateWhatsappUrl(message), '_blank'), 900)
}
</script>

<template>
  <form class="booking" @submit.prevent="send">
    <fieldset>
      <legend>Servicios</legend>
      <div class="picks">
        <button v-for="service in services" :key="service.name" type="button" :aria-pressed="selected.includes(service.name)" @click="toggle(service.name)">
          {{ service.name }}
        </button>
      </div>
    </fieldset>
    <label>
      Nombre completo
      <input v-model="name" type="text" autocomplete="name" required placeholder="Camila Silva">
    </label>
    <div class="field">
      <span>Teléfono (WhatsApp)</span>
      <PhoneInput v-model="phone" placeholder="Número de celular" required />
    </div>
    <label>
      Algo que debamos saber (opcional)
      <textarea v-model="note" rows="2" />
    </label>
    <button type="submit" class="action" :disabled="!ready">
      {{ chosen.length ? `Pedir cita por ${money(total)}` : 'Elige un servicio' }}
    </button>
  </form>
</template>
