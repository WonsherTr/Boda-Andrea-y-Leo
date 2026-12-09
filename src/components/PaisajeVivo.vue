<template>
  <!-- Paisaje de Cartagena que cobra vida: la acuarela se pinta desde la puerta hacia afuera, el reloj de la Torre
       corre hasta las 8, pasan palomas y gaviotas, se mueven las nubes, brillan los faroles y sube polvo dorado.
       Todo va dentro de .lienzo (mismas proporciones que la ilustración, 2010×1152), así que cada efecto queda
       pegado a su sitio aunque el lienzo se acerque o se desplace en el celular. -->
  <div class="lienzo" ref="lienzo">
    <img class="base boceto" :src="src" alt="" decoding="async" />
    <img class="base color" :src="src" alt="" decoding="async" />

    <div class="capa cielo">
      <i class="nube n1" /><i class="nube n2" /><i class="nube n3" />
    </div>
    <i class="sol" />
    <i class="rayos" />

    <!-- reloj de la Torre: las agujas dan vueltas y se detienen a las 8 -->
    <svg class="reloj" viewBox="-10 -10 20 20" aria-hidden="true">
      <circle r="9.2" class="esfera" />
      <g class="marcas"><path v-for="h in 12" :key="h" d="M0 -8.4 V-7.2" :transform="`rotate(${h * 30})`" /></g>
      <path class="aguja hora" d="M0 1 V-4.6" />
      <path class="aguja minuto" d="M0 1.4 V-7" />
      <circle r=".9" fill="#5b4a2c" />
    </svg>
    <i class="aro-reloj" />

    <i class="farola" style="left: 21.5%; top: 61.6%" />
    <i class="farola" style="left: 67.6%; top: 61.2%; --ret: .7s" />
    <i class="farola" style="left: 75.9%; top: 61.6%; --ret: 1.3s" />

    <div class="capa aves">
      <span class="pareja"><span class="p1"><Paloma /></span><span class="p2"><Paloma /></span></span>
      <span v-for="g in 3" :key="g" class="gaviota" :class="'g' + g"><svg viewBox="0 0 40 16"><path d="M1 9 Q10 0 20 9 Q30 0 39 9" /></svg></span>
    </div>

    <span class="mariposa m1"><svg viewBox="0 0 30 24"><g class="ala"><path d="M15 12 C8 0 0 2 2 9 C3 13 9 13 15 12 Z M15 12 C9 14 4 20 8 22 C11 23 14 18 15 12 Z" /></g><g class="ala der"><path d="M15 12 C22 0 30 2 28 9 C27 13 21 13 15 12 Z M15 12 C21 14 26 20 22 22 C19 23 16 18 15 12 Z" /></g></svg></span>
    <span class="mariposa m2"><svg viewBox="0 0 30 24"><g class="ala"><path d="M15 12 C8 0 0 2 2 9 C3 13 9 13 15 12 Z M15 12 C9 14 4 20 8 22 C11 23 14 18 15 12 Z" /></g><g class="ala der"><path d="M15 12 C22 0 30 2 28 9 C27 13 21 13 15 12 Z M15 12 C21 14 26 20 22 22 C19 23 16 18 15 12 Z" /></g></svg></span>

    <div class="capa polvo-capa"><i v-for="p in polvo" :key="p.i" class="polvo" :style="p.estilo" /></div>
    <i class="barrido" />
  </div>

</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import Paloma from './Paloma.vue'

const src = './img/entrada/paisaje.webp'
const lienzo = ref(null)

// polvo dorado que sube desde los ramos de flores de las esquinas
const polvo = Array.from({ length: 18 }, (_, i) => {
  const izq = i % 2 === 0
  return {
    i,
    estilo: {
      left: `${izq ? 4 + ((i * 7) % 24) : 72 + ((i * 7) % 24)}%`,
      top: `${74 + ((i * 11) % 20)}%`,
      '--dur': `${4 + (i % 5) * 0.9}s`,
      '--ret': `${4.4 + ((i * 0.53) % 4)}s`,
      '--x': `${(i % 3 - 1) * 1.6}cqw`,
      '--t': `${0.5 + (i % 4) * 0.25}`,
    },
  }
})

