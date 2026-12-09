// Pinta las ilustraciones en acuarela y las guarda como WebP en public/img/arte.
// Uso: node scripts/arte/pintar.mjs [solo-esta-pieza]
// Requiere Google Chrome (para renderizar los filtros SVG) y ffmpeg.
import { mkdirSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join, resolve } from 'node:path'
import { tmpdir } from 'node:os'
import { pathToFileURL } from 'node:url'
import * as P from './piezas.mjs'
import { pagina } from './lib.mjs'

const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(existsSync)
const SALIDA = resolve('public/img/arte')
const TMP = join(tmpdir(), 'boda-arte')
mkdirSync(SALIDA, { recursive: true }); mkdirSync(TMP, { recursive: true })

// nombre, función, ancho, alto, escala de render, calidad webp, fondo
const piezas = [
  ['fachada', P.fachada, 1000, 700, 2.4, 80, '#f5ecd6'],
  ['hoja-izq', () => P.hoja('izq'), 76, 326, 4, 82],
  ['hoja-der', () => P.hoja('der'), 76, 326, 4, 82],
  ['ciudad-atras', P.horizonteAtras, 800, 200, 3, 78],
  ['ciudad-media', P.horizonteMedia, 800, 200, 3, 80],
  ['ciudad-calle', P.horizonteCalle, 800, 200, 3, 78],
  ['farol', P.farolSuelto, 80, 110, 4, 82],
  ['buganvilla', P.ramaBuganvilla, 300, 200, 3, 80],
  ['tarjeta', P.tarjetaRelieve, 500, 700, 2.4, 84, '#555b3a'],
  ['guirnalda', P.guirnalda, 340, 120, 3, 82],
  ['puerta-color-base', P.puertaColorBase, 400, 700, 2.4, 80],
  ['puerta-color-detalle', P.puertaColorDetalle, 400, 700, 2.4, 80],
  ['orquideas', P.orquideas, 380, 340, 3, 84],
  ['relieve-flores', P.relieveFlores, 300, 260, 3, 88],
]

const solo = process.argv[2]
for (const [nombre, fn, w, h, k, q, fondo] of piezas) {
  if (solo && solo !== nombre) continue
  const html = join(TMP, `${nombre}.html`)
  const png = join(TMP, `${nombre}.png`)
  writeFileSync(html, pagina(w, h, fn(), fondo || 'transparent'))
  execFileSync(CHROME, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', '--no-default-browser-check',
    `--user-data-dir=${join(TMP, 'perfil')}`,
    '--default-background-color=00000000', `--force-device-scale-factor=${k}`,
    `--window-size=${w},${h}`, `--screenshot=${png}`, pathToFileURL(html).href,
  ], { stdio: 'ignore', timeout: 120000 })
  const webp = join(SALIDA, `${nombre}.webp`)
  execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', png, '-c:v', 'libwebp', '-quality', String(q), '-compression_level', '6', webp])
  // la tarjeta se corta en sus dos hojas (izquierda y derecha)
  if (nombre === 'tarjeta') {
    for (const [lado, x] of [['izq', 0], ['der', 'iw/2']]) {
      execFileSync('ffmpeg', ['-y', '-v', 'error', '-i', png, '-vf', `crop=iw/2:ih:${x}:0`, '-c:v', 'libwebp', '-quality', String(q), join(SALIDA, `tarjeta-${lado}.webp`)])
    }
  }
  console.log('✓', nombre)
}
