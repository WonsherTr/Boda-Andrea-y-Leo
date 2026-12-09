<template>
  <!-- Parte 8: lluvia de sobres -->
  <Olas arriba="#faf8f3" abajo="#2a2a1e" />
  <section class="regalo">
    <span class="lirio l1" aria-hidden="true" v-parallax="0.08" />
    <span class="lirio l2" aria-hidden="true" v-parallax="-0.08" />
    <span v-for="i in 7" :key="i" class="mini" :style="{ '--i': i }" aria-hidden="true" />

    <h2 class="t-ligero" v-reveal>Tu presencia es<br />nuestro mejor regalo</h2>
    <p class="texto-r" v-reveal="80">{{ evento.regalos.texto }}</p>

    <div class="flota" v-reveal="140">
      <div class="sobrecito" v-relieve role="img" aria-label="Sobre con sello de cera">
        <span class="tarjeta-in" aria-hidden="true" />
        <span class="cuerpo" aria-hidden="true" />
        <span class="tapa" aria-hidden="true" />
        <span class="sello" aria-hidden="true" />
      </div>
    </div>
  </section>
</template>

<script setup>
import Olas from './Olas.vue'
import { evento } from '../data/evento.js'
</script>

<style scoped>
.regalo { position: relative; background: var(--oscuro); color: #ece8d8; text-align: center; padding: 26px var(--pad) 56px; overflow: hidden; }
.l1 { left: -40px; top: -40px; width: 170px; color: rgba(255,255,255,.06); transform: scaleX(-1) rotate(-20deg); }
.l2 { right: -40px; top: -30px; width: 160px; color: rgba(255,255,255,.06); transform: rotate(20deg); }
.t-ligero { position: relative; z-index: 2; font-size: clamp(20px, 6vw, 24px); font-weight: 500; line-height: 1.25; }
.texto-r { position: relative; z-index: 2; font-size: 14px; max-width: 300px; margin: 12px auto 0; }

/* sobres pequeños cayendo */
.mini {
  position: absolute; top: -40px; left: calc(var(--i) * 12.5% - 4%); width: 26px; height: 18px; border-radius: 2px; background: rgba(236,232,216,.22);
  animation: llover calc(7s + var(--i) * .6s) linear infinite; animation-delay: calc(var(--i) * -1.4s);
}
.mini::before { content: ''; position: absolute; inset: 0; clip-path: polygon(0 0, 100% 0, 50% 62%); background: rgba(42,42,30,.4); }
@keyframes llover { from { transform: translateY(-20px) rotate(-14deg); } to { transform: translateY(620px) rotate(18deg); } }

.flota { position: relative; z-index: 2; margin-top: 34px; }
.sobrecito { position: relative; width: min(66vw, 260px); aspect-ratio: 3 / 2; margin: 0 auto; border-radius: 6px; background: #e8e0cb; box-shadow: 0 26px 34px -20px rgba(0,0,0,.55); animation: mecer 5s ease-in-out infinite; }
@keyframes mecer { 50% { translate: 0 -10px; rotate: -1.5deg; } }
.tarjeta-in { position: absolute; left: 8%; right: 8%; top: 8%; height: 80%; border-radius: 3px; background: var(--salvia); animation: asomar 5s ease-in-out infinite; }
@keyframes asomar { 50% { translate: 0 -14%; } }
.cuerpo { position: absolute; inset: 0; border-radius: 6px; background: linear-gradient(180deg, #f7f2e2, #ece6d2); clip-path: polygon(0 0, 50% 58%, 100% 0, 100% 100%, 0 100%); }
.tapa { position: absolute; left: 0; right: 0; top: 0; height: 58%; background: linear-gradient(180deg, #faf5e6, #e8e0cb); clip-path: polygon(0 0, 100% 0, 50% 100%); filter: drop-shadow(0 2px 2px rgba(0,0,0,.2)); }
.sello { position: absolute; left: 50%; top: 58%; width: 26%; aspect-ratio: 1; translate: -50% -50%; background: url(/img/sello.webp) center / contain no-repeat; }

@media (min-width: 900px) {
  .regalo { padding: 50px 40px 100px; }
  .t-ligero { font-size: 40px; }
  .texto-r { font-size: 18px; max-width: 520px; margin-top: 18px; }
  .flota { margin-top: 50px; }
  .sobrecito { width: 340px; }
  .mini { width: 34px; height: 23px; }
}
@media (prefers-reduced-motion: reduce) { .mini { display: none; } }
</style>
