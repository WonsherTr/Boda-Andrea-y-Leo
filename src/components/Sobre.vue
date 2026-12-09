<template>
  <div class="escena" :class="'f-' + fase" role="dialog" aria-label="Invitación cerrada" @pointermove="seguir" @pointerleave="soltar">
    <!-- mesa de papel con manchas de acuarela que se mueven despacio -->
    <div class="lavados" aria-hidden="true"><i class="m1" /><i class="m2" /><i class="m3" /><i class="m4" /></div>
    <!-- flores en relieve sobre el papel y orquídeas en acuarela en las esquinas -->
    <img class="relieve r1" :src="'./img/arte/relieve-flores.webp'" alt="" aria-hidden="true" />
    <img class="relieve r2" :src="'./img/arte/relieve-flores.webp'" alt="" aria-hidden="true" />
    <img class="orquideas o1" :src="'./img/arte/orquideas.webp'" alt="" aria-hidden="true" />
    <img class="orquideas o2" :src="'./img/arte/orquideas.webp'" alt="" aria-hidden="true" />
    <HojasCayendo :cantidad="12" :retraso="1" />
    <p class="para">
      <span class="pequeno">{{ invitado.nombre ? 'Invitación para' : 'Tienes una invitación' }}</span>
      <span class="nombre cinzel" :class="{ largo: invitado.nombre.length > 32 }" v-if="invitado.nombre">{{ invitado.nombre }}</span>
    </p>

    <!-- Sobre fotográfico del PDF, en capas para abrirlo como lo haría una persona -->
    <div class="sobre" ref="sobre">
      <div class="interior" />

      <!-- carta doblada por la mitad: sale del sobre y se despliega -->
      <div class="carta">
        <div class="mitad inferior">
          <p class="script y">&amp;</p>
          <p class="nombres cinzel">{{ evento.novios.el }}</p>
          <p class="fecha cinzel">8 de mayo de 2027</p>
          <p class="lugar script">Cartagena de Indias</p>
          <svg class="mini-ciudad" viewBox="0 0 200 50" aria-hidden="true">
            <g class="lavado-mini">
              <path d="M18 48 V29 H46 V48Z" fill="#e7c27a" />
              <path d="M86 48 V29 H114 V48Z M90 30 V17 H110 V30Z" fill="#dd9f7c" />
              <path d="M93 18 V11 L100 1 L107 11 V18Z" fill="#a9c3c6" />
              <path d="M138 48 V27 H182 V48Z" fill="#a9c3c6" />
              <path d="M166 16 Q175 4 184 16 V48 H166Z" fill="#e7c27a" />
              <ellipse cx="63" cy="29" rx="13" ry="6" fill="#93a77c" />
              <path d="M0 46 H200 V50 H0Z" fill="#cdb48a" />
            </g>
            <g fill="none" stroke="currentColor" stroke-width="1" stroke-linecap="round" stroke-linejoin="round">
              <path d="M0 48 H200" />
              <path d="M20 48 V30 H44 V48 M24 36 h6 v6 h-6z M34 36 h6 v6 h-6z" />
              <path d="M88 48 V30 H112 V48 M92 30 V18 H108 V30 M95 18 V12 H105 V18 M94 12 L100 2 L106 12 M96 48 v-7 a4 4 0 0 1 8 0 v7" />
              <circle cx="100" cy="24" r="3" />
              <path d="M140 48 V28 H176 V48 M170 28 V16 H180 V48 M168 16 Q175 6 182 16" />
              <path d="M62 48 Q64 38 63 30 M63 30 q-6 -2 -12 2 M63 30 q6 -2 12 2 M63 30 q-2 -5 -6 -7 M63 30 q2 -5 6 -7" />
            </g>
          </svg>
        </div>
        <div class="mitad superior">
          <div class="cara frente-sup">
            <span class="monograma" />
            <p class="pequeno">¡Nos casamos!</p>
            <p class="nombres cinzel">{{ evento.novios.ella }}</p>
          </div>
          <div class="cara dorso">
            <span class="monograma" />
            <p class="pequeno">8 · 5 · 2027</p>
          </div>
        </div>
      </div>

      <div class="frente" />
      <div class="sombra-solapa" />

      <div class="solapa">
        <div class="cara exterior" />
        <div class="cara interior-solapa" />
      </div>

      <!-- sello: se quiebra en dos mitades y suelta astillas de cera -->
      <button class="sello" @click="abrir" :disabled="fase !== 'cerrado'" aria-label="Abrir la invitación">
        <span class="anillo" aria-hidden="true" />
        <span class="mitad-sello izq" aria-hidden="true" />
        <span class="mitad-sello der" aria-hidden="true" />
        <span v-for="a in astillas" :key="a.i" class="astilla" :style="a.estilo" aria-hidden="true" />
      </button>

      <!-- brillo que sigue al cursor sobre el papel -->
      <span class="brillo" aria-hidden="true" />

      <!-- guante de novia que muestra dónde tocar -->
      <svg class="mano" viewBox="0 0 64 80" aria-hidden="true">
        <defs>
          <linearGradient id="guante-tela" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff"/><stop offset=".6" stop-color="#f7f3ea"/><stop offset="1" stop-color="#e4dccb"/></linearGradient>
          <radialGradient id="guante-perla" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#d9cdb4"/></radialGradient>
        </defs>
        <g stroke="#7d6a45" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">
          <path fill="url(#guante-tela)" d="M22 46 V10 C22 3 32 3 32 10 V33 C32 28 42 28 42 33 V36 C42 31 51 31 51 36 V39 C51 35 59 35 59 40 V52 C59 62 53 67 45 67 H34 C28 67 24 65 20 60 L10 49 C7 45 12 40 16 43 Z"/>
          <path fill="none" stroke="#c9b48a" stroke-width="1.2" d="M27 34 V50 M37 38 V52 M46 40 V53"/>
          <path fill="url(#guante-tela)" d="M21 61 Q40 57 59 59 L60 71 Q40 69 20 73 Z"/>
          <path fill="none" stroke="#c9a45a" stroke-width="1.3" d="M20.5 66 Q40 62.5 59.5 64.5"/>
          <path fill="#fff" stroke="#c9a45a" stroke-width="1.2" d="M20 73 a3 3 0 0 0 6 -.8 a3 3 0 0 0 6 -.6 a3 3 0 0 0 6 -.4 a3 3 0 0 0 6 -.2 a3 3 0 0 0 6 0 a3 3 0 0 0 6 .2 a3 3 0 0 0 4 .4"/>
        </g>
        <circle cx="40" cy="65" r="2.4" fill="url(#guante-perla)" stroke="#b59a63" stroke-width=".8"/>
      </svg>
    </div>

    <p class="pista" aria-hidden="true">Toca el sello para abrir</p>
    <button v-if="fase !== 'cerrado' && fase !== 'saliendo'" class="saltar" @click="saltar">Saltar animación</button>
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { invitado } from '../data/invitado.js'
import { evento } from '../data/evento.js'
import HojasCayendo from './HojasCayendo.vue'

