<template>
  <!-- Hojas verdes y pétalos de buganvilla cayendo por los bordes de la pantalla (sólo transform/opacity: fluido) -->
  <div class="hojas-cayendo" aria-hidden="true">
    <span v-for="h in hojas" :key="h.i" class="caida" :style="h.estilo"><i :class="h.tipo" /></span>
  </div>
</template>

<script setup>
const props = defineProps({
  cantidad: { type: Number, default: 14 },
  retraso: { type: Number, default: 0 }, // segundos antes de que empiecen a caer
})
const tipos = ['hoja', 'hoja', 'hoja-clara', 'petalo', 'hoja', 'petalo-claro']
const hojas = Array.from({ length: props.cantidad }, (_, i) => {
  const izquierda = i % 2 === 0
  const borde = ((i * 37) % 11) // 0–10 % desde el borde
  return {
    i,
    tipo: tipos[i % tipos.length],
    estilo: {
      left: izquierda ? `${borde}%` : 'auto',
      right: izquierda ? 'auto' : `${borde}%`,
      '--dur': `${9 + (i % 5) * 1.7}s`,
      '--ret': `${props.retraso + (i * 1.13) % 8}s`,
      '--vaiven': `${(izquierda ? 1 : -1) * (18 + (i % 4) * 9)}px`,
      '--giro': `${(i % 2 ? 1 : -1) * (220 + (i % 3) * 120)}deg`,
      '--tam': `${0.75 + (i % 4) * 0.2}`,
    },
  }
})
</script>

<style scoped>
.hojas-cayendo { position: absolute; inset: 0; overflow: hidden; pointer-events: none; z-index: 3; }
.caida { position: absolute; top: -6%; animation: caer var(--dur) linear var(--ret) infinite; opacity: 0; will-change: transform; }
.caida i { display: block; scale: var(--tam); animation: vaiven calc(var(--dur) / 3) ease-in-out var(--ret) infinite alternate; will-change: transform; }
@keyframes caer {
  0% { transform: translateY(0); opacity: 0; }
  8% { opacity: .95; }
  90% { opacity: .9; }
  100% { transform: translateY(112svh); opacity: 0; }
}
@keyframes vaiven { from { transform: translateX(0) rotate(0); } to { transform: translateX(var(--vaiven)) rotate(var(--giro)); } }
.hoja, .hoja-clara { width: 16px; height: 9px; border-radius: 0 90% 0 90%; }
.hoja { background: linear-gradient(135deg, #6f9a4c, #3f6a30); }
.hoja-clara { background: linear-gradient(135deg, #a3bf7a, #6d8f4a); }
.petalo, .petalo-claro { width: 11px; height: 9px; border-radius: 60% 40% 55% 45%; }
.petalo { background: radial-gradient(circle at 35% 35%, #ea6fae, #c42a6c); }
.petalo-claro { background: radial-gradient(circle at 35% 35%, #f6c9dc, #e07fa8); }
@media (min-width: 900px) { .hoja, .hoja-clara { width: 22px; height: 12px; } .petalo, .petalo-claro { width: 14px; height: 11px; } }
@media (prefers-reduced-motion: reduce) { .hojas-cayendo { display: none; } }
</style>
