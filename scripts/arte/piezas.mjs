// Ilustraciones propias en acuarela de Cartagena (no se copia arte de terceros).
import { DEFS, rng, f, elegir, mancha, suave, buganvilla, palma, tejado, aves, piedra } from './lib.mjs'

const svg = (w, h, cuerpo, defs = '') =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><defs>${DEFS}${defs}</defs>${cuerpo}</svg>`

// ───────────────────────── farol colonial ─────────────────────────
export function farolSVG(x, y, k = 1, lado = 1) {
  // (x, y) = punto de anclaje en la pared; lado 1 = brazo hacia la derecha
  const L = (v) => f(x + v * k * lado), T = (v) => f(y + v * k)
  return `<g filter="url(#tinta)">
    <path d="M${L(0)} ${T(-6)} v12" stroke="#2e2b28" stroke-width="${f(3 * k)}" stroke-linecap="round"/>
    <path d="M${L(0)} ${T(0)} q${f(10 * k * lado)} 0 ${f(14 * k * lado)} ${f(-8 * k)} q${f(4 * k * lado)} ${f(-6 * k)} ${f(10 * k * lado)} ${f(-2 * k)}" stroke="#2e2b28" stroke-width="${f(2 * k)}" fill="none"/>
    <path d="M${L(0)} ${T(4)} q${f(8 * k * lado)} ${f(10 * k)} ${f(20 * k * lado)} ${f(2 * k)}" stroke="#2e2b28" stroke-width="${f(1.4 * k)}" fill="none"/>
  </g>
  <g filter="url(#pinta)">
    <path d="M${L(24)} ${T(-10)} l${f(-9 * k * lado)} ${f(9 * k)} h${f(18 * k * lado)} z" fill="#34302b"/>
    <path d="M${L(15)} ${T(-1)} h${f(18 * k * lado)} l${f(-2.5 * k * lado)} ${f(24 * k)} h${f(-13 * k * lado)} z" fill="#f7f4ea"/>
    <path d="M${L(18)} ${T(1)} l${f(2 * k * lado)} ${f(20 * k)} h${f(4 * k * lado)} l${f(-1 * k * lado)} ${f(-20 * k)} z" fill="#fffdf6" opacity=".9"/>
    <path d="M${L(29)} ${T(1)} l${f(-1.6 * k * lado)} ${f(20 * k)}" stroke="#c9c3b2" stroke-width="${f(2 * k)}" opacity=".7"/>
    <path d="M${L(17.5)} ${T(23)} h${f(13 * k * lado)} l${f(-3 * k * lado)} ${f(5 * k)} h${f(-7 * k * lado)} z" fill="#34302b"/>
    <circle cx="${L(24)}" cy="${T(31)}" r="${f(1.8 * k)}" fill="#34302b"/>
    <circle cx="${L(24)}" cy="${T(-11)}" r="${f(1.6 * k)}" fill="#34302b"/>
  </g>
  <g filter="url(#tinta)" stroke="#2e2b28" stroke-width="${f(1.1 * k)}" fill="none">
    <path d="M${L(15)} ${T(-1)} h${f(18 * k * lado)} l${f(-2.5 * k * lado)} ${f(24 * k)} h${f(-13 * k * lado)} z"/>
    <path d="M${L(24)} ${T(-1)} v${f(24 * k)}"/>
  </g>`
}

// ───────────────────────── maceta con plantas ─────────────────────────
function maceta(cx, base, r, ancho = 46) {
  const w = ancho, h = w * 0.85
  let s = `<g filter="url(#pinta)"><path d="M${f(cx - w / 2)} ${f(base - h)} h${w} l${f(-w * 0.12)} ${f(h)} h${f(-w * 0.76)} z" fill="#c4704f"/>
    <rect x="${f(cx - w / 2 - 3)}" y="${f(base - h - 6)}" width="${w + 6}" height="7" fill="#b2603f"/>
    <path d="M${f(cx - w * 0.3)} ${f(base - h + 4)} v${f(h - 8)}" stroke="#e39a78" stroke-width="3" opacity=".5"/></g>`
  s += buganvilla([[cx, base - h - 22, w * 0.7, 26, 1.2], [cx - w * 0.3, base - h - 44, w * 0.35, 20, 0.8]], r, 0.9)
  return s
}

// ───────────────────── ventana con reja de madera y tejadito ─────────────────────
function ventanaReja(cx, top, r) {
  const w = 110, h = 158, x0 = cx - w / 2
  let s = tejado(x0 - 14, x0 + w + 14, top - 26, 18, 11, r, 2)
  s += `<g filter="url(#pinta)"><rect x="${x0 - 16}" y="${top - 6}" width="${w + 32}" height="6" fill="#5a3820"/>
    <rect x="${x0}" y="${top}" width="${w}" height="${h}" fill="#5f3d24"/>
    <rect x="${x0 + 6}" y="${top + 6}" width="${w - 12}" height="${h - 12}" fill="#efe7d2"/></g>`
  // balaustres torneados
  let b = ''
  for (let i = 0; i < 9; i++) {
    const x = x0 + 12 + i * ((w - 24) / 8)
    for (const [y1, y2] of [[top + 8, top + 52], [top + 58, top + 102], [top + 108, top + h - 8]]) {
      const m = (y1 + y2) / 2
      b += `<path d="M${f(x - 2)} ${y1} q-2.4 ${f((m - y1) / 2)} 0 ${f(m - y1)} q2.4 ${f((y2 - m) / 2)} 0 ${f(y2 - m)} h4 q2.4 ${f(-(y2 - m) / 2)} 0 ${f(-(y2 - m))} q-2.4 ${f(-(m - y1) / 2)} 0 ${f(-(m - y1))} z" fill="${elegir(r, ['#7a4f2e', '#8a5a33', '#6e4426'])}"/>`
    }
  }
  s += `<g filter="url(#pinta)">${b}<rect x="${x0 + 4}" y="${top + 52}" width="${w - 8}" height="6" fill="#5a3820"/><rect x="${x0 + 4}" y="${top + 102}" width="${w - 8}" height="6" fill="#5a3820"/></g>`
  // jardinera con flores
  s += `<g filter="url(#pinta)"><path d="M${x0 - 6} ${top + h + 4} h${w + 12} l-6 18 h${-(w)} z" fill="#e2b85a"/><path d="M${x0 - 6} ${top + h + 4} h${w + 12}" stroke="#b98c3c" stroke-width="2"/></g>`
  s += buganvilla([[cx, top + h, w * 0.62, 14, 1.4], [x0 + 6, top + h + 18, 16, 16, 0.9], [x0 + w - 4, top + h + 14, 14, 12, 0.9]], r, 1)
  return s
}

// ───────────────────────── fachada para la puerta ─────────────────────────
// 1000×700; la franja central (300–700) mantiene las medidas del diseño anterior:
// hueco del arco x 424–576, y 314–640 (las hojas de la puerta se animan encima)
export function fachada() {
  const r = rng(20270508)
  const o = 300
  const defs = `
  <linearGradient id="gMuro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0c97a"/><stop offset=".7" stop-color="#e8b762"/><stop offset="1" stop-color="#dca553"/></linearGradient>
  <linearGradient id="gSombra" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6b4a2a" stop-opacity=".35"/><stop offset="1" stop-color="#6b4a2a" stop-opacity="0"/></linearGradient>
  <linearGradient id="gSucio" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a5a2a" stop-opacity="0"/><stop offset="1" stop-color="#8a5a2a" stop-opacity=".22"/></linearGradient>
  <linearGradient id="gCielo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f8f1e2"/><stop offset="1" stop-color="#f3e3c6"/></linearGradient>
  <linearGradient id="gVidrio" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1f4f2"/><stop offset=".55" stop-color="#cfdcdc"/><stop offset="1" stop-color="#b3c6c9"/></linearGradient>
  <linearGradient id="gVista" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf3e2"/><stop offset=".55" stop-color="#f6e2c4"/><stop offset="1" stop-color="#efd3a8"/></linearGradient>
  <linearGradient id="gPiedraArco" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#e9e3d4"/><stop offset=".5" stop-color="#f6f2e8"/><stop offset="1" stop-color="#ddd5c3"/></linearGradient>
  <clipPath id="hueco"><path d="M${o + 124} 640 V390 A76 76 0 0 1 ${o + 276} 390 V640 Z"/></clipPath>`
  let s = `<rect width="1000" height="700" fill="url(#gCielo)"/>`
  s += aves([[560, 6, 300, 22], [80, 4, 200, 18]], r, 12)

  // muro ocre con manchas de tono
  let manchas = ''
  for (let i = 0; i < 46; i++) manchas += `<path d="${mancha(r() * 1000, 100 + r() * 520, 30 + r() * 60, 20 + r() * 40, r, 8, 0.35)}" fill="${elegir(r, ['#d99a45', '#f3d08a', '#e2a850', '#f6d797'])}" opacity="${f(0.18 + r() * 0.22)}"/>`
  s += `<g filter="url(#pinta-suave)"><rect x="0" y="74" width="1000" height="568" fill="url(#gMuro)"/>${manchas}<rect x="0" y="540" width="1000" height="102" fill="url(#gSucio)"/></g>`

  // pilastras de piedra blanca
  for (const x of [8, 250, o + 370, 726, 968]) {
    s += `<g filter="url(#pinta)"><rect x="${x - 4}" y="84" width="32" height="12" fill="#efe9dc"/><rect x="${x}" y="94" width="24" height="530" fill="#f3eee3"/><rect x="${x + 17}" y="94" width="7" height="530" fill="#d9d1c0"/><rect x="${x - 4}" y="616" width="32" height="24" fill="#e8e1d1"/></g>`
  }

  // alero de tejas
  s += tejado(-10, 1010, 22, 30, 17, r, 2)
  s += `<g filter="url(#pinta)"><rect x="0" y="66" width="1000" height="10" fill="#5e3a20"/><rect x="0" y="76" width="1000" height="4" fill="#f1ece0"/></g>`
  s += `<rect x="0" y="80" width="1000" height="22" fill="url(#gSombra)"/>`

  // ventanas laterales con reja
  s += ventanaReja(130, 300, r) + ventanaReja(870, 300, r)
  s += farolSVG(42, 330, 1.25, 1) + farolSVG(958, 330, 1.25, -1)

  // ventana central del segundo piso
  s += `<g filter="url(#pinta)"><rect x="${o + 138}" y="86" width="124" height="10" fill="#f1ece0"/>
    <rect x="${o + 144}" y="96" width="112" height="92" fill="#6e4426"/>
    <rect x="${o + 152}" y="104" width="44" height="36" fill="url(#gVidrio)"/><rect x="${o + 204}" y="104" width="44" height="36" fill="url(#gVidrio)"/>
    <rect x="${o + 152}" y="146" width="44" height="36" fill="url(#gVidrio)"/><rect x="${o + 204}" y="146" width="44" height="36" fill="url(#gVidrio)"/>
    <path d="M${o + 156} 136 l26 -28 M${o + 212} 178 l30 -32" stroke="#ffffff" stroke-width="4" opacity=".5"/></g>`

  // balcón de madera
  let bal = `<rect x="${o + 92}" y="190" width="216" height="8" fill="#5e3a20"/>`
  for (let i = 0; i < 25; i++) {
    const x = o + 100 + i * 8.3
    bal += `<path d="M${f(x - 1.6)} 198 q-2 12 0 24 q2 12 0 24 h3.2 q-2 -12 0 -24 q2 -12 0 -24 z" fill="${elegir(r, ['#7a4f2e', '#8a5a33', '#6e4426'])}"/>`
  }
  bal += `<rect x="${o + 88}" y="246" width="224" height="9" fill="#5a3820"/>`
  for (const x of [o + 104, o + 152, o + 248, o + 296]) bal += `<path d="M${x - 6} 255 h12 l-3 22 h-6 z" fill="#5a3820"/>`
  s += `<g filter="url(#pinta)">${bal}</g>`
  s += `<rect x="${o + 88}" y="255" width="224" height="16" fill="url(#gSombra)"/>`

  // arco de piedra
  s += `<g filter="url(#pinta)"><path d="M${o + 100} 640 V390 A100 100 0 0 1 ${o + 300} 390 V640 H${o + 278} V390 A78 78 0 0 0 ${o + 122} 390 V640 Z" fill="url(#gPiedraArco)"/>
    <path d="M${o + 190} 287 h20 l-3 28 h-14 z" fill="#efe9dc"/><path d="M${o + 94} 384 h28 v10 h-28z M${o + 278} 384 h28 v10 h-28z" fill="#e3dccb"/>
    <path d="M${o + 90} 636 h48 v8 h-48z M${o + 262} 636 h48 v8 h-48z" fill="#ddd6c6"/></g>`
  let juntas = ''
  for (let i = 1; i < 9; i++) {
    const a = Math.PI - (i * Math.PI) / 9
    juntas += `M${f(o + 200 + Math.cos(a) * 78)} ${f(390 - Math.sin(a) * 78)} L${f(o + 200 + Math.cos(a) * 100)} ${f(390 - Math.sin(a) * 100)} `
  }
  for (let y = 430; y < 640; y += 42) juntas += `M${o + 100} ${y} h22 M${o + 278} ${y} h22 `
  s += `<path d="${juntas}" stroke="#a89f8c" stroke-width="1" fill="none" opacity=".7" filter="url(#tinta)"/>`

  // vista a través de la puerta: la ciudad iluminada
  let vista = `<rect x="${o + 120}" y="300" width="160" height="340" fill="url(#gVista)"/>`
  vista += `<g filter="url(#pinta)">
    <rect x="${o + 120}" y="560" width="160" height="40" fill="#d8ccb2"/>
    <rect x="${o + 184}" y="470" width="32" height="92" fill="#ecc160"/>
    <rect x="${o + 180}" y="466" width="40" height="6" fill="#f6f1e6"/>
    <rect x="${o + 189}" y="442" width="22" height="26" fill="#ecc160"/>
    <path d="M${o + 189} 442 l11 -32 l11 32 z" fill="#e7b552"/>
    <circle cx="${o + 200}" cy="498" r="7" fill="#fbf8ef"/>
    <path d="M${o + 192} 600 v-22 a8 8 0 0 1 16 0 v22 z" fill="#f2e2be"/>
    <rect x="${o + 120}" y="600" width="160" height="40" fill="#efdcb4"/>
    <path d="M${o + 128} 520 q8 -30 30 -36 M${o + 140} 560 v-60" stroke="#7a9a52" stroke-width="3" fill="none"/>
  </g>`
  vista += buganvilla([[o + 150, 500, 18, 22, 1], [o + 256, 520, 16, 26, 1]], r, 0.9)
  vista += aves([[o + 140, 330, 120, 60]], r, 5, '#4a4038')
  s += `<g clip-path="url(#hueco)">${vista}</g>`
  s += `<path d="M${o + 124} 640 V390 A76 76 0 0 1 ${o + 276} 390 V640" stroke="#b6ad98" stroke-width="2" fill="none" opacity=".8"/>`

  // buganvilla que cae del balcón
  s += buganvilla([
    [o + 200, 214, 125, 24, 1.3], [o + 90, 236, 34, 30, 1], [o + 310, 232, 34, 30, 1],
    [o + 74, 280, 18, 44, 0.9], [o + 326, 284, 18, 46, 0.9], [o + 200, 262, 46, 12, 0.8],
    [o + 66, 330, 10, 24, 0.7], [o + 334, 336, 10, 26, 0.7],
  ], r, 1)

  // faroles junto al arco
  s += farolSVG(o + 40, 318, 1.15, 1) + farolSVG(o + 360, 318, 1.15, -1)
  // macetas
  s += maceta(o + 58, 640, r) + maceta(o + 342, 640, r) + maceta(210, 640, r, 40) + maceta(790, 640, r, 40)

  // andén de baldosas
  let acera = `<rect x="0" y="640" width="1000" height="60" fill="#dcd7cc"/>`
  for (let x = 0; x < 1000; x += 20) for (let y = 644; y < 700; y += 20) {
    acera += `<rect x="${x + 1}" y="${y + 1}" width="18" height="18" fill="${elegir(r, ['#e2ded4', '#d6d1c5', '#ddd8cd'])}"/><circle cx="${x + 10}" cy="${y + 10}" r="4.5" fill="none" stroke="#a7a294" stroke-width="1"/><path d="M${x + 10} ${y + 2} l8 8 l-8 8 l-8 -8z" fill="none" stroke="#b9b4a7" stroke-width=".8"/>`
  }
  s += `<g filter="url(#pinta-suave)">${acera}</g><rect x="0" y="640" width="1000" height="4" fill="#b8b2a3"/>`
  return svg(1000, 700, s, defs)
}

// ───────────────────────── hojas de la puerta ─────────────────────────
export function hoja(lado) {
  const r = rng(lado === 'izq' ? 11 : 12)
  const der = lado === 'der'
  const borde = der ? 'M0 0 A76 76 0 0 1 76 76 V326 H0 Z' : 'M76 0 A76 76 0 0 0 0 76 V326 H76 Z'
  let tablas = ''
  for (let x = 0; x < 76; x += 9.5) tablas += `<rect x="${x - 0.4}" y="0" width="10.4" height="326" fill="${elegir(r, ['#a8774a', '#9c6c41', '#b4824f', '#93633b'])}"/>`
  const ix = der ? 10 : 12
  let s = `<clipPath id="c"><path d="${borde}"/></clipPath>
  <g clip-path="url(#c)"><g filter="url(#pinta-suave)">${tablas}</g>
    <g filter="url(#pinta)" fill="none" stroke="#6e4426" stroke-width="3">
      <rect x="${ix}" y="104" width="54" height="80" rx="2"/><rect x="${ix}" y="200" width="54" height="112" rx="2"/>
      <path d="${der ? 'M6 30 A50 50 0 0 1 56 80' : 'M70 30 A50 50 0 0 0 20 80'}"/>
    </g>
    <rect x="${ix + 4}" y="108" width="46" height="72" fill="#c08c5a" opacity=".35" filter="url(#pinta)"/>
    <rect x="${ix + 4}" y="204" width="46" height="104" fill="#c08c5a" opacity=".35" filter="url(#pinta)"/>
    <rect x="${der ? 0 : 70}" y="0" width="6" height="326" fill="#5e3a20" opacity=".55"/>
  </g>`
  let clavos = ''
  for (const y of [112, 176, 208, 304]) for (const x of [ix + 8, ix + 46]) clavos += `<circle cx="${x}" cy="${y}" r="2.2" fill="#2e2b28"/><circle cx="${x - 0.6}" cy="${y - 0.6}" r=".7" fill="#8a8478"/>`
  s += `<g>${clavos}</g>`
  const ax = der ? 18 : 58
  s += `<g filter="url(#tinta)"><circle cx="${ax}" cy="192" r="8" fill="none" stroke="#2e2b28" stroke-width="2.4"/><circle cx="${ax}" cy="183" r="3" fill="#2e2b28"/></g>`
  return svg(76, 326, s)
}

// ───────────────────────── horizonte: capa lejana ─────────────────────────
export function horizonteAtras() {
  const r = rng(301)
  let s = ''
  // casas lejanas
  const casas = [[10, 120, 70], [90, 132, 56], [600, 126, 70], [680, 112, 60], [745, 130, 50], [410, 124, 100], [160, 138, 60]]
  for (const [x, y, w] of casas) {
    s += `<rect x="${x}" y="${y}" width="${w}" height="${200 - y}" fill="${elegir(r, ['#ecd3a6', '#e6c2a8', '#d9c9b0', '#e9dcb8', '#d4b9a5'])}"/>`
    s += `<rect x="${x - 2}" y="${y - 5}" width="${w + 4}" height="6" fill="#c48a6a"/>`
    for (let wx = x + 8; wx < x + w - 8; wx += 16) s += `<rect x="${wx}" y="${y + 12}" width="6" height="9" fill="#a99a86"/>`
  }
  // San Pedro Claver: dos torres y cúpula
  s += `<path d="M232 200 V100 H254 V200Z M298 200 V100 H320 V200Z M250 200 V128 H302 V200Z" fill="#e2c9a0"/>
    <path d="M232 100 l11 -22 l11 22z M298 100 l11 -22 l11 22z" fill="#d6a88a"/>
    <path d="M254 128 q22 -40 44 0z" fill="#efe0a8"/><rect x="273" y="84" width="6" height="8" fill="#e6d494"/>`
  // Catedral: torre coral con cúpula
  s += `<rect x="520" y="78" width="36" height="122" fill="#e2a497"/><rect x="516" y="74" width="44" height="6" fill="#f2ebe0"/>
    <rect x="526" y="52" width="24" height="24" fill="#e7b0a2"/><path d="M524 54 q14 -34 28 0z" fill="#d98f86"/><path d="M538 20 v-14 M534 10 h8" stroke="#b7786f" stroke-width="1.6"/>
    <rect x="532" y="92" width="12" height="18" rx="6" fill="#f6efe2"/><rect x="532" y="124" width="12" height="18" rx="6" fill="#f6efe2"/>`
  // cúpula amarilla
  s += `<rect x="676" y="100" width="44" height="14" fill="#efe2b6"/><path d="M672 102 q26 -50 52 0z" fill="#ecdd9a"/><rect x="695" y="50" width="6" height="8" fill="#e2d08c"/>`
  let p = ''
  for (const [x, h, i] of [[140, 78, -6], [470, 90, 8], [760, 70, -4]]) p += palma(x, 200, h, i, r, 0.9)
  return svg(800, 200, `<g opacity=".72"><g filter="url(#pinta)">${s}</g>${p}</g>`)
}

// ───────────────────────── horizonte: capa media ─────────────────────────
export function horizonteMedia() {
  const r = rng(302)
  let s = ''
  // casas de colores detrás de la muralla
  const casas = [
    [130, 104, 84, '#e98f7c'], [214, 118, 60, '#f0c75e'], [470, 108, 76, '#8fc0cc'], [546, 120, 56, '#f2b46a'], [612, 100, 92, '#e98f7c'], [704, 116, 62, '#f3e3b0'],
  ]
  for (const [x, y, w, c] of casas) {
    s += `<g filter="url(#pinta)"><rect x="${x}" y="${y}" width="${w}" height="${170 - y}" fill="${c}"/>`
    s += `<rect x="${x}" y="${y}" width="${w}" height="5" fill="#f4efe4"/></g>`
    s += tejado(x - 4, x + w + 4, y - 10, 10, 7, r, 1)
    let v = ''
    for (let wx = x + 9; wx < x + w - 14; wx += 22) v += `<rect x="${wx}" y="${y + 14}" width="12" height="18" fill="#6e4426"/><rect x="${wx + 2}" y="${y + 16}" width="8" height="14" fill="#cfdcdc"/>`
    // balcón
    v += `<rect x="${x + 6}" y="${y + 34}" width="${w - 12}" height="3" fill="#5e3a20"/>`
    for (let bx = x + 8; bx < x + w - 6; bx += 4) v += `<rect x="${bx}" y="${y + 37}" width="1.6" height="9" fill="#6e4426"/>`
    v += `<rect x="${x + 6}" y="${y + 46}" width="${w - 12}" height="2.5" fill="#5e3a20"/>`
    s += `<g filter="url(#pinta)">${v}</g>`
    if (r() < 0.8) s += buganvilla([[x + w * (0.25 + r() * 0.5), y + 44, w * 0.3, 7, 1.2], [x + w * 0.8, y + 58, 8, 12, 0.8]], r, 1.1)
  }
  // palmeras detrás de la muralla
  for (const [x, h, i] of [[262, 96, -8], [452, 112, 10], [592, 84, -6]]) s += palma(x, 170, h, i, r)
  // muralla con piedra
  s += piedra(-6, 158, 806, 200, r, '#d8ccb3', 0.8)
  s += `<g filter="url(#pinta)"><rect x="-6" y="154" width="812" height="7" fill="#e7dfcd"/></g>`
  // garitas
  for (const x of [56, 744]) s += `<g filter="url(#pinta)"><rect x="${x}" y="126" width="30" height="30" fill="#e2d7c0"/><path d="M${x - 3} 128 q18 -26 36 0z" fill="#d8cdb5"/><rect x="${x + 12}" y="136" width="6" height="12" rx="3" fill="#6b5f4e"/><rect x="${x - 4}" y="154" width="38" height="5" fill="#cfc3aa"/></g>`
  // Torre del Reloj
  s += `<g filter="url(#pinta)">
    <rect x="350" y="122" width="64" height="40" fill="#e8d9b8"/>
    <rect x="356" y="84" width="52" height="40" fill="#efc35a"/>
    <rect x="352" y="80" width="60" height="6" fill="#f6f1e6"/><rect x="352" y="120" width="60" height="5" fill="#f6f1e6"/>
    <rect x="364" y="54" width="36" height="28" fill="#efc35a"/><rect x="361" y="51" width="42" height="5" fill="#f6f1e6"/>
    <path d="M364 52 L382 12 L400 52 Z" fill="#ebbb52"/>
    <path d="M382 12 L374 52 M382 12 L390 52" stroke="#f6f1e6" stroke-width="2"/>
    <circle cx="382" cy="102" r="11" fill="#fbf8ef"/>
    <path d="M370 80 v-16 a5 5 0 0 1 10 0 v16 z M384 80 v-16 a5 5 0 0 1 10 0 v16 z" fill="#f6f1e6"/>
    <path d="M364 200 v-24 a18 18 0 0 1 36 0 v24 z" fill="#6b5f4e"/>
  </g>
  <g filter="url(#tinta)" stroke="#2e2b28" fill="none"><circle cx="382" cy="102" r="11" stroke-width=".8"/><path d="M382 102 v-7 M382 102 l5 3" stroke-width="1.2"/><path d="M382 12 v-8 M378 6 h8" stroke-width="1"/></g>`
  return svg(800, 200, s)
}

// ───────────────────────── horizonte: calle de baldosas ─────────────────────────
export function horizonteCalle() {
  const r = rng(303)
  let s = `<rect x="0" y="182" width="800" height="18" fill="#d8d3c8"/>`
  for (let x = 0; x < 800; x += 16) {
    s += `<rect x="${x + 0.6}" y="183" width="14.8" height="16" fill="${elegir(r, ['#e0dcd2', '#d4cfc3', '#dad5ca'])}"/>`
    s += `<circle cx="${x + 8}" cy="191" r="4" fill="none" stroke="#9d988b" stroke-width=".9"/><path d="M${x + 8} 184 l7 7 l-7 7 l-7 -7z" fill="none" stroke="#b3ae a1" stroke-width=".7"/>`
  }
  return svg(800, 200, `<g filter="url(#pinta-suave)">${s.replace('#b3ae a1', '#b3aea1')}</g><rect x="0" y="181" width="800" height="2" fill="#a8a294"/>`)
}

// ───────────────────────── adornos sueltos ─────────────────────────
export function farolSuelto() {
  return svg(80, 110, farolSVG(6, 46, 1.9, 1))
}
export function ramaBuganvilla() {
  const r = rng(77)
  let tallo = `<path d="${'M4 10 C60 20 120 8 180 30 S 260 70 296 60'}" stroke="#6b4f33" stroke-width="3" fill="none"/><path d="M90 16 q20 30 10 70 M180 30 q-10 40 6 90 M240 56 q10 30 0 60" stroke="#6b4f33" stroke-width="2" fill="none"/>`
  return svg(300, 200, `<g filter="url(#pinta)">${tallo}</g>` + buganvilla([
    [40, 16, 40, 14, 1.2], [110, 22, 40, 18, 1.3], [180, 36, 44, 20, 1.3], [250, 58, 40, 18, 1.2],
    [100, 70, 14, 26, 1], [186, 100, 16, 32, 1], [240, 104, 12, 22, 0.9], [60, 40, 12, 16, 0.8],
  ], r, 1.1))
}

// ───────────────────── tarjeta de dos puertas (gatefold) con relieve ─────────────────────
// 500×700: papel verde del sobre con relieve en seco de buganvillas y el horizonte de Cartagena.
// Se pinta completa y luego se corta en dos hojas (izquierda / derecha).
export function tarjetaRelieve() {
  const r = rng(508)
  const defs = `
  <filter id="relieve" x="-5%" y="-5%" width="110%" height="110%">
    <feOffset in="SourceAlpha" dx="-1.1" dy="-1.1" result="o1"/><feGaussianBlur in="o1" stdDeviation=".55" result="o1b"/>
    <feFlood flood-color="#eef0da" flood-opacity=".5"/><feComposite in2="o1b" operator="in" result="luz"/>
    <feOffset in="SourceAlpha" dx="1.2" dy="1.5" result="o2"/><feGaussianBlur in="o2" stdDeviation=".7" result="o2b"/>
    <feFlood flood-color="#1b1f10" flood-opacity=".55"/><feComposite in2="o2b" operator="in" result="sombra"/>
    <feMerge><feMergeNode in="sombra"/><feMergeNode in="luz"/><feMergeNode in="SourceGraphic"/></feMerge>
  </filter>
  <filter id="grano" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="3" seed="4"/>
    <feColorMatrix values="0 0 0 0 .2  0 0 0 0 .22  0 0 0 0 .12  .5 0 0 0 -.12"/>
  </filter>
  <filter id="nubes" x="0" y="0" width="100%" height="100%">
    <feTurbulence type="fractalNoise" baseFrequency=".012" numOctaves="3" seed="9"/>
    <feColorMatrix values="0 0 0 0 .45  0 0 0 0 .5  0 0 0 0 .3  .28 0 0 0 -.09"/>
  </filter>
  <radialGradient id="vineta" cx="50%" cy="45%" r="75%"><stop offset=".6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></radialGradient>`
  const C = '#626a45' // relieve un tono más claro que el papel
  let rel = ''
  // marco doble
  rel += `<path d="M16 16 H484 V684 H16 Z M18.4 18.4 V681.6 H481.6 V18.4 Z" fill-rule="evenodd" fill="${C}"/>`
  rel += `<path d="M26 26 H474 V674 H26 Z M27.2 27.2 V672.8 H472.8 V27.2 Z" fill-rule="evenodd" fill="${C}"/>`
  // enredadera de buganvilla subiendo por el borde exterior (izquierda) y su espejo (derecha)
  const enredadera = () => {
    let s = ''
    const tallo = [[44, 640], [62, 560], [46, 470], [70, 380], [50, 290], [76, 200], [58, 120], [96, 58], [150, 44]]
    s += `<path d="${suave(tallo, false)}" stroke="${C}" stroke-width="3" fill="none" stroke-linecap="round"/>`
    // ramitas, hojas y flores
    for (let i = 0; i < tallo.length - 1; i++) {
      const [x0, y0] = tallo[i], [x1, y1] = tallo[i + 1]
      for (let k = 0; k < 3; k++) {
        const t = (k + 0.5) / 3, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t
        const lado = (i + k) % 2 ? 1 : -1
        const ang = (lado > 0 ? -30 : 210) + (r() - 0.5) * 50
        const L = 10 + r() * 8
        const ex = x + Math.cos((ang * Math.PI) / 180) * L, ey = y + Math.sin((ang * Math.PI) / 180) * L
        s += `<path d="M${f(x)} ${f(y)} Q${f((x + ex) / 2 + lado * 3)} ${f((y + ey) / 2 - 4)} ${f(ex)} ${f(ey)}" stroke="${C}" stroke-width="1.6" fill="none"/>`
        if (r() < 0.55) {
          s += `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="7" ry="3.4" transform="rotate(${f(ang)} ${f(ex)} ${f(ey)})" fill="${C}"/>`
        } else {
          for (let p = 0; p < 3; p++) {
            const a = (p / 3) * Math.PI * 2 + r()
            s += `<path d="${mancha(ex + Math.cos(a) * 3.6, ey + Math.sin(a) * 3.6, 4.2, 3.2, r, 6, 0.15)}" fill="${C}"/>`
          }
          s += `<circle cx="${f(ex)}" cy="${f(ey)}" r="1.2" fill="#55603a"/>`
        }
      }
    }
    return s
  }
  const izq = enredadera()
  rel += `<g>${izq}</g><g transform="translate(500 0) scale(-1 1)">${izq}</g>`
  // horizonte de Cartagena en la base: muralla, garitas, casas, Torre del Reloj al centro, cúpulas y palmeras
  let h = `<rect x="60" y="640" width="380" height="5" fill="${C}"/>`
  h += `<path d="M84 640 v-16 h18 v16 Z M80 624 q13 -14 26 0 Z M398 640 v-16 h18 v16 Z M394 624 q13 -14 26 0 Z" fill="${C}"/>`
  h += `<path d="M130 640 v-30 h40 v30 Z M126 610 h48 v-4 h-48 Z M330 640 v-34 h40 v34 Z M326 606 h48 v-4 h-48 Z" fill="${C}"/>`
  h += `<path d="M180 640 v-22 h26 v22 Z M294 640 v-26 h26 v26 Z" fill="${C}"/>`
  // torre del reloj
  h += `<path d="M232 640 v-40 h36 v40 Z M236 600 v-26 h28 v26 Z M240 574 v-16 h20 v16 Z M238 558 L250 528 L262 558 Z M249 528 v-8 h2 v8 Z" fill="${C}"/>`
  h += `<circle cx="250" cy="587" r="6.5" fill="#55603a"/><circle cx="250" cy="587" r="5" fill="${C}"/>`
  // cúpulas
  h += `<path d="M198 618 q10 -20 20 0 Z M206 600 h4 v-6 h-4 Z M284 614 q12 -22 24 0 Z M294 594 h4 v-6 h-4 Z" fill="${C}"/>`
  // palmeras
  for (const [x, hh] of [[116, 46], [190, 40], [318, 44], [388, 50]]) {
    h += `<path d="M${x} 640 q3 ${-hh / 2} 1 ${-hh}" stroke="${C}" stroke-width="2.4" fill="none"/>`
    for (const a of [-160, -125, -90, -55, -20]) {
      const rad = (a * Math.PI) / 180, L = 14
      h += `<path d="M${x + 1} ${640 - hh} q${f(Math.cos(rad) * L * 0.6)} ${f(Math.sin(rad) * L * 0.6 - 4)} ${f(Math.cos(rad) * L)} ${f(Math.sin(rad) * L + 6)}" stroke="${C}" stroke-width="2.2" fill="none" stroke-linecap="round"/>`
    }
  }
  rel += h
  const cuerpo = `<rect width="500" height="700" fill="#555b3a"/><rect width="500" height="700" filter="url(#nubes)"/><rect width="500" height="700" filter="url(#grano)"/>
    <g filter="url(#relieve)">${rel}</g>
    <rect width="500" height="700" fill="url(#vineta)"/>`
  return svg(500, 700, cuerpo, defs)
}

