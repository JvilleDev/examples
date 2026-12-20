import '@fontsource-variable/figtree'
import './style.css'

const $ = (s) => document.querySelector(s)

const tratamientos = {
  limpieza: { nombre: 'Limpieza', detalle: 'Retira placa y cálculo. Unos 40 minutos.', precio: '$120.000' },
  blanqueamiento: { nombre: 'Blanqueamiento', detalle: 'En consultorio, con protección de encías. Una o dos sesiones.', precio: '$450.000' },
  resina: { nombre: 'Resina', detalle: 'Restaura un diente partido o con caries, del mismo color.', precio: 'desde $140.000' },
  ortodoncia: { nombre: 'Ortodoncia', detalle: 'Brackets para alinear. Controles cada mes.', precio: 'desde $2.800.000' },
}

// Todo lo que va dentro de la boca (dientes, encía, cálculo, brackets) se recorta contra HUECO,
// así nada puede quedar por fuera de los labios.
const LABIOS = 'M70 180C170 80 310 66 400 108C490 66 630 80 730 180C640 320 530 362 400 362S160 320 70 180Z'
const HUECO = 'M122 180Q400 112 678 180Q580 318 400 318T122 180Z'

// [ancho, borde inferior] de los dientes de arriba y [ancho, borde superior] de los de abajo.
const arriba = [[52, 206], [56, 220], [62, 232], [76, 246], [76, 246], [62, 232], [56, 220], [52, 206]]
const abajo = [[50, 232], [54, 249], [56, 256], [56, 260], [56, 260], [56, 256], [54, 249], [50, 232]]
const torcido = [0, 6, -9, 5, -6, 9, -6, 0]

const centros = (fila) => {
  let x = 400 - fila.reduce((s, [w]) => s + w, 0) / 2
  return fila.map(([w, borde]) => ({ x: (x += w) - w / 2, w, borde }))
}
// Borde de la encía superior en la posición x.
const encia = (x) => {
  const t = (x - 122) / 556
  return 188 - 100 * t * (1 - t)
}

const diente = (cx, y1, y2, ancho, color, giro) => {
  const x = cx - ancho / 2
  const r = 18
  const d = y2 > y1
    ? `M${x} ${y1}H${x + ancho}V${y2 - r}q0 ${r} ${-r} ${r}H${x + r}q${-r} 0 ${-r} ${-r}Z`
    : `M${x} ${y1}H${x + ancho}V${y2 + r}q0 ${-r} ${-r} ${-r}H${x + r}q${-r} 0 ${-r} ${r}Z`
  return `<path d="${d}" fill="${color}" stroke="#a9c9c6" stroke-width="3" transform="rotate(${giro} ${cx} ${(y1 + y2) / 2})"/>`
}

function boca(tipo, despues) {
  const antes = !despues
  const color = tipo === 'blanqueamiento' && antes ? '#e3c26c' : '#fdfefe'
  const giro = (i) => (tipo === 'ortodoncia' && antes ? torcido[i] : 0)
  const sup = centros(arriba)
  const inf = centros(abajo)

  let s = inf.map((d, i) => diente(d.x, 345, d.borde, d.w, color, giro(7 - i))).join('')
  s += sup.map((d, i) => diente(d.x, 110, d.borde, d.w, color, giro(i))).join('')
  s += '<path fill="#d9677c" d="M100 90H700V188H678Q400 138 122 188H100Z"/>'

  if (tipo === 'limpieza' && antes)
    s += sup.map((d) => `<ellipse cx="${d.x}" cy="${encia(d.x) + 5}" rx="${d.w * 0.38}" ry="9" fill="#bd9433"/>`).join('')
  if (tipo === 'resina' && antes) {
    const [a, b] = [sup[3], sup[4]]
    s += `<path fill="#4a0f1c" d="M${b.x - b.w / 2} 214L${b.x + 6} 252H${b.x - b.w / 2}Z"/>`
    s += `<circle cx="${a.x - 8}" cy="212" r="12" fill="#5b3a1e"/>`
  }
  if (tipo === 'ortodoncia' && despues) {
    const p = sup.map((d) => [d.x, (encia(d.x) + d.borde) / 2])
    s += `<polyline points="${p.join(' ')}" fill="none" stroke="#64807e" stroke-width="5"/>`
    s += p.map(([x, y]) => `<rect x="${x - 10}" y="${y - 10}" width="20" height="20" rx="4" fill="#8fa9a7"/><circle cx="${x}" cy="${y}" r="5" fill="#0f9d90"/>`).join('')
  }
  return s
}

function pintar() {
  const tipo = $('[name=t]:checked').value
  const x = 8 * $('#corte').value
  $('#boca').innerHTML = `
    <defs>
      <clipPath id="hueco"><path d="${HUECO}"/></clipPath>
      <clipPath id="izq"><rect width="${x}" height="380"/></clipPath>
      <clipPath id="der"><rect x="${x}" width="${800 - x}" height="380"/></clipPath>
    </defs>
    <path class="labio" d="${LABIOS}"/>
    <path fill="#4a0f1c" d="${HUECO}"/>
    <g clip-path="url(#hueco)">
      <g clip-path="url(#izq)">${boca(tipo, false)}</g>
      <g clip-path="url(#der)">${boca(tipo, true)}</g>
    </g>
    <rect x="${x - 3}" y="56" width="6" height="320" rx="3" fill="#0f4c49"/>`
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