const emit = defineEmits(['abrir', 'abierto', 'saltar'])
// cerrado → sello → solapa → saca → fuera → desdobla → leyendo → saliendo
const fase = ref('cerrado')
const reducido = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches
const astillas = Array.from({ length: 9 }, (_, i) => {
  const a = (i / 9) * Math.PI * 2 + 0.3
  const d = 40 + (i % 3) * 18
  return { i, estilo: { '--x': `${Math.cos(a) * d}px`, '--y': `${Math.sin(a) * d + 30}px`, '--r': `${(i * 67) % 360}deg`, '--s': (0.5 + (i % 3) * 0.3).toFixed(2) } }
})

const tiempos = []
function luego(ms, f) { tiempos.push(setTimeout(f, ms)) }

function abrir() {
  if (fase.value !== 'cerrado') return
  emit('abrir') // arranca la música (necesita el toque del invitado)
  try { navigator.vibrate?.(12) } catch (e) {}
  if (reducido) { fase.value = 'saliendo'; luego(300, () => emit('abierto')); return }
  fase.value = 'sello'                            // presiona y quiebra el sello, levanta el sobre
  luego(550, () => (fase.value = 'solapa'))       // levanta la solapa despacio
  luego(2300, () => (fase.value = 'saca'))        // empieza a sacar la carta
  luego(3500, () => (fase.value = 'fuera'))       // la saca del todo; el sobre se aparta
  luego(4500, () => (fase.value = 'desdobla'))    // despliega la carta
  luego(5900, () => (fase.value = 'leyendo'))
  luego(7200, () => (fase.value = 'saliendo'))    // transición hacia la puerta de Cartagena
  luego(8200, () => emit('abierto'))
}
function saltar() {
  tiempos.forEach(clearTimeout)
  fase.value = 'saliendo'
  emit('saltar')
  setTimeout(() => emit('abierto'), 400)
}

