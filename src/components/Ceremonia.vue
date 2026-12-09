<template>
  <!-- Parte 4: ceremonia y recepción -->
  <Olas arriba="#eeebda" abajo="#2a2a1e" />
  <section class="ceremonia">
    <span class="lirio l1" aria-hidden="true" v-parallax="0.08" />
    <span class="lirio l2" aria-hidden="true" v-parallax="-0.06" />
    <Gaviotas :cantidad="3" class="aves" />

    <div class="lugares ancho">
      <article v-for="l in evento.lugares" :key="l.nombre" class="lugar">
        <h2 class="t-ligero" v-reveal>{{ l.titulo }}</h2>
        <div class="marco-ilus" v-reveal="60" v-relieve><Acuarelado class="ilus" :src="l.imagen" :alt="`Boceto de ${l.nombre}`" v-bind="acuarelas[l.imagen]" /></div>
        <h3 class="cinzel" v-reveal="100">{{ l.nombre }}</h3>
        <p class="zona" v-reveal="140">{{ l.zona }}</p>
        <span class="filete" aria-hidden="true" />
        <p class="hora cinzel" v-reveal="180">{{ l.hora.toUpperCase() }}</p>
        <a class="btn-salvia" :href="l.mapa" target="_blank" rel="noopener" v-reveal="220">Cómo llegar</a>
      </article>
    </div>
    <Horizonte oscuro fondo="#2a2a1e" class="hz" />
  </section>

  <!-- Parte 5: así celebraremos -->
  <Olas arriba="#2a2a1e" abajo="#faf8f3" invertir />
  <section class="celebracion">
    <Palmera lado="izq" class="palma" />
    <span class="lirio l3" aria-hidden="true" v-parallax="0.1" />
    <span class="lirio l4" aria-hidden="true" v-parallax="-0.08" />
    <div class="tarjeta-itin">
      <Ornamento />
      <p class="sabado" v-reveal>Sábado 8 de mayo</p>
      <h2 class="t-seccion" v-reveal="60">Así celebraremos</h2>
      <p class="toca" v-reveal="100">Toca cada momento para ver los detalles</p>

      <ol class="linea">
        <li v-for="(a, i) in evento.agenda" :key="a.hora" :class="{ abierto: abierto === i }" v-reveal="i * 80">
          <button @click="abierto = abierto === i ? -1 : i" :aria-expanded="abierto === i">
            <span class="icono" v-html="iconos[a.icono]" />
            <span class="txt">
              <span class="h-agenda">{{ a.hora.toUpperCase() }}</span>
              <span class="que cinzel">{{ a.titulo }}</span>
              <span class="detalle">{{ a.detalle }}</span>
            </span>
          </button>
        </li>
      </ol>
    </div>
  </section>
</template>

<script setup>
import { ref } from 'vue'
import Olas from './Olas.vue'
import Palmera from './Palmera.vue'
import Gaviotas from './Gaviotas.vue'
import Ornamento from './Ornamento.vue'
import Horizonte from './Horizonte.vue'
import Acuarelado from './Acuarelado.vue'
import { evento } from '../data/evento.js'
import { acuarelas } from '../data/acuarelas.js'

const abierto = ref(-1)
const iconos = {
  iglesia: '<svg viewBox="0 0 24 24"><path d="M11 1h2v2h2v2h-2v2.2l5 3.8V23h-5v-5a2 2 0 0 0-4 0v5H4V11l5-3.8V5H7V3h2V1h2Z" fill="currentColor"/></svg>',
  copa: '<svg viewBox="0 0 24 24"><path d="M4 3h16l-7 9v7h4v2H7v-2h4v-7L4 3Zm4.3 2 3.7 4.8L15.7 5H8.3Z" fill="currentColor"/></svg>',
  brindis: '<svg viewBox="0 0 24 24"><path d="M3 2h7l-.4 6.2A3.2 3.2 0 0 1 7.5 11v9H10v2H3v-2h2.5v-9A3.2 3.2 0 0 1 3.4 8.2L3 2Zm11 0h7l-.4 6.2a3.2 3.2 0 0 1-2.1 2.8v9H21v2h-7v-2h2.5v-9a3.2 3.2 0 0 1-2.1-2.8L14 2Z" fill="currentColor"/></svg>',
  cena: '<svg viewBox="0 0 24 24"><path d="M3 2h1.5v6H6V2h1.5v6H9V2h1v7a3 3 0 0 1-2.2 2.9V22H5.7V11.9A3 3 0 0 1 3 9V2Zm11 4.5a7 7 0 1 1 0 11 7 7 0 0 1 0-11Zm6.5-4.5H22v20h-2v-7h-1.5V6c0-2.2.9-4 2-4Z" fill="currentColor"/></svg>',
  musica: '<svg viewBox="0 0 24 24"><path d="M9 3l12-2v14.5a3.5 3.5 0 1 1-2-3.2V5.4L11 6.7v11.8a3.5 3.5 0 1 1-2-3.2V3Z" fill="currentColor"/></svg>',
}
</script>

