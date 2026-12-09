<template>
  <!-- Olas animadas en capas: cada capa es su propio SVG que se desliza con aceleración por hardware -->
  <div class="olas" :class="{ invertir }" :style="{ background: arriba }" aria-hidden="true" v-anima>
    <svg v-for="(c, i) in capas" :key="i" class="capa" viewBox="0 0 2400 100" preserveAspectRatio="none" :style="{ '--t': c.t, opacity: c.o, animationDelay: c.d }">
      <path :d="c.path" :fill="abajo" />
    </svg>
  </div>
</template>

<script setup>
defineProps({
  arriba: { type: String, required: true },
  abajo: { type: String, required: true },
  invertir: { type: Boolean, default: false },
})
// Onda periódica (periodo 600) repetida en 2400 para que el bucle sea continuo
const onda = (y, a) => `M0 ${y} Q150 ${y - a} 300 ${y}` + ' T600 ' + y + Array.from({ length: 6 }, (_, k) => ` T${900 + k * 300} ${y}`).join('') + ' V100 H0 Z'
const capas = [
  { path: onda(42, 22), o: 0.28, t: '16s', d: '-3s' },
  { path: onda(56, 16), o: 0.5, t: '11s', d: '-7s' },
  { path: onda(70, 12), o: 1, t: '8s', d: '0s' },
]
</script>

<style scoped>
.olas { position: relative; height: 56px; overflow: hidden; margin-bottom: -1px; }
@media (min-width: 900px) { .olas { height: 90px; } }
.capa { position: absolute; left: 0; bottom: 0; width: 200%; max-width: none; height: 100%; animation: correr var(--t) linear infinite; will-change: transform; }
.invertir .capa { animation-direction: reverse; }
@keyframes correr { to { transform: translateX(-50%); } }
@media (prefers-reduced-motion: reduce) { .capa { animation: none; } }
</style>