// ───────────────────── guirnalda para la foto en arco ─────────────────────
function floresBlancas(zonas, r) {
  let s = ''
  for (const [cx, cy, rx, ry, n] of zonas) for (let i = 0; i < n; i++) {
    const a = r() * Math.PI * 2, k = Math.sqrt(r())
    const x = cx + Math.cos(a) * rx * k, y = cy + Math.sin(a) * ry * k, t = 3.2 + r() * 3.4
    for (let p = 0; p < 5; p++) {
      const b = (p / 5) * Math.PI * 2 + r() * 0.3
      s += `<path d="${mancha(x + Math.cos(b) * t * 0.62, y + Math.sin(b) * t * 0.62, t * 0.52, t * 0.4, r, 6, 0.14)}" fill="${elegir(r, ['#fbf8ef', '#f6f1e3', '#ffffff'])}"/>`
    }
    s += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(t * 0.22)}" fill="#e2b85a"/>`
  }
  return `<g filter="url(#pinta)">${s}</g>`
}
export function guirnalda() {
  const r = rng(13)
  const zonas = []
  for (let i = 0; i <= 12; i++) {
    const t = i / 12, x = 22 + 296 * t, y = 34 + Math.sin(Math.PI * t) * 46
    const centro = 1 - Math.abs(t - 0.5) * 1.6
    zonas.push([x, y, 18 + centro * 10, 12 + centro * 6, 0.9 + centro * 0.5])
  }
  let s = buganvilla(zonas, r, 1)
  s += floresBlancas(zonas.filter((_, i) => i % 2 === 0).map(([x, y, rx, ry]) => [x, y - 2, rx * 0.8, ry * 0.8, 2]), r)
  // hojitas que caen en los extremos
  s += buganvilla([[16, 52, 10, 20, 0.9], [324, 52, 10, 20, 0.9]], r, 0.9)
  return svg(340, 120, s)
}