// en computador las capas se mueven un poco con el cursor (profundidad)
let cuadro = 0
function mover(ev) {
  if (ev.pointerType !== 'mouse' || !lienzo.value) return
  cancelAnimationFrame(cuadro)
  cuadro = requestAnimationFrame(() => {
    const x = (ev.clientX / innerWidth) * 2 - 1
    const y = (ev.clientY / innerHeight) * 2 - 1
    lienzo.value?.style.setProperty('--mx', x.toFixed(3))
    lienzo.value?.style.setProperty('--my', y.toFixed(3))
  })
}
onMounted(() => addEventListener('pointermove', mover, { passive: true }))
onUnmounted(() => { removeEventListener('pointermove', mover); cancelAnimationFrame(cuadro) })
</script>

<style scoped>
@property --r { syntax: '<percentage>'; inherits: false; initial-value: 0%; }

.lienzo {
  --mx: 0; --my: 0;
  position: relative; width: 100%; aspect-ratio: 2010 / 1152; container-type: size;
  transform-origin: 50% 45%; animation: respirar 9s cubic-bezier(.2, .6, .3, 1) 3.5s both;
}
@keyframes respirar { from { transform: scale(1.22); } to { transform: scale(1.03); } }
/* teléfonos verticales: el paisaje se ve más grande y recorre despacio de un lado al otro */
@media (max-aspect-ratio: 4/5) {
  .lienzo {
    position: absolute; top: 0; left: 50%; height: 100%; width: auto;
    translate: -50% 0;
    animation: respirar 9s cubic-bezier(.2, .6, .3, 1) 3.5s both, recorrer 14s ease-in-out 5.2s infinite alternate;
  }
  @supports (width: 1svh) { .lienzo { width: calc(62svh * 2010 / 1152); } }
  @supports not (width: 1svh) { .lienzo { width: calc(62vh * 2010 / 1152); } }
  @keyframes recorrer { 0% { translate: -62% 0; } 100% { translate: -38% 0; } }
}

.base { position: absolute; inset: 0; width: 100%; height: 100%; display: block; }
/* 1) primero se ve como boceto a lápiz; 2) el color se pinta desde la puerta hacia afuera */
.boceto { filter: grayscale(1) sepia(.3) contrast(1.25) brightness(1.08); animation: apagar .6s linear 5.8s forwards; }
@keyframes apagar { to { opacity: 0; visibility: hidden; } }
.color {
  -webkit-mask-image: radial-gradient(circle at 50% 62%, #000 calc(var(--r) - 14%), transparent var(--r));
  mask-image: radial-gradient(circle at 50% 62%, #000 calc(var(--r) - 14%), transparent var(--r));
  animation: pintar 4.4s cubic-bezier(.45, .05, .35, 1) 1.2s both;
}
@keyframes pintar { from { --r: 6%; } to { --r: 130%; } }

.capa { position: absolute; inset: 0; pointer-events: none; }
.lienzo > i, .lienzo > svg, .lienzo > span { position: absolute; pointer-events: none; }

/* nubes de acuarela que se desplazan muy despacio */
.cielo { translate: calc(var(--mx) * -1.4cqw) calc(var(--my) * -.8cqh); transition: translate .8s ease-out; }
.nube { position: absolute; display: block; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 255, 255, .8), rgba(255, 255, 255, .35) 55%, transparent); opacity: 0; animation: nube-entra 2s ease-out 3.6s forwards, nube 26s ease-in-out 3.6s infinite alternate; }
.n1 { left: 12%; top: 11%; width: 26cqw; height: 8cqw; }
.n2 { left: 60%; top: 7%; width: 30cqw; height: 9cqw; animation-duration: 2s, 32s; }
.n3 { left: 30%; top: 20%; width: 18cqw; height: 5cqw; animation-duration: 2s, 22s; opacity: 0; }
@keyframes nube-entra { to { opacity: .85; } }
@keyframes nube { from { transform: translateX(-3cqw); } to { transform: translateX(5cqw); } }

