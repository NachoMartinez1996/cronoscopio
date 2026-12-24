# Cronoscopio

Laboratorio de cronologías históricas comparadas, diseñado por Ignacio Martinez. PWA en español, sin dependencias externas en ejecución. Creá cronologías, acontecimientos, períodos, biografías, fechas aproximadas, fuentes y relaciones. Compará en un eje común o explorá un corte temporal. Los datos se guardan en localStorage; exportá JSON para conservarlos o compartirlos. El ejemplo de 1889 es editable y no constituye una investigación histórica exhaustiva.

## Uso
Abrir con un servidor HTTP (por ejemplo `python -m http.server 8000`) o GitHub Pages. Para fechas anteriores a Cristo usá años negativos (sin año cero); se utiliza calendario gregoriano proléptico. Años o meses sin día representan intervalos de precisión, no fechas exactas. Exportá PNG o usá Imprimir / PDF del navegador. La sincronización Firebase no está integrada todavía; no se requiere cuenta. Los enlaces de fuentes y GitHub requieren Internet.

## Pruebas
`npm test` y `python tools/check_pwa.py .`. Ver PLAN-CIERRE.md.
