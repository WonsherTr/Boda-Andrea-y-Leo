// Utilidades para pintar ilustraciones en acuarela con SVG (se renderizan una sola vez a WebP).
export function rng(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}
export const f = (n) => +n.toFixed(1)
export const elegir = (r, arr) => arr[Math.floor(r() * arr.length)]

// curva suave por puntos (Catmull-Rom → Bézier)
export function suave(p, cerrado = true) {
  const n = p.length
  const g = (i) => p[(i + n) % n]
  let d = `M${f(p[0][0])} ${f(p[0][1])}`
  const lim = cerrado ? n : n - 1
  for (let i = 0; i < lim; i++) {
    const p0 = cerrado ? g(i - 1) : p[Math.max(i - 1, 0)]
    const p1 = g(i), p2 = g(i + 1)
    const p3 = cerrado ? g(i + 2) : p[Math.min(i + 2, n - 1)]
    d += ` C${f(p1[0] + (p2[0] - p0[0]) / 6)} ${f(p1[1] + (p2[1] - p0[1]) / 6)} ${f(p2[0] - (p3[0] - p1[0]) / 6)} ${f(p2[1] - (p3[1] - p1[1]) / 6)} ${f(p2[0])} ${f(p2[1])}`
  }
  return d + (cerrado ? 'Z' : '')
}

// mancha irregular
export function mancha(cx, cy, rx, ry, r, n = 8, irr = 0.28) {
  const a0 = r() * Math.PI * 2
  const pts = []
  for (let i = 0; i < n; i++) {
    const a = a0 + (i / n) * Math.PI * 2
    const k = 1 + (r() - 0.5) * 2 * irr
    pts.push([cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k])
  }
  return suave(pts)
}

// filtros de acuarela: bordes irregulares, pigmento desigual, borde más oscuro y grano de papel
export const DEFS = `
<filter id="pinta" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.045" numOctaves="3" seed="2" result="n1"/>
  <feDisplacementMap in="SourceGraphic" in2="n1" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feComponentTransfer in="d" result="osc"><feFuncR type="linear" slope=".8"/><feFuncG type="linear" slope=".77"/><feFuncB type="linear" slope=".8"/></feComponentTransfer>
  <feTurbulence type="fractalNoise" baseFrequency="0.03" numOctaves="3" seed="5" result="n2"/>
  <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2 0 0 0 -0.95" result="m2"/>
  <feComposite in="osc" in2="m2" operator="in" result="mo"/>
  <feComposite in="mo" in2="d" operator="in" result="mo2"/>
  <feMorphology in="d" operator="erode" radius="1.1" result="er"/>
  <feComposite in="osc" in2="er" operator="out" result="borde"/>
  <feGaussianBlur in="borde" stdDeviation=".45" result="borde2"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="8" result="n3"/>
  <feColorMatrix in="n3" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .96  .55 0 0 0 -0.3" result="motas"/>
  <feComposite in="motas" in2="d" operator="in" result="motas2"/>
  <feMerge><feMergeNode in="d"/><feMergeNode in="mo2"/><feMergeNode in="borde2"/><feMergeNode in="motas2"/></feMerge>
</filter>
<filter id="pinta-suave" x="-3%" y="-3%" width="106%" height="106%" color-interpolation-filters="sRGB">
  <feTurbulence type="fractalNoise" baseFrequency="0.02" numOctaves="3" seed="12" result="n1"/>
  <feDisplacementMap in="SourceGraphic" in2="n1" scale="2" xChannelSelector="R" yChannelSelector="G" result="d"/>
  <feComponentTransfer in="d" result="osc"><feFuncR type="linear" slope=".9"/><feFuncG type="linear" slope=".87"/><feFuncB type="linear" slope=".88"/></feComponentTransfer>
  <feTurbulence type="fractalNoise" baseFrequency="0.012 0.02" numOctaves="4" seed="15" result="n2"/>
  <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  2.4 0 0 0 -1.1" result="m2"/>
  <feComposite in="osc" in2="m2" operator="in" result="mo"/>
  <feComposite in="mo" in2="d" operator="in" result="mo2"/>
  <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" seed="18" result="n3"/>
  <feColorMatrix in="n3" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 .96  .45 0 0 0 -0.27" result="motas"/>
  <feComposite in="motas" in2="d" operator="in" result="motas2"/>
  <feMerge><feMergeNode in="d"/><feMergeNode in="mo2"/><feMergeNode in="motas2"/></feMerge>
</filter>
<filter id="tinta" x="-5%" y="-5%" width="110%" height="110%">
  <feTurbulence type="fractalNoise" baseFrequency="0.07" numOctaves="2" seed="3" result="n"/>
  <feDisplacementMap in="SourceGraphic" in2="n" scale="1.4" xChannelSelector="R" yChannelSelector="G"/>
</filter>`

