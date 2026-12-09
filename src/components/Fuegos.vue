<template>
  <!-- Mini fuegos artificiales de colores (colores de la paleta del dress code).
       Solo se mueven cuando la sección está en pantalla y nunca con "reducir movimiento". -->
  <canvas ref="lienzo" class="fuegos" aria-hidden="true" />
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const props = defineProps({
  auto: { type: Boolean, default: true }, // lanza solos cada cierto tiempo
  cada: { type: Number, default: 2200 },  // ms entre lanzamientos automáticos
  alto: { type: Array, default: () => [0.12, 0.5] }, // franja (0 = arriba, 1 = abajo) donde estallan
  tamano: { type: Number, default: 1 },   // escala del estallido
  lados: { type: Boolean, default: false },
})

const COLORES = ['#3fb7a9', '#f0b72f', '#ee7e62', '#d63f86', '#c77bbf', '#86a83c', '#e8c77a', '#ffffff']
const lienzo = ref(null)
const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches
let ctx, w = 0, h = 0, dpr = 1, raf = 0, timer = 0, visible = false, io, ro
const cohetes = []
const chispas = []
let destello = null
const azar = (a, b) => a + Math.random() * (b - a)

function medir() {
  const c = lienzo.value
  if (!c) return
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  w = c.clientWidth; h = c.clientHeight
  c.width = Math.round(w * dpr); c.height = Math.round(h * dpr)
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function estallar(x, y) {
  const color = COLORES[Math.floor(Math.random() * COLORES.length)]
  const otro = COLORES[Math.floor(Math.random() * COLORES.length)]
  const n = Math.round(azar(38, 52))
  const fuerza = azar(2.6, 3.4) * props.tamano * (w < 600 ? 0.75 : 1)
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 + azar(-0.08, 0.08)
    const v = fuerza * azar(0.7, 1.05)
    chispas.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, vida: 1, color: i % 3 ? color : otro, r: azar(1.4, 2.3) })
  }
  destello = { x, y, vida: 1 }
  arrancar()
}

/** Lanza un cohete desde abajo; sin x/y elige un punto al azar dentro de la franja */
function disparar(x, y) {
  if (quieto || !ctx || document.hidden || cohetes.length > 2) return // en segundo plano no se acumulan
  // con "lados" estallan a izquierda o derecha, para no tapar los nombres del centro
  const fx = x ?? (props.lados ? (Math.random() < 0.5 ? azar(w * 0.08, w * 0.3) : azar(w * 0.7, w * 0.92)) : azar(w * 0.15, w * 0.85))
  const fy = y ?? azar(h * props.alto[0], h * props.alto[1])
  cohetes.push({ x: fx + azar(-20, 20), y: h + 4, tx: fx, ty: fy, v: azar(5, 7) })
  arrancar()
}

function cuadro() {
  ctx.clearRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'lighter'
  for (let i = cohetes.length - 1; i >= 0; i--) {
    const c = cohetes[i]
    const dy = c.ty - c.y
    c.y += Math.max(dy * 0.09, -c.v)
    c.x += (c.tx - c.x) * 0.08
    ctx.fillStyle = 'rgba(255, 236, 190, .9)'
    ctx.beginPath(); ctx.arc(c.x, c.y, 1.4, 0, Math.PI * 2); ctx.fill()
    ctx.fillStyle = 'rgba(255, 236, 190, .25)'
    ctx.fillRect(c.x - 0.6, c.y, 1.2, 10)
    if (Math.abs(dy) < 6) { cohetes.splice(i, 1); estallar(c.x, c.y) }
  }
  if (destello) { // brillo corto en el centro del estallido
    const g = ctx.createRadialGradient(destello.x, destello.y, 0, destello.x, destello.y, 34)
    g.addColorStop(0, `rgba(255, 240, 200, ${0.55 * destello.vida})`); g.addColorStop(1, 'rgba(255, 240, 200, 0)')
    ctx.fillStyle = g; ctx.fillRect(destello.x - 34, destello.y - 34, 68, 68)
    destello.vida -= 0.08
    if (destello.vida <= 0) destello = null
  }
  ctx.lineCap = 'round'
  for (let i = chispas.length - 1; i >= 0; i--) {
    const p = chispas[i]
    p.px = p.x; p.py = p.y
    p.x += p.vx; p.y += p.vy
    p.vx *= 0.962; p.vy = p.vy * 0.962 + 0.04 // freno y gravedad suave
    p.vida -= 0.012
    if (p.vida <= 0) { chispas.splice(i, 1); continue }
    ctx.globalAlpha = Math.min(1, p.vida * 1.5)
    ctx.strokeStyle = ctx.fillStyle = p.color
    ctx.lineWidth = p.r * 1.3 // estela corta
    ctx.beginPath(); ctx.moveTo(p.px - p.vx * 2, p.py - p.vy * 2); ctx.lineTo(p.x, p.y); ctx.stroke()
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill()
  }
  ctx.globalAlpha = 1
  ctx.globalCompositeOperation = 'source-over'
  raf = cohetes.length || chispas.length || destello ? requestAnimationFrame(cuadro) : 0
}
function arrancar() { if (!raf) raf = requestAnimationFrame(cuadro) }

function programar() {
  clearTimeout(timer)
  if (!props.auto || !visible || document.hidden) return
  timer = setTimeout(() => {
    disparar()
    if (Math.random() < 0.35) setTimeout(() => disparar(), 260) // a veces salen dos seguidos
    programar()
  }, props.cada * azar(0.7, 1.3))
}
const alCambiarPestana = () => programar()

onMounted(() => {
  if (quieto) return
  ctx = lienzo.value.getContext('2d')
  medir()
  ro = new ResizeObserver(medir); ro.observe(lienzo.value)
  io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    if (visible) { if (props.auto && !chispas.length) setTimeout(() => disparar(), 500); programar() } else clearTimeout(timer)
  }, { threshold: 0.2 })
  io.observe(lienzo.value)
  document.addEventListener('visibilitychange', alCambiarPestana)
})
onUnmounted(() => {
  clearTimeout(timer); cancelAnimationFrame(raf)
  io?.disconnect(); ro?.disconnect()
  document.removeEventListener('visibilitychange', alCambiarPestana)
})

defineExpose({ disparar })
</script>

<style scoped>
.fuegos { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; }
</style>
