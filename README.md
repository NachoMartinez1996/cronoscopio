# Cronoscopio

Laboratorio de cronologías históricas comparadas, diseñado por Ignacio Martinez. PWA en español, sin dependencias externas en ejecución. Creá cronologías, acontecimientos, períodos, biografías, fechas aproximadas, fuentes y relaciones. Compará en un eje común o explorá un corte temporal. Los datos se guardan en localStorage; exportá JSON para conservarlos o compartirlos. El catálogo inicial de 64 registros y siete cronologías es editable y no exhaustivo; cada ficha incluye una referencia. La actualización de 1.0.0 agrega registros faltantes por ID, conserva ediciones personales y solo mejora las fichas de ejemplo que no hayan sido modificadas. Los archivos vacíos se respetan; Archivo → Incorporar catálogo histórico permite recuperarlo sin duplicados. Usá los accesos por época o Ver todo; las fichas se despliegan y paginan de a 12.

## Uso
Abrir con un servidor HTTP (por ejemplo `python -m http.server 8000`) o GitHub Pages. Para fechas anteriores a Cristo usá años negativos (sin año cero); se utiliza calendario gregoriano proléptico. Años o meses sin día representan intervalos de precisión, no fechas exactas. Exportá PNG o usá Imprimir / PDF del navegador. La sincronización Firebase no está integrada todavía; no se requiere cuenta. Los enlaces de fuentes y GitHub requieren Internet.

## Pruebas
`npm test` y `python tools/check_pwa.py .`. Ver PLAN-CIERRE.md.