// el sobre se inclina hacia el cursor (o hacia donde se incline el celular), como si lo tuvieras en la mano
const sobre = ref(null)
let cuadro = 0
function inclinar(x, y) { // x, y entre -1 y 1
  if (fase.value !== 'cerrado' || reducido || !sobre.value) return
  cancelAnimationFrame(cuadro)
  cuadro = requestAnimationFrame(() => {
    const e = sobre.value?.style
    if (!e) return
    e.setProperty('--ry', (x * 11).toFixed(2) + 'deg')
    e.setProperty('--rx', (-y * 8).toFixed(2) + 'deg')
    e.setProperty('--tx', (x * 10).toFixed(1) + 'px')
    e.setProperty('--ty', (y * 8).toFixed(1) + 'px')
    e.setProperty('--gx', (50 + x * 40).toFixed(1) + '%')
    e.setProperty('--gy', (50 + y * 40).toFixed(1) + '%')
  })
}
function seguir(ev) {
  if (ev.pointerType !== 'mouse' || !sobre.value) return
  const r = sobre.value.getBoundingClientRect()
  const lim = (v) => Math.max(-1, Math.min(1, v))
  inclinar(lim((ev.clientX - (r.left + r.width / 2)) / (r.width * 1.1)), lim((ev.clientY - (r.top + r.height / 2)) / (r.height * .9)))
}
function soltar() { inclinar(0, 0) }
// Android: giroscopio sin pedir permiso (en iPhone exige un permiso, ahí no se usa)
let base = null
function girar(ev) {
  if (ev.beta == null || ev.gamma == null) return
  base ??= { b: ev.beta, g: ev.gamma }
  const lim = (v) => Math.max(-1, Math.min(1, v))
  inclinar(lim((ev.gamma - base.g) / 25), lim((ev.beta - base.b) / 25))
}
const conGiroscopio = typeof DeviceOrientationEvent !== 'undefined' && typeof DeviceOrientationEvent.requestPermission !== 'function' && matchMedia('(pointer: coarse)').matches

onMounted(() => {
  document.body.classList.add('bloqueado')
  if (conGiroscopio && !reducido) addEventListener('deviceorientation', girar)
})
onUnmounted(() => { removeEventListener('deviceorientation', girar); cancelAnimationFrame(cuadro) })
</script>

<style scoped>
/* ── mesa de papel claro con acuarela (nada de fondos negros) ── */
.escena {
  position: fixed; inset: 0; z-index: 50;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;
  padding: 24px 16px;
  background: #efe9d7;
  color: var(--tinta); overflow: hidden;
  transition: opacity 1s var(--ease);
}
.escena::after {
  /* grano del papel */
  content: ''; position: absolute; inset: 0; pointer-events: none; opacity: .22;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .55 0 0 0 0 .5 0 0 0 0 .4 0 0 0 .28 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23g)'/%3E%3C/svg%3E");
}
.escena.f-saliendo { opacity: 0; pointer-events: none; }

