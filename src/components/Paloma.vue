<template>
  <!-- Paloma blanca aleteando (mira a la derecha; para que vuele a la izquierda se voltea con scale: -1 1) -->
  <svg class="paloma" viewBox="0 0 64 40" aria-hidden="true">
    <path class="ala lejos" d="M33 22 C35 12 41 6 51 4 C47 10 45 16 41 22 Z" />
    <path class="cuerpo" d="M1 19 L13 23 C20 21 26 21 31 23 C36 18 44 16 50 18 C53 18 56 20 58 22 L63 22.5 L58 24.5 C55 29 46 32 36 31 C27 31 19 30 13 26 L1 29 L6 24 Z" />
    <path class="ala cerca" d="M27 23 C25 12 29 4 41 1 C38 8 39 15 38 23 Z" />
    <circle cx="53" cy="20.6" r="1" fill="#6b5f48" />
  </svg>
</template>

<style scoped>
.paloma { display: block; width: 100%; overflow: visible; }
.cuerpo, .ala { stroke: #a39a80; stroke-width: 1; stroke-linejoin: round; }
.cuerpo, .cerca { fill: #fffdf7; }
.lejos { fill: #ece6d6; }
.ala { transform-box: view-box; transform-origin: 33px 23px; animation: aleteo var(--aleteo, .42s) ease-in-out infinite alternate; }
.lejos { animation-delay: -.08s; }
@keyframes aleteo { from { transform: scaleY(1); } to { transform: scaleY(-.55); } }
@media (prefers-reduced-motion: reduce) { .ala { animation: none; } }
</style>
