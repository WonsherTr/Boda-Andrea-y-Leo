<template>
  <!-- Parte 9: confirmar asistencia -->
  <Olas arriba="#2a2a1e" abajo="#faf8f3" invertir />
  <section id="confirmar" class="rsvp enmarcado">
    <Palmera lado="izq" class="palma" />
    <Fuegos ref="fuegos" class="fuegos-rsvp" :auto="false" />
    <Adorno tipo="buganvilla" lado="der" />
    <span class="lirio l1" aria-hidden="true" v-parallax="0.06" />
    <span class="lirio l2" aria-hidden="true" v-parallax="0.06" />

    <span class="monograma" v-reveal />
    <h2 class="t-seccion" v-reveal="60">Confirmar asistencia</h2>
    <p class="antes" v-reveal="100">antes del</p>
    <p class="fecha cinzel" v-reveal="130">{{ evento.fechaLimiteConfirmacion }}</p>

    <div class="tarjeta" v-reveal="180" v-relieve>
      <template v-if="invitado.nombre">
        <p class="num" v-if="invitado.numero">Invitación {{ invitado.numero }}</p>
        <p class="quien cinzel">{{ invitado.nombre }}</p>
        <p class="cupos" v-if="invitado.cupos">{{ invitado.cupos }} {{ invitado.cupos === 1 ? 'cupo reservado' : 'cupos reservados' }}</p>
      </template>
      <label v-else class="campo">
        <span class="num">Escribe tu nombre</span>
        <input v-model.trim="nombreManual" placeholder="Nombre y apellido" autocomplete="name" />
      </label>

      <p class="pregunta">¿Nos acompañas?</p>
      <div class="opciones" role="radiogroup" aria-label="Asistencia">
        <button type="button" role="radio" :aria-checked="asiste === true" :class="{ on: asiste === true }" @click="asiste = true">
          <span class="ic" aria-hidden="true">✓</span>¡Sí, allí estaré!
        </button>
        <button type="button" role="radio" :aria-checked="asiste === false" :class="{ on: asiste === false }" @click="asiste = false">
          <span class="ic" aria-hidden="true">✕</span>No podré asistir
        </button>
      </div>

      <div class="extra" :class="{ abierto: asiste !== null }">
        <div v-if="asiste && maxPersonas > 1" class="personas">
          <span class="num">¿Cuántas personas asistirán?</span>
          <div class="contador">
            <button type="button" @click="personas = Math.max(1, personas - 1)" :disabled="personas <= 1" aria-label="Menos">−</button>
            <b>{{ personas }}</b>
            <button type="button" @click="personas = Math.min(maxPersonas, personas + 1)" :disabled="personas >= maxPersonas" aria-label="Más">+</button>
          </div>
          <span class="de">de {{ maxPersonas }}</span>
        </div>
        <label v-if="asiste" class="campo">
          <span class="num">Alergias o restricción alimentaria (opcional)</span>
          <input v-model.trim="alergias" placeholder="Ej.: vegetariano, sin mariscos" />
        </label>
        <label class="campo">
          <span class="num">Mensaje para los novios (opcional)</span>
          <textarea v-model.trim="mensaje" rows="2" placeholder="Escribe unas palabras…" />
        </label>
        <a class="btn-salvia btn-pildora confirmar" :class="{ apagado: !listo }" :href="listo ? enlace : undefined"
           target="_blank" rel="noopener" :aria-disabled="!listo">Enviar confirmación</a>
        <p v-if="!quien" class="aviso">Escribe tu nombre para poder enviar.</p>
      </div>

      <p class="adultos cinzel">{{ evento.adultos }}</p>
      <p class="via">Tu respuesta llega por WhatsApp a <b>Confirmación de Boda</b></p>
    </div>
  </section>

  <!-- Parte 10: fotos de los invitados -->
  <section class="fotos">
    <hr />
    <p class="etiqueta" v-reveal>Comparte nuestros recuerdos</p>
    <h2 class="t-seccion" v-reveal="60">Cada mirada<br />cuenta una historia</h2>
    <p class="texto-f" v-reveal="100">{{ evento.fotos.texto }}</p>
    <svg class="camara" viewBox="0 0 64 52" aria-hidden="true" v-reveal="140">
      <g fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">
        <rect x="3" y="11" width="58" height="38" rx="5" />
        <path d="M20 11l4-7h16l4 7" /><rect x="10" y="5" width="8" height="6" rx="1.5" />
        <circle cx="32" cy="30" r="13" /><circle cx="32" cy="30" r="8.5" />
        <path d="M27 26a6 6 0 0 1 5-3" /><rect x="47" y="16" width="8" height="4" rx="1" />
      </g>
    </svg>
    <a v-if="evento.fotos.enlace" class="btn-linea" :href="evento.fotos.enlace" target="_blank" rel="noopener" v-reveal>Compartir mis fotos</a>
    <span v-else class="btn-linea inactivo" v-reveal>Compartir mis fotos</span>
    <p class="enlace-sub nota" v-reveal>{{ evento.fotos.nota }}</p>
  </section>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import Olas from './Olas.vue'