// ───────────────────── lavados de acuarela de la puerta en boceto ─────────────────────
// Mismo filtro y manchas que tenía la puerta a lápiz, pero pintados una sola vez (400×700, transparentes).
const FILTRO_PUERTA = `<filter id="acuarelaP" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.028" numOctaves="3" seed="7" result="ruido" />
  <feDisplacementMap in="SourceGraphic" in2="ruido" scale="13" xChannelSelector="R" yChannelSelector="G" result="mancha" />
  <feGaussianBlur in="mancha" stdDeviation="1.1" result="suave" />
  <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="2" seed="3" result="grano" />
  <feColorMatrix in="grano" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.4 1.25" result="granoA" />
  <feComposite in="suave" in2="granoA" operator="in" result="pigmento" />
  <feMorphology in="suave" operator="erode" radius="2.2" result="dentro" />
  <feComposite in="suave" in2="dentro" operator="out" result="borde" />
  <feGaussianBlur in="borde" stdDeviation=".8" result="borde2" />
  <feMerge><feMergeNode in="pigmento" /><feMergeNode in="borde2" /></feMerge>
</filter>`
export function puertaColorBase() {
  return svg(400, 700, `<g filter="url(#acuarelaP)">
    <path d="M8 58 H392 V636 H8Z" fill="#ecc66e" opacity=".55" />
    <path d="M14 70 H386 V300 H14Z" fill="#f0cf86" opacity=".35" />
    <path d="M0 24 H400 V54 H0Z" fill="#c47a5a" opacity=".7" />
    <path d="M100 640 V390 A100 100 0 0 1 300 390 V640 H278 V390 A78 78 0 0 0 122 390 V640Z" fill="#d2b88a" opacity=".85" />
    <path d="M86 652 H314 V676 H86Z" fill="#c9b08a" opacity=".7" />
  </g>`, FILTRO_PUERTA)
}
export function puertaColorDetalle() {
  return svg(400, 700, `<g filter="url(#acuarelaP)">
    <path d="M138 78 H262 V192 H138Z" fill="#4f8a80" opacity=".75" />
    <path d="M150 90 h40 v38 h-40z M210 90 h40 v38 h-40z M150 140 h40 v42 h-40z M210 140 h40 v42 h-40z" fill="#a9cbd0" opacity=".9" />
    <path d="M98 194 H302 V264 H98Z" fill="#7a5638" opacity=".55" />
    <path d="M38 640 l6 -28 h32 l6 28z M318 640 l6 -28 h32 l6 28z" fill="#c4704f" opacity=".8" />
    <path d="M42 316 h20 l-2 30 h-16z M338 316 h20 l-2 30 h-16z" fill="#f4d47a" opacity=".85" />
    <ellipse cx="200" cy="268" rx="120" ry="22" fill="#6f8f4f" opacity=".45" />
    <ellipse cx="60" cy="596" rx="26" ry="18" fill="#6f8f4f" opacity=".55" />
    <ellipse cx="340" cy="596" rx="26" ry="18" fill="#6f8f4f" opacity=".55" />
  </g>`, FILTRO_PUERTA)
}

