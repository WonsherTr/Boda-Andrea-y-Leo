<template>
  <!-- Entrada (ilustraciones que eligió Charls el 11/11): fachada colonial en acuarela; las puertas se abren,
       a través de ellas se ve el paisaje de Cartagena, la cámara entra y el paisaje llena la pantalla con "Desliza".
       Fuentes en arte-fuente/; las versiones web están en public/img/entrada. -->
  <div class="entrada" :class="{ saliendo }" aria-hidden="true" @wheel.passive="salir" @touchmove.passive="salir" @click="salir">
    <!-- paisaje completo: aparece cuando atravesamos la puerta -->
    <div class="paisaje">
      <div class="marco-paisaje"><PaisajeVivo /></div>
      <p class="saludo" aria-hidden="true">
        <span class="nombres-s script">Andrea <em>&amp;</em> Leonardo</span>
        <span class="dato cinzel">Cartagena de Indias · 8 · 05 · 2027</span>
      </p>
      <button class="desliza" @click.stop="salir" tabindex="-1">Desliza<span class="flecha">↓</span></button>
      <HojasCayendo :cantidad="14" :retraso="4.6" />
    </div>

    <!-- fachada con la puerta -->
    <div class="camara">
      <!-- papel alrededor de la fachada: deja ver el paisaje nítido (sin ampliar) sólo por el hueco de la puerta -->
      <div class="fondo" />
      <div class="encuadre">
        <img class="fachada" :src="'./img/entrada/fachada.webp'" alt="" decoding="async" />
        <img class="hoja izq" :src="'./img/entrada/hoja-izq.webp'" alt="" decoding="async" />
        <img class="hoja der" :src="'./img/entrada/hoja-der.webp'" alt="" decoding="async" />
        <!-- efectos de boda sobre la fachada (todo en % de la ilustración, se acercan con ella) -->
        <span class="tanido c1" /><span class="tanido c1 tarde" />
        <span class="tanido c2" /><span class="tanido c2 tarde" />
        <i v-for="p in petalos" :key="'p' + p.i" class="petalo-f" :style="p.estilo" />
        <i v-for="d in destellos" :key="'d' + d.i" class="destello" :style="d.estilo" />
        <span class="vuelo cruza a"><Paloma /></span>
        <span class="vuelo cruza b"><Paloma /></span>
        <span class="vuelo sale a"><Paloma /></span>
        <span class="vuelo sale b"><Paloma /></span>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import HojasCayendo from './HojasCayendo.vue'
import Paloma from './Paloma.vue'
import PaisajeVivo from './PaisajeVivo.vue'

// pétalos que caen de la buganvilla de la fachada y destellos dorados alrededor de la puerta
const petalos = Array.from({ length: 10 }, (_, i) => ({
  i,
  estilo: {
    left: `${62 + ((i * 23) % 22)}%`, top: `${30 + ((i * 13) % 24)}%`,
    '--dur': `${2.4 + (i % 4) * 0.4}s`, '--ret': `${0.15 + ((i * 0.37) % 1.8)}s`,
    '--x': `${(i % 2 ? 1 : -1) * (3 + (i % 3) * 2)}cqw`, '--g': `${(i % 2 ? 1 : -1) * (240 + i * 30)}deg`,
    '--c': i % 3 ? '#d23f86' : '#ef8fbb',
  },
}))
const destellos = [[44, 55], [58, 54], [40, 64], [62, 66], [51, 50], [47, 75], [56, 78]].map(([x, y], i) => ({
  i, estilo: { left: `${x}%`, top: `${y}%`, '--ret': `${1.3 + i * 0.22}s`, '--t': `${0.8 + (i % 3) * 0.35}` },
}))
const emit = defineEmits(['fin'])
const saliendo = ref(false)
let listo = false
const tiempos = []

