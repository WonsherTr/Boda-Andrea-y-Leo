// Colorea en acuarela los bocetos del PDF (iglesia, Bellas Artes, calle) y guarda versiones "-color".
// Uso: node scripts/arte/pintar-bocetos.mjs
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import { DEFS } from './lib.mjs'
import { acuarelas } from '../../src/data/acuarelas.js'

const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(existsSync)
const TMP = join(tmpdir(), 'boda-arte'); mkdirSync(TMP, { recursive: true })
const refuerzo = { './img/iglesia.webp': 1.4, './img/bellas-artes.webp': 1.4, './img/calle.webp': 1.5 }
// la calle tiene el trazo muy suave: se oscurece para que el dibujo se lea bajo el color
const trazo = { './img/calle.webp': 'sepia(.6)' }
// la calle se oscurece antes (niveles con ffmpeg) para que el trazo tan claro se lea bajo el color
const fuente = (src) => {
  if (src !== './img/calle.webp') return resolve('public', src)
  const out = join(TMP, 'calle-trazo.png')
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', resolve('public', src), '-vf', 'format=rgb24,colorlevels=rimin=0.78:gimin=0.78:bimin=0.78:rimax=0.99:gimax=0.99:bimax=0.99', out])
  return out
}
// manchas que no funcionan en la calle (quedan como bloques)
const quitar = {}

for (const [src, { w, h, manchas }] of Object.entries(acuarelas)) {
  const nombre = src.replace('./img/', '').replace('.webp', '')
  const k = refuerzo[src] || 1.4
  const cielo = '#a9c7d0'
  const lista = manchas.filter(([, c], i) => !(i === 0 && c === cielo) && !(quitar[src] || []).includes(c))
  const cuerpo = lista.map(([d, c, o = 0.6]) => `<path d="${d}" fill="${c}" opacity="${Math.min(0.92, o * k).toFixed(2)}"/>`).join('')
  const html = `<!doctype html><html><head><meta charset="utf-8"><style>
    html,body{margin:0;background:#fbf6ea;overflow:hidden}
    .lienzo{position:relative;width:${w}px;height:${h}px;background:linear-gradient(180deg,#f7ecdc,#fbf6ea 55%)}
    svg,img{position:absolute;inset:0;width:100%;height:100%}
    img{mix-blend-mode:multiply;filter:sepia(.55) saturate(.8) contrast(1.05)}
  </style></head><body><div class="lienzo">
    <svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none"><defs>${DEFS}</defs><linearGradient id="cieloG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9c7d0" stop-opacity=".55"/><stop offset=".35" stop-color="#e9c9b0" stop-opacity=".35"/><stop offset=".6" stop-color="#f3e2c8" stop-opacity="0"/></linearGradient><rect width="${w}" height="${h}" fill="url(#cieloG)" filter="url(#pinta-suave)"/><g filter="url(#pinta)">${cuerpo}</g></svg>
    <img src="${pathToFileURL(fuente(src)).href}" style="${trazo[src] ? 'filter:' + trazo[src] : ''}">
  </div></body></html>`
  const f = join(TMP, `${nombre}-color.html`), png = join(TMP, `${nombre}-color.png`)
  writeFileSync(f, html)
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', `--user-data-dir=${join(TMP, 'perfil')}`,
    '--force-device-scale-factor=1', '--allow-file-access-from-files', `--window-size=${w},${h}`, `--screenshot=${png}`, pathToFileURL(f).href], { stdio: 'ignore', timeout: 120000 })
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', png, '-c:v', 'libwebp', '-quality', '82', resolve('public/img', `${nombre}-color.webp`)])
  console.log('✓', nombre)
}
