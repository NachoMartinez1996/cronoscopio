# Plan de cierre — Cronoscopio

## 1.0.0
- [x] Eje temporal común, cronologías personalizables, búsqueda, cortes por intervalo, registros y relaciones editables (creación y eliminación de vínculos).
- [x] Fechas exactas, año/mes, aproximadas y a. C.; calculadora de diferencias y contemporaneidad.
- [x] Persistencia local, importación validada y combinación sin sobrescribir conflictos, copia JSON, PNG y PDF mediante impresión.
- [x] PWA-Standards: componentes de instalación, tema, actualización, offline, compartir, contacto, manifiesto descriptivo, historial de versiones.
- [ ] Firebase opcional con separación de perfiles, autenticación y reglas; no requiere facturación para esta versión.
- [ ] Exportaciones gráficas configurables; navegación temporal con zoom y atajos; catálogos temáticos con fuentes verificadas; edición de vínculos y cálculo de edades exactas.
- [ ] Validar instalación real y salto de versiones en Android/iOS; verificar activación de GitHub Pages.
- [ ] Autorizar canales directos de contacto si corresponde. GitHub Issues y copia del mensaje disponibles.

Decisiones: local-first sin API de IA; demo editable, no banco histórico exhaustivo. Los extremos aproximados no representan márgenes de incertidumbre cuantificados. Los vínculos son hipótesis o relaciones ingresadas por el usuario.

Comprobaciones iniciales: 3 pruebas de Node correctas; control estático PWA y sintaxis JS correctos. La prueba Playwright no pudo arrancar: el ejecutable Chromium del entorno no estaba instalado. Quedan pendientes pruebas funcionales en navegador y dispositivos reales.

## 1.1.0
- [x] 64 registros documentados, siete cronologías y cuatro relaciones iniciales.
- [x] Ampliación no destructiva e idempotente de archivos existentes; catálogo offline y recuperable.
- [x] Atajos por épocas, paginación, fichas plegables y espaciado en preferencias, pie y eje temporal.
- [ ] Ampliar catálogo temático con fuentes específicas; el catálogo inicial no pretende cobertura universal.
