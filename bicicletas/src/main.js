import '@fontsource/barlow/400.css'
import '@fontsource/barlow/600.css'
import '@fontsource/barlow-condensed/700.css'
import '@fontsource/barlow-condensed/900.css'
import './style.css'

const $ = (s) => document.querySelector(s)
const pesos = (n) => '$' + n.toLocaleString('es-CO')

const circulo = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`
const radios = (x, y) =>
  Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    return `M${x} ${y}L${x + Math.cos(a) * 138} ${y + Math.sin(a) * 138}`
  }).join('')

const partes = [
  { id: 'llantas', nombre: 'Ruedas', trabajo: 'Centrar ruedas y revisar llantas', precio: 30000, d: circulo(190, 370, 150) + circulo(710, 370, 150), fino: radios(190, 370) + radios(710, 370) },
  { id: 'frenos', nombre: 'Frenos', trabajo: 'Ajuste y purga de frenos', precio: 35000, d: circulo(190, 370, 36) + circulo(710, 370, 36) },
  { id: 'cadena', nombre: 'Cadena', trabajo: 'Desengrasar y lubricar transmisión', precio: 25000, d: circulo(430, 390, 56) + 'M430 334L190 350M430 446L190 390' },
  { id: 'cambios', nombre: 'Cambios', trabajo: 'Calibrar cambios', precio: 28000, d: 'M190 390l10 50 32 22' + circulo(236, 466, 16) },
  { id: 'pedales', nombre: 'Pedales', trabajo: 'Revisar centro y pedales', precio: 20000, d: 'M430 390l48 92M448 488h66' },
  { id: 'sillin', nombre: 'Sillín', trabajo: 'Ajuste de sillín y postura', precio: 15000, d: 'M352 160L330 92M282 84h100' },
  { id: 'manubrio', nombre: 'Manubrio', trabajo: 'Dirección y cinta de manubrio', precio: 22000, d: 'M646 165L626 98h60c42 0 40 62 0 58' },
]

const NS = 'http://www.w3.org/2000/svg'
const svg = $('#bici')
const path = (d, cls, parent) => {
  const p = document.createElementNS(NS, 'path')
  p.setAttribute('d', d)
  p.setAttribute('class', cls)
  parent.append(p)
  return p
}
const g = (id) => {
  const n = document.createElementNS(NS, 'g')
  n.dataset.id = id
  n.setAttribute('class', 'parte')
  svg.append(n)
  return n
}
const elegidas = new Set(['cadena'])

const dibujar = (p) => {
  const n = g(p.id)
  if (p.fino) path(p.fino, 'fino', n)
  path(p.d, 'trazo', n)
  path(p.d, 'toque', n)
  n.addEventListener('click', () => alternar(p.id))
}
dibujar(partes[0])
path('M190 370L430 390L352 160ZM352 160L646 165L430 390M646 165L710 370', 'marco', svg)
partes.slice(1).forEach(dibujar)

const botones = $('.partes')
partes.forEach((p) => {
  const b = document.createElement('button')
  b.type = 'button'
  b.dataset.id = p.id
  b.textContent = p.nombre
  b.addEventListener('click', () => alternar(p.id))
  botones.append(b)
})

function alternar(id) {
  elegidas.has(id) ? elegidas.delete(id) : elegidas.add(id)
  pintar()
}

function pintar() {
  document.querySelectorAll('.parte').forEach((n) => n.classList.toggle('on', elegidas.has(n.dataset.id)))
  botones.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', elegidas.has(b.dataset.id)))
  const lista = partes.filter((p) => elegidas.has(p.id))
  const total = lista.reduce((s, p) => s + p.precio, 0)
  $('#lineas').innerHTML = lista.length
    ? lista.map((p) => `<li><span>${p.trabajo}</span><b>${pesos(p.precio)}</b></li>`).join('')
    : '<li><span>Toque una parte de la bici.</span></li>'
  $('#total').textContent = pesos(total)
  const msg = lista.length ? `Hola, Piñón Fijo. Quiero turno para: ${lista.map((p) => p.trabajo.toLowerCase()).join(', ')}. Total: ${pesos(total)}.` : 'Hola, Piñón Fijo. Quiero un turno.'
  $('#enviar').href = `https://wa.me/573000000000?text=${encodeURIComponent(msg)}`
}
pintar()
