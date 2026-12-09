<template>
  <!-- Boceto del PDF que se pinta en acuarela al aparecer: primero se ve el trazo a lápiz
       y un pincel recorre el dibujo descubriendo la versión a color (dos imágenes, nada se calcula en vivo). -->
  <div class="acuarelado" v-anima>
    <img class="trazo" :src="src" :alt="alt" :width="w" :height="h" loading="lazy" decoding="async" />
    <img class="color" :src="color" alt="" :width="w" :height="h" loading="lazy" decoding="async" aria-hidden="true" />
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  src: { type: String, required: true },
  alt: { type: String, default: '' },
  w: { type: Number, required: true },
  h: { type: Number, required: true },
  manchas: { type: Array, default: () => [] }, // sólo las usa scripts/arte/pintar-bocetos.mjs
})
const color = computed(() => props.src.replace(/\.webp$/, '-color.webp'))
</script>

<style scoped>
.acuarelado { position: relative; overflow: hidden; }
.trazo, .color { display: block; width: 100%; height: auto; }
.trazo { filter: sepia(.4); }
.color {
  position: absolute; inset: 0; height: 100%;
  /* el pincel: máscara con borde suave que avanza de izquierda a derecha */
  -webkit-mask-image: linear-gradient(100deg, #000 40%, transparent 60%); mask-image: linear-gradient(100deg, #000 40%, transparent 60%);
  -webkit-mask-size: 260% 100%; mask-size: 260% 100%;
  -webkit-mask-position: 100% 0; mask-position: 100% 0;
}
.en-pantalla .color { animation: pincel 2.6s cubic-bezier(.4, .1, .3, 1) .25s forwards; }
@keyframes pincel { to { -webkit-mask-position: 0 0; mask-position: 0 0; } }
@media (prefers-reduced-motion: reduce) { .color { -webkit-mask-image: none; mask-image: none; } }
</style>
