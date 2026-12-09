// Cada foto existe en tres anchos (public/fotos/NOMBRE-ANCHO.jpg), sacados directo de los
// originales de 4000 px. El navegador elige el que necesita según la pantalla; el más pequeño
// ya es casi el doble de lo que se ve, para que nunca se note pixelado.
// Si se cambian los archivos, subir VERSION para que ningún celular muestre la copia vieja guardada.
const VERSION = 3
const anchos = { portada: [1280, 2000, 2800] }
const normal = [800, 1200, 1800]

const url = (n, w) => `./fotos/${n}-${w}.jpg?v=${VERSION}`

export function foto (ruta) {
  const n = ruta.replace(/^.*\//, '').replace(/\.jpg$/, '')
  const ws = anchos[n] || normal
  return { src: url(n, ws[1]), srcset: ws.map((w) => `${url(n, w)} ${w}w`).join(', ') }
}

// la misma que va a elegir el navegador para la portada, para no descargar dos
const px = window.innerWidth * (window.devicePixelRatio || 1)
export const portadaPrecarga = url('portada', anchos.portada.find((w) => w >= px) || 2800)
