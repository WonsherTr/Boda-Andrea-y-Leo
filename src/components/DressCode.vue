<template>
  <!-- Parte 7: dress code -->
  <Olas arriba="#2a2a1e" abajo="#faf8f3" invertir />
  <section class="dress enmarcado">
    <Palmera lado="der" class="palma" />
    <Mariposas :cantidad="2" color="#7c8b6a" />
    <Ornamento />
    <h2 class="t-seccion" v-reveal>Dress code</h2>
    <p class="sub" v-reveal="60">{{ d.subtitulo }}</p>
    <p class="enfasis cinzel" v-reveal="100">{{ d.enfasis }}</p>

    <svg width="0" height="0" style="position:absolute" aria-hidden="true">
      <filter id="dc-papel"><feTurbulence type="fractalNoise" baseFrequency=".05" numOctaves="2" seed="4" /><feDisplacementMap in="SourceGraphic" scale="1.4" /></filter>
    </svg>
    <div class="columnas ancho">
      <article v-reveal="80">
        <h3 class="script escribe" v-reveal="200">Hombres</h3>
        <div class="lienzo">
          <span class="mancha-fondo m-h" aria-hidden="true" />
          <svg class="figura" viewBox="0 0 120 300" role="img" aria-label="Hombre con guayabera blanca de manga larga, pantalón claro y zapatos café">
            <defs>
              <linearGradient id="dc-camisa" x1="0" x2="1"><stop offset="0" stop-color="#fbf9f3" /><stop offset=".6" stop-color="#f1ece0" /><stop offset="1" stop-color="#dcd3bf" /></linearGradient>
              <linearGradient id="dc-pantalon" x1="0" x2="1"><stop offset="0" stop-color="#e2d4b4" /><stop offset=".55" stop-color="#d3c29d" /><stop offset="1" stop-color="#bba985" /></linearGradient>
            </defs>
            <ellipse class="sombra" cx="60" cy="292" rx="30" ry="4" />
            <g class="acuarela">
              <path fill="url(#dc-pantalon)" d="M42 136 L39.5 284 L57 284 L60.5 162 L64 284 L81.5 284 L79 136 Z" />
              <path class="pliegue" d="M49 150 L48 282 M72 150 L73 282 M60.5 162 L60.5 150" />
              <path fill="#6e4127" d="M38.6 282 Q37.5 291 44 292 L58.5 292 Q60 287 57.4 282 Z M63.6 282 Q61 287 62.5 292 L77 292 Q83.5 291 82.4 282 Z" />
              <path class="piel" d="M27.5 134 Q25.5 147 30.5 150 Q36 149.5 36.5 136 Z M84.5 136 Q85 149.5 90.5 150 Q95.5 147 93.5 134 Z M55.5 36 L55.5 47 L65.5 47 L65.5 36 Z" />
              <path fill="url(#dc-camisa)" d="M54 44.5 L41 48.5 Q33.5 50.5 32.5 60 L27 134.5 L36.8 137 L41.4 78 L41 140 Q60.5 145.5 80 140 L79.6 78 L84.2 137 L94 134.5 L88.5 60 Q87.5 50.5 80 48.5 L67 44.5 Z" />
              <path class="detalle" d="M60.5 57 V142.5 M47.5 62 V139 M50.5 62 V139.5 M70.5 62 V139.5 M73.5 62 V139 M28 127 L36.9 129 M93 127 L84.1 129" />
              <path class="detalle" d="M44.5 98 h12 v11 h-12 Z M64.5 98 h12 v11 h-12 Z M44.5 121 h12 v11 h-12 Z M64.5 121 h12 v11 h-12 Z M41.4 78 L41.6 60 M79.6 78 L79.4 60" />
              <path fill="#fdfcf8" class="cuello" d="M54 44.5 L60.5 57.5 L67 44.5 L70.5 49.5 L62 59.5 L60.5 57.5 L59 59.5 L50.5 49.5 Z" />
              <g fill="#cfc6b2"><circle cx="60.5" cy="68" r=".9" /><circle cx="60.5" cy="86" r=".9" /><circle cx="60.5" cy="104" r=".9" /><circle cx="60.5" cy="122" r=".9" /></g>
              <path class="piel" d="M49.5 22.5 Q49.5 39 60.5 40 Q71.5 39 71.5 22.5 Q71.5 11 60.5 11 Q49.5 11 49.5 22.5 Z" />
              <ellipse class="piel" cx="49.3" cy="25.5" rx="1.8" ry="3" /><ellipse class="piel" cx="71.7" cy="25.5" rx="1.8" ry="3" />
              <path class="pelo" d="M48.6 24 Q46 8.5 58 6.8 Q66 5.6 71 9.6 Q75 13.5 72.5 24 Q71.6 17.2 68.5 15.6 Q62 18.6 53.5 16.4 Q50.2 18.2 48.6 24 Z" />
            </g>
          </svg>
        </div>
        <p class="desc">{{ d.hombres }}</p>
        <p class="evitar"><b class="cinzel">Por favor evitar</b>{{ d.evitarHombres }}</p>
      </article>

      <article v-reveal="160">
        <h3 class="script escribe" v-reveal="400">Mujeres</h3>
        <div class="lienzo">
          <span class="mancha-fondo" :style="{ background: vestido }" aria-hidden="true" />
          <svg class="figura" viewBox="0 0 120 300" role="img" aria-label="Mujer con vestido largo de un solo color, de un hombro y con abertura">
            <defs>
              <linearGradient id="dc-luz" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28" /><stop offset=".45" stop-color="#fff" stop-opacity="0" /><stop offset="1" stop-color="#000" stop-opacity=".2" /></linearGradient>
            </defs>
            <ellipse class="sombra" cx="61" cy="293" rx="32" ry="4" />
            <g class="acuarela">
              <path class="piel" d="M45 50 Q39.5 52 39.2 61 L36.5 103 Q35.5 117 38.6 128 L42.4 127.4 Q41.4 116 43.4 104 L46.8 66 Z" />
              <path class="piel" d="M75.5 50 Q81 52 81.3 61 L82 97 Q82 104 77.5 108.5 L72 112 L70.5 108.5 L76.4 100 L75.8 66 Z" />
              <path class="piel" d="M56 37 L56 48 L64.5 48 L64.5 37 Z M44.5 49.5 Q60 44.5 76 49.5 L76 60 L45 60 Z" />
              <path class="piel" d="M65 176 Q63.6 232 64.6 286 L69.6 286 Q71.4 232 71.4 176 Z" />
              <path fill="#c9a46a" d="M63.4 285.5 L70.8 285.5 L73.6 291.5 L62.4 292 Z" />
              <g :style="{ fill: vestido }" class="tela">
                <path d="M45 50.5 L50.4 48.6 Q61 59.5 75.5 62.5 L72.5 97 Q60.5 99 49 97 Q44.5 72 45 50.5 Z" />
                <path d="M49 103.5 Q38 175 20 290 Q34 297 48 294 Q56 296 64.2 293 Q62.8 236 65.4 178 L71 103.5 Z" />
                <path d="M68.8 178 Q74.5 236 73 293 Q84 297 92 293 Q98 293 102 288 Q84 172 72.6 103.5 L71 103.5 Z" />
              </g>
              <path fill="url(#dc-luz)" d="M45 50.5 L50.4 48.6 Q61 59.5 75.5 62.5 L72.5 97 Q60.5 99 49 97 Q44.5 72 45 50.5 Z M49 103.5 Q38 175 20 290 Q34 297 48 294 Q56 296 64.2 293 Q62.8 236 65.4 178 L71 103.5 Z M68.8 178 Q74.5 236 73 293 Q84 297 92 293 Q98 293 102 288 Q84 172 72.6 103.5 L71 103.5 Z" />
              <path :style="{ fill: vestido }" class="cinto" d="M49 96.6 Q60.5 99 72.5 96.6 L72.6 104 Q60.5 106 49 104 Z" />
              <path class="pliegue" d="M54 106 Q46 190 32 291 M60 106 Q58 200 54 293 M70 108 Q80 190 92 292 M50 70 Q58 76 74 72 M48 82 Q60 88 75 84" />
              <rect x="66" y="103.5" width="17.5" height="9.5" rx="2.2" fill="#cfab70" />
              <path d="M66.4 106.5 H83.2" stroke="#a9874f" stroke-width=".5" fill="none" />
              <path class="piel" d="M70.6 104.4 Q74.6 102.6 77.4 105 L76.8 110.4 Q73 111.2 70.8 109.4 Z" />
              <circle class="pelo" cx="67.5" cy="12.5" r="7.2" />
              <path class="piel" d="M51.5 24.5 Q51.5 40 60.2 41 Q69 40 69 24.5 Q69 12.5 60.2 12.5 Q51.5 12.5 51.5 24.5 Z" />
              <path class="pelo" d="M50.6 27 Q47.6 10.6 59.8 9.6 Q71.6 9.4 70 25 Q68.8 17 64.2 15.4 Q56.6 17.4 52.6 19.6 Q51 22.4 50.6 27 Z" />
              <path class="pelo" d="M50.8 25 Q48.4 33 51 39 Q52.4 33 52.2 27 Z" />
              <circle cx="51.3" cy="31.5" r=".9" fill="#d9b876" />
            </g>
          </svg>
        </div>
        <p class="desc">{{ d.mujeres }}</p>
        <p class="evitar"><b class="cinzel">Por favor evitar</b>{{ d.evitarMujeres }}</p>
      </article>
    </div>

    <div class="paleta ancho" v-reveal="120">
      <p class="cinzel pt">Tonos sugeridos</p>
      <ul class="tonos sug">
        <li v-for="t in d.tonos" :key="t.nombre"><span class="mancha" :style="{ background: t.color }" />{{ t.nombre }}</li>
      </ul>
      <p class="cinzel pt evit">Por favor evitar</p>
      <ul class="tonos evt">
        <li v-for="t in d.evitarTonos" :key="t.nombre"><span class="mancha tachada" :style="{ background: t.color }" />{{ t.nombre }}</li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Olas from './Olas.vue'
