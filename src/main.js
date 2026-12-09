import { createApp } from 'vue'
import App from './App.vue'
import './style.css'

const app = createApp(App)
const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)').matches
const punteroFino = matchMedia('(hover: hover) and (pointer: fine)').matches

// v-reveal: aparece suavemente al entrar en pantalla
const io = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      for (const e of entries) {
        if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' })
  : null

app.directive('reveal', {
  mounted(el, binding) {
    el.classList.add('reveal')
    if (binding.value) el.style.setProperty('--d', `${binding.value}ms`)
    if (!io) return el.classList.add('is-in')
    // los títulos que "se escriben" empiezan recortados del todo (clip-path) y el observador
    // nunca los ve entrar: se observa su contenedor y se les pone la clase a ellos
    if (el.classList.contains('escribe') && el.parentElement) {
      const o = new IntersectionObserver((entries) => {
        if (entries.some((e) => e.isIntersecting)) { el.classList.add('is-in'); o.disconnect() }
      }, { threshold: 0, rootMargin: '0px 0px -15% 0px' })
      let c = el.parentElement // el primer contenedor que sí ocupa espacio en pantalla
      while (c.parentElement && (getComputedStyle(c).display === 'contents' || !c.offsetWidth || !c.offsetHeight)) c = c.parentElement
      o.observe(c)
    } else io.observe(el)
  },
})

// v-parallax="0.12": profundidad al hacer scroll (usa la propiedad `translate`
// para no chocar con las animaciones de aparición)
const capas = new Set()
let pendiente = false
function moverCapas() {
  pendiente = false
  const mitad = innerHeight / 2
  for (const { el, f } of capas) {
    const r = el.getBoundingClientRect()
    if (r.bottom < -200 || r.top > innerHeight + 200) continue
    const d = (r.top + r.height / 2 - mitad) * f
    el.style.translate = `0 ${d.toFixed(1)}px`
  }
}
function pedirCuadro() { if (!pendiente) { pendiente = true; requestAnimationFrame(moverCapas) } }
if (!movimientoReducido) {
  addEventListener('scroll', pedirCuadro, { passive: true })
  addEventListener('resize', pedirCuadro, { passive: true })
}
app.directive('parallax', {
  mounted(el, binding) {
    if (movimientoReducido) return
    capas.add({ el, f: Number(binding.value) || 0.1 })
    pedirCuadro()
  },
  unmounted(el) { for (const c of capas) if (c.el === el) capas.delete(c) },
})

// v-relieve: la tarjeta se inclina en 3D y le cae un brillo siguiendo el puntero
app.directive('relieve', {
  mounted(el) {
    if (movimientoReducido || !punteroFino) return
    el.classList.add('relieve')
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect()
      const x = (e.clientX - r.left) / r.width
      const y = (e.clientY - r.top) / r.height
      el.style.transform = `perspective(900px) rotateX(${((0.5 - y) * 9).toFixed(2)}deg) rotateY(${((x - 0.5) * 11).toFixed(2)}deg) translateZ(0)`
      el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
      el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    })
    el.addEventListener('pointerleave', () => { el.style.transform = '' })
  },
})

// v-anima: pausa las animaciones decorativas cuando no están en pantalla (ahorra batería en el celular)
const ioAnima = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries) => {
      for (const e of entries) e.target.classList.toggle('en-pantalla', e.isIntersecting)
    }, { rootMargin: '120px 0px' })
  : null
app.directive('anima', {
  mounted(el) { el.classList.add('anima'); ioAnima ? ioAnima.observe(el) : el.classList.add('en-pantalla') },
  unmounted(el) { ioAnima?.unobserve(el) },
})

app.mount('#app')
