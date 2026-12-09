// ─────────────────────────────────────────────────────────────
//  Contenido de la invitación (PDF TARJETA-PROTOTIPO 2 + comentarios
//  de Andrea y Leonardo del 10/11/2026). Lo marcado con ✏️ está pendiente.
// ─────────────────────────────────────────────────────────────

export const evento = {
  novios: { ella: 'Andrea', el: 'Leonardo' },
  fechaISO: '2027-05-08T15:00:00-05:00',
  fechaLimiteConfirmacion: '1 de abril de 2027',

  // WhatsApp para confirmar asistencia (Confirmación de Boda, enviado por Andrea el 24/11)
  whatsappPlanner: '573125205943',

  // Canción: Ella es mi fiesta (Carlos Vives, en vivo). Si el archivo no existe, el botón de música no aparece
  musica: './musica/ella-es-mi-fiesta.mp3',
  // Segundo en que empieza la canción, para saltar el grito de "Santa Marta" (de 0:05,5 a 0:06,3 en esta
  // versión en vivo). ✏️ Si llega la versión de estudio, volver a medirlo. 0 = desde el principio.
  musicaInicio: 7,

  // Video de la historia (ruta en public/video/). Vacío = no se muestra. Sin audio (09/12): suena la
  // canción de la página. Empieza con la presentación de los nombres; el anterior está en arte-fuente/video-anterior.
  // ?v= obliga a los celulares a bajar el nuevo cuando se cambia el archivo
  videoHistoria: './video/historia.mp4?v=2',
  videoPortada: './video/historia-portada.jpg?v=2',

  // Bienvenida (tarjeta de dos puertas que se abre, como el ejemplo que mandó Andrea el 11/11):
  // foto en arco y mensaje. ✏️ El mensaje sale de su historia; se puede cambiar aquí.
  bienvenida: {
    foto: './fotos/03.jpg',
    mensaje: 'Guiados por la bendición de Dios, hemos decidido unir nuestras vidas',
  },

  // Parte 2
  historia: {
    foto: './fotos/04.jpg',
    titulo: '¡Dios en su plenitud!',
    parrafos: [
      'El Estadio Metropolitano de Barranquilla fue el escenario de nuestro mejor partido. No por lo que pasaba en la cancha, sino porque en medio de la emoción y la alegría de la tribuna, nos encontramos.',
      'Así, de la manera más inesperada y feliz, se escribió el primer capítulo de nuestra historia.',
      'Guiados por la bendición de Dios y cobijados por el amor de nuestras familias, hemos decidido dar el paso más importante: unir nuestras vidas en matrimonio.',
    ],
  },

  // Parte 4
  lugares: [
    {
      titulo: 'Ceremonia',
      nombre: 'Iglesia Santo Toribio',
      zona: 'Centro histórico',
      hora: '3:00 p. m.',
      imagen: './img/iglesia.webp',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Iglesia+de+Santo+Toribio+Cartagena',
    },
    {
      titulo: 'Recepción',
      nombre: 'Bellas Artes',
      zona: 'Centro histórico',
      hora: '4:30 p. m.',
      imagen: './img/bellas-artes.webp',
      mapa: 'https://www.google.com/maps/search/?api=1&query=Bellas+Artes+Cartagena',
    },
  ],

  // Parte 5 — ✏️ los detalles son provisionales
  agenda: [
    { hora: '3:00 p. m.', titulo: 'Ceremonia', icono: 'iglesia', detalle: 'Iglesia Santo Toribio. Te pedimos llegar 20 minutos antes.' },
    { hora: '4:30 p. m.', titulo: 'Cóctel de bienvenida', icono: 'copa', detalle: 'Bellas Artes. Brindamos y nos ponemos al día.' },
    { hora: '5:30 p. m.', titulo: 'Recepción y brindis', icono: 'brindis', detalle: 'Entrada de los recién casados y primer brindis.' },
    { hora: '7:00 p. m.', titulo: 'Cena', icono: 'cena', detalle: 'A la mesa, que la noche es larga.' },
    { hora: '8:00 p. m.', titulo: 'Baile y fiesta', icono: 'musica', detalle: 'Con sabor barranquillero, hasta que el cuerpo aguante.' },
  ],

  // Parte 6
  verso: ['El matrimonio es en mayo con ceremonia y festejo', 'y no han pasado los años… como si fuera el primero.'],
  // Observaciones del 24/11: se quitan la del portón (03) y la del baile (04, ya está arriba)
  // y se agregan IQ8A7463, 7295, 7564, 7648 y 7693 (05–09)
  galeria: [
    { src: './fotos/02.jpg', alt: 'Andrea y Leonardo sentados en las escaleras con Tobby' },
    { src: './fotos/05.jpg', alt: 'Andrea y Leonardo junto al farol de la plaza' },
    { src: './fotos/06.jpg', alt: 'Andrea y Leonardo con Tobby frente a la casa amarilla' },
    { src: './fotos/01.jpg', alt: 'Andrea y Leonardo con su husky' },
    { src: './fotos/07.jpg', alt: 'Andrea y Leonardo abrazados en un callejón' },
    { src: './fotos/08.jpg', alt: 'Leonardo levanta a Andrea junto a la garita de la muralla' },
    { src: './fotos/09.jpg', alt: 'Andrea y Leonardo en la muralla con Bocagrande al fondo' },
  ],

  // Parte 7
  dressCode: {
    subtitulo: 'Elegancia, color y frescura para celebrar en el Caribe.',
    enfasis: 'Unicolor · Sin estampado',
    hombres: 'Guayabera formal de manga larga, pantalón claro y calzado elegante, en tonos frescos y sofisticados.',
    mujeres: 'Vestidos largos y fluidos, en telas ligeras y colores vibrantes que reflejen la alegría del Caribe.',
    evitarHombres: 'Colores oscuros. El color azul está reservado.',
    evitarMujeres: 'Tonos claros como blanco, beige, marfil y champaña, reservados para la ocasión.',
    // paleta de ejemplo (observaciones del 24/11); sin azul porque está reservado
    tonos: [
      { nombre: 'Turquesa', color: '#3fb7a9' },
      { nombre: 'Verde esmeralda', color: '#1f7a55' },
      { nombre: 'Amarillo', color: '#f0b72f' },
      { nombre: 'Terracota', color: '#c8643b' },
      { nombre: 'Coral', color: '#ee7e62' },
      { nombre: 'Orquídea', color: '#c77bbf' },
      { nombre: 'Fucsia', color: '#d63f86' },
      { nombre: 'Verde hoja', color: '#86a83c' },
    ],
    evitarTonos: [
      { nombre: 'Blanco', color: '#fbfaf6' },
      { nombre: 'Marfil', color: '#f3ead2' },
      { nombre: 'Beige', color: '#d9c4a3' },
      { nombre: 'Champaña', color: '#e8d6b0' },
      { nombre: 'Tonos oscuros', color: '#2b2b26' },
    ],
  },

  // Parte 8
  regalos: {
    titulo: 'Tu presencia es nuestro mejor regalo',
    texto: 'Si deseas tener un detalle con nosotros contaremos con lluvia de sobres',
  },

  // Parte 9
  adultos: 'Solo adultos por favor',

  // Parte 10
  fotos: {
    texto: 'Queremos recordar este día también a través de tus ojos. Comparte con nosotros las fotos y momentos especiales que captures durante nuestra celebración.',
    enlace: '', // ✏️ álbum (Guestpix u otro)
    nota: 'Próximamente podrás compartir tus fotos. Álbum privado en Guestpix',
  },

  // Parte 11 — textos de Andrea (observaciones del 24/11). Se quitaron hoteles y maquillaje,
  // y la parte de "más días" (día antes y día después).
  sugerencias: [
    {
      titulo: 'Conoce Cartagena',
      lista: [
        ['Ciudad Amurallada', 'piérdete entre calles coloniales, balcones florecidos y rincones donde la historia y el romanticismo se encuentran.'],
        ['Castillo de San Felipe de Barajas', 'descubre la grandeza de una fortaleza que guarda siglos de historia y ofrece vistas inolvidables.'],
        ['Getsemaní', 'déjate contagiar por la alegría, el arte y los colores de un barrio donde el Caribe cobra vida.'],
        ['Murallas de Cartagena', 'contempla cómo el sol se despide sobre el mar Caribe, regalando uno de los atardeceres más mágicos de la ciudad.'],
        ['Islas del Rosario', 'escápate a un paraíso de aguas cristalinas, arena blanca y paisajes que parecen sacados de un sueño.'],
      ],
    },
    {
      titulo: 'Sugerencias de vestidos',
      texto: 'Te dejamos algunas ideas para inspirarte:',
      enlace: { texto: 'Ver ideas en Pinterest', url: 'https://pin.it/7cga4gpAp' },
    },
    {
      titulo: 'Consejos de viaje',
      lista: [
        ['', 'Elige telas ligeras, fluidas y transpirables para disfrutar cómodamente del clima caribeño.'],
        ['', 'Los recogidos y semirrecogidos serán tus mejores aliados frente al calor y la humedad.'],
        ['', 'Opta por zapatos elegantes, pero cómodos, que te permitan bailar y disfrutar toda la noche.'],
        ['', 'Cartagena es cálida y soleada. Lleva protector solar y mantente hidratado durante tu estadía.'],
        ['', 'Prioriza maquillaje de larga duración, accesorios ligeros y prendas frescas para disfrutar cada momento sin preocupaciones.'],
      ],
    },
  ],

  // Parte 13
  despedida: 'Vengan listos para disfrutar, bailar y compartir una velada llena de vida y color junto a nosotros; ¡su presencia es el ingrediente principal para que esta fiesta sea perfecta!',
}