.lavados { position: absolute; inset: -10%; pointer-events: none; opacity: .85; }
.lavados i { position: absolute; display: block; border-radius: 46% 54% 58% 42% / 52% 40% 60% 48%; animation: deriva 16s ease-in-out infinite alternate; }
.m1 { width: 70vmax; height: 52vmax; left: -22%; top: -14%; background: radial-gradient(closest-side, rgba(124,139,106,.30), rgba(124,139,106,.12) 60%, transparent); }
.m2 { width: 60vmax; height: 46vmax; right: -24%; top: 30%; background: radial-gradient(closest-side, rgba(214,168,92,.26), rgba(214,168,92,.10) 62%, transparent); animation-duration: 19s; animation-delay: -6s; }
.m3 { width: 54vmax; height: 40vmax; left: -10%; bottom: -16%; background: radial-gradient(closest-side, rgba(190,120,136,.20), rgba(190,120,136,.07) 60%, transparent); animation-duration: 22s; animation-delay: -11s; }
.m4 { width: 46vmax; height: 34vmax; right: 6%; top: -12%; background: radial-gradient(closest-side, rgba(120,166,176,.22), rgba(120,166,176,.08) 60%, transparent); animation-duration: 18s; animation-delay: -3s; }
@keyframes deriva {
  from { transform: translate(0, 0) rotate(0deg) scale(1); }
  to { transform: translate(4%, 3%) rotate(8deg) scale(1.08); }
}
/* al abrir, la acuarela "florece" un poco más */

