MIRADOR WARRNAMBOOL — /assets/audio
=====================================

Esta carpeta está vacía a propósito. Acá van los archivos de sonido
reales de las columnas sonoras, que hoy en sonidos.html se muestran
como tarjetas en estado "Próximamente".

CÓMO AGREGAR UN SONIDO
-----------------------
1. Formato sugerido: MP3 (128–192 kbps es suficiente para web).
2. Nombrá el archivo exactamente como lo espera cada tarjeta:

   sonido-01.mp3   → Sonido 01 — Oleaje en los acantilados (Mar del Plata)
   sonido-02.mp3   → Sonido 02 — Costa de Warrnambool
   sonido-03.mp3   → Sonido 03 — Viento en la Ruta del Arte (Mar del Plata)
   sonido-04.mp3   → Sonido 04 — Great Ocean Road (Warrnambool)
   sonido-05.mp3   → Sonido 05 — Columna sonora, plaza pública
   sonido-06.mp3   → Sonido 06 — Espacio del silencio

3. Copiá el archivo directamente en esta carpeta (/assets/audio/).
   No hace falta tocar ningún código: sonidos.html ya apunta a
   "assets/audio/sonido-01.mp3", etc. En cuanto el archivo exista,
   la tarjeta correspondiente pasa automáticamente de "Próximamente"
   a mostrar el reproductor <audio controls>.

CÓMO AGREGAR UN SONIDO NUEVO (una 7ma tarjeta, por ejemplo)
-------------------------------------------------------------
1. Sumá el archivo acá, ej: sonido-07.mp3
2. Abrí sonidos.html y copiá un bloque <article class="sound-card">
   existente, cambiando:
   - data-audio-src="assets/audio/sonido-07.mp3"
   - el título (<h3>) y el origen (<span class="sound-card__origin">)

No hace falta editar assets/js/main.js: el script detecta automáticamente
cualquier elemento con el atributo data-audio-src y verifica si el
archivo carga. Si no lo encuentra, deja el estado "Próximamente".
