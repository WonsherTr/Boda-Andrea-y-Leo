<template>
  <!-- Bienvenida: tarjeta de dos puertas (gatefold) en el papel verde del sobre, con relieve de buganvillas
       y del horizonte de Cartagena, cerrada con el sello de cera. Al tocar el sello las puertas se abren
       y aparece la tarjeta marfil con la foto en arco y el mensaje (idea del ejemplo que mandó Andrea).
       La versión anterior (sobre con carta) quedó guardada en SobreCarta.vue. -->
  <div class="escena" :class="['f-' + fase, { estatica }]" role="dialog" aria-label="Invitación de Andrea y Leonardo">
    <div class="lavados" aria-hidden="true"><i class="m1" /><i class="m2" /><i class="m3" /></div>
    <img class="esquina e1" :src="'./img/arte/buganvilla.webp'" alt="" aria-hidden="true" />
    <img class="esquina e2" :src="'./img/arte/buganvilla.webp'" alt="" aria-hidden="true" />
    <span v-for="p in petalos" :key="p.i" class="petalo" :style="p.estilo" aria-hidden="true" />

    <p class="para">
      <span class="pequeno">{{ invitado.nombre ? 'Invitación para' : 'Tienes una invitación' }}</span>
      <span class="nombre cinzel" v-if="invitado.nombre">{{ invitado.nombre }}</span>
    </p>

    <div class="tarjeta">
      <!-- interior marfil: foto y mensaje -->
      <div class="interior">
        <div class="contenido">
          <p class="nos script">¡Nos casamos!</p>
          <div class="arco"><img v-bind="foto(evento.bienvenida.foto)" sizes="(min-width: 900px) 300px, 50vw" alt="Andrea y Leonardo en una puerta colonial de Cartagena" decoding="async" /></div>
          <img class="guirnalda" :src="'./img/arte/guirnalda.webp'" alt="" aria-hidden="true" decoding="async" />
          <p class="nombres script">{{ evento.novios.ella }} <span>&amp;</span> {{ evento.novios.el }}</p>
          <p class="mensaje">{{ evento.bienvenida.mensaje }}</p>
          <p class="fecha cinzel">08 · 05 · 2027</p>
          <p class="lugar">Cartagena de Indias</p>
          <button class="continuar" @click="continuar" :tabindex="fase === 'listo' ? 0 : -1">Ver invitación</button>
        </div>
        <div class="luz" aria-hidden="true" />
      </div>

      <!-- las dos puertas -->
      <div class="hoja izq" aria-hidden="true"><div class="cara frente" /><div class="cara dorso" /></div>
      <div class="hoja der" aria-hidden="true"><div class="cara frente" /><div class="cara dorso" /></div>

      <!-- sello: se quiebra en dos mitades y suelta astillas de cera -->
      <button class="sello" @click="abrir" :disabled="fase !== 'cerrado'" aria-label="Abrir la invitación">
        <span class="anillo" aria-hidden="true" />
        <span class="mitad-sello izq" aria-hidden="true" />
        <span class="mitad-sello der" aria-hidden="true" />
        <span v-for="a in astillas" :key="a.i" class="astilla" :style="a.estilo" aria-hidden="true" />
      </button>

      <!-- mano que muestra dónde tocar -->
      <svg class="mano" viewBox="0 0 60 70" aria-hidden="true">
        <path d="M24 34 V8 a4 4 0 0 1 8 0 V30 M32 28 a4 4 0 0 1 8 0 v6 M40 30 a4 4 0 0 1 8 0 v5 M48 33 a4 4 0 0 1 8 0 v12 c0 13 -7 21 -18 21 h-5 c-7 0 -11 -4 -14 -9 l-9 -14 a3.5 3.5 0 0 1 6 -4 l7 7 Z" />
      </svg>
    </div>

    <p class="pista" aria-hidden="true">Toca el sello para abrir</p>
    <button v-if="fase !== 'cerrado' && fase !== 'saliendo'" class="saltar" @click="saltar">Saltar animación</button>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { invitado } from '../data/invitado.js'
import { evento } from '../data/evento.js'
import { foto } from '../data/fotos.js'