<style scoped>
.ceremonia { position: relative; background: var(--oscuro); color: #ece8d8; text-align: center; padding: 22px var(--pad) 0; overflow: hidden; }
.hz { margin: 40px calc(var(--pad) * -1) 0; }
.aves { color: rgba(236, 232, 216, .35); }
.l1 { left: -40px; top: 120px; color: rgba(255,255,255,.07); transform: scaleX(-1); }
.l2 { right: -46px; top: 640px; color: rgba(255,255,255,.07); }
.lugares { position: relative; z-index: 2; }
/* Observaciones 24/11: tarjeta clara tipo postal con arco, para que la acuarela no quede como un recuadro
   amarillo sobre el fondo oscuro, y más aire entre imagen, nombre y hora */
.lugar {
  position: relative; display: flex; flex-direction: column; align-items: center; max-width: 360px; margin: 0 auto;
  background: var(--claro); color: var(--tinta); border-radius: 180px 180px 24px 24px; padding: 30px 22px 30px;
  box-shadow: 0 24px 40px -28px rgba(0,0,0,.8);
}
.lugar::before { content: ''; position: absolute; inset: 7px; border: 1px solid rgba(201, 164, 90, .55); border-radius: 174px 174px 18px 18px; pointer-events: none; }
.lugar + .lugar { margin-top: 36px; }
.t-ligero { font-size: 26px; margin: 10px 0 16px; color: var(--tinta); }
.marco-ilus { position: relative; width: 100%; margin: 0 auto 20px; }
.ilus { width: 100%; border-radius: 14px;
  /* bordes difuminados: la acuarela se funde con la tarjeta, sin recuadro */
  -webkit-mask-image: radial-gradient(ellipse 72% 68% at 50% 52%, #000 62%, transparent 100%); mask-image: radial-gradient(ellipse 72% 68% at 50% 52%, #000 62%, transparent 100%); }
.ilus :deep(img) { mix-blend-mode: multiply; }
.ilus :deep(.trazo) { filter: sepia(.15) saturate(.9); }
.ilus :deep(.color) { filter: saturate(.92); }
h3 { font-weight: 600; font-size: 19px; letter-spacing: .06em; margin: 0; line-height: 1.2; color: var(--tinta); }
.zona { font-size: 12px; font-style: italic; color: var(--gris); margin-top: 4px; }
.filete { display: block; width: 46px; height: 1px; background: #c9a45a; margin: 14px auto 12px; }
.lugar .hora { font-size: 24px; letter-spacing: .04em; margin: 0 0 18px; color: var(--tinta); }
.lugar .btn-salvia { margin-top: auto; }

.celebracion { position: relative; background: var(--claro); padding: 20px 18px 30px; overflow: hidden; }
.palma { color: rgba(42, 42, 30, .06); }
.l3 { left: -10px; top: 140px; width: 190px; color: rgba(124,139,106,.10); transform: scaleX(-1); }
.l4 { right: -30px; top: 300px; width: 170px; color: rgba(124,139,106,.10); }
.tarjeta-itin { position: relative; border: 1px solid #b9b5a4; border-radius: 34px; padding: 30px 18px 36px; text-align: center; background: rgba(250, 248, 243, .6); }
.sabado { font-size: 11px; letter-spacing: .08em; text-transform: uppercase; color: var(--gris); }
.t-seccion { font-size: clamp(26px, 8vw, 32px); margin-top: 6px; }
.toca { font-size: 12px; color: var(--gris); margin-top: 6px; }
.linea { list-style: none; padding: 0; margin: 30px auto 0; max-width: 300px; text-align: left; position: relative; }
.linea::before { content: ''; position: absolute; left: 50px; top: 4px; bottom: 4px; width: 1px; background: #a9a798; }
li + li { margin-top: 26px; }
li button { display: flex; align-items: flex-start; gap: 0; width: 100%; border: 0; background: none; padding: 0; text-align: left; }
.icono { flex: none; width: 50px; display: flex; justify-content: center; padding-top: 7px; padding-right: 12px; color: var(--salvia); transition: transform .35s var(--ease); }
.icono :deep(svg) { width: 22px; height: 22px; }
.abierto .icono, li button:hover .icono { transform: scale(1.14); }
.txt { display: flex; flex-direction: column; padding-left: 14px; }
.h-agenda { font-weight: 500; font-size: 14px; color: var(--tinta); line-height: 1.3; }
.que { font-size: 15px; letter-spacing: .05em; text-transform: uppercase; color: var(--gris-claro); line-height: 1.2; }
.detalle { font-size: 12px; color: var(--gris); max-height: 0; overflow: hidden; opacity: 0; transition: max-height .45s var(--ease), opacity .35s, margin .35s; }
.abierto .detalle { max-height: 5rem; opacity: 1; margin-top: 4px; }

@media (min-width: 900px) {
  .ceremonia { padding: 40px 40px 0; }
  .hz { margin: 60px -40px 0; }
  .lugares { display: grid; grid-template-columns: 1fr 1fr; gap: 48px; max-width: 960px; align-items: stretch; }
  .lugar { max-width: 440px; width: 100%; padding: 46px 36px 40px; border-radius: 230px 230px 30px 30px; }
  .lugar::before { inset: 10px; border-radius: 220px 220px 22px 22px; }
  .lugar + .lugar { margin-top: 0; }
  .t-ligero { font-size: 40px; margin-bottom: 24px; }
  .marco-ilus { margin-bottom: 26px; }
  h3 { font-size: 26px; }
  .zona { font-size: 14px; }
  .filete { width: 64px; margin: 20px auto 16px; }
  .lugar .hora { font-size: 34px; margin: 0 0 24px; }
  .btn-salvia { font-size: 17px; padding: 14px 40px; }
  .celebracion { padding: 40px 40px 90px; }
  .tarjeta-itin { max-width: 760px; margin: 0 auto; padding: 56px 40px 60px; border-radius: 48px; }
  .sabado { font-size: 13px; }
  .t-seccion { font-size: 50px; }
  .toca { font-size: 15px; }
  .linea { max-width: 420px; margin-top: 44px; }
  .linea::before { left: 60px; }
  li + li { margin-top: 32px; }
  .icono { width: 60px; }
  .icono :deep(svg) { width: 28px; height: 28px; }
  .h-agenda { font-size: 18px; }
  .que { font-size: 20px; }
  .detalle { font-size: 15px; }
}
</style>