import Palmera from './Palmera.vue'
import Adorno from './Adorno.vue'
import Fuegos from './Fuegos.vue'
import { evento } from '../data/evento.js'
import { invitado } from '../data/invitado.js'

const nombreManual = ref('')
const asiste = ref(null)
const personas = ref(1)
const alergias = ref('')
const mensaje = ref('')
const maxPersonas = computed(() => invitado.cupos || 1)
watch(maxPersonas, (n) => { personas.value = n }, { immediate: true })
const quien = computed(() => invitado.nombre || nombreManual.value)
const listo = computed(() => asiste.value !== null && !!quien.value)
// al tocar "¡Sí, allí estaré!" salen unos fuegos artificiales de celebración
const fuegos = ref(null)
watch(asiste, (si) => {
  if (!si || !fuegos.value) return
  ;[0, 280, 560].forEach((ms) => setTimeout(() => fuegos.value?.disparar(), ms))
})

// mensaje ordenado como las columnas del Excel de invitados
const enlace = computed(() => {
  const l = ['*Confirmación de boda · Andrea & Leonardo*']
  if (invitado.numero) l.push(`Invitación: ${invitado.numero}`)
  l.push(`Nombre: ${quien.value}`)
  l.push(`Asistencia: ${asiste.value ? 'Sí asistiré' : 'No podré asistir'}`)
  if (asiste.value) {
    l.push(`Personas: ${personas.value}${invitado.cupos ? ` de ${invitado.cupos}` : ''}`)
    if (alergias.value) l.push(`Alergias o restricción: ${alergias.value}`)
  }
  if (mensaje.value) l.push(`Mensaje: ${mensaje.value}`)
  return `https://wa.me/${evento.whatsappPlanner}?text=${encodeURIComponent(l.join('\n'))}`
})
</script>