.para { position: relative; z-index: 4; text-align: center; display: flex; flex-direction: column; align-items: center; gap: 6px; min-height: 48px; transition: opacity .5s; }
/* "Tienes una invitación" más legible */
.para .pequeno { font-size: 12px; font-weight: 500; letter-spacing: .32em; text-transform: uppercase; color: #4a4838; text-shadow: 0 1px 0 rgba(255,255,255,.7); }
@media (min-width: 900px) { .para .pequeno { font-size: 14px; } .para .nombre { font-size: 24px; } }

/* adornos: relieve (gofrado) y orquídeas en las esquinas, con un vaivén muy suave */
.relieve, .orquideas { position: absolute; pointer-events: none; z-index: 0; }
.relieve { width: min(52vw, 340px); opacity: .9; }
.r1 { left: 0; top: 0; }
.r2 { right: 0; bottom: 0; transform: rotate(180deg); }
.orquideas { width: min(52vw, 420px); z-index: 0; animation: mecer-orq 7s ease-in-out infinite alternate; }
/* espejo sobre su propio centro (si no, se sale de la pantalla) */
.o1 { right: -4%; top: -1%; transform-origin: 50% 0; scale: -1 1; }
.o2 { left: -4%; bottom: -3%; transform-origin: 0 100%; animation-delay: -3.5s; }
@media (max-width: 600px) { .o1 { top: -2%; } .o2 { bottom: -5%; } }
@keyframes mecer-orq { from { rotate: -1.6deg; } to { rotate: 1.6deg; } }
.escena:not(.f-cerrado) .orquideas { opacity: .9; }
@media (max-height: 520px) { .relieve { width: 28vw; } .orquideas { width: 30vw; } }
@media (prefers-reduced-motion: reduce) { .orquideas { animation: none; } }
.para .nombre { font-size: 19px; letter-spacing: .06em; line-height: 1.2; color: var(--tinta); max-width: min(88vw, 560px); text-wrap: balance; }
/* nombres largos de la lista (p. ej. "Fausto Moreno, Alexandra Gutierrez y …"): un poco más pequeños en celular */
.para .nombre.largo { font-size: clamp(14px, 4.4vw, 19px); letter-spacing: .03em; }
.escena:not(.f-cerrado) .para, .escena:not(.f-cerrado) .pista { opacity: 0; animation: none; }

/* ── sobre: 900×1599 px ── */
.sobre {
  --h: min(72svh, 640px);
  position: relative; z-index: 1; height: var(--h); aspect-ratio: 900 / 1599; max-width: 86vw;
  perspective: 1800px; /* plano: así el orden de capas (z-index) se respeta en todos los navegadores */
  transition: transform 1s var(--ease);
  animation: entrada 1.2s var(--ease) both;
}
@supports not (height: 1svh) { .sobre { --h: min(72vh, 640px); } }
/* cerrado: el sobre sigue al cursor (variables puestas desde el script) */
.f-cerrado .sobre {
  transform: perspective(1400px) translate(var(--tx, 0), var(--ty, 0)) rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg));
  transition: transform .5s cubic-bezier(.2, .7, .3, 1);
}
.f-cerrado .sobre::after { translate: calc(var(--tx, 0px) * -1.4) calc(var(--ty, 0px) * -.6); }
/* reflejo de luz sobre el papel, se mueve con la inclinación */
.brillo {
  position: absolute; inset: 0; z-index: 5; pointer-events: none; mix-blend-mode: soft-light;
  background: radial-gradient(60% 45% at var(--gx, 50%) var(--gy, 40%), rgba(255,255,255,.55), transparent 70%);
  transition: opacity .6s;
}
.escena:not(.f-cerrado) .brillo { opacity: 0; }
/* en computador el cursor es un guante de novia */
@media (hover: hover) and (pointer: fine) {
  .escena { cursor: url(/img/guante.svg) 17 3, pointer; }
}
.sobre::after { content: ''; position: absolute; left: 4%; right: 4%; bottom: -2.5%; height: 5%; z-index: -1; background: radial-gradient(closest-side, rgba(60,52,30,.38), transparent); filter: blur(6px); transition: opacity .8s, translate 1.1s var(--ease); }
@keyframes entrada { from { opacity: 0; translate: 0 26px; } }
/* al tocarlo, el sobre se "levanta" y se inclina un poco hacia quien lo abre */
.escena:not(.f-cerrado) .sobre { animation: none; transform: rotateX(9deg) translateY(-6px) scale(1.02); }
.f-fuera .sobre, .f-desdobla .sobre, .f-leyendo .sobre, .f-saliendo .sobre { transform: none; }
.f-desdobla .sobre::after, .f-leyendo .sobre::after, .f-saliendo .sobre::after { opacity: 0; }

.interior, .frente, .cara { position: absolute; background-repeat: no-repeat; }
/* interior del sobre: forro claro con acuarela (antes se oscurecía y se veía negro) */
.interior {
  inset: 0; border-radius: 2px;
  background:
    linear-gradient(180deg, rgba(60,52,30,.16), transparent 30%),
    radial-gradient(60% 40% at 30% 30%, rgba(124,139,106,.28), transparent 70%),
    radial-gradient(50% 36% at 72% 48%, rgba(214,168,92,.24), transparent 70%),
    radial-gradient(40% 30% at 40% 70%, rgba(190,120,136,.16), transparent 70%),
    #f3eedd;
  box-shadow: inset 0 0 0 5px #6e7d55, inset 0 0 0 6px rgba(0,0,0,.08);
}
.frente { inset: 0; z-index: 3; background-image: url(/img/sobre-frente.jpg); background-size: 100% 100%; clip-path: polygon(0 27.8%, 50% 60.5%, 100% 27.8%, 100% 100%, 0 100%); }

/* mientras se saca la carta el sobre baja un poco (como cuando lo sostienes con la otra mano);
   luego queda debajo de la carta, sobre la mesa, en lugar de desaparecer */
