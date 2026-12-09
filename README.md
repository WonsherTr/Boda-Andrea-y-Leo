# Invitación web · Leonardo & Andrea (8 de mayo de 2027)

Vue 3 + Vite, diseñada primero para celulares.

## Lo que no está en este repositorio
Por privacidad y derechos de autor, el repositorio público **no** incluye:
- La lista de invitados: `invitados.csv`, `public/invitados.json` y `enlaces/`, que tienen nombres y teléfonos.
- La canción `public/musica/ella-es-mi-fiesta.mp3`. Se copia a mano antes de compilar.
- `.env`. Se copia `.env.example` como `.env` y se ajusta el dominio.

Para compilar desde cero: `npm install`, crear `.env` e `invitados.csv`, `npm run enlaces` y `npm run build`.

## Comandos
- `npm run dev` → vista previa local
- `npm run enlaces` → genera los enlaces personalizados (ver abajo)
- `npm run build` → genera `dist/`. Para Hostinger se sube **el contenido de `dist/`** a `public_html` (o a una subcarpeta, porque `base: './'`).

## Enlaces personalizados y envío
1. Llenar `invitados.csv` (se puede hacer en Excel y guardar como CSV): `nombre;cupos;telefono`.
   El teléfono puede ir con o sin +57 y con espacios; si va vacío, solo se podrá copiar el mensaje.
2. `npm run enlaces` crea:
   - `public/invitados.json` → la lista que lee la web (se sube con la web)
   - `enlaces/enlaces.csv` → nombre, cupos, enlace y link de WhatsApp para Excel / la wedding planner
   - `enlaces/panel-envio.html` → se abre en el navegador; botón verde por invitado que abre WhatsApp con el mensaje listo, buscador y control de enviados (se guarda en ese navegador)
3. Cada enlace queda así: `https://dominio/?i=martinez-gomez-vtk`. Si se agregan invitados y se vuelve a correr, **los códigos ya enviados se conservan**.
4. Después de cambiar la lista, volver a subir `invitados.json` a Hostinger (no hace falta recompilar).

El mensaje de WhatsApp se edita en `scripts/generar-enlaces.mjs` (constante `MENSAJE`).
`enlaces/` tiene teléfonos: no se sube al hosting.

## Dominio
Está en `.env` (`VITE_DOMINIO`). Lo usan los enlaces y la imagen de vista previa de WhatsApp (`og:image` debe ser una URL absoluta). Al definir el dominio real: cambiar `.env`, correr `npm run enlaces` y `npm run build`.

## Dónde se edita cada cosa
- **Textos, horarios, lugares, WhatsApp de la planner, fecha límite:** `src/data/evento.js`
- **Respaldo sin lista:** `https://dominio/?n=Familia%20Pérez&c=3`
- **Fotos:** `public/fotos/NOMBRE-ANCHO.jpg` (portada en 1280/2000/2800 y 01–04 en 800/1200/1800, sacadas de los originales de 4000 px; cada celular baja la que necesita, ver `src/data/fotos.js`). En `evento.js` se escriben como `./fotos/01.jpg`. Están en alta resolución, de la sesión PRE BODA: portada y 01 = IQ8A7520, 02 = IQ8A7254, 03 = IQ8A7263, 04 = IQ8A7372; las provisionales anteriores están en `arte-fuente/fotos-provisionales/`)
- **Imagen de vista previa al compartir:** `public/og-image.jpg` (1200×630, con la foto IQ8A7520 en alta)
- **Música:** `public/musica/ella-es-mi-fiesta.mp3` (si no está, el botón de música se oculta solo). Empieza en el segundo `musicaInicio` de `evento.js` (7, para saltar el "Santa Marta")
- **Video de la historia:** `public/video/historia.mp4`, sin audio, con presentación de los nombres al inicio. Ruta en `videoHistoria` (subir el `?v=` al cambiarlo)
- **Fuegos artificiales:** `src/components/Fuegos.vue` (portada, cierre y al confirmar "Sí")

## Publicado
En Hostinger (plan Cloud Startup), por ahora en el dominio temporal `cultured-powderblue-pelican-20.hostingersite.com`.

## Pendientes del cliente
- Dominio definitivo (por ahora no)
- Enlace del álbum compartido de fotos (GuestPix)
