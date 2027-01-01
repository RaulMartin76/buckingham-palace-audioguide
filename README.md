# Autoguía del Palacio de Buckingham (Londres)

Audioguía **PWA** para la visita a los Salones de Estado del Palacio de Buckingham: funciona en el móvil, **100% offline**, sin coste y sin instalador de tiendas.

![PWA](https://img.shields.io/badge/PWA-offline--first-blue)
![License](https://img.shields.io/badge/license-MIT-green)

## Qué incluye

- **Teclado numérico** estilo museo: teclea el número de sala o parada (p. ej. `104`) y escucha su narración.
- **Reproductor inteligente**: integra `MediaSession`, así que pausa, reanuda y retrocede 15 s desde los auriculares Bluetooth o la pantalla de bloqueo.
- **Plano interactivo** de los Salones de Estado (Grand Staircase, Throne Room, Ballroom, White Drawing Room, Gardens).
- **Modo pareja**: compartir la sala actual en un clic, checklist de estancias y bloc de notas del viaje.
- **Offline total**: el Service Worker (`sw.js`) guarda textos, mapas y narraciones tras la primera apertura.

## Puesta en línea en 1 minuto

Cualquier hosting estático sirve:

- **Vercel / Netlify Drop**: arrastra la carpeta del proyecto y obtén un enlace HTTPS inmediato.
- **GitHub Pages**: Settings > Pages > rama `main`.

## Instalación en el móvil

- **iOS (Safari)**: Compartir > *Añadir a pantalla de inicio*.
- **Android (Chrome)**: menú > *Instalar aplicación*.

## Estructura

```text
index.html            # Shell de la PWA
manifest.json         # Manifiesto instalable
sw.js                 # Service Worker (caché offline)
js/ css/ icons/       # App y estilos
audio/                # Narraciones por parada
generate_audio.py     # Generación TTS de las narraciones
generate_fast.py      # Variante rápida del generador
GUIA_DESPLIEGUE_Y_USO.md  # Guía paso a paso de despliegue y uso
```

Las narraciones se regeneran con `python generate_audio.py`.

## Licencia

MIT. Véase `LICENSE`.
