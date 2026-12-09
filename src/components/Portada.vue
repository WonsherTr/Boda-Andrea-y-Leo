<template>
  <!-- Parte 1: portada -->
  <header class="portada">
    <img class="foto" v-bind="foto('portada')" sizes="100vw" alt="" fetchpriority="high" v-parallax="-0.18" />
    <div class="velo" />
    <div class="sol" aria-hidden="true" />
    <Fuegos class="fuegos-portada" lados :alto="[0.1, 0.4]" :cada="1900" />
    <Gaviotas :cantidad="4" class="aves" />
    <div class="marco">
      <span class="monograma" v-reveal />
      <p class="lugar" v-reveal="80">Cartagena de Indias · 2027</p>
      <h1 class="nombres">
        <span class="cinzel" v-reveal="160">{{ evento.novios.ella }}</span>
        <span class="script y" v-reveal="260">&amp;</span>
        <span class="cinzel" v-reveal="360">{{ evento.novios.el }}</span>
      </h1>
      <p class="nos" v-reveal="480">¡Nos casamos!</p>
    </div>
    <Olas class="olas-portada" arriba="transparent" abajo="#faf8f3" />
  </header>

  <!-- Parte 2: foto y nuestra historia -->
  <section class="historia">
    <Palmera lado="der" class="palma" />
    <Mariposas :cantidad="2" />
    <div class="historia-grid ancho">
      <!-- "ventana" en arco: marco dorado, buganvilla cayendo por el hombro del arco,
           orquídeas en la esquina de abajo y un farol colgado al lado -->
      <div class="retrato" v-reveal v-parallax="0.04">
        <span class="sombra-color" aria-hidden="true" />
        <span class="marco-arco" aria-hidden="true" />
        <img class="foto-h" v-bind="foto(evento.historia.foto)" sizes="(min-width: 900px) 380px, min(74vw, 320px)" width="460" height="597" alt="Andrea y Leonardo bailando en una calle de Cartagena" loading="lazy" />
        <span class="flores-arco" aria-hidden="true" v-anima>
          <img :src="'./img/arte/buganvilla.webp'" alt="" loading="lazy" decoding="async" />
        </span>
        <span class="flores-pie" aria-hidden="true" v-anima>
          <img :src="'./img/arte/orquideas.webp'" alt="" loading="lazy" decoding="async" />
        </span>
        <span class="farol-arco" aria-hidden="true" v-anima>
          <img :src="'./img/arte/farol.webp'" alt="" loading="lazy" decoding="async" />
        </span>
      </div>
      <div class="relato">
        <Ornamento class="orn-h" />
        <h2 class="script titulo-h escribe" v-reveal>{{ evento.historia.titulo }}</h2>
        <p v-for="(p, i) in evento.historia.parrafos" :key="i" v-reveal="60 + i * 60">{{ p }}</p>
      </div>
    </div>
  </section>

  <!-- Parte 3: lugar, fecha y cuenta regresiva -->
  <Olas arriba="#faf8f3" abajo="#eeebda" invertir />
  <section class="fecha-s enmarcado">
    <div class="fecha-grid ancho">
      <div class="calle" v-reveal v-parallax="0.05">
        <Acuarelado src="./img/calle.webp" alt="Boceto de una calle del centro histórico con la Catedral" v-bind="acuarelas['./img/calle.webp']" />
      </div>
      <div class="texto-fecha">
        <p class="dia" v-reveal>Sábado</p>
        <p class="fecha cinzel" v-reveal="60">8 de mayo de 2027</p>
        <p class="ciudad script escribe" v-reveal="160">Cartagena de Indias</p>
        <div class="cuenta" v-reveal="180">
          <div v-for="u in unidades" :key="u.k">
            <span class="num cinzel">{{ String(restante[u.k]).padStart(2, '0') }}</span>
            <span class="lbl">{{ u.l }}</span>
          </div>
        </div>
      </div>
    </div>
    <Horizonte fondo="#eeebda" calesa class="hz" />
  </section>
</template>

<script setup>
import { reactive, onMounted, onUnmounted } from 'vue'
import Olas from './Olas.vue'
import Palmera from './Palmera.vue'
import Gaviotas from './Gaviotas.vue'
import Mariposas from './Mariposas.vue'
import Ornamento from './Ornamento.vue'
import Horizonte from './Horizonte.vue'
import Acuarelado from './Acuarelado.vue'
import Fuegos from './Fuegos.vue'
import { evento } from '../data/evento.js'
import { acuarelas } from '../data/acuarelas.js'
import { foto } from '../data/fotos.js'

