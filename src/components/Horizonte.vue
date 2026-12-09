<template>
  <!-- Horizonte de Cartagena pintado en acuarela, en recorrido infinito: tres capas a distinta velocidad
       (fondo lento, muralla y Torre del Reloj medio, baldosas rápido) y una calesa que viaja por la calle.
       Son imágenes ya pintadas que sólo se desplazan: fluido en celular y computador. -->
  <div class="horizonte" :class="{ oscuro }" :style="{ '--fondo': fondo }" aria-hidden="true" v-anima>
    <div class="cielo"><i class="c1" /><i class="c2" /><i class="c3" /></div>

    <div v-for="c in capas" :key="c.n" class="capa" :class="c.n">
      <div class="cinta">
        <img v-for="i in 5" :key="i" :src="`./img/arte/ciudad-${c.n}.webp`" alt="" loading="lazy" decoding="async" />
      </div>
    </div>

    <!-- calesa de caballos recorriendo la ciudad -->
    <svg v-if="calesa" class="calesa" viewBox="0 0 150 70">
      <path d="M12 24 q28 -20 58 0 Z" fill="#9b3f4c" />
      <path d="M10 38 h62 q4 0 4 4 v4 h-70 v-4 q0 -4 4 -4z" fill="#8a3442" />
      <path d="M16 24 v14 M66 24 v14" stroke="#4a2a22" stroke-width="2" />
      <path d="M74 44 L104 38" stroke="#4a2a22" stroke-width="2" />
      <path d="M100 34 q16 -8 30 -2 q4 -8 8 -16 l6 2 q2 6 -2 10 q-3 4 -6 4 q-2 6 -4 8 q-14 4 -28 0z" fill="#f4eee0" stroke="#6d6a5a" stroke-width="1.2" />
      <path d="M140 16 l2 -6 M100 34 q-8 2 -8 12" stroke="#6d6a5a" stroke-width="1.2" fill="none" />
      <g class="patas" stroke="#6d6a5a" stroke-width="2.2" stroke-linecap="round">
        <path class="pata p1" d="M108 40 v16" /><path class="pata p2" d="M114 40 v16" />
        <path class="pata p3" d="M124 40 v16" /><path class="pata p4" d="M130 40 v16" />
      </g>
      <g class="rueda r1" fill="none" stroke="#5a3a24" stroke-width="2"><circle cx="56" cy="52" r="14" /><path d="M56 38 v28 M42 52 h28 M46 42 l20 20 M66 42 l-20 20" stroke-width="1.2" /></g>
      <g class="rueda r2" fill="none" stroke="#5a3a24" stroke-width="2"><circle cx="20" cy="56" r="10" /><path d="M20 46 v20 M10 56 h20 M13 49 l14 14 M27 49 l-14 14" stroke-width="1.2" /></g>
    </svg>
  </div>
</template>

<script setup>
defineProps({
  oscuro: { type: Boolean, default: false },
  fondo: { type: String, default: '#faf8f3' },
  calesa: { type: Boolean, default: false },
})
// las capas no llevan parallax vertical: así la calle y la muralla nunca se separan de su sitio
const capas = [{ n: 'atras' }, { n: 'media' }, { n: 'calle' }]
</script>

<style scoped>
.horizonte { position: relative; height: 130px; margin-top: 10px; pointer-events: none; overflow: hidden; }
.capa { position: absolute; inset: 0; }
.cinta { position: absolute; left: 0; bottom: 0; height: 100%; display: flex; width: max-content; will-change: transform; animation: avanzar linear infinite; }
.cinta img { height: 100%; width: auto; aspect-ratio: 4 / 1; max-width: none; flex: none; display: block; }
/* cada cinta tiene 5 copias idénticas: al moverse un quinto el bucle es perfecto,
   y siempre quedan 4 copias cubriendo la pantalla (alcanza hasta pantallas de 3200 px) */
@keyframes avanzar { to { transform: translate3d(-20%, 0, 0); } }
.atras .cinta { animation-duration: 90s; }
.media .cinta { animation-duration: 55s; }
.calle .cinta { animation-duration: 16s; }

/* cielo: manchas suaves de acuarela que derivan */
.cielo { position: absolute; inset: 0; pointer-events: none; }
.cielo i { position: absolute; display: block; border-radius: 48% 52% 44% 56% / 58% 46% 54% 42%; animation: nube 24s ease-in-out infinite alternate; }
.c1 { left: -8%; top: 4%; width: 55%; height: 70%; background: radial-gradient(closest-side, rgba(150, 186, 196, .38), rgba(150, 186, 196, .12) 60%, transparent); }
.c2 { left: 38%; top: -10%; width: 50%; height: 80%; background: radial-gradient(closest-side, rgba(236, 196, 140, .40), rgba(236, 196, 140, .12) 60%, transparent); animation-duration: 30s; animation-delay: -9s; }
.c3 { right: -10%; top: 6%; width: 46%; height: 66%; background: radial-gradient(closest-side, rgba(214, 150, 150, .28), rgba(214, 150, 150, .08) 60%, transparent); animation-duration: 27s; animation-delay: -15s; }
@keyframes nube { to { transform: translateX(-12%) scale(1.1); } }
/* en las secciones oscuras la ciudad queda como al atardecer: un velo encima (estático, no cuesta nada) */
.oscuro .c1 { background: radial-gradient(closest-side, rgba(120, 150, 170, .22), transparent); }
.oscuro .c2 { background: radial-gradient(closest-side, rgba(201, 164, 90, .24), transparent); }
.oscuro .c3 { background: radial-gradient(closest-side, rgba(170, 110, 130, .18), transparent); }
.oscuro::after { content: ''; position: absolute; inset: 0; background: linear-gradient(180deg, rgba(42, 42, 30, .15), rgba(42, 42, 30, .32)); pointer-events: none; }

/* calesa: se queda en su sitio mientras la ciudad pasa; ruedas girando y caballo al trote */
.calesa { position: absolute; left: 50%; bottom: 2%; width: 92px; translate: -120% 0; animation: traqueteo .5s ease-in-out infinite alternate; z-index: 1; }
.rueda { transform-box: fill-box; transform-origin: center; animation: girar 1.1s linear infinite; }
.r2 { animation-duration: .8s; }
.pata { transform-box: fill-box; transform-origin: top center; animation: trote .5s ease-in-out infinite alternate; }
.p2, .p3 { animation-delay: -.25s; }
@keyframes girar { to { transform: rotate(360deg); } }
@keyframes trote { from { transform: rotate(-16deg); } to { transform: rotate(16deg); } }
@keyframes traqueteo { to { transform: translateY(-1.5px); } }

@media (min-width: 600px) { .horizonte { height: 160px; } .calesa { width: 112px; } }
@media (min-width: 900px) { .horizonte { height: 200px; } .calesa { width: 140px; } }
@media (prefers-reduced-motion: reduce) { .cinta, .calesa, .rueda, .pata, .cielo i { animation: none; } }
</style>
