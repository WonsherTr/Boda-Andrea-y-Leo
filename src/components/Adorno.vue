<template>
  <!-- Adornos pintados en acuarela (buganvilla colgante o farol) con un vaivén suave -->
  <div class="adorno" :class="[tipo, lado]" aria-hidden="true" v-anima>
    <img :src="`./img/arte/${tipo}.webp`" alt="" loading="lazy" decoding="async" />
  </div>
</template>

<script setup>
defineProps({
  tipo: { type: String, default: 'buganvilla' }, // buganvilla | farol
  lado: { type: String, default: 'izq' },        // izq | der
})
</script>

<style scoped>
.adorno { position: absolute; top: 0; z-index: 1; pointer-events: none; }
.adorno img { display: block; width: 100%; height: auto; will-change: transform; }

.buganvilla { width: min(58vw, 300px); }
.buganvilla.izq { left: -6px; }
.buganvilla.der { right: -6px; transform: scaleX(-1); }
.buganvilla img { transform-origin: 8% 4%; animation: brisa 6s ease-in-out infinite alternate; }
@keyframes brisa { from { transform: rotate(-1.6deg); } to { transform: rotate(1.8deg) translateY(2px); } }

.farol { width: 64px; top: 24px; }
.farol.izq { left: 0; }
.farol.der { right: 0; transform: scaleX(-1); }
.farol img { transform-origin: 8% 40%; animation: vaiven 4.5s ease-in-out infinite alternate; }
@keyframes vaiven { from { transform: rotate(-2deg); } to { transform: rotate(2deg); } }

@media (min-width: 900px) {
  .buganvilla { width: 380px; }
  .farol { width: 92px; top: 40px; }
}
@media (prefers-reduced-motion: reduce) { .adorno img { animation: none; } }
</style>
