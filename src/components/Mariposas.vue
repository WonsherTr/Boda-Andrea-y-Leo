<template>
  <!-- Mariposas revoloteando, como en el video de referencia -->
  <div class="mariposas" aria-hidden="true" v-anima>
    <span v-for="m in lista" :key="m.i" class="mariposa" :style="m.estilo">
      <svg viewBox="0 0 30 24">
        <g class="ala izq"><path d="M15 12 C8 0 0 2 2 9 C3 13 9 13 15 12 Z M15 12 C9 14 4 20 8 22 C11 23 14 18 15 12 Z" /></g>
        <g class="ala der"><path d="M15 12 C22 0 30 2 28 9 C27 13 21 13 15 12 Z M15 12 C21 14 26 20 22 22 C19 23 16 18 15 12 Z" /></g>
        <path class="cuerpo" d="M15 7 V18" />
      </svg>
    </span>
  </div>
</template>

<script setup>
const props = defineProps({ cantidad: { type: Number, default: 2 }, color: { type: String, default: '#c9a45a' } })
const lista = Array.from({ length: props.cantidad }, (_, i) => ({
  i,
  estilo: {
    '--c': props.color,
    top: `${18 + i * 34}%`,
    animationDuration: `${16 + i * 5}s`,
    animationDelay: `${-i * 7}s`,
  },
}))
</script>

<style scoped>
.mariposas { position: absolute; inset: 0; pointer-events: none; overflow: hidden; z-index: 0; }
.mariposa { position: absolute; left: 0; width: 22px; animation: revolotear linear infinite; }
.mariposa svg { width: 100%; overflow: visible; }
.ala path { fill: var(--c); opacity: .85; }
.ala { transform-origin: 15px 12px; animation: aletear .32s ease-in-out infinite alternate; }
.cuerpo { stroke: #5c5a4c; stroke-width: 1.2; stroke-linecap: round; }
@keyframes aletear { to { transform: scaleX(.25); } }
@keyframes revolotear {
  0% { transform: translate(-40px, 0) rotate(8deg); }
  20% { transform: translate(20vw, -30px) rotate(-6deg); }
  40% { transform: translate(38vw, 10px) rotate(10deg); }
  60% { transform: translate(60vw, -24px) rotate(-8deg); }
  80% { transform: translate(80vw, 14px) rotate(6deg); }
  100% { transform: translate(calc(100vw + 40px), -10px) rotate(0); }
}
@media (prefers-reduced-motion: reduce) { .mariposas { display: none; } }
</style>
