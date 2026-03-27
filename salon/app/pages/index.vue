<script setup lang="ts">
import { ref, computed } from 'vue'
import { toast } from 'vue-sonner'
import { usePersonalData } from '~/composables/usePersonalData'

const personalData = usePersonalData()

const services = [
  { name: 'Corte y Estilo', price: '$120.000 COP', duration: '60 min', description: 'Corte personalizado, lavado y secado premium.' },
  { name: 'Coloración Completa', price: '$450.000 COP', duration: '120 min', description: 'Tintes de alta calidad con protección capilar.' },
  { name: 'Manicura Spa', price: '$85.000 COP', duration: '45 min', description: 'Uñas impecables con exfoliación y masaje.' },
  { name: 'Tratamiento de Hidratación', price: '$150.000 COP', duration: '60 min', description: 'Recupera el brillo y la suavidad de tu cabello.' }
]

const gallery = [
  '/gallery-1.webp',
  '/gallery-2.webp',
  '/gallery-3.webp',
  '/gallery-4.webp',
]

const testimonials = [
  { name: 'Lucía M.', comment: '"Increíble atención, mi cabello nunca se vio tan brillante. ¡Totalmente recomendadas!"', rating: 5 },
  { name: 'Andrea Gómez', comment: '"El mejor salón de la ciudad. El ambiente es relajante y el servicio es de primera."', rating: 5 },
  { name: 'Mariana T.', comment: '"Amé mis uñas, me duraron muchísimo. Definitivamente volveré."', rating: 5 }
]

const bookingForm = ref({
  service: '',
  name: '',
  phone: ''
})

const isBookingFormValid = computed(() => {
  return (
    bookingForm.value.name.trim() !== '' &&
    bookingForm.value.phone.trim() !== '' &&
    bookingForm.value.service !== ''
  )
})

const handleBooking = () => {
  toast.success('¡Reserva recibida!', {
    description: 'En un momento te atenderemos por WhatsApp.'
  })

  setTimeout(() => {
    const customMessage = `Hola, solicito cita para el servicio de *${bookingForm.value.service}*. Mi nombre es ${bookingForm.value.name}.`
    const url = personalData.generateWhatsappUrl(customMessage)
    window.open(url, '_blank')
  }, 1200)
}

useSeoMeta({
  title: 'GlowUp Studio | Inicio',
  ogTitle: 'GlowUp Studio | Inicio',
  description: 'Eleva tu belleza a otro nivel en GlowUp Studio. Especialistas en corte, color y cuidado personal premium.',
  ogDescription: 'Eleva tu belleza a otro nivel en GlowUp Studio. Especialistas en corte, color y cuidado personal premium.',
  ogImage: '/hero-salon.webp',
  twitterCard: 'summary_large_image',
})
</script>

