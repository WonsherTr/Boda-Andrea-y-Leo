<template>
  <!-- Entrada (ilustraciones que eligió Charls el 11/11): fachada colonial en acuarela; las puertas se abren,
       a través de ellas se ve el paisaje de Cartagena, la cámara entra y el paisaje llena la pantalla con "Desliza".
       Fuentes en arte-fuente/; las versiones web están en public/img/entrada. -->
  <div class="entrada" :class="{ saliendo }" aria-hidden="true" @wheel.passive="salir" @touchmove.passive="salir" @click="salir">
    <!-- paisaje completo: aparece cuando atravesamos la puerta -->
    <div class="paisaje">
      <div class="marco-paisaje"><img :src="'./img/entrada/paisaje.webp'" alt="" decoding="async" /></div>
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
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import HojasCayendo from './HojasCayendo.vue'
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
.marco-paisaje img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 42%; transform-origin: 50% 45%; animation: respirar 9s cubic-bezier(.2, .6, .3, 1) 3.5s both; }
@keyframes respirar { from { transform: scale(1.22); } to { transform: scale(1.03); } }
/* en teléfonos verticales el paisaje recorre despacio de izquierda a derecha para mostrarlo completo */
/* en teléfonos verticales se muestra más grande (recortando los lados) y recorre despacio para verse completa */
@media (max-aspect-ratio: 4/5) {
  .marco-paisaje { width: 100%; aspect-ratio: auto; height: 62svh; }
  /* la imagen conserva su proporción y se desplaza con translate (lo mueve la tarjeta gráfica, sin redibujar) */
  .marco-paisaje img { position: absolute; top: 0; left: 50%; width: auto; height: 100%; max-width: none; object-fit: fill; translate: -50% 0; animation: respirar 9s cubic-bezier(.2, .6, .3, 1) 3.5s both, recorrer 14s ease-in-out 5.2s infinite alternate; }
  @keyframes recorrer { 0% { translate: -62% 0; } 100% { translate: -38% 0; } }
}
/* "Desliza" pegado al paisaje (sube un poco sobre su borde inferior) */
.desliza { position: relative; z-index: 2; margin-top: -5svh; display: flex; flex-direction: column; align-items: center; gap: 6px; border: 0; background: none; padding: 8px 16px; font: 500 13px/1 var(--f-texto, inherit); letter-spacing: .42em; text-transform: uppercase; color: #4a4838; opacity: 0; animation: aparecer .9s var(--ease) 5.6s forwards; cursor: pointer; }
.flecha { font-size: 18px; letter-spacing: 0; animation: bajar 1.6s ease-in-out 6s infinite; }
@keyframes bajar { 50% { transform: translateY(6px); } }
@media (min-width: 900px) { .desliza { font-size: 15px; margin-top: -4svh; } }

@media (prefers-reduced-motion: reduce) {
  .camara { display: none; }
  .paisaje, .desliza { animation: none; opacity: 1; }
  .marco-paisaje img { animation: none; }
}
</style>