/* sol detrás de la Torre del Reloj y rayos de luz que giran despacio */
.sol { left: 50%; top: 24%; width: 46cqw; aspect-ratio: 1; margin: -23cqw 0 0 -23cqw; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 226, 160, .75), rgba(255, 214, 140, .25) 45%, transparent); mix-blend-mode: screen; opacity: 0; animation: sol-entra 2.4s ease-out 2.6s forwards, latir 6s ease-in-out 5s infinite alternate; }
@keyframes sol-entra { to { opacity: .9; } }
@keyframes latir { from { scale: 1; } to { scale: 1.12; } }
.rayos {
  left: 50%; top: 22%; width: 90cqw; aspect-ratio: 1; margin: -45cqw 0 0 -45cqw; border-radius: 50%;
  background: repeating-conic-gradient(from 0deg, rgba(255, 238, 200, 0) 0deg 7deg, rgba(255, 238, 200, .5) 9deg 11deg, rgba(255, 238, 200, 0) 13deg 20deg);
  -webkit-mask-image: radial-gradient(closest-side, #000 8%, rgba(0, 0, 0, .5) 30%, transparent 62%);
  mask-image: radial-gradient(closest-side, #000 8%, rgba(0, 0, 0, .5) 30%, transparent 62%);
  mix-blend-mode: screen; opacity: 0;
  animation: rayos-entra 3s ease-out 3s forwards, girar 70s linear 3s infinite;
}
@keyframes rayos-entra { to { opacity: .55; } }
@keyframes girar { to { rotate: 360deg; } }

/* reloj */
.reloj { left: 50.25%; top: 40.15%; width: 2.4cqw; margin: -1.2cqw 0 0 -1.2cqw; overflow: visible; }
.esfera { fill: #f1ede2; stroke: #8b7650; stroke-width: .8; }
.marcas path { stroke: #6f5d3c; stroke-width: .7; }
.aguja { stroke: #4a3c22; stroke-linecap: round; transform-box: view-box; transform-origin: 50% 50%; }
.hora { stroke-width: 1.3; rotate: 150deg; animation: hora 4.2s cubic-bezier(.35, 0, .2, 1) 1.6s forwards; }
.minuto { stroke-width: .9; animation: minuto 4.2s cubic-bezier(.35, 0, .2, 1) 1.6s forwards, minuto-lento 3600s linear 5.8s infinite; }
@keyframes hora { from { rotate: 150deg; } to { rotate: 240deg; } } /* las 8 */
@keyframes minuto { from { rotate: 0deg; } to { rotate: 1080deg; } }
@keyframes minuto-lento { from { transform: rotate(0); } to { transform: rotate(360deg); } }
/* destello dorado cuando el reloj marca las 8 */
.aro-reloj { left: 50.25%; top: 40.15%; width: 3cqw; aspect-ratio: 1; margin: -1.5cqw 0 0 -1.5cqw; border-radius: 50%; border: .25cqw solid #f0cf7f; box-shadow: 0 0 1.4cqw rgba(255, 214, 120, .9); opacity: 0; animation: aro 1.6s ease-out 5.7s 2; }
@keyframes aro { 0% { opacity: 1; transform: scale(.6); } 100% { opacity: 0; transform: scale(2.6); } }

/* faroles que se encienden con un brillo cálido */
.farola { width: 4.4cqw; aspect-ratio: 1; margin: -2.2cqw 0 0 -2.2cqw; border-radius: 50%; background: radial-gradient(closest-side, rgba(255, 230, 150, .95), rgba(255, 200, 100, .35) 45%, transparent); mix-blend-mode: screen; opacity: 0; animation: encender 1.2s ease-out calc(5s + var(--ret, 0s)) forwards, titilar 3.4s ease-in-out calc(6.2s + var(--ret, 0s)) infinite alternate; }
@keyframes encender { 0% { opacity: 0; } 40% { opacity: 1; } 55% { opacity: .4; } 100% { opacity: .9; } }
@keyframes titilar { from { opacity: .9; scale: 1; } to { opacity: .6; scale: .9; } }

/* aves: una pareja de palomas cruza el cielo (se repite) y gaviotas a lo lejos */
.aves { translate: calc(var(--mx) * -2.2cqw) calc(var(--my) * -1.2cqh); transition: translate .8s ease-out; }
.pareja { position: absolute; left: 0; top: 17%; width: 5cqw; animation: cruzar-p 15s cubic-bezier(.4, .1, .6, .9) 4s infinite; opacity: 0; }
.pareja > span { position: absolute; display: block; width: 100%; }
.p2 { width: 82% !important; left: 70%; top: 2.2cqw; --aleteo: .37s; }
@keyframes cruzar-p {
  0% { opacity: 1; transform: translate(-10cqw, 4cqh); }
  30% { transform: translate(30cqw, -6cqh); }
  60% { transform: translate(70cqw, 2cqh); }
  80%, 100% { opacity: 1; transform: translate(112cqw, -8cqh); }
}
.gaviota { position: absolute; left: 0; width: 2.2cqw; color: #6d6650; opacity: 0; animation: gaviota 18s linear infinite; }
.gaviota svg { width: 100%; overflow: visible; }
.gaviota path { fill: none; stroke: currentColor; stroke-width: 1.8; stroke-linecap: round; transform-origin: 20px 9px; animation: aleteo-g .8s ease-in-out infinite alternate; }
.g1 { top: 9%; animation-delay: 6s; }
.g2 { top: 13%; width: 1.6cqw; animation-delay: 7.2s; animation-duration: 22s; }
.g3 { top: 6%; width: 1.3cqw; animation-delay: 11s; animation-duration: 26s; }
@keyframes gaviota { 0% { opacity: .8; transform: translate(105cqw, 0); } 50% { transform: translate(50cqw, -3cqh); } 100% { opacity: .8; transform: translate(-8cqw, 1cqh); } }
@keyframes aleteo-g { to { transform: scaleY(-.4) translateY(-2px); } }

/* mariposas sobre los ramos de las esquinas */
.mariposa { width: 2.2cqw; opacity: 0; animation: aparecer-m 1s ease-out 4.6s forwards, revolotear 9s ease-in-out 4.6s infinite alternate; }
.mariposa svg { width: 100%; overflow: visible; }
.mariposa .ala { transform-origin: 15px 12px; transform-box: view-box; animation: alas .28s ease-in-out infinite alternate; }
.m1 { left: 12%; top: 70%; }
.m1 path { fill: #e98a3c; }
.m2 { left: 84%; top: 66%; animation-duration: 1s, 11s; }
.m2 path { fill: #c77bbf; }
@keyframes aparecer-m { to { opacity: .95; } }
@keyframes revolotear { 0% { transform: translate(0, 0) rotate(8deg); } 33% { transform: translate(5cqw, -6cqh) rotate(-10deg); } 66% { transform: translate(-3cqw, -10cqh) rotate(6deg); } 100% { transform: translate(4cqw, -3cqh) rotate(-4deg); } }
@keyframes alas { to { transform: scaleX(.2); } }

/* polvo dorado */
.polvo-capa { translate: calc(var(--mx) * 1.2cqw) calc(var(--my) * .8cqh); transition: translate .8s ease-out; }
.polvo { position: absolute; width: .55cqw; aspect-ratio: 1; border-radius: 50%; background: radial-gradient(circle, #fff7da, #e7c46d 60%, transparent 70%); box-shadow: 0 0 .7cqw rgba(255, 214, 120, .9); opacity: 0; scale: var(--t); animation: subir var(--dur) ease-out var(--ret) infinite; }
@keyframes subir { 0% { opacity: 0; transform: translate(0, 0); } 20% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x), -16cqh); } }

/* barrido de luz sobre la acuarela cuando termina de pintarse */
.barrido { inset: 0; background: linear-gradient(105deg, transparent 35%, rgba(255, 250, 230, .55) 48%, rgba(255, 255, 255, .75) 50%, rgba(255, 250, 230, .55) 52%, transparent 65%); background-size: 260% 100%; background-position: 130% 0; mix-blend-mode: soft-light; animation: barrer 2.4s cubic-bezier(.5, 0, .3, 1) 5.4s forwards; opacity: 0; }
@keyframes barrer { 0% { opacity: 1; background-position: 130% 0; } 100% { opacity: 1; background-position: -30% 0; } }


@media (prefers-reduced-motion: reduce) {
  .lienzo, .lienzo * { animation: none !important; }
  .boceto, .capa, .lienzo > i, .lienzo > span, .lienzo > svg { display: none; }
  .color { -webkit-mask-image: none; mask-image: none; }
}
</style>
