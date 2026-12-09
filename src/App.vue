<template>
  <Sobre v-if="!abierto" @abrir="alTocarSello" @saltar="saltarIntro" @abierto="alAbrir" />
  <Puerta v-if="puerta" @fin="finPuerta" />

  <main class="invitacion" :class="{ visible: abierto }" :aria-hidden="!abierto">
    <Portada />
    <Ceremonia />
    <Galeria />
    <DressCode />
    <Regalo />
    <Confirmacion />
    <Final />
  </main>

  <transition name="flota">
    <button v-if="abierto && musicaDisponible" class="musica" :class="{ sonando }" @click="alternar" :aria-label="sonando ? 'Pausar música' : 'Reproducir música'">
      <span class="barras" aria-hidden="true"><i /><i /><i /><i /></span>
    </button>
  </transition>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Sobre from './components/Sobre.vue'
import Puerta from './components/Puerta.vue'
import Portada from './components/Portada.vue'
import Ceremonia from './components/Ceremonia.vue'
import Galeria from './components/Galeria.vue'
import DressCode from './components/DressCode.vue'
import Regalo from './components/Regalo.vue'
import Confirmacion from './components/Confirmacion.vue'
import Final from './components/Final.vue'
import { evento } from './data/evento.js'
import { cargarInvitado } from './data/invitado.js'
import { portadaPrecarga } from './data/fotos.js'

cargarInvitado()
// sólo en desarrollo: #abierta salta el sobre (para revisar la página con capturas automáticas)
const abierto = ref(import.meta.env.DEV && (location.hash.startsWith('#abierta') || location.hash === '#puerta'))
if (abierto.value) {
  // #abierta=.selector baja hasta esa sección
  const sel = decodeURIComponent(location.hash.split('=')[1] || '')
  if (sel) setTimeout(() => document.querySelector(sel)?.scrollIntoView({ block: 'center' }), 400)
}

// ── música de fondo ──
const audio = new Audio()
// la canción arranca en evento.musicaInicio (segundos) y al terminar vuelve a ese punto, no al 0
const inicio = Number(evento.musicaInicio) || 0
audio.loop = !inicio
audio.preload = 'auto'
if (inicio) {
  audio.addEventListener('loadedmetadata', () => { if (audio.currentTime < inicio) audio.currentTime = inicio }, { once: true })
  audio.addEventListener('ended', () => { audio.currentTime = inicio; audio.play().catch(() => {}) })
}
audio.volume = 0
const sonando = ref(false)
const musicaDisponible = ref(true)
let pausadaPorUsuario = false
audio.addEventListener('error', () => (musicaDisponible.value = false))
audio.addEventListener('play', () => (sonando.value = true))
audio.addEventListener('pause', () => (sonando.value = false))
audio.src = evento.musica

function subirVolumen() {
  const t = setInterval(() => { audio.volume = Math.min(0.6, audio.volume + 0.04); if (audio.volume >= 0.6) clearInterval(t) }, 120)
}
function iniciarMusica() { audio.play().then(subirVolumen).catch(() => {}) }
function alternar() {
  if (audio.paused) { pausadaPorUsuario = false; audio.play().then(subirVolumen).catch(() => {}) }
  else { pausadaPorUsuario = true; audio.pause() }
}
const pausar = () => audio.pause()
const reanudar = () => { if (!pausadaPorUsuario) audio.play().catch(() => {}) }
function visibilidad() {
  if (document.hidden) audio.pause()
  else if (abierto.value && !pausadaPorUsuario) audio.play().catch(() => {})
}

// lo que se ve al abrir la tarjeta y al entrar a la invitación se baja mientras el invitado mira el sello
const precarga = [...['fachada', 'hoja-izq', 'hoja-der', 'paisaje'].map((n) => `./img/entrada/${n}.webp`), ...['ciudad-atras', 'ciudad-media', 'ciudad-calle'].map((n) => `./img/arte/${n}.webp`), portadaPrecarga]
function precargar() {
  for (const src of precarga) { const im = new Image(); im.decoding = 'async'; im.src = src; im.decode?.().catch(() => {}) }
}
// la fachada con la puerta aparece detrás del sobre mientras éste se desvanece; al deslizar en el paisaje se entra
// sólo en desarrollo: #puerta muestra la escena de la puerta (para capturas)
const puerta = ref(import.meta.env.DEV && location.hash === '#puerta')
let tPuerta
function alTocarSello() {
  iniciarMusica()
  precargar()
  tPuerta = setTimeout(() => (puerta.value = true), 7100)
}
function saltarIntro() { clearTimeout(tPuerta); puerta.value = false }
function finPuerta() {
  puerta.value = false
  document.body.classList.remove('bloqueado')
  window.scrollTo(0, 0)
}

function alAbrir() {
  abierto.value = true
  window.scrollTo(0, 0)
  // mientras la entrada está en pantalla la página de atrás no se desplaza
  if (!puerta.value) document.body.classList.remove('bloqueado')
}

onMounted(() => {
  document.addEventListener('visibilitychange', visibilidad)
  // la fachada se empieza a bajar mientras el invitado mira el sobre
  if ('requestIdleCallback' in window) requestIdleCallback(precargar, { timeout: 2500 }); else setTimeout(precargar, 1500)
})
onUnmounted(() => document.removeEventListener('visibilitychange', visibilidad))
</script>

<style>
main.invitacion { opacity: 0; visibility: hidden; transition: opacity 1s, visibility 0s 1s; }
main.invitacion.visible { opacity: 1; visibility: visible; transition: opacity 1s; }

.musica {
  position: fixed; z-index: 40; top: 14px; right: 14px;
  width: 40px; height: 40px; border-radius: 50%; border: 1px solid rgba(236,232,216,.35);
  background: rgba(42,42,30,.72); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px);
  display: grid; place-items: center;
}
.barras { display: flex; align-items: flex-end; gap: 2.5px; height: 14px; }
.barras i { width: 2.5px; height: 3px; border-radius: 2px; background: #ece8d8; }
.musica.sonando .barras i { animation: eq 1s ease-in-out infinite; }
.musica.sonando .barras i:nth-child(2) { animation-delay: -.3s; }
.musica.sonando .barras i:nth-child(3) { animation-delay: -.6s; }
.musica.sonando .barras i:nth-child(4) { animation-delay: -.15s; }
@keyframes eq { 0%, 100% { height: 3px; } 50% { height: 14px; } }

.flota-enter-active, .flota-leave-active { transition: opacity .4s; }
.flota-enter-from, .flota-leave-to { opacity: 0; }
</style>
