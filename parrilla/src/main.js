import '@fontsource-variable/big-shoulders-display'
import '@fontsource-variable/archivo'
import './style.css'

const terminos = [
  { nombre: 'azul', desc: 'Sellada por fuera, fría y roja en el centro.', temp: '46 °C', time: '1 min por lado', c: ['#8d4a3a', '#b5202c', '#8c0f22'] },
  { nombre: 'rojo', desc: 'Centro rojo y tibio. Muy jugosa.', temp: '52 °C', time: '2 min por lado', c: ['#96604c', '#c43a40', '#b01c30'] },
  { nombre: 'medio', desc: 'Centro rosado. Como la recomienda la casa.', temp: '58 °C', time: '3 min por lado', c: ['#93705c', '#c8696a', '#d4495a'] },
  { nombre: 'tres cuartos', desc: 'Apenas un rastro rosado.', temp: '64 °C', time: '4 min por lado', c: ['#86644f', '#a87a66', '#c07470'] },
  { nombre: 'bien asado', desc: 'Sin rosado, firme y dorada.', temp: '72 °C', time: '6 min por lado', c: ['#6d4c3a', '#80604d', '#8f6e5a'] },
]

const $ = (s) => document.querySelector(s)
let termino = terminos[2]

function pintar(i) {
  termino = terminos[i]
  termino.c.forEach((color, n) => $(`.c${n + 1}`).style.setProperty('fill', color))
  $('#t-desc').textContent = termino.desc
  $('#t-temp').textContent = termino.temp
  $('#t-time').textContent = termino.time
}
document.querySelectorAll('[name=t]').forEach((r) => r.addEventListener('change', () => pintar(+r.value)))
pintar(+$('[name=t]:checked').value)

let personas = 2
document.querySelectorAll('[data-d]').forEach((b) =>
  b.addEventListener('click', () => {
    personas = Math.min(12, Math.max(1, personas + +b.dataset.d))
    $('#n').textContent = personas
  }),
)

const hoy = new Date()
$('#dia').min = $('#dia').value = new Date(hoy - hoy.getTimezoneOffset() * 6e4).toISOString().slice(0, 10)

$('#reserva').addEventListener('submit', (e) => {
  e.preventDefault()
  const msg = `Hola, Humo Alto. Quiero una mesa para ${personas} el ${$('#dia').value} a las ${$('#hora').value}. La carne, término ${termino.nombre}.`
  window.open(`https://wa.me/573000000000?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
})
