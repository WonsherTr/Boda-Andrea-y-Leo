<template>
  <!-- Ornamento dorado de celosía (como el del video), se dibuja al aparecer -->
  <svg class="ornamento" viewBox="0 0 120 30" aria-hidden="true" v-reveal>
    <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round">
      <path class="trazo" d="M2 15 H40 M80 15 H118" />
      <path class="trazo" d="M60 3 L72 15 L60 27 L48 15 Z" />
      <path class="trazo" d="M60 8 L67 15 L60 22 L53 15 Z" />
      <path class="trazo" d="M48 15 Q42 8 36 15 Q42 22 48 15 M72 15 Q78 8 84 15 Q78 22 72 15" />
    </g>
    <circle cx="60" cy="15" r="1.6" fill="currentColor" />
  </svg>
</template>

<style scoped>
.ornamento { display: block; width: 110px; margin: 0 auto 10px; color: var(--oro); }
.trazo { stroke-dasharray: 160; stroke-dashoffset: 160; transition: stroke-dashoffset 1.8s var(--ease) .2s; }
.ornamento.is-in .trazo { stroke-dashoffset: 0; }
@media (min-width: 900px) { .ornamento { width: 150px; margin-bottom: 16px; } }
</style>