function salir() {
  if (!listo || saliendo.value) return
  saliendo.value = true
  tiempos.push(setTimeout(() => emit('fin'), 1000))
}
function tecla(e) { if (['ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) salir() }

onMounted(() => {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches
  // el invitado puede deslizar cuando el paisaje ya está a la vista; si no hace nada, entra solo
  tiempos.push(setTimeout(() => (listo = true), reducido ? 0 : 5600))
  tiempos.push(setTimeout(() => { listo = true; salir() }, reducido ? 2500 : 11000))
  addEventListener('keydown', tecla)
})
onUnmounted(() => { tiempos.forEach(clearTimeout); removeEventListener('keydown', tecla) })
</script>

<style scoped>
/* 0–1.2 s aparece la fachada · 1.3–3.7 s se abren las puertas (detrás ya está el paisaje) · 2.3–4.9 s la cámara
   entra y se funde (3.5–4.8 s) · 5.6 s "Desliza" */
.entrada { position: fixed; inset: 0; z-index: 45; background: #fefdf8; overflow: hidden; touch-action: none; transition: transform 1.1s cubic-bezier(.65, 0, .35, 1), opacity 1.1s; will-change: transform; }
/* al deslizar, el paisaje sube como una página y debajo aparece la invitación */
.entrada.saliendo { transform: translateY(-100%); opacity: .6; pointer-events: none; }

/* ── fachada ── */
/* La cámara se acerca hasta ×4.2 (antes ×8.5, ahí la fachada se pixelaba) y se funde mientras se acerca:
   por el hueco ya se ve el paisaje real de atrás, que nunca se amplía, así que lo último que se ve es nítido. */
.camara { position: absolute; inset: 0; display: grid; place-items: center; animation: atravesar 1.3s cubic-bezier(.4, 0, .6, 1) 3.5s forwards; }
.camara > * { grid-area: 1 / 1; }
@keyframes atravesar { to { opacity: 0; visibility: hidden; } }
.encuadre, .fondo { width: min(92vw, calc(86svh * 904 / 1096)); aspect-ratio: 904 / 1096; }
@supports not (height: 1svh) { .encuadre, .fondo { width: min(92vw, calc(86vh * 904 / 1096)); } }
/* tapa todo lo que queda fuera de la ilustración (sin animarse, no cuesta nada) */
.fondo { outline: 150vmax solid #fefdf8; pointer-events: none; }
.encuadre {
  position: relative; transform-origin: 50.88% 70.4%; will-change: transform; perspective: 900px;
  animation: llegar 1.2s var(--ease) both, acercar 2.6s cubic-bezier(.5, 0, .75, .4) 2.3s forwards;
}
@keyframes llegar { from { opacity: 0; transform: scale(.94) translateY(14px); } }
@keyframes acercar { from { transform: scale(1); } to { transform: scale(4.2); } }
.encuadre img { position: absolute; display: block; }
.fachada { inset: 0; width: 100%; height: 100%; }
/* hojas: se abren hacia adentro, primero un empujón y luego despacio */
.hoja { top: calc(640 / 1096 * 100%); width: calc(76 / 904 * 100%); height: calc(264 / 1096 * 100%); backface-visibility: hidden; will-change: transform; }
.hoja.izq { left: calc(384 / 904 * 100%); transform-origin: left center; animation: abrir-izq 2.4s cubic-bezier(.5, 0, .25, 1) 1.3s forwards; }
.hoja.der { left: calc(460 / 904 * 100%); transform-origin: right center; animation: abrir-der 2.4s cubic-bezier(.5, 0, .25, 1) 1.42s forwards; }
@keyframes abrir-izq { 0% { transform: rotateY(0); } 12% { transform: rotateY(9deg); } 20% { transform: rotateY(7deg); } 100% { transform: rotateY(88deg); filter: brightness(.7); } }
@keyframes abrir-der { 0% { transform: rotateY(0); } 12% { transform: rotateY(-9deg); } 20% { transform: rotateY(-7deg); } 100% { transform: rotateY(-88deg); filter: brightness(.7); } }

/* ── efectos de la fachada ── */
.encuadre { container-type: size; }
/* campanas: ondas doradas que salen de cada campana */
.tanido { position: absolute; width: 9cqw; aspect-ratio: 1; margin: -4.5cqw 0 0 -4.5cqw; border-radius: 50%; border: .35cqw solid rgba(201, 164, 90, .9); opacity: 0; pointer-events: none; animation: tanido 1.5s cubic-bezier(.2, .6, .3, 1) .5s 3; }
.tanido.c1 { left: 46.5%; top: 27.4%; }
.tanido.c2 { left: 55.8%; top: 26.6%; animation-delay: .75s; }
.tanido.tarde { animation-delay: 1.1s; }
.tanido.c2.tarde { animation-delay: 1.35s; }
@keyframes tanido { 0% { opacity: .95; transform: scale(.35); } 100% { opacity: 0; transform: scale(2.4); border-width: .1cqw; } }
/* pétalos de buganvilla cayendo despacio */
.petalo-f { position: absolute; width: 1.5cqw; height: 1.2cqw; border-radius: 60% 40% 55% 45%; background: radial-gradient(circle at 35% 35%, #f7c3da, var(--c)); opacity: 0; pointer-events: none; animation: petalo-f var(--dur) cubic-bezier(.4, .1, .6, .9) var(--ret) infinite; }
@keyframes petalo-f {
  0% { opacity: 0; transform: translate(0, 0) rotate(0); }
  12% { opacity: 1; }
  50% { transform: translate(var(--x), 16cqh) rotate(calc(var(--g) / 2)); }
  85% { opacity: .9; }
  100% { opacity: 0; transform: translate(calc(var(--x) * -.4), 34cqh) rotate(var(--g)); }
}
/* destellos dorados (estrellas de 4 puntas) mientras se abre la puerta */
.destello { position: absolute; width: 2.4cqw; aspect-ratio: 1; margin: -1.2cqw 0 0 -1.2cqw; background: radial-gradient(circle, #fff6d8, #e3c278 60%); clip-path: polygon(50% 0, 60% 40%, 100% 50%, 60% 60%, 50% 100%, 40% 60%, 0 50%, 40% 40%); opacity: 0; pointer-events: none; animation: destello 1.4s ease-in-out var(--ret) 2; }
@keyframes destello { 0%, 100% { opacity: 0; transform: scale(.2) rotate(0); } 50% { opacity: 1; transform: scale(var(--t)) rotate(45deg); } }
/* palomas: una pareja cruza el cielo y otra sale del campanario */
.vuelo { position: absolute; width: 7cqw; opacity: 0; pointer-events: none; }
.vuelo.cruza { left: -8%; top: 10%; animation: cruzar 3.6s cubic-bezier(.3, .1, .6, 1) .15s forwards; }
.vuelo.cruza.b { top: 15%; width: 5.6cqw; animation-delay: .4s; --aleteo: .36s; }
@keyframes cruzar {
  0% { opacity: 0; transform: translate(0, 0); }
  12% { opacity: 1; }
  50% { transform: translate(60cqw, -5cqh); }
  100% { opacity: 1; transform: translate(120cqw, -2cqh); }
}
.vuelo.sale { left: 49%; top: 22%; animation: salir 3s cubic-bezier(.45, 0, .7, .6) .9s forwards; }
.vuelo.sale.b { animation-name: salir-b; animation-delay: 1.1s; width: 6cqw; --aleteo: .38s; }
@keyframes salir { 0% { opacity: 0; transform: translate(0, 0) scale(.3); } 15% { opacity: 1; } 100% { opacity: 1; transform: translate(44cqw, -34cqh) scale(1.1); } }
@keyframes salir-b { 0% { opacity: 0; transform: translate(0, 0) scale(.3) scaleX(-1); } 15% { opacity: 1; } 100% { opacity: 1; transform: translate(-46cqw, -30cqh) scale(1) scaleX(-1); } }

/* ── paisaje a pantalla completa ── */
.paisaje {
  position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 3svh;
  /* mismo papel de la ilustración (arriba y abajo tienen tonos un poco distintos) */
  background: linear-gradient(180deg, #f6efdd, #f8f1e1 50%, #fbf3e6);
  /* queda detrás de la fachada desde que ésta termina de llegar (se ve sólo por la puerta) */
  opacity: 0; animation: aparecer .01s linear 1.2s forwards;
}
@keyframes aparecer { to { opacity: 1; } }
/* la ilustración completa; los bordes se funden con el papel para que no se vea un recuadro */
.marco-paisaje {
  position: relative; width: min(100%, calc(76svh * 1340 / 768)); aspect-ratio: 1340 / 768; overflow: hidden;
  -webkit-mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent), linear-gradient(180deg, transparent, #000 6%, #000 86%, transparent);
  -webkit-mask-composite: source-in; mask-image: linear-gradient(90deg, transparent, #000 5%, #000 95%, transparent), linear-gradient(180deg, transparent, #000 6%, #000 86%, transparent); mask-composite: intersect;
}
/* en teléfonos verticales el paisaje se muestra más grande (recortando los lados); lo anima PaisajeVivo */
@media (max-aspect-ratio: 4/5) {
  .marco-paisaje { width: 100%; aspect-ratio: auto; height: 62svh; }
}
/* saludo escrito a mano sobre la plaza */
.saludo { position: relative; z-index: 2; margin: -11svh 0 0; display: flex; flex-direction: column; align-items: center; gap: .3em; pointer-events: none; text-align: center; color: #3f3b2a; text-shadow: 0 0 14px #fbf3e2, 0 0 4px #fbf3e2, 0 0 2px #fbf3e2; }
.nombres-s { font-size: clamp(30px, 4.6vw, 64px); line-height: 1; clip-path: inset(-20% 100% -30% 0); animation: escribir 2.2s cubic-bezier(.5, .1, .3, 1) 5.2s forwards; }
.nombres-s em { font-style: normal; color: var(--oro, #c9a45a); }
.dato { font-size: clamp(9px, 1.05vw, 14px); letter-spacing: .38em; opacity: 0; animation: dato 1.2s ease-out 6.8s forwards; }
@keyframes escribir { to { clip-path: inset(-20% -5% -30% 0); } }
@keyframes dato { from { opacity: 0; letter-spacing: .6em; } to { opacity: .85; letter-spacing: .38em; } }
@media (max-aspect-ratio: 4/5) { .saludo { margin-top: -7svh; } .nombres-s { font-size: clamp(30px, 10vw, 44px); } .dato { font-size: 9px; letter-spacing: .26em; } }
/* "Desliza" pegado al paisaje (sube un poco sobre su borde inferior) */
.desliza { position: relative; z-index: 2; margin-top: 0; display: flex; flex-direction: column; align-items: center; gap: 6px; border: 0; background: none; padding: 8px 16px; font: 500 13px/1 var(--f-texto, inherit); letter-spacing: .42em; text-transform: uppercase; color: #4a4838; opacity: 0; animation: aparecer .9s var(--ease) 5.6s forwards; cursor: pointer; }
.flecha { font-size: 18px; letter-spacing: 0; animation: bajar 1.6s ease-in-out 6s infinite; }
@keyframes bajar { 50% { transform: translateY(6px); } }
@media (min-width: 900px) { .desliza { font-size: 15px; } }

@media (prefers-reduced-motion: reduce) {
  .camara { display: none; }
  .tanido, .petalo-f, .destello, .vuelo { display: none; }
  .paisaje, .desliza { animation: none; opacity: 1; }
  .nombres-s { animation: none; clip-path: none; } .dato { animation: none; opacity: .85; }
}
</style>
