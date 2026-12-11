# RUTABAR

Sitio público de RUTABAR, barra móvil de coctelería para eventos en Santiago de Chile. Está construido con Next.js y contiene las páginas de inicio, servicios, carta, condiciones y cotización.

## Desarrollo local

```bash
npm ci
npm run dev
```

Comprobaciones disponibles:

```bash
npm run typecheck
npm run build
```

## Variables de entorno

Copia `.env.example` a `.env.local` para desarrollo. En Vercel, configura estas variables en **Settings → Environment Variables** para Production y Preview:

- `NEXT_PUBLIC_WHATSAPP`: número comercial internacional, solo dígitos.
- `NEXT_PUBLIC_EMAIL`: correo público de contacto.
- `NEXT_PUBLIC_SITIO_URL`: dominio canónico del sitio.
- `RESEND_API_KEY`: clave privada de Resend.
- `RESEND_FROM_EMAIL`: remitente de un dominio verificado en Resend.
- `RESEND_TO_EMAIL`: buzón que recibe las cotizaciones.

Para este sitio, configura `RESEND_FROM_EMAIL=RUTABAR <contacto@rutabar.cl>` y `RESEND_TO_EMAIL=contacto@rutabar.cl`. El dominio `rutabar.cl` debe figurar como verificado en Resend. Si Vercel todavía tiene valores de `barrabar.cl`, cámbialos: las variables de entorno tienen prioridad sobre los valores predeterminados del código.

Al enviar el formulario de `/cotizar` (o el de cada página de pack), el servidor recalcula el precio con IVA, genera un PDF de una página con la carta ilustrada mediante íconos y las condiciones, envía el correo al cliente y un aviso interno al buzón comercial con el resumen, el origen de la visita y el mismo PDF. El formulario tiene 3 pasos (barra, evento y datos) y no muestra el precio: el total llega solo por correo, para que cada cotización deje un contacto. El correo del cliente es obligatorio; WhatsApp, fecha y comuna son opcionales. Los íconos y la tipografía de `public/carta-pdf/` se incluyen en la función de Vercel mediante `outputFileTracingIncludes`.

Para revisar sin enviar correos reales, ejecuta `npm run pdf:preview` y revisa los PDF de ejemplo de cada servicio en `output/pdf/`. Ejecuta `npm run test:cotizacion-email` para simular Resend y comprobar destinatarios, adjunto, precio y condiciones.

### Medición de anuncios

- `NEXT_PUBLIC_META_PIXEL_ID` y `META_CAPI_TOKEN`: activan el píxel de Meta y el envío del evento `Lead` desde el servidor (API de Conversiones). El navegador y el servidor usan el mismo `event_id`, así que Meta no cuenta dos veces.
- `NEXT_PUBLIC_GOOGLE_ADS_ID`, `NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL` y `NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL`: activan las conversiones de Google Ads.
- GA4 recibe siempre `generate_lead` (con el valor de la cotización), `contacto_whatsapp`, `cotizador_inicio` y `cotizador_paso`. Marca `generate_lead` y `contacto_whatsapp` como eventos clave en GA4.
- Conversiones mejoradas de Google Ads: al enviar la cotización, el tag recibe el correo y el teléfono del cliente con `gtag('set', 'user_data', …)` y los cifra antes de enviarlos. Hay que activarlas en Google Ads (Objetivos → Configuración → Conversiones mejoradas → Google tag).
- El sitio guarda los parámetros `utm_*`, `gclid` y `fbclid` de la primera visita y los incluye en el aviso interno de cada cotización.

## Oferta y precios

Toda la oferta vive en `src/data/oferta.ts`: la Carta Total, los servicios base, los packs, la ruta a medida y la fórmula de precios (cargo base + personas × tarifa, más bartenders extra, todo por el factor de horas). La web, el cotizador, la API y el PDF leen de ese archivo. Para cambiar un precio, una receta o un pack, edita solo ahí y corre `npm run test:cotizacion-email`.

Las variables `RESEND_*` son privadas. No les agregues el prefijo `NEXT_PUBLIC_` ni subas `.env.local`.

## Publicación en Vercel

El repositorio está configurado para Next.js en `vercel.json`. Vercel instala dependencias con `npm ci` y compila con `npm run build`. Importa el repositorio en Vercel, usa `./` como directorio raíz, configura las variables anteriores y despliega.
