import '@fontsource-variable/bricolage-grotesque'
import './style.css'

const $ = (s) => document.querySelector(s)
const wa = (t) => `https://wa.me/573000000000?text=${encodeURIComponent(t)}`

// Cada ruta: lista de presas [x, y, tamaño] de abajo hacia arriba.
const rutas = [
  { grado: 'V0', nombre: 'Amarilla', color: '#ffd21f', nota: 'Presas grandes. Para el primer día.', p: [[130, 650, 34], [200, 585, 40], [140, 505, 36], [225, 440, 42], [160, 350, 38], [235, 275, 34], [170, 190, 40], [230, 90, 46]] },
  { grado: 'V2', nombre: 'Naranja', color: '#ff6a1f', nota: 'Pide usar bien los pies.', p: [[330, 660, 26], [265, 570, 30], [350, 490, 24], [290, 385, 32], [385, 310, 26], [315, 215, 24], [375, 90, 40]] },
  { grado: 'V4', nombre: 'Rosada', color: '#ff4fa3', nota: 'Movimientos largos y presas planas.', p: [[500, 650, 24], [420, 545, 20], [505, 415, 28], [405, 300, 18], [515, 200, 22], [455, 85, 34]] },
  { grado: 'V6', nombre: 'Negra', color: '#101014', nota: 'Desplome, regletas y un salto.', p: [[70, 600, 18], [90, 440, 14], [300, 480, 16], [455, 370, 14], [545, 300, 16], [300, 110, 20]] },
]

const NS = 'http://www.w3.org/2000/svg'
const el = (tag, attrs, parent) => {
  const node = document.createElementNS(NS, tag)
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v)
  parent.append(node)
  return node
}
// Forma irregular pero estable para cada presa.
const presa = (x, y, r, seed) => {
  const pts = Array.from({ length: 7 }, (_, i) => {
    const a = (i / 7) * Math.PI * 2
    const d = r * (0.72 + 0.4 * Math.abs(Math.sin(seed * 9.7 + i * 2.3)))
    return [x + Math.cos(a) * d, y + Math.sin(a) * d * 0.8]
  })
  const mid = (a, b) => `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`
  return `M${mid(pts[6], pts[0])}` + pts.map((p, i) => `Q${p[0]} ${p[1]} ${mid(p, pts[(i + 1) % 7])}`).join('') + 'Z'
}

const svg = $('#pared')
el('path', { d: 'M20 0H600V720H0L40 430Z', class: 'panel' }, svg)
el('path', { d: 'M600 0V720H330L470 380Z', class: 'panel2' }, svg)
for (let y = 36; y < 720; y += 62) for (let x = 44; x < 600; x += 62) el('circle', { cx: x, cy: y, r: 3, class: 'tornillo' }, svg)

rutas.forEach((r, i) => {
  const g = el('g', { class: 'ruta', 'data-i': i, fill: r.color }, svg)
  r.p.forEach(([x, y, s], n) => {
    const h = el('path', { d: presa(x, y, s, i * 10 + n + 1) }, g)
    h.style.setProperty('--n', n)
    el('circle', { cx: x, cy: y, r: 4, fill: '#fff', opacity: 0.7 }, g)
  })
  g.addEventListener('click', () => elegir(i))
})

const grados = $('.grados')
rutas.forEach((r, i) => {
  const b = document.createElement('button')
  b.type = 'button'
  b.innerHTML = `<i style="background:${r.color}"></i>${r.grado}`
  b.setAttribute('aria-label', `Ruta ${r.nombre}, dificultad ${r.grado}`)
  b.addEventListener('click', () => elegir(i))
  grados.append(b)
})

function elegir(i) {
  const r = rutas[i]
  svg.querySelectorAll('.ruta').forEach((g) => g.classList.toggle('on', +g.dataset.i === i))
  grados.querySelectorAll('button').forEach((b, n) => b.setAttribute('aria-pressed', n === i))
  $('.ruta-info').textContent = `${r.nombre}: ${r.nota}`
  $('#pedir').href = wa(`Hola, Monolito. Quiero probar la ruta ${r.nombre.toLowerCase()} (${r.grado}).`)
}
elegir(0)

const semana = {
  Lun: [['6:00', 'Fuerza de dedos', 'z2'], ['12:00', 'Muro libre', 'z0'], ['19:00', 'Primeros pasos', 'z1']],
  Mar: [['7:00', 'Muro libre', 'z0'], ['17:00', 'Niños 7 a 12', 'z3'], ['19:00', 'Técnica de pies', 'z2']],
  Mié: [['6:00', 'Movilidad', 'z3'], ['12:00', 'Muro libre', 'z0'], ['19:00', 'Primeros pasos', 'z1']],
  Jue: [['7:00', 'Muro libre', 'z0'], ['17:00', 'Niños 7 a 12', 'z3'], ['19:00', 'Proyecto V3+', 'z2']],
  Vie: [['6:00', 'Fuerza de dedos', 'z2'], ['12:00', 'Muro libre', 'z0'], ['19:00', 'Noche de bloques', 'z1']],
  Sáb: [['9:00', 'Primeros pasos', 'z1'], ['11:00', 'Niños 7 a 12', 'z3'], ['14:00', 'Muro libre', 'z0']],
}
const dias = $('.dias')
function verDia(d) {
  dias.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', b.textContent === d))
  $('.clases').innerHTML = semana[d]
    .map(([h, n, z]) => `<li class="${z}"><time>${h}</time><a href="${wa(`Quiero apartar ${n}, ${d} ${h}`)}">${n}</a></li>`)
    .join('')
}
for (const d of Object.keys(semana)) {
  const b = document.createElement('button')
  b.type = 'button'
  b.textContent = d
  b.addEventListener('click', () => verDia(d))
  dias.append(b)
}
verDia(Object.keys(semana)[(new Date().getDay() + 6) % 7] ?? 'Sáb')