// ── piezas reutilizables ──

// buganvilla: hojas verdes y brácteas fucsia en las zonas (elipses) indicadas
export function buganvilla(zonas, r, dens = 1) {
  const verdes = ['#4f7d3a', '#5f8f43', '#6f9d4c', '#7fa956', '#3f6a30']
  const fucsias = ['#d6337a', '#e0559a', '#c42a6c', '#ea6fae', '#f08cbf', '#b8246a', '#dc4688']
  let hojas = '', flores = '', luces = ''
  for (const [cx, cy, rx, ry, d = 1] of zonas) {
    const area = Math.PI * rx * ry
    const nh = Math.round((area / 70) * dens * d)
    const nf = Math.round((area / 45) * dens * d)
    const punto = () => { const a = r() * Math.PI * 2, k = Math.sqrt(r()); return [cx + Math.cos(a) * rx * k, cy + Math.sin(a) * ry * k] }
    for (let i = 0; i < nh; i++) { const [x, y] = punto(); const s = 2.4 + r() * 3.4; hojas += `<path d="${mancha(x, y, s * 1.3, s * 0.8, r, 6, 0.2)}" fill="${elegir(r, verdes)}" opacity="${f(0.75 + r() * 0.25)}"/>` }
    for (let i = 0; i < nf; i++) {
      const [x, y] = punto(); const c = elegir(r, fucsias)
      for (let p = 0; p < 3; p++) { const a = (p / 3) * Math.PI * 2 + r(); const s = 1.4 + r() * 1.8; flores += `<path d="${mancha(x + Math.cos(a) * s * 0.9, y + Math.sin(a) * s * 0.9, s, s * 0.8, r, 5, 0.25)}" fill="${c}" opacity="${f(0.7 + r() * 0.3)}"/>` }
      if (r() < 0.25) luces += `<circle cx="${f(x)}" cy="${f(y)}" r="${f(0.6 + r() * 0.6)}" fill="#fbe6f0" opacity=".8"/>`
    }
  }
  return `<g filter="url(#pinta)">${hojas}</g><g filter="url(#pinta)">${flores}</g><g>${luces}</g>`
}

// palmera: tronco curvo con anillos y frondas de foliolos
export function palma(x, y, h, inclin, r, escala = 1) {
  const tx = x + inclin, ty = y - h
  const cx = x + inclin * 0.25
  let s = `<g filter="url(#pinta)"><path d="M${f(x - 2.6 * escala)} ${y} Q${f(cx - 2 * escala)} ${f(y - h / 2)} ${f(tx - 1.3 * escala)} ${f(ty)} L${f(tx + 1.3 * escala)} ${f(ty)} Q${f(cx + 2 * escala)} ${f(y - h / 2)} ${f(x + 2.6 * escala)} ${y} Z" fill="#a08566"/>`
  for (let t = 0.08; t < 0.95; t += 0.07) {
    const px = (1 - t) * (1 - t) * x + 2 * (1 - t) * t * cx + t * t * tx
    const py = y - h * t
    s += `<path d="M${f(px - 2.4 * escala)} ${f(py)} q${f(2.4 * escala)} ${f(1.2 * escala)} ${f(4.8 * escala)} 0" stroke="#6e5a43" stroke-width="${f(0.5 * escala)}" fill="none" opacity=".6"/>`
  }
  s += '</g>'
  const verdes = ['#4e7a34', '#5d8c3e', '#6b9b47', '#3e6a2c', '#7aa653']
  let fr = ''
  const n = 10
  for (let i = 0; i < n; i++) {
    const a = ((-180 + (i / (n - 1)) * 180) * Math.PI) / 180 + (r() - 0.5) * 0.25
    const L = h * (0.42 + r() * 0.16)
    const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.45 + L * 0.42
    const kx = tx + Math.cos(a) * L * 0.55, ky = ty + Math.sin(a) * L * 0.6 - L * 0.08
    const col = elegir(r, verdes)
    // nervio
    fr += `<path d="M${f(tx)} ${f(ty)} Q${f(kx)} ${f(ky)} ${f(ex)} ${f(ey)}" stroke="${col}" stroke-width="${f(0.9 * escala)}" fill="none"/>`
    for (let t = 0.12; t <= 1; t += 0.065) {
      const px = (1 - t) * (1 - t) * tx + 2 * (1 - t) * t * kx + t * t * ex
      const py = (1 - t) * (1 - t) * ty + 2 * (1 - t) * t * ky + t * t * ey
      const dx = 2 * (1 - t) * (kx - tx) + 2 * t * (ex - kx), dy = 2 * (1 - t) * (ky - ty) + 2 * t * (ey - ky)
      const m = Math.hypot(dx, dy) || 1
      const ux = dx / m, uy = dy / m
      const ll = L * 0.24 * (1 - t * 0.55)
      for (const sg of [1, -1]) {
        const nx = -uy * sg, ny = ux * sg
        const qx = px + (nx * 0.8 + ux * 0.5) * ll, qy = py + (ny * 0.8 + uy * 0.5) * ll + ll * 0.35
        fr += `<path d="M${f(px)} ${f(py)} L${f(qx)} ${f(qy)} L${f(px + ux * 1.6 * escala)} ${f(py + uy * 1.6 * escala)} Z" fill="${col}"/>`
      }
    }
  }
  s += `<g filter="url(#pinta)">${fr}</g>`
  s += `<g filter="url(#pinta)"><circle cx="${f(tx - 1.5)}" cy="${f(ty + 2)}" r="${f(1.6 * escala)}" fill="#8a6a3a"/><circle cx="${f(tx + 1.8)}" cy="${f(ty + 2.6)}" r="${f(1.5 * escala)}" fill="#7a5a30"/></g>`
  return s
}

