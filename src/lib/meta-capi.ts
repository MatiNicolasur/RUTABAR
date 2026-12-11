import { createHash } from 'node:crypto'

/**
 * Envía el evento `Lead` a la API de Conversiones de Meta desde el servidor.
 * Complementa al píxel del navegador (bloqueadores, iOS) y se deduplica con él
 * por `event_id`. Solo se activa si están META_PIXEL_ID (o NEXT_PUBLIC_META_PIXEL_ID)
 * y META_CAPI_TOKEN; sin ellas no hace nada.
 */

type DatosLead = {
  request: Request
  eventoId: string
  correo: string
  telefono?: string
  nombre?: string
  valor: number
  servicio: string
  urlOrigen?: string
  fbclid?: string
}

function sha256(valor: string): string {
  return createHash('sha256').update(valor).digest('hex')
}

function cookie(request: Request, nombre: string): string | undefined {
  const cabecera = request.headers.get('cookie') ?? ''
  for (const parte of cabecera.split(';')) {
    const [clave, ...resto] = parte.trim().split('=')
    if (clave === nombre) return decodeURIComponent(resto.join('='))
  }
  return undefined
}

export async function enviarLeadMeta(datos: DatosLead): Promise<void> {
  const pixel = process.env.META_PIXEL_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID
  const token = process.env.META_CAPI_TOKEN
  if (!pixel || !token) return

  const ip = datos.request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
  const agente = datos.request.headers.get('user-agent') ?? undefined
  const fbp = cookie(datos.request, '_fbp')
  const fbc = cookie(datos.request, '_fbc') ?? (datos.fbclid ? `fb.1.${Date.now()}.${datos.fbclid}` : undefined)
  const digitos = datos.telefono?.replace(/\D/g, '')
  const primerNombre = datos.nombre?.trim().split(/\s+/)[0]?.toLowerCase()

  const evento = {
    event_name: 'Lead',
    event_time: Math.floor(Date.now() / 1000),
    event_id: datos.eventoId,
    action_source: 'website',
    event_source_url: datos.urlOrigen || datos.request.headers.get('referer') || undefined,
    user_data: {
      em: [sha256(datos.correo.trim().toLowerCase())],
      ...(digitos ? { ph: [sha256(digitos)] } : {}),
      ...(primerNombre ? { fn: [sha256(primerNombre)] } : {}),
      country: [sha256('cl')],
      ...(ip ? { client_ip_address: ip } : {}),
      ...(agente ? { client_user_agent: agente } : {}),
      ...(fbp ? { fbp } : {}),
      ...(fbc ? { fbc } : {}),
    },
    custom_data: { currency: 'CLP', value: datos.valor, content_name: datos.servicio },
  }

  try {
    const respuesta = await fetch(`https://graph.facebook.com/v21.0/${pixel}/events?access_token=${encodeURIComponent(token)}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ data: [evento], ...(process.env.META_TEST_EVENT_CODE ? { test_event_code: process.env.META_TEST_EVENT_CODE } : {}) }),
      signal: AbortSignal.timeout(5_000),
    })
    if (!respuesta.ok) console.error('Meta rechazó el evento Lead', { status: respuesta.status })
  } catch (error) {
    console.error('No se pudo enviar el evento Lead a Meta', { tipo: error instanceof Error ? error.name : 'unknown' })
  }
}
