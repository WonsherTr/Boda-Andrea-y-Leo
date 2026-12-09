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
    <Adorno tipo="buganvilla" lado="izq" />
    <Adorno tipo="farol" lado="der" class="farol-h" />
    <Mariposas :cantidad="2" />
    <div class="historia-grid ancho">
      <div class="retrato" v-reveal v-parallax="0.04">
        <span class="sombra-color" aria-hidden="true" />
        <img v-bind="foto(evento.historia.foto)" sizes="(min-width: 900px) 380px, min(74vw, 320px)" width="460" height="597" alt="Andrea y Leonardo bailando en una calle de Cartagena" loading="lazy" />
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
import Adorno from './Adorno.vue'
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
.farol-h { top: 46%; }
.retrato { position: relative; width: 74%; max-width: 320px; margin: 0 auto 30px; }
.retrato img { position: relative; width: 100%; height: auto; border-radius: 140px 140px 16px 16px; box-shadow: 0 22px 34px -24px rgba(0,0,0,.6); }
.sombra-color { position: absolute; inset: 0; transform: translate(12px, 12px); border-radius: 140px 140px 16px 16px; background: var(--salvia); }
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
  .retrato { width: 100%; max-width: 380px; margin: 0; justify-self: end; }
  .retrato img, .sombra-color { border-radius: 190px 190px 20px 20px; }
  .sombra-color { transform: translate(18px, 18px); }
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
