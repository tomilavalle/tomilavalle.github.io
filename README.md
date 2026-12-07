# Tomás Lavalle — Portfolio

Web personal de Tomás Lavalle, Unity developer. Sitio estático (HTML, CSS y JS, sin dependencias) pensado para GitHub Pages.

## Estructura

- `index.html` — la página completa
- `css/style.css` — estilos
- `js/main.js` — cambio de idioma ES / EN y carga de videos
- `assets/img/` — imágenes (y portadas de los videos)
- `assets/video/` — videos en MP4

## Cambiar una imagen de muestra por un video

1. Copiá el video en `assets/video/`, por ejemplo `gameplay.mp4`.
2. En `index.html`, buscá el bloque con el cartel amarillo correspondiente y completá `data-video=""` con la ruta: `data-video="assets/video/gameplay.mp4"`.

La imagen queda como portada mientras carga el video, y el cartel amarillo desaparece solo.
