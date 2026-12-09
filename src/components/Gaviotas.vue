<template>
  <!-- Gaviotas cruzando el cielo -->
  <div class="gaviotas" aria-hidden="true" v-anima>
    <span v-for="g in aves" :key="g.i" class="ave" :style="g.estilo">
      <svg viewBox="0 0 40 16"><path class="alas" d="M1 9 Q10 0 20 9 Q30 0 39 9" /></svg>
    </span>
  </div>
</template>

<script setup>
const props = defineProps({ cantidad: { type: Number, default: 4 } })
const aves = Array.from({ length: props.cantidad }, (_, i) => ({
  i,
  estilo: {
    top: `${8 + ((i * 17) % 38)}%`,
    '--s': (0.55 + (i % 3) * 0.22).toFixed(2),
    animationDuration: `${22 + (i % 4) * 5}s`,
    animationDelay: `${-i * 6.5}s`,
  },
}))
</script>

<style scoped>
.gaviotas { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 1; }
.ave { position: absolute; left: 0; width: 34px; animation: volar linear infinite; }
.ave svg { width: 100%; overflow: visible; }
.alas { fill: none; stroke: currentColor; stroke-width: 1.6; stroke-linecap: round; transform-origin: 20px 9px; animation: aletear .9s ease-in-out infinite alternate; }
.ave:nth-child(2n) .alas { animation-duration: 1.1s; }
@keyframes volar {
  0% { transform: translate(-60px, 0) scale(var(--s)); }
  25% { transform: translate(25vw, -14px) scale(var(--s)); }
  50% { transform: translate(50vw, 6px) scale(var(--s)); }
  75% { transform: translate(75vw, -10px) scale(var(--s)); }
  100% { transform: translate(calc(100vw + 60px), 0) scale(var(--s)); }
}
@keyframes aletear { from { transform: scaleY(1); } to { transform: scaleY(-.35) translateY(-2px); } }
@media (prefers-reduced-motion: reduce) { .gaviotas { display: none; } }
</style>
