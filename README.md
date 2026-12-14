# Bimbo Autovend · Prototipo v2

Prototipo navegable del sitio autovend.com.mx basado en los wireframes de Figma
(*Bimbo Websites Audit* → escritorio y "Wireframe Autovend Mobile · Propuesta v2" + "Confirmación de solicitud")
con los estilos del sitio actual (navy Grupo Bimbo, Avenir 900, botones pill, títulos neón).

## Páginas
- `index.html` — Home: hero, prueba social, formulario embebido, beneficios (tabs), tipos de máquinas (slider), FAQ (tabs + acordeón), cobertura (mapa + consulta por estado), CTA final, footer, WhatsApp flotante y modal de video.
- `gracias.html` — Confirmación de solicitud.

## Notas del prototipo
El botón **"Notas del prototipo"** (abajo a la izquierda) muestra las anotaciones del wireframe
(cifras por confirmar, listas que deben venir de Autovend) y los eventos de medición:
`cta_click`, `form_start`, `form_submit`, `chat_start` (se envían a `window.dataLayer`).

## Pendientes / supuestos
- Cifras, testimonio, respuestas de FAQ, número de WhatsApp y lista de estados con cobertura son de ejemplo.
- El formulario no envía datos: valida y redirige a `gracias.html` (en producción iría a Salesforce).
- Imágenes, logo y video se cargan directamente desde autovend.com.mx / su bucket S3.

## Deploy
Sitio estático sin build. Vercel lo sirve tal cual desde la raíz del repo.
