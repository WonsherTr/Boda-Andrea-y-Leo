import { reactive } from 'vue'

// Personalización por enlace:
//   ?i=codigo              → busca el código en public/invitados.json (lo genera `npm run enlaces`)
//   ?n=Nombre&c=2          → nombre y cupos directos en el enlace (respaldo)
export const invitado = reactive({ nombre: '', cupos: 0, numero: '', listo: false })

export async function cargarInvitado() {
  const q = new URLSearchParams(location.search)
  const codigo = (q.get('i') || '').trim().toLowerCase()
  if (codigo) {
    try {
      const r = await fetch('./invitados.json', { cache: 'no-store' })
      const lista = await r.json()
      const dato = lista.invitados?.[codigo]
      if (dato) {
        invitado.nombre = dato.nombre
        invitado.cupos = Number(dato.cupos) || 0
        invitado.numero = dato.numero || ''
      }
    } catch (e) { /* sin lista: invitación genérica */ }
  }
  if (!invitado.nombre && q.get('n')) {
    invitado.nombre = q.get('n').slice(0, 80)
    invitado.cupos = Math.min(Number(q.get('c')) || 0, 20)
  }
  invitado.listo = true
}
