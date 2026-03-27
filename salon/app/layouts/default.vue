<template>
  <div class="min-h-screen bg-background text-foreground flex flex-col">
    <!-- Navbar -->
    <Toaster position="top-center" rich-colors />
    <header class="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div class="container flex h-16 max-w-7xl mx-auto items-center justify-between px-6">
        <NuxtLink to="/" class="flex items-center gap-2 group transition-opacity hover:opacity-90">
          <img src="/logo.webp" alt="GlowUp Logo" class="h-10 w-auto" />
          <span class="font-serif text-2xl font-bold tracking-tight text-primary">GlowUp.</span>
        </NuxtLink>
        <nav class="hidden md:flex gap-8 text-sm font-medium">
          <NuxtLink to="/" class="nav-link">Inicio</NuxtLink>
          <NuxtLink to="/servicios" class="nav-link">Servicios</NuxtLink>
          <NuxtLink to="/contacto" class="nav-link">Contacto</NuxtLink>
        </nav>
        <div class="flex items-center gap-4">
          <Button as-child class="rounded-full shadow-lg shadow-primary/20 hidden sm:flex text-primary-foreground">
            <NuxtLink to="/#booking">Agenda tu cita</NuxtLink>
          </Button>

          <!-- Mobile Menu -->
          <Sheet v-model:open="isMenuOpen">
            <SheetTrigger as-child>
              <Button variant="ghost" size="icon" class="md:hidden rounded-full hover:bg-primary/10">
                <Icon name="lucide:menu" class="h-6 w-6" />
                <span class="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" class="w-[300px] border-l border-border/40 bg-background/95 backdrop-blur p-0">
              <div class="flex flex-col h-full">
                <div class="p-6 border-b border-border/40">
                  <NuxtLink to="/" @click="isMenuOpen = false" class="flex items-center gap-2">
                    <img src="/logo.webp" alt="GlowUp Logo" class="h-8 w-auto" />
                    <span class="font-serif text-xl font-bold text-primary">GlowUp.</span>
                  </NuxtLink>
                </div>
                <nav class="flex flex-col gap-2 p-6">
                  <NuxtLink 
                    v-for="link in navLinks" 
                    :key="link.to" 
                    :to="link.to" 
                    class="flex items-center justify-between p-4 rounded-xl hover:bg-primary/5 transition-colors font-medium text-lg"
                    @click="isMenuOpen = false"
                  >
                    {{ link.text }}
                    <Icon name="lucide:chevron-right" class="h-5 w-5 opacity-50" />
                  </NuxtLink>
                  
                  <div class="mt-8 pt-8 border-t border-border/40">
                    <Button as-child class="w-full h-14 rounded-full text-lg shadow-lg shadow-primary/20" @click="isMenuOpen = false">
                      <NuxtLink to="/#booking">Reserva ahora</NuxtLink>
                    </Button>
                  </div>
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>

    <!-- Page Content -->
    <main class="flex-1">
      <slot />
    </main>

    <!-- Footer -->
    <footer class="bg-background border-t border-border/40 py-12 text-muted-foreground">
      <div class="container max-w-7xl mx-auto px-6">
        <div class="flex flex-col md:flex-row justify-between items-center gap-8 text-center md:text-left">
          <div class="flex flex-col items-center md:items-start gap-4">
            <div class="flex items-center gap-2">
              <img src="/logo.webp" alt="GlowUp Logo" class="h-8 w-auto opacity-80" />
              <div class="font-serif text-2xl font-bold text-foreground opacity-80">GlowUp.</div>
            </div>
            <p class="text-sm max-w-xs">Un sistema premium que organiza el negocio y atrae a las mejores clientas.</p>
          </div>
          
          <div class="text-xs text-muted-foreground/70 space-y-2">
            <p>© 2026 GlowUp Studio. Todos los derechos reservados.</p>
            <p>
              Esta es una web de <span class="text-primary font-medium tracking-widest uppercase">Demostración</span> <br />
              diseñada y desarrollada por 
              <a href="https://jville.dev" target="_blank" class="text-primary hover:underline transition-all">JvilleDev (jville.dev)</a>.
            </p>
          </div>
        </div>
      </div>
    </footer>

    <!-- Global Components -->
    <WhatsappFab />
  </div>
</template>

<style>
/* Navigation Links */
.nav-link {
  position: relative;
  transition: color 0.3s;
}

.nav-link:hover {
  color: var(--primary);
}

.nav-link.router-link-active {
  color: var(--primary);
  font-weight: 600;
}

.nav-link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 2px;
  background-color: var(--primary);
  transition: width 0.3s ease;
  border-radius: 2px;
}

.nav-link.router-link-active::after {
  width: 100%;
}

/* Page Transitions */
.page-enter-active,
.page-leave-active {
  transition: all 0.2s;
}
.page-enter-from,
.page-leave-to {
  opacity: 0;
  filter: blur(1rem);
}

.layout-enter-active,
.layout-leave-active {
  transition: all 0.2s;
}
.layout-enter-from,
.layout-leave-to {
  filter: grayscale(1);
}
</style>
<script setup lang="ts">
import { ref } from 'vue'
import { Toaster } from "vue-sonner"
import 'vue-sonner/style.css'

const isMenuOpen = ref(false)

const navLinks = [
  { text: 'Inicio', to: '/' },
  { text: 'Servicios', to: '/servicios' },
  { text: 'Contacto', to: '/contacto' }
]
</script>