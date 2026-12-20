export interface Service { name: string; price: number; minutes: number; description: string }

export const services: Service[] = [
  { name: 'Corte y estilo', price: 120000, minutes: 60, description: 'Corte según tu rostro, lavado y secado.' },
  { name: 'Coloración completa', price: 450000, minutes: 120, description: 'Color vibrante con protección capilar.' },
  { name: 'Balayage y luces', price: 650000, minutes: 180, description: 'Aclarado a mano alzada, degradado natural.' },
  { name: 'Hidratación profunda', price: 150000, minutes: 60, description: 'Aceites y vapor para devolver el brillo.' },
  { name: 'Manicura spa', price: 85000, minutes: 45, description: 'Exfoliación, masaje y esmaltado duradero.' },
  { name: 'Peinado de gala', price: 180000, minutes: 90, description: 'Ondas o recogidos para tu evento.' }
]

export const money = (value: number) => `$${value.toLocaleString('es-CO')}`

export const duration = (minutes: number) => {
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return [h ? `${h} h` : '', m ? `${m} min` : ''].filter(Boolean).join(' ')
}

/** La cita que arma la visitante: se comparte entre las listas de servicios y los formularios. */
export const useBooking = () => {
  const selected = useState<string[]>('booking', () => [])
  const chosen = computed(() => services.filter((s) => selected.value.includes(s.name)))
  const total = computed(() => chosen.value.reduce((sum, s) => sum + s.price, 0))
  const minutes = computed(() => chosen.value.reduce((sum, s) => sum + s.minutes, 0))
  const toggle = (name: string) => {
    selected.value = selected.value.includes(name) ? selected.value.filter((n) => n !== name) : [...selected.value, name]
  }
  return { selected, chosen, total, minutes, toggle }
}