<template>
  <div class="flex flex-col">
    <!-- 1. Hero Section -->
    <section class="relative overflow-hidden min-h-[calc(100svh-4rem)] lg:max-h-[850px] flex items-center py-24 lg:py-0">
      <div class="absolute inset-0 z-0">
        <!-- Premium abstract background effect -->
        <div class="absolute right-0 top-0 -translate-y-12 translate-x-1/3 w-150 h-150 rounded-full bg-primary/20 blur-[100px] opacity-50 pointer-events-none"></div>
        <div class="absolute left-0 bottom-0 translate-y-1/3 -translate-x-1/3 w-125 h-125 rounded-full bg-secondary/30 blur-[80px] opacity-50 pointer-events-none"></div>
      </div>
      
      <div class="container relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div class="flex flex-col gap-6">
          <Badge variant="outline" class="w-fit text-primary border-primary/30">✨ Tu mejor versión te espera</Badge>
          <h1 class="font-serif text-5xl lg:text-7xl font-bold leading-tight tracking-tighter">
            Eleva tu belleza <br /> a otro nivel.
          </h1>
          <p class="text-lg text-muted-foreground max-w-md">
            Te lleno la agenda sin que tengas que estar respondiendo mensajes todo el día. Experimenta el lujo que mereces en cada detalle.
          </p>
          <div class="flex flex-col sm:flex-row gap-4 mt-4">
            <Button size="lg" as-child class="rounded-full h-14 px-8 text-lg shadow-xl shadow-primary/20">
              <a href="#booking">Reservar Cita</a>
            </Button>
            <Button size="lg" variant="outline" as-child class="rounded-full h-14 px-8 text-lg">
              <NuxtLink to="/servicios">Ver Servicios</NuxtLink>
            </Button>
          </div>
        </div>
        <div class="relative">
          <div class="aspect-4/5 rounded-4xl overflow-hidden border border-border/50 shadow-2xl relative group">
            <img src="/hero-salon.webp" alt="GlowUp Studio Interior" class="w-full h-full object-cover" />
            <div class="absolute bottom-4 left-4 right-4 text-[10px] text-white/50 bg-black/20 backdrop-blur-sm p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
              Imagen generada por IA
            </div>
          </div>
          <!-- Floating element -->
          <div class="absolute -bottom-6 -left-6 bg-card p-6 rounded-2xl border border-border/50 shadow-xl glassmorphism">
            <div class="flex items-center gap-4">
              <div class="flex -space-x-3">
                <img src="/avatar-1.webp" class="w-12 h-12 rounded-full border-2 border-background object-cover" />
                <img src="/avatar-2.webp" class="w-12 h-12 rounded-full border-2 border-background object-cover" />
                <img src="/avatar-3.webp" class="w-12 h-12 rounded-full border-2 border-background object-cover" />
              </div>
              <div>
                <div class="flex text-primary">
                  <Icon name="lucide:star" class="w-4 h-4 fill-current" v-for="i in 5" :key="i" />
                </div>
                <p class="text-sm font-medium mt-1">+500 clientas felices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    
    <!-- New: Brief Services Section -->
    <section id="services" class="py-24 bg-card/10">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div class="max-w-xl">
            <Badge variant="outline" class="mb-4 text-primary border-primary/30">Nuestros Precios</Badge>
            <h2 class="font-serif text-4xl md:text-5xl font-bold">Servicios Destacados</h2>
          </div>
          <Button variant="link" as-child class="text-primary font-bold group px-0">
            <NuxtLink to="/servicios" class="flex items-center gap-2">
              Ver todos los servicios
              <Icon name="lucide:arrow-right" class="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </NuxtLink>
          </Button>
        </div>

        <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div v-for="service in services" :key="service.name" class="p-6 rounded-3xl bg-background/50 border border-border/40 hover:border-primary/50 transition-all duration-300 group">
            <h3 class="font-bold text-lg mb-1">{{ service.name }}</h3>
            <p class="text-primary font-bold text-xl mb-3">{{ service.price }}</p>
            <p class="text-muted-foreground text-sm line-clamp-2 leading-relaxed opacity-70">{{ service.description }}</p>
          </div>
        </div>
      </div>
    </section>

    <!-- 2. Gallery Section -->
    <section id="gallery" class="py-24">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="text-center mb-16">
          <h2 class="font-serif text-4xl font-bold">Un Vistazo a Nuestro Trabajo</h2>
          <p class="text-muted-foreground mt-4">Resultados que hablan por sí mismos.</p>
        </div>

        <div class="w-full max-w-5xl mx-auto px-12">
          <Carousel class="w-full" :opts="{ align: 'start', loop: true }">
            <CarouselContent>
              <CarouselItem v-for="(img, index) in gallery" :key="index" class="md:basis-1/2 lg:basis-1/3">
                <div class="p-0">
                  <Card class="overflow-hidden border-border/50 p-0 rounded-2xl relative group">
                    <CardContent class="p-0 aspect-square">
                      <img :src="img" alt="Gallery item" class="w-full h-full object-cover transition-transform hover:scale-105 duration-500" />
                      <div class="absolute bottom-2 left-2 right-2 text-[8px] text-white/40 bg-black/10 backdrop-blur-sm p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                        Imagen generada por IA
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            </CarouselContent>
            <CarouselPrevious class="-left-4 lg:-left-12" />
            <CarouselNext class="-right-4 lg:-right-12" />
          </Carousel>
        </div>
      </div>
    </section>

    <!-- 3. Testimonials -->
    <section id="testimonials" class="py-24 bg-primary/5 border-y border-border/50">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="grid lg:grid-cols-3 gap-8">
          <div class="lg:col-span-1 flex flex-col justify-center">
            <h2 class="font-serif text-4xl font-bold mb-4">Lo que dicen nuestras clientas</h2>
            <p class="text-muted-foreground mb-8">La satisfacción de quienes confían en nosotros es nuestra mejor carta de presentación.</p>
            <Button variant="outline" class="w-fit rounded-full">Ver todas las opiniones</Button>
          </div>
          <div class="lg:col-span-2 grid sm:grid-cols-2 gap-6">
            <Card v-for="(testimonial, index) in testimonials" :key="index" class="bg-card shadow-sm border-border/50">
              <CardHeader>
                <div class="flex items-center gap-1 text-primary mb-2">
                  <Icon :name="testimonial.rating >= i ? 'tabler:star-filled' : 'tabler:star'" class="w-4 h-4 fill-current" v-for="i in 5" :key="i" />
                </div>
                <CardDescription class="text-foreground text-base italic">{{ testimonial.comment }}</CardDescription>
              </CardHeader>
              <CardFooter>
                <div class="flex items-center gap-3">
                   <img :src="`/avatar-${index + 1}.webp`" class="w-10 h-10 rounded-full object-cover" />
                   <span class="font-medium">{{ testimonial.name }}</span>
                </div>
              </CardFooter>
            </Card>
          </div>
        </div>
      </div>
    </section>

    <!-- 4. Booking & 5. Location -->
    <section id="booking" class="py-12 md:py-24 relative overflow-hidden">
      <div class="absolute inset-0 z-0">
        <div class="absolute left-1/2 bottom-0 -translate-x-1/2 translate-y-1/2 w-200 h-200 rounded-full bg-primary/10 blur-[120px] pointer-events-none"></div>
      </div>

      <div class="container max-w-7xl mx-auto px-6 relative z-10">
        <div class="grid lg:grid-cols-2 gap-8 lg:gap-16 bg-card border border-border/50 p-6 md:p-12 rounded-3xl lg:rounded-[2.5rem] shadow-2xl">
          
          <!-- Form -->
          <div>
            <h2 class="font-serif text-4xl font-bold mb-2">Reserva tu momento</h2>
            <p class="text-muted-foreground mb-8">Déjanos tus datos y te contactaremos de inmediato por WhatsApp para confirmar tu cita.</p>
            
            <form @submit.prevent="handleBooking" class="space-y-6">
              <div class="space-y-2">
                <Label for="name">Nombre completo</Label>
                <Input id="name" v-model="bookingForm.name" placeholder="Ej. Camila Silva" required class="h-12 bg-background/50 backdrop-blur border-border/50 focus-visible:ring-primary" />
              </div>
              
              <div class="space-y-2">
                <Label for="phone">Teléfono (WhatsApp)</Label>
                <PhoneInput 
                  id="phone" 
                  v-model="bookingForm.phone" 
                  placeholder="Número de celular" 
                  required 
                />
              </div>

              <div class="space-y-2">
                <Label for="service">Servicio de interés</Label>
                <Select v-model="bookingForm.service">
                  <SelectTrigger id="service" class="h-12 w-full bg-background/50 backdrop-blur border-border/50 focus:ring-primary">
                    <SelectValue placeholder="Selecciona un servicio" />
                  </SelectTrigger>
                  <SelectContent class="rounded-xl border-border/50">
                    <SelectGroup>
                      <SelectItem v-for="s in services" :key="s.name" :value="s.name">
                        {{ s.name }}
                      </SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                :disabled="!isBookingFormValid"
                class="w-full h-14 text-lg rounded-xl shadow-lg shadow-primary/20 mt-4 transition-all duration-300 disabled:opacity-50 disabled:grayscale disabled:cursor-not-allowed"
              >
                <Icon name="lucide:message-square" class="w-5 h-5 mr-2" />
                Solicitar cita por WhatsApp
              </Button>
            </form>
          </div>

          <!-- Location/Contact Info -->
          <div class="flex flex-col h-full bg-muted/50 rounded-3xl p-8 border border-border/50">
            <h3 class="font-serif text-2xl font-bold mb-6">Encuéntranos</h3>
            
            <div class="flex-1 rounded-2xl overflow-hidden bg-background mb-8 border border-border/50 opacity-80 mix-blend-luminosity hover:mix-blend-normal transition-all duration-500 grayscale hover:grayscale-0 relative group">
              <img src="/salon-map.webp" alt="Map View" class="w-full h-full object-cover" />
              <div class="absolute bottom-2 right-2 text-[8px] text-white/40 bg-black/10 backdrop-blur-sm p-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity">
                Imagen generada por IA
              </div>
            </div>

            <div class="space-y-4 text-sm">
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Icon name="lucide:map-pin" class="w-4 h-4" />
                </div>
                <div>
                  <span class="font-semibold block text-base">Dirección</span>
                  <span class="text-muted-foreground">Av. Principal 123, Plaza Central, Local 4B.<br>Ciudad, CP 00000.</span>
                </div>
              </div>
              
              <div class="flex items-start gap-3">
                <div class="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center shrink-0">
                  <Icon name="lucide:clock" class="w-4 h-4" />
                </div>
                <div>
                  <span class="font-semibold block text-base">Horarios</span>
                  <span class="text-muted-foreground">Lunes a Sábado: 9:00 AM - 8:00 PM<br>Domingos: Cerrado</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<style scoped>
.glassmorphism {
  background: rgba(var(--card), 0.7);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}
</style>