// ───────────────────── orquídeas en acuarela (esquinas del sobre) ─────────────────────
function orquidea(x, y, s, rot, r, tono = 'blanca') {
  const c = tono === 'blanca'
    ? { borde: '#e7c9d8', centro: '#fffdf9', vena: '#d98bb0', labio: '#c2407a', garganta: '#f2c14e' }
    : { borde: '#c793cf', centro: '#f3e2f4', vena: '#a65bb4', labio: '#8e2f7e', garganta: '#f2c14e' }
  const id = `o${Math.round(x)}${Math.round(y)}`
  const defs = `<radialGradient id="${id}" cx="50%" cy="50%" r="60%"><stop offset="0" stop-color="${c.centro}"/><stop offset=".7" stop-color="${c.centro}"/><stop offset="1" stop-color="${c.borde}"/></radialGradient>`
  const petalo = (ang, largo, ancho, dist) => {
    const a = (ang * Math.PI) / 180
    const cx = Math.cos(a) * dist, cy = Math.sin(a) * dist
    return `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(largo)}" ry="${f(ancho)}" transform="rotate(${ang} ${f(cx)} ${f(cy)})" fill="url(#${id})" stroke="${c.borde}" stroke-width="${f(s * 0.03)}"/>`
  }
  let p = ''
  p += petalo(-90, s * 0.5, s * 0.2, s * 0.42) + petalo(140, s * 0.5, s * 0.19, s * 0.42) + petalo(40, s * 0.5, s * 0.19, s * 0.42)
  p += petalo(-18, s * 0.5, s * 0.4, s * 0.42) + petalo(198, s * 0.5, s * 0.4, s * 0.42)
  for (const ang of [-18, 198]) {
    const a = (ang * Math.PI) / 180
    for (const k of [-0.15, 0, 0.15]) p += `<path d="M0 0 Q${f(Math.cos(a + k) * s * 0.4)} ${f(Math.sin(a + k) * s * 0.4)} ${f(Math.cos(a + k) * s * 0.75)} ${f(Math.sin(a + k) * s * 0.75)}" stroke="${c.vena}" stroke-width="${f(s * 0.018)}" fill="none" opacity=".45"/>`
  }
  p += `<path d="M${f(-s * 0.16)} ${f(s * 0.05)} Q0 ${f(s * 0.5)} ${f(s * 0.16)} ${f(s * 0.05)} Q0 ${f(s * 0.16)} ${f(-s * 0.16)} ${f(s * 0.05)} Z" fill="${c.labio}"/>`
  p += `<ellipse cx="0" cy="${f(s * 0.02)}" rx="${f(s * 0.09)}" ry="${f(s * 0.07)}" fill="${c.garganta}"/><circle cx="0" cy="${f(-s * 0.04)}" r="${f(s * 0.05)}" fill="#fffdf6"/>`
  return { defs, cuerpo: `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(rot)})" filter="url(#pinta)">${p}</g>` }
}
function varaOrquideas(x0, y0, dir, r, n = 6, tono = 'blanca') {
  const pts = []
  for (let i = 0; i <= n + 1; i++) {
    const t = i / (n + 1)
    pts.push([x0 + dir * (t * 260), y0 - Math.sin(t * Math.PI * 0.8) * 120 + t * t * 60])
  }
  let defs = ''
  let cuerpo = `<path d="${suave(pts, false)}" stroke="#6e7f4a" stroke-width="3" fill="none" filter="url(#pinta)"/>`
  for (let i = 1; i <= n; i++) {
    const [x, y] = pts[i]
    const s = 46 - i * 4.2 + r() * 4
    const o = orquidea(x + (r() - 0.5) * 8, y + 14 + (r() - 0.5) * 8, s, (r() - 0.5) * 30 + dir * 6, r, i % 3 === 0 && tono === 'mixta' ? 'lila' : 'blanca')
    defs += o.defs
    cuerpo += o.cuerpo
  }
  const [bx, by] = pts[n + 1]
  cuerpo += `<g filter="url(#pinta)"><ellipse cx="${f(bx)}" cy="${f(by + 6)}" rx="6" ry="9" fill="#e9d8c8"/><ellipse cx="${f(bx + dir * 12)}" cy="${f(by + 14)}" rx="4" ry="6" fill="#d9e2c0"/></g>`
  return { defs, cuerpo }
}
export function orquideas() {
  const r = rng(2027)
  let hojas = ''
  for (const [x, y, ang, L] of [[40, 300, -20, 120], [20, 290, -55, 100], [70, 310, 10, 110]]) {
    hojas += `<path d="M${x} ${y} q${f(L * 0.5)} ${f(-L * 0.35)} ${L} ${f(-L * 0.12)} q${f(-L * 0.45)} ${f(L * 0.3)} ${-L} ${f(L * 0.12)} Z" transform="rotate(${ang} ${x} ${y})" fill="${elegir(r, ['#4f7d3a', '#5d8c45', '#46733a'])}"/>`
  }
  const v1 = varaOrquideas(40, 270, 1, r, 6, 'mixta')
  const v2 = varaOrquideas(60, 300, 1, r, 4, 'blanca')
  return svg(380, 340, `<g filter="url(#pinta)">${hojas}</g>${v2.cuerpo}${v1.cuerpo}`, v1.defs + v2.defs)
}

