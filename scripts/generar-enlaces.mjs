// ─────────────────────────────────────────────────────────────
//  Genera los enlaces personalizados de la invitación.
//
//  Uso:   npm run enlaces
//         npm run enlaces -- --dominio https://leonardoyandrea.com
//
//  Lee:   invitados.csv            (nombre ; cupos ; telefono)
//  Crea:  public/invitados.json    (lo que lee la web; se sube a Hostinger)
//         enlaces/enlaces.csv      (para abrir en Excel / pasar a la wedding planner)
//         enlaces/panel-envio.html (envío uno a uno por WhatsApp con un clic)
//
//  Los códigos ya creados se conservan: si vuelves a correrlo después de
//  agregar invitados, los enlaces que ya se enviaron siguen funcionando.
// ─────────────────────────────────────────────────────────────
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { randomInt } from 'node:crypto'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const arg = (n) => { const i = process.argv.indexOf(`--${n}`); return i > -1 ? process.argv[i + 1] : undefined }

// Dominio final en Hostinger: se toma de .env (VITE_DOMINIO) o de --dominio
const env = existsSync(join(raiz, '.env')) ? readFileSync(join(raiz, '.env'), 'utf8') : ''
const DOMINIO = (arg('dominio') || env.match(/^VITE_DOMINIO=(.+)$/m)?.[1]?.trim() || 'https://leonardoyandrea.com').replace(/\/+$/, '')

// ✏️ Mensaje que recibe cada invitado. {nombre} {enlace} {cupos} se reemplazan solos.
const MENSAJE = `¡Hola, {nombre}! 💛

Con mucha alegría queremos invitarte a celebrar nuestro matrimonio el sábado 8 de mayo de 2027 en Cartagena de Indias.

Abre aquí tu invitación:
{enlace}

¡Te esperamos!
Andrea & Leonardo`

// ── leer CSV (acepta ; o , como separador, con o sin encabezado) ──
const rutaCsv = join(raiz, arg('csv') || 'invitados.csv')
if (!existsSync(rutaCsv)) {
  console.error(`No encuentro ${rutaCsv}. Crea el archivo con columnas: nombre;cupos;telefono`)
  process.exit(1)
}
const texto = readFileSync(rutaCsv, 'utf8').replace(/^﻿/, '')
const lineas = texto.split(/\r?\n/).filter((l) => l.trim())
const sep = (lineas[0].match(/;/g) || []).length >= (lineas[0].match(/,/g) || []).length ? ';' : ','
const celdas = (l) => {
  const out = []; let cur = ''; let q = false
  for (const ch of l) {
    if (ch === '"') q = !q
    else if (ch === sep && !q) { out.push(cur.trim()); cur = '' }
    else cur += ch
  }
  out.push(cur.trim())
  return out
}
let filas = lineas.map(celdas)
if (/nombre/i.test(filas[0][0])) filas = filas.slice(1)

// ── utilidades ──
const normal = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/\s+/g, ' ')
const slug = (s) => normal(s).replace(/^(familia|flia\.?|sr\.?|sra\.?|srta\.?|dr\.?|dra\.?)\s+/, '').replace(/[^a-z0-9 ]/g, '').split(' ').filter((w) => w && !['y', 'e', 'de', 'del', 'la', 'las', 'los', 'el'].includes(w)).slice(0, 2).join('-')
const ALFA = 'abcdefghjkmnpqrstuvwxyz23456789' // sin letras confusas (l, 1, o, 0, i)
const sufijo = () => Array.from({ length: 3 }, () => ALFA[randomInt(ALFA.length)]).join('')
function telefono(t) {
  let d = (t || '').replace(/\D/g, '')
  if (!d) return ''
  if (d.length === 10 && d.startsWith('3')) d = '57' + d // celular colombiano sin indicativo
  return d
}

// ── conservar códigos existentes ──
const rutaJson = join(raiz, 'public', 'invitados.json')
const previo = existsSync(rutaJson) ? JSON.parse(readFileSync(rutaJson, 'utf8')) : {}
const porNombre = new Map(Object.entries(previo.invitados || {}).map(([c, v]) => [normal(v.nombre), c]))

const invitados = {}
const lista = []
const avisos = []
const usados = new Set()

for (const [i, f] of filas.entries()) {
  const [nombre, cuposTxt, tel] = f
  if (!nombre) continue
  const cupos = Number.parseInt(cuposTxt, 10) || 1
  let codigo = porNombre.get(normal(nombre))
  if (!codigo || usados.has(codigo)) {
    do { codigo = `${slug(nombre) || 'invitado'}-${sufijo()}` } while (usados.has(codigo) || previo.invitados?.[codigo])
  }
  usados.add(codigo)
  const fono = telefono(tel)
  if (!fono) avisos.push(`Fila ${i + 1}: "${nombre}" no tiene teléfono (solo se podrá copiar el mensaje).`)
  else if (fono.length < 11) avisos.push(`Fila ${i + 1}: revisa el teléfono de "${nombre}" (${tel}).`)
  const enlace = `${DOMINIO}/?i=${codigo}`
  const mensaje = MENSAJE.replaceAll('{nombre}', nombre).replaceAll('{enlace}', enlace).replaceAll('{cupos}', String(cupos))
  const numero = `AL-${String(lista.length + 1).padStart(3, '0')}`
  invitados[codigo] = { nombre, cupos, numero }
  lista.push({ codigo, nombre, cupos, telefono: fono, enlace, mensaje })
}

// ── escribir salidas ──
writeFileSync(rutaJson, JSON.stringify({ generado: new Date().toISOString(), invitados }, null, 2) + '\n')

const dirEnlaces = join(raiz, 'enlaces')
mkdirSync(dirEnlaces, { recursive: true })
const csvCampo = (v) => `"${String(v).replaceAll('"', '""')}"`
const csv = ['nombre;cupos;telefono;enlace;whatsapp']
  .concat(lista.map((g) => [g.nombre, g.cupos, g.telefono, g.enlace, g.telefono ? `https://wa.me/${g.telefono}?text=${encodeURIComponent(g.mensaje)}` : ''].map(csvCampo).join(';')))
  .join('\r\n')
writeFileSync(join(dirEnlaces, 'enlaces.csv'), '﻿' + csv + '\r\n') // BOM para que Excel lea tildes

const plantilla = readFileSync(join(raiz, 'scripts', 'panel-envio.template.html'), 'utf8')
const datos = JSON.stringify(lista).replace(/</g, '\\u003c')
writeFileSync(join(dirEnlaces, 'panel-envio.html'), plantilla.replace('/*__DATOS__*/[]', datos).replace('__DOMINIO__', DOMINIO))

const totalCupos = lista.reduce((s, g) => s + g.cupos, 0)
console.log(`\n✓ ${lista.length} invitaciones · ${totalCupos} cupos · dominio ${DOMINIO}`)
console.log('  public/invitados.json      → se sube con la web')
console.log('  enlaces/enlaces.csv        → lista con enlaces para Excel')
console.log('  enlaces/panel-envio.html   → abrir en el navegador para enviar por WhatsApp')
if (avisos.length) console.log('\nRevisar:\n  ' + avisos.join('\n  '))
