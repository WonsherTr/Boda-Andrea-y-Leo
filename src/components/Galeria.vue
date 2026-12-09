<template>
  <!-- Parte 6: fotos en carrusel y frase -->
  <Olas arriba="#faf8f3" abajo="#2a2a1e" />
  <section class="galeria">
    <span class="lirio l1" aria-hidden="true" v-parallax="0.1" />
    <span class="lirio l2" aria-hidden="true" v-parallax="-0.08" />

    <div class="carrusel" aria-roledescription="carrusel" aria-label="Fotos de Andrea y Leonardo">
      <div class="pista" ref="pista" @scroll.passive="alDesplazar" @pointerdown="detener">
        <figure v-for="(f, i) in g" :key="f.src" class="slide" :class="{ on: actual === i }">
          <img v-bind="foto(f.src)" sizes="(min-width: 900px) 420px, min(74vw, 400px)" :alt="f.alt" loading="lazy" decoding="async" />
        </figure>
      </div>
      <button class="flecha ant" @click="mover(-1)" aria-label="Foto anterior">‹</button>
      <button class="flecha sig" @click="mover(1)" aria-label="Foto siguiente">›</button>
    </div>
    <div class="puntos">
      <button v-for="(f, i) in g" :key="i" :class="{ on: actual === i }" @click="detener(); ir(i)" :aria-label="`Ver foto ${i + 1}`" />
    </div>

    <div v-if="evento.videoHistoria" class="video" v-reveal>
      <!-- el video no tiene sonido: la canción de la página sigue sonando mientras se ve -->
      <video :src="evento.videoHistoria" :poster="evento.videoPortada" controls muted playsinline preload="metadata" />
    </div>

    <p class="verso">
      <span v-for="(l, i) in evento.verso" :key="l" class="escribe" v-reveal="i * 650">{{ l }}</span>
    </p>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Olas from './Olas.vue'
import { evento } from '../data/evento.js'
import { foto } from '../data/fotos.js'

const g = evento.galeria
const pista = ref(null)
const actual = ref(0)

function centro(el) { return el.offsetLeft + el.offsetWidth / 2 }
function alDesplazar() {
  const p = pista.value
  const medio = p.scrollLeft + p.clientWidth / 2
  let mejor = 0, dist = Infinity
  ;[...p.children].forEach((s, i) => { const d = Math.abs(centro(s) - medio); if (d < dist) { dist = d; mejor = i } })
  actual.value = mejor
}
function ir(i) {
  const p = pista.value
  p.scrollTo({ left: centro(p.children[i]) - p.clientWidth / 2, behavior: 'smooth' })
}
function mover(d) { detener(); ir((actual.value + d + g.length) % g.length) }

// avance automático; se detiene cuando el invitado toca el carrusel
let id
function detener() { clearInterval(id) }
onMounted(() => { id = setInterval(() => ir((actual.value + 1) % g.length), 4200) })
onUnmounted(detener)
</script>

<style scoped>
.galeria { position: relative; background: var(--oscuro); color: #ece8d8; text-align: center; padding: 22px 0 50px; overflow: hidden; }
.l1 { right: -50px; top: -10px; width: 180px; color: rgba(255,255,255,.06); }
.l2 { left: -60px; bottom: 40px; width: 180px; color: rgba(255,255,255,.06); transform: scaleX(-1); }

.carrusel { position: relative; z-index: 1; }
.pista {
  --w: min(74vw, 400px);
  display: flex; gap: 14px; overflow-x: auto; scroll-snap-type: x mandatory; scrollbar-width: none;
  padding: 14px calc(50% - var(--w) / 2) 22px; -webkit-overflow-scrolling: touch;
}
.pista::-webkit-scrollbar { display: none; }
.slide {
  flex: none; width: var(--w); aspect-ratio: 4 / 5; margin: 0; border-radius: 18px; overflow: hidden; scroll-snap-align: center;
  background: #33352a; box-shadow: 0 24px 34px -22px rgba(0,0,0,.65);
  transform: scale(.92); opacity: .75; transition: transform .6s var(--ease), opacity .6s;
}
.slide.on { transform: scale(1); opacity: 1; }
.slide img { width: 100%; height: 100%; object-fit: cover; }
.flecha {
  display: none; position: absolute; top: 50%; translate: 0 -50%; width: 52px; height: 52px; border-radius: 50%; border: 0;
  background: rgba(236,232,216,.92); color: var(--oscuro); font-size: 30px; line-height: 1; padding-bottom: 5px;
  transition: scale .3s var(--ease), background .3s;
}
.flecha:hover { scale: 1.1; background: #fff; }
.ant { left: 40px; }
.sig { right: 40px; }
.puntos { position: relative; z-index: 1; display: flex; justify-content: center; gap: 8px; }
.puntos button { width: 8px; height: 8px; padding: 0; border: 0; border-radius: 9px; background: rgba(236,232,216,.35); transition: width .35s var(--ease), background .35s; }
.puntos button.on { width: 26px; background: #ece8d8; }

.video { position: relative; z-index: 1; width: calc(100% - 44px); max-width: 560px; margin: 30px auto 0; border-radius: 12px; overflow: hidden; }
.video video { width: 100%; background: #000; }

.verso { position: relative; z-index: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; margin: 30px auto 0; padding: 0 12px; max-width: 980px; font-family: var(--f-texto); font-weight: 300; font-size: clamp(11px, 3.3vw, 16px); line-height: 1.45; letter-spacing: .02em; }
.verso span { white-space: nowrap; }
@media (max-width: 359px) { .verso span { white-space: normal; text-wrap: balance; } } /* celulares muy angostos */

@media (min-width: 900px) {
  .galeria { padding: 40px 0 90px; }
  .pista { --w: 420px; gap: 20px; }
  .flecha { display: block; }
  .verso { font-size: 21px; margin-top: 44px; gap: 6px; }
}
</style>