const emit = defineEmits(['abrir', 'abierto', 'saltar'])
// cerrado → sello → abre → revela → listo → saliendo
const fase = ref('cerrado')
const estatica = ref(false) // sólo para capturas en desarrollo
const reducido = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const astillas = Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2 + 0.3
  const d = 40 + (i % 3) * 18
  return { i, estilo: { '--x': `${Math.cos(a) * d}px`, '--y': `${Math.sin(a) * d + 30}px`, '--r': `${(i * 67) % 360}deg`, '--s': (0.5 + (i % 3) * 0.3).toFixed(2) } }
})
// pétalos de buganvilla que caen al abrir la tarjeta
const petalos = Array.from({ length: 12 }, (_, i) => ({
  i,
  estilo: {
    left: `${(i * 37 + 7) % 100}%`,
    '--d': `${7 + (i % 4) * 1.6}s`,
    '--t': `${1.4 + (i % 6) * 0.9}s`,
    '--x': `${((i % 5) - 2) * 26}px`,
    '--s': (0.7 + (i % 3) * 0.25).toFixed(2),
    '--c': ['#d6337a', '#e0559a', '#c42a6c', '#ea6fae'][i % 4],
  },
}))

const tiempos = []
function luego(ms, f) { tiempos.push(setTimeout(f, ms)) }

function abrir() {
  if (fase.value !== 'cerrado') return
  emit('abrir') // arranca la música (necesita el toque del invitado)
  try { navigator.vibrate?.(12) } catch (e) {}
  if (reducido) { fase.value = 'listo'; return }
  fase.value = 'sello'                         // el sello se quiebra
  luego(500, () => (fase.value = 'abre'))      // las puertas se abren despacio
  luego(1900, () => (fase.value = 'revela'))   // aparecen foto, flores, nombres y mensaje
  luego(5600, () => (fase.value = 'listo'))    // botón para entrar
  luego(14000, continuar)                      // si no toca nada, entra solo
}
function continuar() {
  if (fase.value === 'saliendo') return
  tiempos.forEach(clearTimeout)
  fase.value = 'saliendo'
  setTimeout(() => emit('abierto'), 950)
}
function saltar() {
  tiempos.forEach(clearTimeout)
  fase.value = 'saliendo'
  emit('saltar')
  setTimeout(() => emit('abierto'), 400)
}

onMounted(() => {
  document.body.classList.add('bloqueado')
  // sólo en desarrollo: #tarjeta-abierta muestra la tarjeta ya abierta (para capturas)
  if (import.meta.env.DEV && location.hash === '#tarjeta-abierta') { estatica.value = true; fase.value = 'listo' }
})
</script>

<style scoped>
/* ── mesa de papel claro con acuarela ── */
.escena {
  position: fixed; inset: 0; z-index: 50;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: clamp(10px, 2.2svh, 18px);
  padding: 20px 16px;
  background: #f3eedf; color: var(--tinta); overflow: hidden;
  transition: opacity 1s var(--ease);
}
.escena.f-saliendo { opacity: 0; pointer-events: none; }
.lavados { position: absolute; inset: -10%; pointer-events: none; opacity: .85; }
.lavados i { position: absolute; display: block; border-radius: 46% 54% 58% 42% / 52% 40% 60% 48%; animation: deriva 16s ease-in-out infinite alternate; }
.m1 { width: 70vmax; height: 52vmax; left: -22%; top: -14%; background: radial-gradient(closest-side, rgba(124,139,106,.26), rgba(124,139,106,.1) 60%, transparent); }
.m2 { width: 60vmax; height: 46vmax; right: -24%; top: 30%; background: radial-gradient(closest-side, rgba(214,168,92,.22), rgba(214,168,92,.08) 62%, transparent); animation-duration: 19s; animation-delay: -6s; }
.m3 { width: 54vmax; height: 40vmax; left: -10%; bottom: -16%; background: radial-gradient(closest-side, rgba(190,120,136,.18), rgba(190,120,136,.06) 60%, transparent); animation-duration: 22s; animation-delay: -11s; }
@keyframes deriva { to { transform: translate(4%, 3%) rotate(8deg) scale(1.08); } }

/* buganvillas en las esquinas, como las flores del ejemplo */
.esquina { position: absolute; width: min(44vw, 300px); pointer-events: none; animation: brisa 6s ease-in-out infinite alternate; }
.e1 { left: -3%; top: -1.5%; transform-origin: 6% 6%; }
.e2 { right: -4%; bottom: 0; transform-origin: 94% 94%; scale: -1 -1; animation-delay: -3s; }
@keyframes brisa { from { rotate: -1.5deg; } to { rotate: 1.5deg; } }

.para { position: relative; z-index: 1; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 4px; min-height: 40px; transition: opacity .5s; }
.para .pequeno { font-size: 10px; letter-spacing: .3em; color: var(--gris); text-transform: uppercase; }
.para .nombre { font-size: 18px; letter-spacing: .06em; line-height: 1.2; }
.escena:not(.f-cerrado) .para, .escena:not(.f-cerrado) .pista { opacity: 0; animation: none; }

