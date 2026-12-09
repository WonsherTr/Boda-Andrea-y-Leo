<template>
  <!-- Parte 11: sugerencias -->
  <Olas arriba="#faf8f3" abajo="#2a2a1e" />
  <section class="sugerencias">
    <Gaviotas :cantidad="3" class="aves" />
    <span class="lirio l1" aria-hidden="true" />
    <span class="lirio l2" aria-hidden="true" />
    <p class="script disfruta escribe" v-reveal>Disfruta Cartagena</p>
    <h2 class="t-ligero" v-reveal="60">Sugerencias para tu estadía</h2>
    <div class="lista ancho">
      <div v-for="(s, i) in evento.sugerencias" :key="s.titulo" class="item" :class="{ abierto: abierto === i }" v-reveal="i * 70">
        <button @click="abierto = abierto === i ? -1 : i" :aria-expanded="abierto === i">
          <b>0{{ i + 1 }}</b> {{ s.titulo }}
        </button>
        <div class="det">
          <p v-if="s.texto">{{ s.texto }}</p>
          <ul v-if="s.lista">
            <li v-for="([nombre, txt], j) in s.lista" :key="j"><b v-if="nombre">{{ nombre }}:</b> {{ txt }}</li>
          </ul>
          <a v-if="s.enlace" class="enlace" :href="s.enlace.url" target="_blank" rel="noopener">{{ s.enlace.texto }}</a>
        </div>
      </div>
    </div>
  </section>

  <!-- Parte 13: iniciales y despedida (la Parte 12 "más días" se quitó el 24/11) -->
  <footer class="pie">
    <!-- cierre bajo el arco de la Puerta del Reloj, como al final del video -->
    <Fuegos lados :alto="[0.05, 0.4]" :cada="2400" :tamano="1.15" />
    <div class="arco-final" v-reveal>
      <svg class="arco-svg" viewBox="0 0 320 420" preserveAspectRatio="none" aria-hidden="true">
        <g class="arco-l">
          <path class="dibuja" d="M30 420 V170 A130 130 0 0 1 290 170 V420" />
          <path class="dibuja" d="M48 420 V172 A112 112 0 0 1 272 172 V420" />
          <path class="dibuja" d="M20 420 H300 M30 182 H48 M272 182 H290" />
        </g>
      </svg>
      <div class="arco-contenido">
        <span class="monograma" v-reveal />
        <p class="despedida" v-reveal="80">{{ evento.despedida }}</p>
      </div>
    </div>
    <Horizonte oscuro calesa fondo="#2a2a1e" />
  </footer>
</template>

<script setup>
import { ref } from 'vue'
import Olas from './Olas.vue'
import Gaviotas from './Gaviotas.vue'
import Horizonte from './Horizonte.vue'
import Fuegos from './Fuegos.vue'
import { evento } from '../data/evento.js'

const abierto = ref(-1)
</script>

<style scoped>
.sugerencias { position: relative; background: var(--oscuro); color: #ece8d8; text-align: center; padding: 22px var(--pad) 20px; overflow: hidden; }
.aves { color: rgba(236, 232, 216, .3); }
.l1 { left: -50px; top: -20px; width: 170px; color: rgba(255,255,255,.06); transform: scaleX(-1); }
.l2 { right: -60px; bottom: -40px; width: 190px; color: rgba(255,255,255,.06); }
.disfruta { font-size: 34px; }
.t-ligero { font-size: clamp(17px, 5.2vw, 21px); margin-top: 4px; }
.lista { position: relative; z-index: 2; display: flex; flex-direction: column; gap: 12px; margin-top: 26px; }
.item { background: var(--claro); color: var(--tinta); border-radius: 12px; overflow: hidden; }
.item button { width: 100%; border: 0; background: none; padding: 14px 12px; font-family: var(--f-titulo); font-size: 13px; letter-spacing: .04em; text-transform: uppercase; font-weight: 600; }
.item b { font-weight: 700; margin-right: 2px; }
.det { font-size: 12.5px; line-height: 1.5; color: var(--gris); text-align: left; padding: 0 18px; max-height: 0; opacity: 0; overflow: hidden; transition: max-height .5s var(--ease), opacity .35s, padding .35s; }
.abierto .det { max-height: 40rem; opacity: 1; padding-bottom: 16px; }
.det ul { margin: 0; padding-left: 16px; display: flex; flex-direction: column; gap: 7px; }
.det b { color: var(--tinta); font-weight: 600; margin: 0; }
.det p { text-align: center; }
.enlace { display: block; width: fit-content; margin: 10px auto 0; padding: 8px 18px; border-radius: 99px; background: var(--salvia); color: #f4f2e8; text-decoration: none; font-size: 12px; letter-spacing: .04em; }


.pie { position: relative; background: var(--oscuro); color: #ece8d8; text-align: center; padding: 20px 0 0; overflow: hidden; }
.arco-final { position: relative; width: min(88vw, 420px); margin: 0 auto; padding: 118px 19% 44px; }
.arco-svg { position: absolute; inset: 0; width: 100%; height: 100%; }
.arco-l { fill: none; stroke: rgba(201, 164, 90, .7); stroke-width: 1.2; }
.dibuja { stroke-dasharray: 1200; stroke-dashoffset: 1200; animation: dibujar 3.2s var(--ease) .3s forwards; animation-play-state: paused; }
.arco-final.is-in .dibuja { animation-play-state: running; }
@keyframes dibujar { to { stroke-dashoffset: 0; } }
.arco-contenido { position: relative; }
.pie .monograma { width: 92px; margin: 0 auto 16px; color: #ece8d8; }
.despedida { font-size: 13px; line-height: 1.6; max-width: 300px; margin: 0 auto; }

@media (min-width: 900px) {
  .sugerencias { padding: 40px 40px 90px; }
  .disfruta { font-size: 56px; }
  .t-ligero { font-size: 32px; }
  .lista { display: grid; grid-template-columns: 1fr 1fr; gap: 18px; max-width: 900px; margin-top: 40px; align-items: start; }
  .item button { font-size: 16px; padding: 20px 16px; }
  .det { font-size: 15px; }
  .pie { padding: 50px 0 0; }
  .arco-final { width: 640px; padding: 190px 120px 70px; }
  .pie .monograma { width: 130px; margin-bottom: 26px; }
  .despedida { font-size: 20px; max-width: 680px; }
}
</style>