import Palmera from './Palmera.vue'
import Mariposas from './Mariposas.vue'
import Ornamento from './Ornamento.vue'
import { evento } from '../data/evento.js'

const d = evento.dressCode
// el vestido cambia de color suavemente: siempre un solo color, sin estampado
const tonos = d.tonos.map(t => t.color)
const vestido = ref(tonos[0])
let i = 0, id
onMounted(() => { id = setInterval(() => { i = (i + 1) % tonos.length; vestido.value = tonos[i] }, 2600) })
onUnmounted(() => clearInterval(id))
</script>

<style scoped>
.dress { position: relative; background: var(--claro); text-align: center; padding: 34px 26px 50px; overflow: hidden; }
.palma { color: rgba(42, 42, 30, .06); }
.dress > *:not(.palma):not(.mariposas) { position: relative; z-index: 1; }
.t-seccion { font-size: clamp(28px, 8.4vw, 34px); }
.sub { font-size: 13px; color: var(--gris); max-width: 280px; margin: 6px auto 0; }
.enfasis {
  display: inline-block; margin-top: 16px; padding: 10px 22px; border-radius: 99px; background: var(--salvia); color: #f4f2e8;
  font-size: 15px; font-weight: 600; letter-spacing: .05em; text-transform: uppercase;
}
.columnas { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; margin-top: 24px; }
h3 { display: inline-block; font-size: 32px; margin: 0 0 10px; color: var(--tinta); font-weight: 400; }
/* 26/11: figuras ilustradas sin rostro, como las referencias de Andrea, sobre una mancha de color suave */
.lienzo { position: relative; width: 88%; max-width: 240px; margin: 4px auto 0; display: grid; place-items: center; }
.lienzo svg { position: relative; width: 70%; height: auto; overflow: visible; }
.mancha-fondo { position: absolute; inset: 16% 4% 10%; border-radius: 58% 42% 52% 48% / 46% 56% 44% 54%; opacity: .2; filter: blur(3px); transition: background 1.4s ease; }
.m-h { background: #c9b98f; }
.acuarela { filter: url(#dc-papel); }
.piel { fill: #dcae8c; }
.pelo { fill: #3a2a20; }
.sombra { fill: rgba(60, 50, 30, .14); filter: blur(2px); }
.detalle { fill: none; stroke: #c9c0ab; stroke-width: .55; }
.cuello { stroke: #d8d0bd; stroke-width: .5; }
.pliegue { fill: none; stroke: rgba(0, 0, 0, .13); stroke-width: .7; stroke-linecap: round; }
.tela, .cinto { transition: fill 1.4s ease; }
.cinto { filter: brightness(.86); }
.desc { font-size: 12px; line-height: 1.45; color: #3d3d33; margin: 12px 2px 0; }
.evitar { font-size: 12px; line-height: 1.45; color: #3d3d33; margin-top: 12px; }
.evitar b { display: block; font-size: 11.5px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--tinta); margin-bottom: 3px; }
.paleta { margin-top: 30px; }
.pt { font-size: 11.5px; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--tinta); }
.pt.evit { margin-top: 18px; }
.tonos { list-style: none; padding: 0; margin: 10px auto 0; display: flex; flex-wrap: wrap; justify-content: center; gap: 10px 12px; max-width: 340px; }
.tonos li { width: 62px; font-size: 10.5px; line-height: 1.2; color: #3d3d33; display: flex; flex-direction: column; align-items: center; gap: 5px; }
/* manchas tipo pincelada, no círculos perfectos */
.mancha { width: 38px; height: 34px; border-radius: 58% 42% 55% 45% / 48% 60% 40% 52%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
.tonos li:nth-child(2n) .mancha { border-radius: 45% 55% 40% 60% / 60% 45% 55% 40%; }
.tonos li:nth-child(3n) .mancha { border-radius: 52% 48% 62% 38% / 42% 55% 45% 58%; }
.evt { gap: 10px 6px; max-width: 360px; }
.evt li { width: 58px; }
.sug { display: grid; grid-template-columns: repeat(4, 62px); justify-content: center; }
.tachada { position: relative; }
.tachada::after { content: ''; position: absolute; left: -3px; right: -3px; top: 50%; height: 1.5px; background: #8a3b2e; transform: rotate(-35deg); }

@media (min-width: 900px) {
  .paleta { margin-top: 50px; }
  .pt { font-size: 14px; }
  .tonos { max-width: 720px; gap: 14px 20px; }
  .tonos li { width: 82px; font-size: 13px; }
  .sug { grid-template-columns: repeat(8, 82px); max-width: none; }
  .evt { gap: 14px 20px; }
  .evt li { width: 82px; }
  .mancha { width: 52px; height: 46px; }
  .dress { padding: 40px 40px 90px; }
  .t-seccion { font-size: 50px; }
  .sub { font-size: 17px; max-width: 460px; }
  .enfasis { font-size: 22px; padding: 14px 36px; margin-top: 24px; }
  .columnas { max-width: 820px; gap: 60px; margin-top: 44px; }
  h3 { font-size: 48px; }
  .lienzo { max-width: 280px; }
  .desc { font-size: 15.5px; max-width: 340px; margin: 20px auto 0; }
  .evitar { font-size: 15.5px; max-width: 340px; margin: 18px auto 0; }
  .evitar b { font-size: 14px; }
}
</style>