/* ── tarjeta: 5 × 7 ── */
.tarjeta {
  /* alto limitado también por el ancho (84vw × 7/5) para no deformar la tarjeta en teléfonos angostos */
  --h: min(70svh, 640px, 117.6vw);
  position: relative; z-index: 2; height: var(--h); aspect-ratio: 5 / 7;
  perspective: 1700px;
  animation: entrada 1.2s var(--ease) both;
  transition: transform 1.4s cubic-bezier(.3, .7, .3, 1), opacity .9s;
}
@supports not (height: 1svh) { .tarjeta { --h: min(70vh, 640px, 117.6vw); } }
.tarjeta::after { content: ''; position: absolute; left: 5%; right: 5%; bottom: -3%; height: 5%; z-index: -1; background: radial-gradient(closest-side, rgba(60,52,30,.35), transparent); filter: blur(6px); }
@keyframes entrada { from { opacity: 0; translate: 0 24px; } }
/* al abrirse se aleja un poco para que se vean las puertas abiertas a los lados */
.f-abre .tarjeta, .f-revela .tarjeta, .f-listo .tarjeta { transform: scale(.9); }
.f-saliendo .tarjeta { transform: scale(1.08); opacity: 0; transition-duration: 1s; }

/* interior marfil (se mide en unidades de su propio tamaño: igual en todos los teléfonos) */
.interior {
  position: absolute; inset: 0; z-index: 1; container-type: size;
  background: radial-gradient(120% 90% at 50% 40%, #fffdf8, #f8f3e6 70%, #efe7d4);
  border-radius: 3px; box-shadow: 0 18px 36px -18px rgba(60,52,30,.45), inset 0 0 0 1px rgba(0,0,0,.05);
  overflow: hidden;
}
.interior::before { content: ''; position: absolute; inset: 2.4cqw; border: 1px solid rgba(124,139,106,.5); pointer-events: none; }
.contenido { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 6cqh 7cqw 0; }
.luz { position: absolute; inset: 0; background: radial-gradient(70% 55% at 50% 45%, #fff, rgba(255,255,255,.85) 45%, rgba(255,250,240,0) 80%); pointer-events: none; }
.nos { font-size: 7.4cqh; line-height: 1; color: var(--salvia-osc); }
.arco {
  position: relative; width: 50cqw; aspect-ratio: 4 / 5; margin-top: 2cqh;
  border-radius: 999px 999px 4px 4px; overflow: hidden;
  box-shadow: 0 0 0 1.2cqw #fffdf8, 0 0 0 calc(1.2cqw + 1px) rgba(201,164,90,.7), 0 12px 22px -12px rgba(60,52,30,.55);
}
.arco img { width: 100%; height: 100%; object-fit: cover; object-position: 50% 32%; display: block; }
.guirnalda { width: 78cqw; margin-top: -8.5cqh; position: relative; transform-origin: 50% 20%; }
.nombres { font-size: 7.6cqh; line-height: 1.05; margin-top: -1cqh; color: var(--tinta); white-space: nowrap; }
.nombres span { color: var(--salvia); }
.mensaje { font-size: 2.3cqh; line-height: 1.4; color: var(--gris); max-width: 78cqw; margin-top: 1cqh; font-style: italic; }
.fecha { font-size: 2.9cqh; letter-spacing: .22em; margin-top: 1.6cqh; font-weight: 600; }
.lugar { font-size: 2cqh; letter-spacing: .26em; text-transform: uppercase; color: var(--salvia-osc); margin-top: .6cqh; }
.continuar {
  margin-top: auto; margin-bottom: 5cqh; border: 0; border-radius: 999px; padding: 1.6cqh 7cqw;
  background: var(--salvia); color: #fff; font-size: 2.4cqh; letter-spacing: .1em; text-transform: uppercase;
  box-shadow: 0 8px 18px -10px rgba(60,70,40,.8);
}

/* estado inicial de lo que se revela */
.nos, .mensaje, .fecha, .lugar { opacity: 0; translate: 0 8px; }
.arco { clip-path: inset(100% 0 0 0 round 999px 999px 4px 4px); }
.arco img { scale: 1.18; }
.guirnalda { opacity: 0; scale: .55; }
.nombres { clip-path: inset(-20% 100% -20% 0); }
.continuar { opacity: 0; translate: 0 10px; pointer-events: none; }

.f-revela .luz, .f-listo .luz, .f-saliendo .luz { opacity: 0; transition: opacity 1.4s var(--ease); }
.f-revela :is(.nos, .mensaje, .fecha, .lugar), .f-listo :is(.nos, .mensaje, .fecha, .lugar), .f-saliendo :is(.nos, .mensaje, .fecha, .lugar) { opacity: 1; translate: 0 0; transition: opacity 1s var(--ease), translate 1s var(--ease); }
.f-revela .mensaje { transition-delay: 2.6s; }
.f-revela .fecha { transition-delay: 3s; }
.f-revela .lugar { transition-delay: 3.3s; }
.f-revela .arco, .f-listo .arco, .f-saliendo .arco { clip-path: inset(0 0 0 0 round 999px 999px 4px 4px); transition: clip-path 1.5s cubic-bezier(.3, .6, .3, 1) .4s; }
.f-revela .arco img, .f-listo .arco img, .f-saliendo .arco img { scale: 1; transition: scale 4s cubic-bezier(.2, .6, .3, 1) .4s; }
.f-revela .guirnalda, .f-listo .guirnalda, .f-saliendo .guirnalda { opacity: 1; scale: 1; transition: opacity 1s var(--ease) 1.4s, scale 1.4s cubic-bezier(.3, 1.4, .5, 1) 1.4s; }
.f-listo .guirnalda { animation: mecer 4s ease-in-out infinite alternate; }
@keyframes mecer { from { rotate: -1deg; } to { rotate: 1deg; } }
/* los nombres se escriben de izquierda a derecha */
.f-revela .nombres, .f-listo .nombres, .f-saliendo .nombres { clip-path: inset(-20% 0 -20% 0); transition: clip-path 1.8s cubic-bezier(.45, .1, .35, 1) 2s; }
.f-listo .continuar { opacity: 1; translate: 0 0; pointer-events: auto; transition: opacity .8s, translate .8s; animation: latido 2.4s ease-in-out .8s infinite; }
@keyframes latido { 50% { box-shadow: 0 8px 18px -10px rgba(60,70,40,.8), 0 0 0 7px rgba(124,139,106,.18); } }

/* ── puertas de la tarjeta ── */
.hoja { position: absolute; top: 0; bottom: 0; width: 50%; z-index: 2; transform-style: preserve-3d; will-change: transform; }
.hoja.izq { left: 0; transform-origin: left center; }
.hoja.der { right: 0; transform-origin: right center; }
.cara { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; background-size: 100% 100%; }
.izq .frente { background-image: url(/img/arte/tarjeta-izq.webp); border-radius: 3px 0 0 3px; box-shadow: inset -1px 0 0 rgba(0,0,0,.25); }
.der .frente { background-image: url(/img/arte/tarjeta-der.webp); border-radius: 0 3px 3px 0; box-shadow: inset 1px 0 0 rgba(255,255,255,.12); }
.dorso { transform: rotateY(180deg); background: linear-gradient(90deg, #5a6140, #687049); }
.izq .dorso { border-radius: 0 3px 3px 0; box-shadow: inset 6px 0 14px -6px rgba(0,0,0,.35); }
.der .dorso { border-radius: 3px 0 0 3px; box-shadow: inset -6px 0 14px -6px rgba(0,0,0,.35); }
/* se abren como una tarjeta de verdad: un pequeño tirón y luego del todo */
.escena:is(.f-abre, .f-revela, .f-listo, .f-saliendo) .izq { animation: abrir-izq 1.9s cubic-bezier(.5, 0, .2, 1) forwards; }
.escena:is(.f-abre, .f-revela, .f-listo, .f-saliendo) .der { animation: abrir-der 1.9s cubic-bezier(.5, 0, .2, 1) .08s forwards; }
@keyframes abrir-izq { 0% { transform: rotateY(0); } 14% { transform: rotateY(-10deg); } 22% { transform: rotateY(-8deg); } 100% { transform: rotateY(-158deg); } }
@keyframes abrir-der { 0% { transform: rotateY(0); } 14% { transform: rotateY(10deg); } 22% { transform: rotateY(8deg); } 100% { transform: rotateY(158deg); } }

/* ── sello de cera ── */
.sello { position: absolute; left: 50%; top: 50%; width: 30%; aspect-ratio: 1; z-index: 4; transform: translate(-50%, -50%); border: 0; padding: 0; background: none; border-radius: 50%; -webkit-tap-highlight-color: transparent; transition: transform .45s var(--ease); }
.f-cerrado .sello:hover { transform: translate(-50%, -50%) scale(1.05); }
.f-cerrado .sello:active { transform: translate(-50%, -50%) scale(.94); }
.sello:focus-visible { outline: 2px solid var(--oro); outline-offset: 4px; }
.mitad-sello { position: absolute; inset: 0; background: url(/img/sello.webp) center / contain no-repeat; transition: transform 1s cubic-bezier(.3, .6, .3, 1) .1s, opacity .6s .4s; will-change: transform; }
.mitad-sello.izq { clip-path: polygon(0 0, 53% 0, 47% 28%, 55% 50%, 45% 73%, 52% 100%, 0 100%); }
.mitad-sello.der { clip-path: polygon(53% 0, 100% 0, 100% 100%, 52% 100%, 45% 73%, 55% 50%, 47% 28%); }
.escena:not(.f-cerrado) .mitad-sello.izq { transform: translate(-60%, 40%) rotate(-34deg); opacity: 0; }
.escena:not(.f-cerrado) .mitad-sello.der { transform: translate(60%, 50%) rotate(28deg); opacity: 0; }
.escena:not(.f-cerrado) .sello { pointer-events: none; }
.astilla { position: absolute; left: 50%; top: 50%; width: 7px; height: 5px; border-radius: 40% 60% 50% 30%; background: #b98a3c; opacity: 0; scale: var(--s); }
.escena:not(.f-cerrado) .astilla { animation: astilla .9s cubic-bezier(.2, .6, .3, 1) forwards; }
@keyframes astilla { 0% { opacity: 1; transform: translate(-50%, -50%); } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(var(--r)); } }
.anillo { position: absolute; inset: 2%; border-radius: 50%; pointer-events: none; box-shadow: 0 0 0 1px rgba(233, 207, 138, .85); animation: pulso 2.4s ease-out infinite; }
.escena:not(.f-cerrado) .anillo { display: none; }
@keyframes pulso { 0% { transform: scale(.95); opacity: 1; } 100% { transform: scale(1.45); opacity: 0; } }

/* mano que enseña a tocar el sello */
.mano {
  position: absolute; left: 56%; top: 56%; width: 17%; z-index: 5; pointer-events: none;
  fill: rgba(250, 248, 243, .92); stroke: #2a2a1e; stroke-width: 2.4; stroke-linejoin: round; stroke-linecap: round;
  transform-origin: 30% 10%; rotate: -24deg;
  animation: tocar 2.4s ease-in-out 1.4s infinite; opacity: 0;
}
@keyframes tocar {
  0% { opacity: 0; transform: translate(30%, 30%); }
  20% { opacity: .95; transform: translate(0, 0); }
  32% { transform: translate(-4%, -4%) scale(.9); }
  44% { transform: translate(0, 0) scale(1); }
  80% { opacity: .95; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(30%, 30%); }
}
.escena:not(.f-cerrado) .mano { animation: none; opacity: 0; }

/* pétalos de buganvilla cayendo (sólo cuando la tarjeta ya se abrió) */
.petalo { position: absolute; top: -4%; width: 9px; height: 7px; border-radius: 60% 40% 55% 45%; background: var(--c); opacity: 0; scale: var(--s); pointer-events: none; z-index: 3; }
.escena:is(.f-revela, .f-listo) .petalo { animation: caer var(--d) linear var(--t) infinite; }
@keyframes caer {
  0% { opacity: 0; transform: translate(0, 0) rotate(0); }
  10% { opacity: .9; }
  100% { opacity: 0; transform: translate(var(--x), 108svh) rotate(540deg); }
}

.pista { position: relative; z-index: 1; font-size: 10px; letter-spacing: .3em; text-transform: uppercase; color: var(--gris); transition: opacity .4s; animation: respira 2.6s ease-in-out infinite; }
@keyframes respira { 50% { opacity: .45; } }
.saltar { position: absolute; right: 16px; bottom: max(16px, env(safe-area-inset-bottom)); border: 0; background: none; color: rgba(42,42,30,.6); font-size: 11px; letter-spacing: .12em; text-decoration: underline; text-underline-offset: 3px; z-index: 9; }

/* teléfonos en horizontal: sin textos arriba/abajo para que quepa la tarjeta */
@media (max-height: 500px) { .para, .pista { display: none; } .tarjeta { --h: 88svh; } .esquina { width: 26vw; } }
@media (prefers-reduced-motion: reduce) { .lavados i, .esquina, .petalo { animation: none !important; } }
.estatica, .estatica * { animation-duration: 0s !important; animation-delay: 0s !important; transition: none !important; }
</style>