// ───────────────────── flores en relieve (papel crema gofrado) ─────────────────────
// Sólo luces y sombras: se superpone a cualquier fondo crema.
export function relieveFlores() {
  const r = rng(88)
  const defs = `<filter id="gofrado" x="-5%" y="-5%" width="110%" height="110%">
    <feOffset in="SourceAlpha" dx="-1.2" dy="-1.2" result="o1"/><feGaussianBlur in="o1" stdDeviation=".6" result="o1b"/>
    <feFlood flood-color="#ffffff" flood-opacity=".95"/><feComposite in2="o1b" operator="in" result="luz0"/>
    <feComposite in="luz0" in2="SourceAlpha" operator="out" result="luz"/>
    <feOffset in="SourceAlpha" dx="1.3" dy="1.5" result="o2"/><feGaussianBlur in="o2" stdDeviation=".8" result="o2b"/>
    <feFlood flood-color="#7a6740" flood-opacity=".38"/><feComposite in2="o2b" operator="in" result="sombra0"/>
    <feComposite in="sombra0" in2="SourceAlpha" operator="out" result="sombra"/>
    <feFlood flood-color="#f6efdc" flood-opacity=".55"/><feComposite in2="SourceAlpha" operator="in" result="cara"/>
    <feMerge><feMergeNode in="sombra"/><feMergeNode in="cara"/><feMergeNode in="luz"/></feMerge>
  </filter>`
  const C = '#000'
  let s = ''
  const flor = (x, y, k, n = 5) => {
    let p = ''
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + r() * 0.2
      const px = x + Math.cos(a) * 9 * k, py = y + Math.sin(a) * 9 * k
      p += `<ellipse cx="${f(px)}" cy="${f(py)}" rx="${f(8 * k)}" ry="${f(5 * k)}" transform="rotate(${f((a * 180) / Math.PI)} ${f(px)} ${f(py)})" fill="${C}"/>`
    }
    return p + `<circle cx="${f(x)}" cy="${f(y)}" r="${f(3.4 * k)}" fill="${C}"/>`
  }
  const tallo = [[0, 40], [60, 52], [120, 40], [180, 70], [230, 60], [280, 92]]
  const tallo2 = [[30, 0], [44, 60], [36, 120], [62, 180], [50, 240]]
  s += `<path d="${suave(tallo, false)}" stroke="${C}" stroke-width="2.6" fill="none"/>`
  s += `<path d="${suave(tallo2, false)}" stroke="${C}" stroke-width="2.6" fill="none"/>`
  for (const [x, y, k] of [[60, 52, 1.2], [140, 46, 1], [214, 64, 1.1], [272, 90, 0.8], [44, 64, 0.9], [36, 126, 1.1], [60, 186, 0.9], [50, 236, 0.75], [100, 96, 0.7]]) s += flor(x, y, k)
  for (let i = 0; i < 26; i++) {
    const base = i % 2 ? tallo : tallo2
    const t = (i / 26) * (base.length - 1)
    const j = Math.min(base.length - 2, Math.floor(t))
    const [x0, y0] = base[j], [x1, y1] = base[j + 1]
    const x = x0 + (x1 - x0) * (t - j), y = y0 + (y1 - y0) * (t - j)
    const ang = (r() - 0.5) * 140 + (i % 2 ? 90 : 0)
    const ex = x + Math.cos((ang * Math.PI) / 180) * 12, ey = y + Math.sin((ang * Math.PI) / 180) * 12
    s += `<ellipse cx="${f(ex)}" cy="${f(ey)}" rx="9" ry="3.6" transform="rotate(${f(ang)} ${f(ex)} ${f(ey)})" fill="${C}"/>`
  }
  return svg(300, 260, `<g filter="url(#gofrado)">${s}</g>`, defs)
}
