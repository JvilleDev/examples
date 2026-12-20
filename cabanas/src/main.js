import '@fontsource-variable/newsreader'
import '@fontsource-variable/instrument-sans'
import './style.css'

const $ = (s) => document.querySelector(s)
const cabanas = [
  { nombre: 'La A', precio: 320000 },
  { nombre: 'El Domo', precio: 380000 },
  { nombre: 'La Casa', precio: 540000 },
]
const DIA = 864e5
const iso = (t) => new Date(t).toISOString().slice(0, 10)
const hoy = Date.parse(iso(Date.now() - new Date().getTimezoneOffset() * 6e4))
const entra = $('#in')
const sale = $('#out')

entra.min = iso(hoy)
entra.value = iso(hoy + 7 * DIA)
sale.value = iso(hoy + 9 * DIA)

const estado = () => {
  const c = cabanas[+$('[name=c]:checked').value]
  const n = Math.round((Date.parse(sale.value) - Date.parse(entra.value)) / DIA) || 0
  return { c, n }
}

function calcular() {
  if (entra.value) {
    sale.min = iso(Date.parse(entra.value) + DIA)
    if (!sale.value || sale.value < sale.min) sale.value = sale.min
  }
  const { c, n } = estado()
  $('#noches').textContent = n > 0 ? `${c.nombre}, ${n} ${n === 1 ? 'noche' : 'noches'}` : 'Elija las fechas'
  $('#total').textContent = n > 0 ? '$' + (n * c.precio).toLocaleString('es-CO') : ''
}
document.querySelectorAll('[name=c], #in, #out').forEach((i) => i.addEventListener('change', calcular))
calcular()

$('#reserva').addEventListener('submit', (e) => {
  e.preventDefault()
  const { c } = estado()
  const msg = `Hola, Niebla Alta. ¿Está libre ${c.nombre} del ${entra.value} al ${sale.value}?`
  window.open(`https://wa.me/573000000000?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
})
