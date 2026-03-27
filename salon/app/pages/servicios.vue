<template>
  <div class="py-24">
    <div class="container max-w-7xl mx-auto px-6">
      <div class="text-center mb-16">
        <Badge variant="outline" class="mb-4 text-primary border-primary/30 text-lg px-6 py-1 rounded-full">Nuestras Especialidades</Badge>
        <h1 class="font-serif text-5xl lg:text-7xl font-bold mb-6">Servicios Premium</h1>
        <p class="text-muted-foreground text-lg max-w-2xl mx-auto italic">Diseñados para realzar tu belleza natural con productos de la más alta calidad y técnicas vanguardistas.</p>
      </div>

      <div class="grid md:grid-cols-2 gap-8">
        <NuxtLink v-for="(service, index) in all_services" :key="index" :to="`/contacto?service=${service.name}`" class="group relative bg-card/40 backdrop-blur-xl border border-border/50 rounded-4xl overflow-hidden p-8 hover:border-primary/50 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
          <div class="flex flex-col md:flex-row gap-8 items-start">
            <div class="w-24 h-24 rounded-3xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shrink-0">
               <Icon :name="service.icon" class="w-10 h-10" />
            </div>
            <div class="flex-1">
              <div class="flex justify-between items-start mb-4">
                <h3 class="font-serif text-3xl font-bold text-foreground">{{ service.name }}</h3>
                <span class="text-2xl font-bold text-primary">{{ service.price }}</span>
              </div>
              <p class="text-muted-foreground mb-6 leading-relaxed">{{ service.description }}</p>
              <div class="flex items-center gap-6 text-sm">
                <div class="flex items-center gap-2 text-muted-foreground">
                  <Icon name="lucide:clock" class="w-4 h-4 text-primary" />
                  {{ service.duration }}
                </div>
                <div class="flex items-center gap-2 text-muted-foreground">
                  <Icon name="lucide:sparkles" class="w-4 h-4 text-primary" />
                  Premium Care
                </div>
              </div>
            </div>
          </div>
          
          <!-- Hover arrow -->
          <div class="absolute bottom-8 right-8 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
             <div class="bg-primary text-white rounded-full h-12 w-12 flex items-center justify-center shadow-lg shadow-primary/20">
                <Icon name="lucide:arrow-right" class="w-5 h-5" />
             </div>
          </div>
        </NuxtLink>
      </div>

      <div class="mt-24 bg-primary/5 border border-primary/20 rounded-[3rem] p-12 text-center relative overflow-hidden">
        <div class="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -translate-y-1/2 translate-x-1/2 rounded-full"></div>
        <div class="relative z-10">
          <h2 class="font-serif text-4xl font-bold mb-4">¿Lista para brillar?</h2>
          <p class="text-muted-foreground mb-8 max-w-xl mx-auto text-lg">Reserva hoy mismo y descubre por qué somos el salón preferido de las mujeres más exigentes.</p>
          <Button size="lg" as-child class="rounded-full h-16 px-12 text-xl shadow-2xl shadow-primary/30 hover:scale-105 transition-transform">
            <NuxtLink to="/contacto">
              Reservar mi Cita
              <Icon name="lucide:calendar-heart" class="ml-2 w-6 h-6" />
            </NuxtLink>
          </Button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
const all_services = [
  { name: 'Corte y Estilo', price: '$120.000 COP', duration: '60 min', icon: 'lucide:scissors', description: 'Corte personalizado basado en la forma de tu rostro, lavado y secado premium con productos hidratantes.' },
  { name: 'Coloración Completa', price: '$450.000 COP', duration: '120 min', icon: 'lucide:palette', description: 'Tintes de alta gama con tecnología de protección capilar para un color vibrante y duradero sin daño.' },
  { name: 'Manicura Spa', price: '$85.000 COP', duration: '45 min', icon: 'lucide:sparkles', description: 'Cuidado integral de tus manos con exfoliación orgánica, masaje relajante y esmaltado de larga duración.' },
  { name: 'Hidratación Profunda', price: '$150.000 COP', duration: '60 min', icon: 'lucide:droplets', description: 'Tratamiento intensivo con aceites esenciales y vapor ozonizado para recuperar el brillo y la sedosidad.' },
  { name: 'Balayage & Luces', price: '$650.000 COP', duration: '180 min', icon: 'lucide:sun', description: 'Técnica de aclarado a mano alzada para un degrade natural que ilumina tu rostro con elegancia.' },
  { name: 'Peinado de Gala', price: '$180.000 COP', duration: '90 min', icon: 'lucide:crown', description: 'Diseños exclusivos para tus eventos más especiales, desde ondas glamurosas hasta recogidos artísticos.' }
]

useSeoMeta({
  title: 'Servicios Premium | GlowUp Studio',
  ogTitle: 'Servicios Premium | GlowUp Studio',
  description: 'Explora nuestra gama de servicios de belleza premium: cortes, coloración, manicura y tratamientos capilares de alta calidad.',
  ogDescription: 'Explora nuestra gama de servicios de belleza premium: cortes, coloración, manicura y tratamientos capilares de alta calidad.',
})
</script>
