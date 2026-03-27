<script setup lang="ts">
import { toast } from 'vue-sonner'
import { usePersonalData } from '~/composables/usePersonalData'

const route = useRoute()
const personalData = usePersonalData()

const contactName = ref('')
const contactMessage = ref('')

const isContactFormValid = computed(() => {
  return contactName.value.trim() !== ''
})

onMounted(() => {
  const service = route.query.service as string
  if (service) {
    contactMessage.value = `Quiero preguntar por el servicio: ${service}`
  } else {
    contactMessage.value = 'Quiero preguntar por los servicios disponibles'
  }
})

const handleSubmit = () => {
  console.log("SUBMIT")
  toast.success('¡Mensaje enviado con éxito!', {
    description: 'Te estamos redirigiendo a nuestro WhatsApp para concretar tu cita.'
  })

  // Short delay for the user to see the toast
  setTimeout(() => {
    const url = personalData.generateWhatsappUrl(contactMessage.value)
    window.open(url, '_blank')
  }, 1500)
}

useSeoMeta({
  title: 'Contacto | GlowUp Studio',
  ogTitle: 'Contacto | GlowUp Studio',
  description: 'Contáctanos para agendar tu cita en GlowUp Studio. Estamos ubicados en el corazón de la ciudad para brindarte el mejor servicio.',
  ogDescription: 'Contáctanos para agendar tu cita en GlowUp Studio. Estamos ubicados en el corazón de la ciudad para brindarte el mejor servicio.',
})
</script>

<template>
  <div class="py-24">
    <div class="container max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <Badge variant="outline" class="mb-4 text-primary border-primary/30 text-lg px-6 py-1 rounded-full">Ponte en Contacto</Badge>
        <h1 class="font-serif text-5xl lg:text-7xl font-bold mb-6">Estamos para Ti</h1>
        <p class="text-muted-foreground text-lg max-w-2xl mx-auto">¿Tienes alguna duda o quieres agendar una experiencia personalizada? Nuestro equipo está listo para atenderte.</p>
      </div>

      <div class="grid lg:grid-cols-2 gap-12 items-start">
        <!-- Contact Form -->
        <div class="bg-card/40 backdrop-blur-xl border border-border/50 rounded-[3rem] p-10 overflow-hidden">
          <h2 class="font-serif text-3xl font-bold mb-6">Envíanos un mensaje</h2>
          
          <form @submit.prevent="handleSubmit" class="space-y-6">
            <div class="space-y-2">
              <Label class="text-sm font-medium">Nombre Completo</Label>
              <Input v-model="contactName" placeholder="Camila Silva" required class="h-12 bg-background/50 border-border/50" />
            </div>
            <div class="space-y-2">
              <Label class="text-sm font-medium">Mensaje Opcional</Label>
              <Textarea 
                v-model="contactMessage" 
                placeholder="Cuéntanos en qué podemos ayudarte..." 
                class="min-h-32 bg-background/50 border-border/50 resize-none" 
              />
            </div>
            <Button 
              type="submit" 
              size="lg" 
              :disabled="!isContactFormValid"
              class="w-full h-14 rounded-2xl shadow-xl shadow-primary/20 text-lg transition-all duration-300 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
            >
              <Icon name="lucide:message-circle" class="mr-2 w-6 h-6" />
              Solicitar información por WhatsApp
            </Button>
          </form>
        </div>

        <!-- Contact Cards Right -->
        <div class="space-y-6">
          <div class="bg-card/40 backdrop-blur-xl border border-border/50 rounded-3xl p-8 hover:border-primary/50 transition-all duration-500 flex gap-6 items-center">
            <div class="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
              <Icon name="lucide:instagram" class="w-7 h-7" />
            </div>
            <div>
              <h3 class="text-xl font-bold mb-1">Instagram</h3>
              <p class="text-muted-foreground text-sm mb-2">Mira nuestro portafolio de trabajos.</p>
              <a href="#" class="text-primary font-semibold hover:underline">@glowup_studio</a>
            </div>
          </div>

          <div class="bg-card/40 backdrop-blur-xl border border-border/50 rounded-3xl p-8 hover:border-primary/50 transition-all duration-500 overflow-hidden relative min-h-80 group">
            <img src="/salon-map.webp" alt="Map View" class="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700 hover:scale-105" />
            <div class="absolute inset-0 bg-linear-to-t from-black/60 to-transparent pointer-events-none"></div>
            <div class="absolute bottom-8 left-8 z-10">
              <p class="text-white font-serif text-xl font-bold">Av. Principal 123, Plaza Central, Local 4B.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
