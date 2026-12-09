// Manchas de acuarela para los bocetos a lápiz (coordenadas en píxeles de cada imagen).
// Cada mancha: [trazado SVG, color, opacidad]. Colores de Cartagena suavizados para no romper la paleta del PDF.
const cielo = '#a9c7d0'
const ocre = '#ecc66e'
const teja = '#c47a5a'
const piedra = '#e9d3a4'
const madera = '#7a5638'
const suelo = '#cdb48a'
const buganvilla = '#c4507e'
const hoja = '#6f8f4f'

export const acuarelas = {
  './img/iglesia.webp': {
    w: 744, h: 459,
    manchas: [
      ['M60 150 Q260 20 520 40 Q720 60 744 170 L744 230 L0 260 Z', cielo, 0.32],
      ['M18 268 L420 232 L420 382 L18 380 Z', ocre, 0.62],
      ['M150 226 L380 182 L422 196 L160 238 Z', teja, 0.6],
      ['M392 226 L590 186 L736 252 L736 388 L392 382 Z', piedra, 0.6],
      ['M448 62 L490 46 L530 62 L530 142 L582 186 L408 218 L448 142 Z', '#f0d590', 0.7],
      ['M456 382 L456 300 Q482 278 508 300 L508 382 Z', madera, 0.55],
      ['M24 286 L262 286 L262 312 L24 312 Z M330 268 L392 268 L392 300 L330 300 Z', madera, 0.4],
      ['M0 378 L744 384 L744 430 L0 425 Z', suelo, 0.5],
    ],
  },
  './img/bellas-artes.webp': {
    w: 744, h: 464,
    manchas: [
      ['M40 170 Q240 40 384 30 Q560 40 720 180 L720 220 L20 220 Z', cielo, 0.32],
      ['M14 214 L300 158 L318 176 L20 228 Z M462 162 L722 214 L726 228 L468 180 Z', teja, 0.6],
      ['M16 224 L300 174 L300 362 L16 342 Z M470 180 L730 228 L730 342 L470 382 Z', '#e4a07a', 0.55],
      ['M292 152 L384 58 L472 152 L472 392 L292 382 Z', piedra, 0.7],
      ['M336 370 L336 302 Q360 280 382 302 L382 370 Z M386 370 L386 302 Q408 280 430 302 L430 370 Z', madera, 0.55],
      ['M356 240 a28 28 0 1 0 56 0 a28 28 0 1 0 -56 0 Z', cielo, 0.75],
      ['M0 338 L372 398 L744 330 L744 402 L372 432 L0 372 Z', suelo, 0.45],
    ],
  },
  './img/calle.webp': {
    w: 470, h: 822,
    manchas: [
      ['M250 60 Q430 40 470 220 L470 500 L392 500 L392 150 Q330 70 250 60 Z', cielo, 0.26],
      // Catedral: torre ocre, cúpula de barro y aguja clara
      ['M262 254 L372 254 L376 484 L258 484 Z', '#e8c38a', 0.5],
      ['M248 254 Q305 140 366 254 Z', '#c9785a', 0.5],
      ['M290 152 L305 32 L320 152 Z', '#d9cfbf', 0.45],
      // casa del balcón (izquierda): muro ocre y madera del alero y los balcones
      ['M0 120 L36 120 L230 330 L262 400 L262 806 L0 822 Z', ocre, 0.4],
      ['M30 72 L232 296 L206 322 L28 116 Z M30 404 L206 520 L196 560 L30 446 Z', '#a3734a', 0.4],
      // casas del fondo de la calle
      ['M262 560 L330 540 L330 770 L262 790 Z', '#d6948a', 0.42],
      ['M330 520 L405 500 L405 750 L330 770 Z', '#8cb4c2', 0.42],
      ['M408 500 L470 486 L470 770 L408 752 Z', '#e29a84', 0.45],
      ['M150 822 Q280 750 380 718 L470 770 L470 822 Z', suelo, 0.4],
      // enredaderas y buganvillas sobre los balcones
      ['M40 290 Q130 300 250 450 Q254 486 222 480 Q120 400 36 330 Q24 300 40 290 Z', hoja, 0.34],
      ...[[60, 300], [92, 316], [124, 338], [150, 362], [176, 390], [204, 418], [230, 448], [110, 330], [166, 380], [218, 436]].map(([x, y], i) => [`M${x} ${y} m-${4 + (i % 3) * 1.5} 0 a${4 + (i % 3) * 1.5} ${3.5 + (i % 2) * 1.5} 0 1 0 ${8 + (i % 3) * 3} 0 a${4 + (i % 3) * 1.5} ${3.5 + (i % 2) * 1.5} 0 1 0 -${8 + (i % 3) * 3} 0 Z`, buganvilla, 0.5]),
    ],
  },
}
