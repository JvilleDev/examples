import '@fontsource-variable/figtree'
import './style.css'

const $ = (s) => document.querySelector(s)

const tratamientos = {
  limpieza: { nombre: 'Limpieza', detalle: 'Retira placa y cálculo. Unos 40 minutos.', precio: '$120.000' },
  blanqueamiento: { nombre: 'Blanqueamiento', detalle: 'En consultorio, con protección de encías. Una o dos sesiones.', precio: '$450.000' },
  resina: { nombre: 'Resina', detalle: 'Restaura un diente partido o con caries, del mismo color.', precio: 'desde $140.000' },
  ortodoncia: { nombre: 'Ortodoncia', detalle: 'Brackets para alinear. Controles cada mes.', precio: 'desde $2.800.000' },
}

// Geometría: seis dientes arriba y seis abajo.
const arriba = [[150, 62, 108], [226, 74, 122], [314, 82, 140], [404, 82, 140], [494, 74, 122], [582, 62, 108]]
const abajo = [[178, 62, 78], [252, 66, 84], [330, 66, 88], [408, 66, 88], [486, 66, 84], [560, 62, 78]]
const torcido = [-7, 9, -5, 6, -10, 8]

const diente = (x, y, w, h, color, giro = 0, down = true) => {
  const r = w * 0.36
  const d = down
    ? `M${x} ${y}h${w}v${h - r}q0 ${r} ${-r} ${r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${-r}z`
    : `M${x} ${y}h${w}v${-(h - r)}q0 ${-r} ${-r} ${-r}h${-(w - 2 * r)}q${-r} 0 ${-r} ${r}z`
  return `<path d="${d}" fill="${color}" stroke="#a9c9c6" stroke-width="4" transform="rotate(${giro} ${x + w / 2} ${y + (down ? h / 2 : -h / 2)})"/>`
}

function boca(tipo, despues) {
  const antes = !despues
  const color = tipo === 'blanqueamiento' && antes ? '#e8cf8a' : '#fdfefe'
  const giro = (i) => (tipo === 'ortodoncia' && antes ? torcido[i] : 0)
  let s = '<path class="labio" d="M60 190C160 40 300 20 400 62c100-42 240-22 340 128-90 140-220 176-340 176S150 330 60 190z"/>'
  const hueco = 'M100 188C200 100 300 92 400 104s200-4 300 84c-90 100-190 132-300 132S190 288 100 188z'
  // Los dientes y las encías se recortan contra la forma de la boca.
  s += `<path fill="#4a0f1c" d="${hueco}"/><clipPath id="hueco-${+despues}"><path d="${hueco}"/></clipPath><g clip-path="url(#hueco-${+despues})">`
  s += abajo.map(([x, w, h], i) => diente(x, 300, w, h, color, giro(5 - i), false)).join('')
  s += arriba.map(([x, w, h], i) => diente(x, 98, w, h, color, giro(i))).join('')
  s += '<path fill="#d8647a" d="M90 90h620v34q-45 26-72-4-40 30-88 0-45 30-90 0-45 30-90 0-48 30-88 0-30 30-72 6-60 30-120 20z"/></g>'
  if (tipo === 'limpieza' && antes)
    s += [[232, 118], [300, 108], [398, 112], [486, 116], [560, 122]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="26" ry="15" fill="#c9a23f"/>`).join('')
  if (tipo === 'resina' && antes)
    s += '<path fill="#4a0f1c" d="M404 240l40-42 22 44z"/><circle cx="350" cy="190" r="13" fill="#5b3a1e"/>'
  if (tipo === 'ortodoncia' && despues) {
    s += '<path d="M180 172C280 160 520 160 612 172" fill="none" stroke="#64807e" stroke-width="7"/>'
    s += arriba.map(([x, w]) => `<rect x="${x + w / 2 - 13}" y="150" width="26" height="28" rx="5" fill="#8fa9a7"/><circle cx="${x + w / 2}" cy="164" r="6" fill="#1fc4b4"/>`).join('')
  }
  return s
}

function pintar() {
  const tipo = $('[name=t]:checked').value
  const x = 8 * $('#corte').value
  $('#boca').innerHTML = `
    <defs><clipPath id="izq"><rect width="${x}" height="380"/></clipPath><clipPath id="der"><rect x="${x}" width="${800 - x}" height="380"/></clipPath></defs>
    <g clip-path="url(#izq)">${boca(tipo, false)}</g>
    <g clip-path="url(#der)">${boca(tipo, true)}</g>
    <rect x="${x - 3}" width="6" height="380" rx="3" fill="#0f4c49"/>`
  const t = tratamientos[tipo]
  $('#nombre').textContent = t.nombre
  $('#detalle').textContent = t.detalle
  $('#precio').textContent = t.precio
}
document.querySelectorAll('[name=t]').forEach((r) => r.addEventListener('change', pintar))
$('#corte').addEventListener('input', pintar)
pintar()

$('#form').addEventListener('submit', (e) => {
  e.preventDefault()
  const msg = `Hola, Marfil. Quiero una cita de ${tratamientos[$('[name=t]:checked').value].nombre.toLowerCase()} ${$('[name=j]:checked').value}.`
  window.open(`https://wa.me/573000000000?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
})