// fila de tejas de barro vistas de frente
export function tejado(x0, x1, y, alto, ancho, r, filas = 2) {
  const cols = ['#a4502f', '#b8613b', '#c9774a', '#9a4a2a', '#b45a36', '#c46a40']
  let s = ''
  for (let fila = 0; fila < filas; fila++) {
    const yy = y + fila * alto * 0.62
    const off = fila % 2 ? ancho / 2 : 0
    for (let x = x0 - ancho + off; x < x1; x += ancho) {
      const c = elegir(r, cols)
      s += `<path d="M${f(x)} ${f(yy)} h${f(ancho - 0.6)} v${f(alto)} q${f(-(ancho - 0.6) / 2)} ${f(alto * 0.22)} ${f(-(ancho - 0.6))} 0 Z" fill="${c}"/>`
      s += `<path d="M${f(x + ancho * 0.22)} ${f(yy + 1)} v${f(alto * 0.9)}" stroke="#e7a37a" stroke-width="${f(ancho * 0.12)}" opacity=".45"/>`
      s += `<path d="M${f(x + ancho * 0.8)} ${f(yy + 1)} v${f(alto * 0.95)}" stroke="#6e2f1a" stroke-width="${f(ancho * 0.1)}" opacity=".35"/>`
    }
  }
  return `<g filter="url(#pinta)">${s}</g>`
}

// bandada de aves
export function aves(zonas, r, n = 10, color = '#2e2a26') {
  let s = ''
  for (let i = 0; i < n; i++) {
    const [x0, y0, w, h] = elegir(r, zonas)
    const x = x0 + r() * w, y = y0 + r() * h, k = 1.6 + r() * 2.2
    s += `<path d="M${f(x - k * 2)} ${f(y - k * 0.4)} Q${f(x - k)} ${f(y - k * 1.1)} ${f(x)} ${f(y)} Q${f(x + k)} ${f(y - k * 1.1)} ${f(x + k * 2)} ${f(y - k * 0.4)} Q${f(x + k)} ${f(y - k * 0.5)} ${f(x)} ${f(y + k * 0.3)} Q${f(x - k)} ${f(y - k * 0.5)} ${f(x - k * 2)} ${f(y - k * 0.4)} Z" fill="${color}" opacity=".85"/>`
  }
  return s
}

// muro de piedra con bloques
export function piedra(x0, y0, x1, y1, r, base = '#d9cdb5', escala = 1) {
  let s = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="${base}"/>`
  const tonos = ['#cdbfa4', '#e3d8c2', '#c9b99b', '#ddd0b8', '#bfae90']
  const hb = 7 * escala
  let fila = 0
  for (let y = y0 + 2; y < y1 - 2; y += hb, fila++) {
    let x = x0 - (fila % 2 ? 6 : 0) * escala
    while (x < x1) {
      const w = (10 + r() * 10) * escala
      if (r() < 0.55) s += `<rect x="${f(Math.max(x, x0))}" y="${f(y)}" width="${f(Math.min(w - 1.2, x1 - Math.max(x, x0)))}" height="${f(hb - 1.2)}" fill="${elegir(r, tonos)}" opacity="${f(0.5 + r() * 0.5)}"/>`
      x += w
    }
  }
  return `<g filter="url(#pinta-suave)">${s}</g>`
}

export function pagina(w, h, svg, fondo = 'transparent') {
  return `<!doctype html><html><head><meta charset="utf-8"><style>html,body{margin:0;padding:0;background:${fondo};overflow:hidden}svg{display:block;width:${w}px;height:${h}px}</style></head><body>${svg}</body></html>`
}