.interior, .frente, .solapa, .sombra-solapa { transition: translate 1.1s cubic-bezier(.3, .7, .3, 1), opacity .9s, rotate 1.1s var(--ease); }
.f-saca :is(.interior, .frente, .solapa) { translate: 0 5%; }
.f-fuera :is(.interior, .frente, .solapa) { translate: 0 30%; }
.f-desdobla :is(.interior, .frente, .solapa),
.f-leyendo :is(.interior, .frente, .solapa),
.f-saliendo :is(.interior, .frente, .solapa) { translate: 0 68%; transition-duration: 1.4s; }
.f-saca .sobre::after { translate: 0 0; }
.f-fuera .sobre::after { translate: 0 30%; }

/* solapa: se levanta despacio, con una leve curva del papel */
.solapa { position: absolute; left: 0; right: 0; top: 0; height: 60.5%; z-index: 5; transform-origin: 50% 0; transform-style: preserve-3d; }
.cara { inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; clip-path: polygon(0 0, 100% 0, 100% 46%, 50% 100%, 0 46%); }
.exterior { background-image: url(/img/sobre-solapa.jpg); background-size: 100% calc(100% / .605); background-position: top; }
.interior-solapa {
  transform: rotateX(180deg);
  background:
    linear-gradient(0deg, rgba(60,52,30,.10), transparent 50%),
    radial-gradient(45% 40% at 35% 30%, rgba(124,139,106,.32), transparent 70%),
    radial-gradient(40% 36% at 68% 40%, rgba(120,166,176,.26), transparent 70%),
    radial-gradient(30% 30% at 50% 70%, rgba(214,168,92,.26), transparent 70%),
    #f3eedd;
}
.interior-solapa::after { content: ''; position: absolute; inset: 0; clip-path: inherit; box-shadow: inset 0 0 0 5px #6e7d55; }
.sombra-solapa { position: absolute; left: 0; right: 0; top: 0; height: 60.5%; z-index: 4; pointer-events: none; background: rgba(0,0,0,.22); clip-path: polygon(0 46%, 50% 100%, 100% 46%, 100% 48%, 50% 102.5%, 0 48%); filter: blur(3px); }
.escena:not(.f-cerrado) .sombra-solapa { opacity: 0; transition: opacity .4s .5s; }
.escena:not(.f-cerrado):not(.f-sello) .solapa { animation: levantar 1.7s cubic-bezier(.45, .05, .3, 1) forwards; }
@keyframes levantar {
  0% { transform: rotateX(0); }
  18% { transform: rotateX(14deg) skewX(-1.5deg); }   /* la uña levanta la punta */
  55% { transform: rotateX(95deg) skewX(1deg); }
  100% { transform: rotateX(178deg); z-index: 1; }
}
.f-saca .solapa, .f-fuera .solapa, .f-desdobla .solapa, .f-leyendo .solapa, .f-saliendo .solapa { z-index: 1; }

/* ── carta doblada ── */
.carta {
  position: absolute; left: 7%; right: 7%; top: 8%; height: 84%; z-index: 2;
  transform-style: preserve-3d; color: var(--tinta);
  transition: transform 1.2s cubic-bezier(.3, .7, .3, 1), opacity .9s;
}
.mitad { position: absolute; left: 0; right: 0; height: 50%; display: flex; flex-direction: column; align-items: center; text-align: center; padding: 0 8%; }
/* sombras con box-shadow (un filter aquí aplanaba el 3D y en iPhone la carta se veía negra) */
.inferior {
  top: 50%; justify-content: flex-start; padding-top: 2%; border-radius: 0 0 3px 3px;
  background: linear-gradient(180deg, rgba(90,80,50,.10), transparent 7%), var(--tarjeta);
  box-shadow: 0 0 0 1px rgba(0,0,0,.04), 0 10px 18px -12px rgba(60,52,30,.35);
  transition: box-shadow 1.2s;
}
.superior { top: 0; transform-origin: 50% 100%; transform-style: preserve-3d; transform: rotateX(-178deg); transition: transform 1.5s cubic-bezier(.45, .05, .25, 1); }
.superior .cara { clip-path: none; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; padding: 0 8% 4%; border-radius: 3px 3px 0 0; }
.frente-sup { background: var(--tarjeta); }
/* sombra del pliegue: se aclara a medida que la carta se abre */
.frente-sup::after { content: ''; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; background: linear-gradient(0deg, rgba(70,60,36,.30), transparent 55%); transition: opacity 1.5s; }
.dorso { transform: rotateX(180deg); justify-content: center !important; padding: 0 8% !important; background: linear-gradient(180deg, #efe8d3, #f6f1e1); box-shadow: inset 0 -10px 18px -12px rgba(0,0,0,.18), 0 2px 6px rgba(60,52,30,.18); }
.dorso .monograma { width: 30%; margin-bottom: 8px; }
.dorso .pequeno { letter-spacing: .34em; }
.inferior::before, .frente-sup::before { content: ''; position: absolute; left: 10px; right: 10px; border: 1px solid rgba(124,139,106,.45); pointer-events: none; }
.inferior::before { top: 0; bottom: 10px; border-top: 0; }
.frente-sup::before { top: 10px; bottom: 0; border-bottom: 0; }
.carta .monograma { width: 34%; color: var(--salvia); margin-bottom: 10px; }
.carta .pequeno { font-size: 9px; letter-spacing: .28em; color: var(--gris); margin-bottom: 6px; }
.carta .nombres { font-size: clamp(22px, 7.4vw, 30px); letter-spacing: .06em; line-height: 1.05; text-transform: uppercase; }
.carta .y { font-size: 30px; color: var(--salvia); line-height: .9; margin: 4px 0 2px; }
.carta .fecha { font-size: 12px; font-weight: 600; letter-spacing: .1em; margin-top: 12px; text-transform: uppercase; }
.carta .lugar { font-size: 21px; color: var(--salvia-osc); margin-top: 2px; }
.mini-ciudad { width: 74%; margin-top: auto; margin-bottom: 13%; color: #6d6a5a; overflow: visible; }
.lavado-mini { opacity: 0; transition: opacity 1.6s var(--ease) .5s; }
.f-desdobla .lavado-mini, .f-leyendo .lavado-mini, .f-saliendo .lavado-mini { opacity: .62; }

/* la mano saca la carta: un primer tirón, luego del todo; después se acomoda y se despliega */
.f-saca .carta { transform: translateY(-56%) rotate(-1.5deg); transition-duration: 1.2s; }
.f-fuera .carta { z-index: 7; transform: translateY(-30%) rotate(.8deg) scale(1.03); }
.f-desdobla .carta, .f-leyendo .carta { z-index: 7; transform: translateY(-6%) scale(1.04); }
.f-desdobla .superior, .f-leyendo .superior, .f-saliendo .superior { transform: rotateX(0); }
.f-desdobla .frente-sup::after, .f-leyendo .frente-sup::after, .f-saliendo .frente-sup::after { opacity: .2; }
.f-desdobla .inferior, .f-leyendo .inferior { box-shadow: 0 0 0 1px rgba(0,0,0,.04), 0 26px 30px -14px rgba(60,52,30,.42); }
.f-desdobla .frente-sup, .f-leyendo .frente-sup { box-shadow: 0 -6px 22px -14px rgba(60,52,30,.3); }
.f-leyendo .carta { animation: flotar 3s ease-in-out infinite alternate; }
@keyframes flotar { to { translate: 0 -4px; } }
.f-saliendo .carta { z-index: 7; transform: translateY(-6%) scale(1.12); opacity: 0; transition: transform 1s var(--ease), opacity .9s; }

/* ── sello de cera ── */
.sello { position: absolute; left: 50.3%; top: 55.7%; width: 33%; aspect-ratio: 1; z-index: 6; transform: translate(-50%, -50%); border: 0; padding: 0; background: none; border-radius: 50%; -webkit-tap-highlight-color: transparent; transition: transform .45s var(--ease); }
.f-cerrado .sello:hover { transform: translate(-50%, -50%) scale(1.05); }
.f-cerrado .sello:active { transform: translate(-50%, -50%) scale(.94); }
.sello:focus-visible { outline: 2px solid var(--oro); outline-offset: 4px; }
.mitad-sello { position: absolute; inset: 0; background: url(/img/sello.webp) center / contain no-repeat; transition: transform 1s cubic-bezier(.3, .6, .3, 1) .12s, opacity .7s .45s; }
.mitad-sello.izq { clip-path: polygon(0 0, 53% 0, 47% 28%, 55% 50%, 45% 73%, 52% 100%, 0 100%); }
.mitad-sello.der { clip-path: polygon(53% 0, 100% 0, 100% 100%, 52% 100%, 45% 73%, 55% 50%, 47% 28%); }
.sello .mitad-sello { will-change: transform; }
.escena:not(.f-cerrado) .mitad-sello.izq { transform: translate(-34%, 60%) rotate(-34deg); opacity: 0; }
.escena:not(.f-cerrado) .mitad-sello.der { transform: translate(34%, 70%) rotate(28deg); opacity: 0; }
.astilla { position: absolute; left: 50%; top: 50%; width: 7px; height: 5px; border-radius: 40% 60% 50% 30%; background: #b98a3c; opacity: 0; scale: var(--s); }
.escena:not(.f-cerrado) .astilla { animation: astilla .9s cubic-bezier(.2, .6, .3, 1) forwards; }
@keyframes astilla { 0% { opacity: 1; transform: translate(-50%, -50%); } 100% { opacity: 0; transform: translate(var(--x), var(--y)) rotate(var(--r)); } }
.anillo { position: absolute; inset: 2%; border-radius: 50%; pointer-events: none; box-shadow: 0 0 0 1px rgba(233, 207, 138, .85); animation: pulso 2.4s ease-out infinite; }
.escena:not(.f-cerrado) .anillo { display: none; }
@keyframes pulso { 0% { transform: scale(.95); opacity: 1; } 100% { transform: scale(1.45); opacity: 0; } }

/* guante de novia que enseña a tocar el sello */
.mano {
  position: absolute; left: 56%; top: 59%; width: 15%; z-index: 8; pointer-events: none; overflow: visible;
  filter: drop-shadow(0 6px 6px rgba(40, 34, 20, .35));
  transform-origin: 30% 6%; rotate: -22deg;
  animation: tocar 2.4s ease-in-out 1.4s infinite; opacity: 0;
}
@keyframes tocar {
  0% { opacity: 0; transform: translate(30%, 30%); }
  20% { opacity: 1; transform: translate(0, 0); }
  32% { transform: translate(-4%, -4%) scale(.9); }
  44% { transform: translate(0, 0) scale(1); }
  80% { opacity: 1; transform: translate(0, 0); }
  100% { opacity: 0; transform: translate(30%, 30%); }
}
.escena:not(.f-cerrado) .mano { animation: none; opacity: 0; transition: opacity .2s; }

.pista { position: relative; z-index: 4; font-size: 11px; font-weight: 500; letter-spacing: .3em; text-transform: uppercase; color: #4a4838; transition: opacity .4s; animation: respira 2.6s ease-in-out infinite; }
@keyframes respira { 50% { opacity: .45; } }
.saltar { position: absolute; right: 16px; bottom: max(16px, env(safe-area-inset-bottom)); border: 0; background: none; color: rgba(42,42,30,.6); font-size: 11px; letter-spacing: .12em; text-decoration: underline; text-underline-offset: 3px; z-index: 9; }
@media (prefers-reduced-motion: reduce) { .lavados i { animation: none; } }
</style>