const unidades = [{ k: 'd', l: 'Días' }, { k: 'h', l: 'Horas' }, { k: 'm', l: 'Min' }, { k: 's', l: 'Seg' }]
const meta = new Date(evento.fechaISO).getTime()
const restante = reactive({ d: 0, h: 0, m: 0, s: 0 })
function tick() {
  const t = Math.max(0, meta - Date.now()) / 1000
  restante.d = Math.floor(t / 86400)
  restante.h = Math.floor((t % 86400) / 3600)
  restante.m = Math.floor((t % 3600) / 60)
  restante.s = Math.floor(t % 60)
}
let id
onMounted(() => { tick(); id = setInterval(tick, 1000) })
onUnmounted(() => clearInterval(id))
</script>

<style scoped>
.portada { position: relative; width: 100%; aspect-ratio: 1176 / 1000; min-height: 360px; color: #f3efe2; overflow: hidden; background: #3c4535; }
.foto { position: absolute; left: 0; top: -12%; width: 100%; height: 124%; object-fit: cover; object-position: 50% 22%; animation: acercar 14s ease-out both; }
@keyframes acercar { from { scale: 1.12; } }
.velo { position: absolute; inset: 0; background: linear-gradient(180deg, rgba(52,62,44,.80), rgba(48,58,40,.70) 70%, rgba(48,58,40,.55)); }
.sol {
  position: absolute; width: 70%; aspect-ratio: 1; right: -25%; top: -35%; border-radius: 50%; pointer-events: none;
  background: radial-gradient(closest-side, rgba(255, 226, 160, .32), rgba(255, 226, 160, .08) 55%, transparent);
  animation: sol 9s ease-in-out infinite alternate; mix-blend-mode: screen;
}
@keyframes sol { from { transform: translate(0, 0) scale(1); opacity: .7; } to { transform: translate(-6%, 4%) scale(1.12); opacity: 1; } }
.aves { color: rgba(243, 239, 226, .7); }
.fuegos-portada { z-index: 1; }
.marco {
  position: absolute; inset: 4.2% 4% 13%; border: 1px solid rgba(243,239,226,.55); border-radius: 26px; z-index: 2;
  display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 10px;
}
.marco .monograma { width: 44px; color: #f3efe2; }
.lugar { font-size: 9.5px; letter-spacing: .14em; text-transform: uppercase; margin-top: 6px; }
.nombres { margin: 10px 0 0; font-weight: 400; display: flex; flex-direction: column; align-items: center; }
.nombres .cinzel { font-size: clamp(32px, 10vw, 46px); letter-spacing: .05em; line-height: 1; text-transform: uppercase; }
.y { font-size: clamp(30px, 9vw, 40px); line-height: .9; margin: 2px 0 4px; }
.nos { font-size: 13px; letter-spacing: .16em; text-transform: uppercase; font-weight: 500; margin-top: 12px; }
.olas-portada { position: absolute; left: 0; right: 0; bottom: 0; z-index: 3; }

.historia { position: relative; background: var(--claro); padding: 14px var(--pad) 36px; overflow: hidden; }
.palma { color: rgba(42, 42, 30, .07); }
.historia-grid { position: relative; z-index: 2; }
/* ventana en arco con flores agrupadas alrededor */
.retrato { position: relative; width: 72%; max-width: 320px; margin: 30px auto 46px; }
.foto-h { position: relative; z-index: 1; display: block; width: 100%; height: auto; border: 6px solid #fbf9f3; border-radius: 140px 140px 16px 16px; box-shadow: 0 24px 36px -24px rgba(0,0,0,.55); }
.sombra-color { position: absolute; inset: 0; transform: translate(12px, 12px); border-radius: 140px 140px 16px 16px; background: var(--salvia); }
.marco-arco { position: absolute; inset: -11px; z-index: 0; border: 1px solid rgba(201, 169, 106, .85); border-radius: 152px 152px 24px 24px; }
.flores-arco, .flores-pie, .farol-arco { position: absolute; z-index: 3; pointer-events: none; }
.flores-arco img, .flores-pie img, .farol-arco img { display: block; width: 100%; height: auto; }
/* buganvilla cayendo por el hombro izquierdo del arco */
.flores-arco { top: -3%; left: -17%; width: 84%; }
.flores-arco img { transform-origin: 6% 6%; rotate: -9deg; animation: brisa-h 6s ease-in-out infinite alternate; filter: drop-shadow(0 6px 6px rgba(60, 20, 40, .18)); }
/* ramo de orquídeas en la esquina de abajo, sobre la sombra verde */
.flores-pie { right: -13%; bottom: -9%; width: 60%; }
.flores-pie img { transform-origin: 70% 90%; scale: -1 1; animation: brisa-h 7s ease-in-out infinite alternate-reverse; filter: drop-shadow(0 6px 8px rgba(40, 40, 20, .2)); }
/* farol colgado al lado izquierdo, debajo de la buganvilla (como un balcón de Cartagena) */
.farol-arco { display: none; z-index: 0; top: 30%; } /* en celular no cabe al lado del arco */
.farol-arco img { scale: -1 1; transform-origin: 80% 0; animation: vaiven-h 4.5s ease-in-out infinite alternate; }
@keyframes brisa-h { from { transform: rotate(-1.4deg); } to { transform: rotate(1.6deg) translateY(2px); } }
@keyframes vaiven-h { from { transform: rotate(-3deg); } to { transform: rotate(3deg); } }
@media (prefers-reduced-motion: reduce) { .flores-arco img, .flores-pie img, .farol-arco img { animation: none; } }
.relato { text-align: center; }
.hz { margin: 6px calc(var(--pad) * -1) 0 0; }
@media (min-width: 900px) { .orn-h { margin-left: 0; } }
.titulo-h { font-size: 36px; color: var(--tinta); margin: 0 0 14px; }
.relato p { font-size: 14px; line-height: 1.6; color: #3d3d33; }
.relato p + p { margin-top: 12px; }

.fecha-s { position: relative; background: var(--crema); padding: 24px var(--pad) 0 0; overflow: hidden; color: var(--tinta); }
.fecha-grid { position: relative; display: grid; grid-template-columns: 42% 1fr; align-items: center; }
.calle { width: 100%; mix-blend-mode: multiply; }
.texto-fecha { text-align: center; padding: 0 6px; display: flex; flex-direction: column; align-items: center; }
.cuenta { width: 100%; }
.dia { font-size: 11px; letter-spacing: .14em; text-transform: uppercase; font-weight: 500; }
.fecha { font-size: clamp(17px, 5vw, 21px); font-weight: 700; text-transform: uppercase; margin-top: 4px; line-height: 1.12; letter-spacing: .02em; }
.ciudad { font-size: 26px; margin-top: 4px; }
.cuenta { display: grid; grid-template-columns: repeat(4, 1fr); margin-top: 14px; padding: 10px 0; border-top: 1px solid var(--linea); border-bottom: 1px solid var(--linea); }
.num { display: block; font-size: 21px; font-weight: 600; line-height: 1.1; font-variant-numeric: tabular-nums; }
.lbl { font-size: 8.5px; letter-spacing: .1em; text-transform: uppercase; font-weight: 500; }

@media (min-width: 900px) {
  .portada { aspect-ratio: auto; height: 100svh; min-height: 640px; }
  .foto { object-position: 50% 30%; }
  .velo { background: linear-gradient(180deg, rgba(46,56,38,.88), rgba(44,54,36,.80) 70%, rgba(44,54,36,.7)); }
  .sol { opacity: .55; }
  .marco { inset: 40px 48px 110px; border-radius: 40px; }
  .marco .monograma { width: 74px; }
  .lugar, .nos { font-size: 13px; letter-spacing: .24em; }
  .nos { font-size: 19px; }
  .nombres .cinzel { font-size: clamp(64px, 7vw, 104px); }
  .y { font-size: 76px; }
  .historia { padding: 40px 40px 80px; }
  .historia-grid { display: grid; grid-template-columns: 1fr 1.25fr; gap: 80px; align-items: center; max-width: 1020px; }
  .retrato { width: 100%; max-width: 380px; margin: 40px 0; justify-self: end; }
  .foto-h, .sombra-color { border-radius: 190px 190px 20px 20px; }
  .foto-h { border-width: 8px; }
  .marco-arco { inset: -14px; border-radius: 204px 204px 28px 28px; }
  .sombra-color { transform: translate(18px, 18px); }
  .farol-arco { display: block; width: 60px; left: -21%; }
  .flores-arco { left: -19%; }
  .flores-pie { right: -13%; width: 56%; }
  .relato { text-align: left; }
  .titulo-h { font-size: 58px; margin-bottom: 22px; }
  .relato p { font-size: 17px; line-height: 1.65; }
  .relato p + p { margin-top: 16px; }
  .fecha-s { padding: 60px 40px 0; }
  .hz { margin: 30px -40px 0; }
  .fecha-grid { grid-template-columns: 1fr 1.1fr; gap: 60px; max-width: 1000px; }
  .calle { max-width: 400px; justify-self: end; }
  .texto-fecha { padding: 0; width: 100%; max-width: 480px; justify-self: center; }
  .dia { font-size: 15px; }
  .fecha { font-size: 40px; }
  .ciudad { font-size: 48px; }
  .cuenta { margin-top: 26px; padding: 20px 0; }
  .num { font-size: 42px; }
  .lbl { font-size: 12px; }
}
</style>
