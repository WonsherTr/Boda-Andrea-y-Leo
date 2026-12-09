<template>
  <!-- Sombra de hojas de palma meciéndose con la brisa (como luz entre palmeras) -->
  <div class="palmera" :class="lado" aria-hidden="true" v-anima>
  <svg class="brisa" viewBox="0 0 400 400">
    <g v-for="(h, i) in hojas" :key="i" :transform="`rotate(${h.r})`">
      <path :d="h.d" />
    </g>
  </svg>
  </div>
</template>

<script setup>
defineProps({ lado: { type: String, default: 'der' } })

// Genera una hoja de palma: tallo curvo con foliolos a ambos lados
function hoja(largo, curva) {
  const pts = []
  const n = 22
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const x = t * largo
    const y = curva * t * t
    pts.push([x, y])
  }
  for (let i = 2; i < n; i++) {
    const [x, y] = pts[i]
    const t = i / n
    const l = 70 * Math.sin(Math.PI * Math.min(1, t * 1.15)) + 10
    const ang = Math.atan2(2 * curva * t, largo)
    for (const s of [1, -1]) {
      const a = ang + s * (1.05 - t * 0.35)
      const tx = x + Math.cos(a) * l * 0.95 + 14
      const ty = y + Math.sin(a) * l
      const cx = x + Math.cos(a) * l * 0.5 + 10
      const cy = y + Math.sin(a) * l * 0.5
      d += `M${x.toFixed(1)} ${y.toFixed(1)} Q${(cx + s * 4).toFixed(1)} ${(cy - 3).toFixed(1)} ${tx.toFixed(1)} ${ty.toFixed(1)} Q${(cx - s * 4).toFixed(1)} ${(cy + 3).toFixed(1)} ${(x + 7).toFixed(1)} ${(y + 1).toFixed(1)} Z `
    }
  }
  d += `M0 -1.5 Q${largo / 2} ${curva / 4 - 1.5} ${largo} ${curva + 0.5} L${largo} ${curva + 2.5} Q${largo / 2} ${curva / 4 + 1.5} 0 1.5 Z`
  return d
}
const hojas = [
  { d: hoja(330, 70), r: 18, t: 7 },
  { d: hoja(290, 110), r: 48, t: 8.5 },
  { d: hoja(260, 40), r: -6, t: 9.5 },
]
</script>

<style scoped>
.palmera { position: absolute; width: 300px; height: 300px; pointer-events: none; z-index: 0; }
.der { right: -70px; top: -60px; transform: scaleX(-1); }
.izq { left: -70px; top: -60px; }
/* toda la sombra se mece como una capa (más liviano que animar cada hoja) */
.brisa { width: 100%; height: 100%; overflow: visible; fill: currentColor; filter: blur(2.5px); transform-origin: 0 0; animation: brisa 7s ease-in-out infinite alternate; will-change: transform; }
@keyframes brisa { from { transform: rotate(-3deg) skewY(-1deg); } to { transform: rotate(4deg) skewY(1.5deg); } }
@media (min-width: 900px) { .palmera { width: 460px; height: 460px; } }
@media (prefers-reduced-motion: reduce) { .brisa { animation: none; } }
</style>
