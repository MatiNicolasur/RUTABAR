/**
 * Medición de conversiones en el navegador: GA4, Google Ads y píxel de Meta.
 * Cada herramienta se activa solo si su variable de entorno existe, así que
 * este módulo funciona igual sin ninguna configurada.
 */

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    fbq?: (...args: unknown[]) => void
  }
}

export const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? ''
export const GOOGLE_ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID ?? ''
const ADS_ETIQUETA_LEAD = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL ?? ''
const ADS_ETIQUETA_WHATSAPP = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL ?? ''

const CLAVE_ORIGEN = 'rutabar-origen'
const PARAMETROS_ORIGEN = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid'] as const

export type Origen = Partial<Record<(typeof PARAMETROS_ORIGEN)[number] | 'landing' | 'referrer', string>>

/** Guarda de qué anuncio llegó la visita (primera página con parámetros de campaña). */
export function guardarOrigen() {
  try {
    const url = new URL(window.location.href)
    const origen: Origen = {}
    for (const clave of PARAMETROS_ORIGEN) {
      const valor = url.searchParams.get(clave)
      if (valor) origen[clave] = valor
    }
    const tieneCampana = Object.keys(origen).length > 0
    const guardado = window.sessionStorage.getItem(CLAVE_ORIGEN)
    if (guardado && !tieneCampana) return
    origen.landing = `${url.origin}${url.pathname}`
    if (document.referrer && !document.referrer.startsWith(url.origin)) origen.referrer = document.referrer
    window.sessionStorage.setItem(CLAVE_ORIGEN, JSON.stringify(origen))
  } catch {
    // Sin almacenamiento (modo privado o navegador embebido): seguimos sin origen.
  }
}

export function leerOrigen(): Origen {
  try {
    return JSON.parse(window.sessionStorage.getItem(CLAVE_ORIGEN) ?? '{}') as Origen
  } catch {
    return {}
  }
}

export function nuevoEventoId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`
  }
}

type Detalle = { servicio?: string; valor?: number; eventoId?: string; paso?: string; correo?: string; telefono?: string }

function gtag(...args: unknown[]) {
  window.gtag?.(...args)
}

function fbq(...args: unknown[]) {
  window.fbq?.(...args)
}

/** Teléfono en formato internacional (+569...), como lo piden las conversiones mejoradas. */
function telefonoE164(telefono?: string): string | undefined {
  const digitos = telefono?.replace(/\D/g, '') ?? ''
  if (digitos.length < 8) return undefined
  if (digitos.startsWith('56')) return `+${digitos}`
  if (digitos.length === 9 && digitos.startsWith('9')) return `+56${digitos}`
  return `+${digitos}`
}

/**
 * Cotización enviada por correo: la conversión principal.
 * Envía a Google el correo y el teléfono (el tag los cifra con SHA-256 antes de
 * enviarlos) para las conversiones mejoradas, el valor de la cotización para
 * que las campañas aprendan qué eventos valen más, y el id del evento para no
 * contar dos veces la misma cotización.
 */
export function medirLead({ servicio, valor, eventoId, correo, telefono }: Detalle) {
  const datosUsuario = {
    ...(correo ? { email: correo.trim().toLowerCase() } : {}),
    ...(telefonoE164(telefono) ? { phone_number: telefonoE164(telefono) } : {}),
    address: { country: 'CL' },
  }
  gtag('set', 'user_data', datosUsuario)
  gtag('event', 'generate_lead', { currency: 'CLP', value: valor, servicio, metodo: 'correo', transaction_id: eventoId })
  if (GOOGLE_ADS_ID && ADS_ETIQUETA_LEAD) {
    gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${ADS_ETIQUETA_LEAD}`, value: valor, currency: 'CLP', transaction_id: eventoId })
  }
  fbq('track', 'Lead', { currency: 'CLP', value: valor, content_name: servicio }, eventoId ? { eventID: eventoId } : undefined)
}

/** Clic en WhatsApp (flotante, cotizador o páginas de pack). */
export function medirWhatsApp({ servicio, valor, paso }: Detalle = {}) {
  gtag('event', 'contacto_whatsapp', { currency: 'CLP', value: valor, servicio, paso })
  if (GOOGLE_ADS_ID && ADS_ETIQUETA_WHATSAPP) {
    gtag('event', 'conversion', { send_to: `${GOOGLE_ADS_ID}/${ADS_ETIQUETA_WHATSAPP}`, value: valor, currency: 'CLP' })
  }
  fbq('track', 'Contact', { currency: 'CLP', value: valor, content_name: servicio })
}

/** Primera interacción con el cotizador: sirve para ver dónde se cae el embudo. */
export function medirInicioCotizador({ servicio }: Detalle) {
  gtag('event', 'cotizador_inicio', { servicio })
  fbq('trackCustom', 'CotizadorInicio', { content_name: servicio })
}

/** Avance en el cotizador (paso 2 = evento, paso 3 = datos): muestra dónde se cae el embudo. */
export function medirPasoCotizador({ servicio, paso }: Detalle) {
  gtag('event', 'cotizador_paso', { servicio, paso })
  if (paso === '3') fbq('track', 'InitiateCheckout', { content_name: servicio })
}