<style scoped>
.rsvp { position: relative; background: var(--claro); text-align: center; padding: 34px 28px 40px; overflow: hidden; }
.palma { color: rgba(42, 42, 30, .06); }
.rsvp > *:not(.palma):not(.lirio):not(.fuegos-rsvp) { position: relative; z-index: 1; }
.rsvp > .fuegos-rsvp { z-index: 3; }
.lirio { color: rgba(124,139,106,.16); width: 120px; }
.l1 { right: -34px; top: 10px; transform: rotate(12deg); }
.l2 { left: -40px; top: 260px; transform: scaleX(-1); }
.monograma { width: 96px; margin: 0 auto; color: var(--tinta); }
.rsvp .t-seccion { font-size: clamp(25px, 7.6vw, 32px); margin-top: 12px; }
.antes { font-size: 13px; color: var(--gris); margin-top: 8px; }
.fecha { font-size: clamp(19px, 5.8vw, 23px); font-weight: 700; text-transform: uppercase; letter-spacing: .02em; }
.tarjeta { position: relative; margin: 22px auto 0; max-width: 360px; border: 1.5px solid var(--tinta); border-radius: 26px; padding: 22px 18px 20px; background: var(--claro); }
.num { display: block; font-size: 11px; color: var(--gris); }
.quien { font-size: clamp(16px, 5vw, 20px); font-weight: 600; text-transform: uppercase; letter-spacing: .03em; margin-top: 6px; line-height: 1.2; }
.cupos { font-size: 16px; color: var(--gris); margin-top: 6px; }
.campo input { width: 100%; margin-top: 8px; padding: 12px 14px; border: 1px solid var(--linea); border-radius: 12px; font: inherit; font-size: 16px; background: #fff; outline: none; text-align: center; }
.campo input:focus { border-color: var(--salvia); box-shadow: 0 0 0 3px rgba(124,139,106,.18); }
.pregunta { font-family: var(--f-titulo); font-size: 15px; letter-spacing: .06em; text-transform: uppercase; margin-top: 18px; color: var(--tinta); }
.opciones { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
.opciones button { border: 1.5px solid var(--linea); background: #fff; border-radius: 16px; padding: 12px 6px; font: inherit; font-size: 13px; color: var(--tinta); display: flex; flex-direction: column; align-items: center; gap: 4px; cursor: pointer; transition: background .25s, border-color .25s, color .25s, transform .2s; }
.opciones button:active { transform: scale(.97); }
.opciones .ic { width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; border: 1.5px solid currentColor; font-size: 13px; }
.opciones button.on { background: var(--salvia); border-color: var(--salvia); color: #f4f2e8; }
.extra { display: flex; flex-direction: column; max-height: 0; opacity: 0; overflow: hidden; transition: max-height .5s var(--ease), opacity .35s; }
.extra.abierto { max-height: 40rem; opacity: 1; }
.personas { margin-top: 16px; display: flex; flex-direction: column; align-items: center; gap: 6px; }
.contador { display: flex; align-items: center; gap: 18px; }
.contador button { width: 38px; height: 38px; border-radius: 50%; border: 1.5px solid var(--tinta); background: none; font-size: 20px; line-height: 1; color: var(--tinta); cursor: pointer; }
.contador button:disabled { opacity: .3; cursor: default; }
.contador b { font-family: var(--f-titulo); font-size: 26px; min-width: 24px; }
.de { font-size: 11px; color: var(--gris); }
.extra .campo { display: block; margin-top: 14px; }
.campo textarea { width: 100%; margin-top: 8px; padding: 10px 14px; border: 1px solid var(--linea); border-radius: 12px; font: inherit; font-size: 16px; background: #fff; outline: none; resize: vertical; }
.campo textarea:focus { border-color: var(--salvia); box-shadow: 0 0 0 3px rgba(124,139,106,.18); }
.confirmar { width: 100%; margin-top: 18px; font-size: 17px; }
.apagado { opacity: .45; pointer-events: none; }
.aviso { font-size: 11px; color: #9a4a3a; margin-top: 6px; }
.via { font-size: 11px; color: var(--gris); }
.adultos { margin: 14px 0 12px; font-size: 15px; font-weight: 700; letter-spacing: .04em; text-transform: uppercase; color: var(--tinta); }

.fotos { background: var(--claro); text-align: center; padding: 0 var(--pad) 46px; }
hr { width: 72%; border: 0; border-top: 1px solid #cfcab8; margin: 0 auto 34px; }
.etiqueta { font-size: 13px; color: var(--gris); }
.fotos .t-seccion { font-size: clamp(22px, 6.6vw, 27px); margin-top: 4px; }
.texto-f { font-size: 13px; color: #3d3d33; max-width: 340px; margin: 12px auto 0; line-height: 1.5; }
.camara { width: 92px; margin: 26px auto 24px; color: var(--salvia); animation: flash 5s ease-in-out infinite; }
@keyframes flash { 0%, 88%, 100% { filter: none; } 91% { filter: drop-shadow(0 0 10px rgba(255, 205, 110, .95)); } }
.btn-linea { width: 82%; max-width: 300px; }
.inactivo { cursor: default; }
.nota { display: block; max-width: 240px; margin: 12px auto 0; font-size: 11px; }

@media (min-width: 900px) {
  .rsvp { padding: 50px 40px 70px; }
  .lirio { width: 220px; }
  .l2 { top: 320px; }
  .monograma { width: 140px; }
  .rsvp .t-seccion { font-size: 56px; }
  .antes { font-size: 17px; margin-top: 14px; }
  .fecha { font-size: 36px; }
  .tarjeta { max-width: 520px; padding: 34px 40px 28px; border-radius: 34px; margin-top: 34px; }
  .num { font-size: 13px; }
  .quien { font-size: 28px; }
  .cupos { font-size: 20px; }
  .confirmar { font-size: 19px; padding: 18px; }
  .pregunta { font-size: 18px; margin-top: 26px; }
  .opciones { gap: 14px; }
  .opciones button { font-size: 16px; padding: 18px 10px; }
  .via { font-size: 13px; }
  .adultos { font-size: 20px; margin: 20px 0 16px; }
  .enlace-sub { font-size: 14px; }
  .fotos { padding: 0 40px 90px; }
  hr { max-width: 560px; margin-bottom: 60px; }
  .etiqueta { font-size: 17px; }
  .fotos .t-seccion { font-size: 44px; }
  .texto-f { font-size: 17px; max-width: 560px; margin-top: 18px; }
  .camara { width: 120px; margin: 40px auto 34px; }
  .btn-linea { max-width: 380px; font-size: 18px; padding: 18px 30px; }
  .nota { max-width: 340px; font-size: 13px; }
}
</style>
