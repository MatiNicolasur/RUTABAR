import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { CARTA_TOTAL, MAX_TRAGOS_A_MEDIDA, MIN_TRAGOS_A_MEDIDA, asistentesEnRango, calcularPrecio, esDuracion, servicioPorId, resumenServicio, type Duracion, type Servicio } from '@/data/oferta'
import { PAGO } from '@/data/pago'
import { generarCotizacionPdf } from '@/lib/cotizacion-pdf'
import { clp } from '@/lib/formato'
import { enviarLeadMeta } from '@/lib/meta-capi'
import { SITIO } from '@/lib/seo'

export const runtime = 'nodejs'

const CLAVES_ORIGEN = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'fbclid', 'landing', 'referrer'] as const
type Origen = Partial<Record<(typeof CLAVES_ORIGEN)[number], string>>

type DatosCotizacion = {
  nombre: string
  correo: string
  whatsapp: string
  fecha: string
  ciudad: string
  lugar: string
  asistentes: number
  servicio: Servicio
  tragosElegidos: string[]
  duracion: Duracion
  solicitaCartaDigital: boolean
  origen: Origen
  eventoId: string
}

function escaparHtml(texto: string): string {
  return texto.replace(/[&<>"']/g, (caracter) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  })[caracter] ?? caracter)
}

function textoOpcional(valor: unknown, maximo: number): string | null {
  if (valor === undefined || valor === null) return ''
  if (typeof valor !== 'string' || valor.length > maximo) return null
  return valor.trim()
}

function leerOrigen(valor: unknown): Origen {
  if (!valor || typeof valor !== 'object' || Array.isArray(valor)) return {}
  const entrada = valor as Record<string, unknown>
  const origen: Origen = {}
  for (const clave of CLAVES_ORIGEN) {
    const dato = entrada[clave]
    if (typeof dato === 'string' && dato.trim()) origen[clave] = dato.trim().slice(0, 300)
  }
  return origen
}

const IDS_CARTA = new Set(CARTA_TOTAL.map((trago) => trago.id))

function validarDatos(valor: unknown): DatosCotizacion | null {
  if (!valor || typeof valor !== 'object') return null
  const entrada = valor as Record<string, unknown>
  // `cartaId` se acepta por compatibilidad con enlaces y pruebas anteriores.
  const servicio = servicioPorId(typeof entrada.servicioId === 'string' ? entrada.servicioId : typeof entrada.cartaId === 'string' ? entrada.cartaId : undefined)
  const duracion = esDuracion(entrada.duracion) ? entrada.duracion : undefined
  const nombre = textoOpcional(entrada.nombre, 100)
  const correo = textoOpcional(entrada.correo, 254)
  const whatsapp = textoOpcional(entrada.whatsapp, 32)
  const ciudad = textoOpcional(entrada.ciudad, 100)
  const lugar = textoOpcional(entrada.lugar, 160)
  const fecha = textoOpcional(entrada.fecha, 10)
  const eventoId = textoOpcional(entrada.eventoId, 80)
  const tragos = entrada.tragosElegidos === undefined ? [] : entrada.tragosElegidos
  const tragosValidos = Array.isArray(tragos) && tragos.every((id) => typeof id === 'string' && IDS_CARTA.has(id))
    && new Set(tragos).size === tragos.length
  const digitosWhatsapp = (whatsapp ?? '').replace(/\D/g, '')

  if (
    !servicio || !duracion || !tragosValidos ||
    nombre === null || nombre.length < 2 ||
    correo === null || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo) ||
    whatsapp === null || (whatsapp && (digitosWhatsapp.length < 8 || digitosWhatsapp.length > 15)) ||
    ciudad === null || lugar === null || eventoId === null ||
    fecha === null || (fecha && !/^\d{4}-\d{2}-\d{2}$/.test(fecha)) ||
    typeof entrada.asistentes !== 'number' || !asistentesEnRango(entrada.asistentes) ||
    (entrada.solicitaCartaDigital !== undefined && typeof entrada.solicitaCartaDigital !== 'boolean')
  ) return null

  const tragosElegidos = servicio.tipo === 'medida' ? tragos as string[] : []
  if (servicio.tipo === 'medida' && (tragosElegidos.length < MIN_TRAGOS_A_MEDIDA || tragosElegidos.length > MAX_TRAGOS_A_MEDIDA)) return null

  return {
    nombre, correo, whatsapp, fecha, ciudad, lugar,
    asistentes: entrada.asistentes,
    servicio,
    tragosElegidos,
    duracion,
    solicitaCartaDigital: entrada.solicitaCartaDigital === true,
    origen: leerOrigen(entrada.origen),
    eventoId: eventoId || crypto.randomUUID(),
  }
}

async function enviarCorreo(apiKey: string, cuerpo: Record<string, unknown>): Promise<boolean> {
  const respuesta = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(cuerpo),
    signal: AbortSignal.timeout(20_000),
  })
  if (!respuesta.ok) {
    // Registrar solo el estado y el código del proveedor: la respuesta puede
    // contener direcciones u otros datos que no deben aparecer en los logs.
    const detalle: unknown = await respuesta.json().catch(() => null)
    const codigo = detalle && typeof detalle === 'object' && 'name' in detalle && typeof detalle.name === 'string' ? detalle.name : 'unknown'
    console.error('Resend rechazó un correo', { status: respuesta.status, codigo })
  }
  return respuesta.ok
}

export async function POST(request: Request) {
  const apiKey = process.env.RESEND_API_KEY
  const remitente = process.env.RESEND_FROM_EMAIL || 'RUTABAR <contacto@rutabar.cl>'
  const destinatario = process.env.RESEND_TO_EMAIL || 'contacto@rutabar.cl'

  if (!apiKey) {
    return Response.json(
      { error: 'El envío por correo todavía no está configurado. Escríbenos a contacto@rutabar.cl mientras lo conectamos.' },
      { status: 503 },
    )
  }

  let cuerpo: unknown
  try {
    cuerpo = await request.json()
  } catch {
    return Response.json({ error: 'No pudimos leer los datos de la cotización.' }, { status: 400 })
  }

  const datos = validarDatos(cuerpo)
  if (!datos) {
    return Response.json({ error: 'Revisa los datos de contacto y del evento antes de enviar.' }, { status: 400 })
  }

  const fechaVisible = datos.fecha ? datos.fecha.split('-').reverse().join('/') : ''
  const disponibilidad = fechaVisible
    ? `La fecha que nos indicaste (${fechaVisible}) es tentativa y está sujeta a disponibilidad. Nuestro equipo revisará la agenda y te contactará pronto para confirmarla.`
    : 'Cuando tengas la fecha, cuéntanos para revisar la agenda: la reserva queda sujeta a disponibilidad. Nuestro equipo te contactará pronto.'
  const preguntas = [
    '¿En qué lugar y dirección será el evento, y a qué hora te gustaría que comience el servicio de barra?',
    '¿Qué tipo de celebración estás preparando y qué detalles o necesidades especiales te gustaría que tengamos en cuenta?',
  ]
  const contactoCoordinacion = 'Déjanos también el nombre y teléfono de la persona con quien coordinaremos el evento.'
  const recordatorioAbono = `Recuerda que para reservar tu fecha tienes que abonar el ${PAGO.reservaPct}% del servicio.`
  const reserva = `Una vez que confirmemos la disponibilidad y acordemos la propuesta contigo, te enviaremos los datos de transferencia para abonar el ${PAGO.reservaPct}%. Podrás responder a este mismo correo con el comprobante de pago; al validar el abono, te confirmaremos la reserva de la fecha por escrito.`
  const saldo = `El ${PAGO.saldoPct}% restante se paga el día del evento.`
  const telefonoWhatsApp = SITIO.telefono.replace(/\D/g, '')
  const telefonoVisible = telefonoWhatsApp.length === 11 && telefonoWhatsApp.startsWith('56')
    ? `+56 9 ${telefonoWhatsApp.slice(3, 7)} ${telefonoWhatsApp.slice(7)}`
    : `+${telefonoWhatsApp}`
  const enlaceWhatsApp = `https://wa.me/${telefonoWhatsApp}`
  const enlaceTelefono = `tel:+${telefonoWhatsApp}`
  const contactoTexto = `Si te parece bien, puedes contactarme por WhatsApp o llamarme al ${telefonoVisible}. También puedes responder a este correo. Si quieres ajustar algo o tienes alguna pregunta, no dudes en contactarme.`
  const contactoHtml = `<p style="margin:0 0 28px;color:#4b4141;font-size:15px;line-height:1.7">Si te parece bien, puedes escribirme por <a href="${enlaceWhatsApp}" style="color:#6d0002;font-weight:700">WhatsApp</a> o llamarme al <a href="${enlaceTelefono}" style="color:#6d0002;font-weight:700">${telefonoVisible}</a>. También puedes responder a este correo. Si quieres ajustar algo o tienes alguna pregunta, no dudes en contactarme.</p>`
  const seguimientoTexto = [
    disponibilidad,
    `Para avanzar, cuéntanos respondiendo a este correo:\n${preguntas.map((pregunta, indice) => `${indice + 1}. ${pregunta}`).join('\n')}`,
    contactoCoordinacion,
    recordatorioAbono,
    reserva,
    saldo,
  ].join('\n\n')
  const seguimientoHtml = `
    <p style="margin:0 0 18px;color:#4b4141;font-size:15px;line-height:1.7">${escaparHtml(disponibilidad)}</p>
    <p style="margin:0 0 12px;color:#4b4141;font-size:15px;line-height:1.7">Para avanzar, cuéntanos respondiendo a este correo:</p>
    <ol style="margin:0 0 18px;padding-left:22px;color:#4b4141;font-size:15px;line-height:1.7">${preguntas.map((pregunta) => `<li style="margin-bottom:12px">${escaparHtml(pregunta)}</li>`).join('')}</ol>
    <p style="margin:0 0 22px;color:#4b4141;font-size:15px;line-height:1.7">${escaparHtml(contactoCoordinacion)}</p>
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin:0 0 18px;background:#fdf2f1;border-left:3px solid #c60015"><tr><td style="padding:16px 18px;color:#4b4141;font-size:15px;line-height:1.7"><strong style="color:#6d0002">${escaparHtml(recordatorioAbono)}</strong><br>${escaparHtml(reserva)}</td></tr></table>
    <p style="margin:0 0 24px;color:#6d0002;font-size:15px;line-height:1.7"><strong>${escaparHtml(saldo)}</strong></p>`

  const { total, porPersona } = calcularPrecio(datos.servicio, datos.asistentes, datos.duracion, datos.tragosElegidos)
  const montoReserva = Math.round((total * PAGO.reservaPct) / 100)
  const montoSaldo = total - montoReserva
  const detalleTextoPlano = `Hola, ${datos.nombre}:\n\nGracias por pensar en RUTABAR para tu evento. Te adjunto la cotización y la carta de tragos en un PDF para que revises todos los detalles.\n\n${seguimientoTexto}\n\n${contactoTexto}\n\nUn abrazo,\nMatías Urquiza\nRUTABAR`
  const html = `<!doctype html>
<html lang="es">
  <head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tu cotización RUTABAR</title></head>
  <body style="margin:0;padding:0;background-color:#f7f3f1;font-family:Arial,Helvetica,sans-serif;color:#251c1c">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#f7f3f1">
      <tr><td align="center" style="padding:32px 16px">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:520px;background-color:#ffffff">
          <tr><td align="center" style="padding:32px 24px;background-color:#6d0002">
            <img src="cid:rutabar-logo" width="104" height="101" alt="RUTABAR" style="display:block;width:104px;height:auto;border:0;color:#ffffff;font-size:16px;font-weight:700">
          </td></tr>
          <tr><td style="padding:38px 36px 34px">
            <p style="margin:0 0 22px;color:#6d0002;font-size:11px;font-weight:700;letter-spacing:1.8px;text-transform:uppercase">Tu cotización está lista</p>
            <h1 style="margin:0 0 24px;color:#251c1c;font-size:25px;line-height:1.25;font-weight:700">Hola, ${escaparHtml(datos.nombre)}.</h1>
            <p style="margin:0 0 18px;color:#4b4141;font-size:15px;line-height:1.7">Gracias por pensar en RUTABAR para tu evento. Te adjunto la cotización y la carta de tragos en un PDF para que revises todos los detalles.</p>
            ${seguimientoHtml}
            ${contactoHtml}
            <p style="margin:0;color:#251c1c;font-size:15px;line-height:1.6">Un abrazo,<br><strong>Matías Urquiza</strong><br>RUTABAR</p>
          </td></tr>
          <tr><td style="padding:18px 36px 22px;border-top:1px solid #eee6e3">
            <p style="margin:0;color:#817676;font-size:12px;line-height:1.5">Cotización y carta de tragos · PDF adjunto</p>
          </td></tr>
        </table>
      </td></tr>
    </table>
  </body>
</html>`

  let pdf: Uint8Array
  let logo: Buffer
  try {
    const archivos = await Promise.all([
      generarCotizacionPdf({
        nombre: datos.nombre, fecha: datos.fecha, ciudad: datos.ciudad || 'Por confirmar', lugar: datos.lugar,
        asistentes: datos.asistentes, whatsapp: datos.whatsapp || undefined, cartaId: datos.servicio.id,
        tragosElegidos: datos.tragosElegidos, duracion: datos.duracion,
        total, porPersona, montoReserva, montoSaldo, solicitaCartaDigital: datos.solicitaCartaDigital,
      }),
      readFile(path.join(process.cwd(), 'public', 'carta-pdf', 'logo-blanco.png')),
    ])
    pdf = archivos[0]
    logo = archivos[1]
  } catch (error) {
    console.error('No se pudo generar la cotización PDF', { tipo: error instanceof Error ? error.name : 'unknown' })
    return Response.json({ error: 'No pudimos preparar el PDF de la cotización. Inténtalo otra vez.' }, { status: 500 })
  }

  const pdfBase64 = Buffer.from(pdf).toString('base64')
  try {
    const enviadoCliente = await enviarCorreo(apiKey, {
      from: remitente,
      to: [datos.correo],
      reply_to: destinatario,
      subject: 'Tu cotización RUTABAR está lista',
      text: detalleTextoPlano,
      html,
      attachments: [
        { filename: 'Cotizacion-y-carta-RUTABAR.pdf', content: pdfBase64 },
        { filename: 'logo-rutabar.png', content: logo.toString('base64'), content_type: 'image/png', content_id: 'rutabar-logo' },
      ],
    })
    if (!enviadoCliente) {
      return Response.json({ error: 'El correo no se pudo enviar en este momento. Inténtalo otra vez o escríbenos por WhatsApp.' }, { status: 502 })
    }
  } catch (error) {
    console.error('No se pudo conectar con Resend', { tipo: error instanceof Error ? error.name : 'unknown' })
    return Response.json({ error: 'No se pudo conectar con el servicio de correo. Inténtalo otra vez o escríbenos por WhatsApp.' }, { status: 502 })
  }

  // Aviso interno: resumen del cliente, precio y de qué anuncio llegó. Si falla, el cliente ya recibió su PDF.
  const origenTexto = Object.entries(datos.origen).map(([clave, valor]) => `${clave}: ${valor}`).join('\n') || 'Sin datos de campaña (visita directa u orgánica).'
  const filasInternas: [string, string][] = [
    ['Cliente', datos.nombre],
    ['Correo', datos.correo],
    ['WhatsApp', datos.whatsapp || '—'],
    ['Fecha', fechaVisible || 'Por confirmar'],
    ['Comuna', datos.ciudad || 'Por confirmar'],
    ['Invitados', String(datos.asistentes)],
    ['Servicio', `${datos.servicio.nombre} · ${datos.duracion} h`],
    ['Carta', resumenServicio(datos.servicio, datos.tragosElegidos)],
    ['Total con IVA', `${clp(total)} (${clp(porPersona)} por persona)`],
    ['Carta digital', datos.solicitaCartaDigital ? 'Solicitada' : 'No'],
  ]
  const enlaceWhatsAppCliente = datos.whatsapp ? `https://wa.me/${datos.whatsapp.replace(/\D/g, '')}` : ''
  try {
    await enviarCorreo(apiKey, {
      from: remitente,
      to: [destinatario],
      reply_to: datos.correo,
      subject: `Nueva cotización · ${datos.nombre} · ${datos.servicio.nombre} · ${clp(total)}`,
      text: `${filasInternas.map(([clave, valor]) => `${clave}: ${valor}`).join('\n')}\n\nOrigen\n${origenTexto}`,
      html: `<!doctype html><html lang="es"><body style="font-family:Arial,Helvetica,sans-serif;color:#251c1c"><h2 style="color:#6d0002">Nueva cotización web</h2><table cellpadding="6" style="border-collapse:collapse">${filasInternas.map(([clave, valor]) => `<tr><td style="color:#817676">${escaparHtml(clave)}</td><td><strong>${escaparHtml(valor)}</strong></td></tr>`).join('')}</table>${enlaceWhatsAppCliente ? `<p><a href="${enlaceWhatsAppCliente}" style="color:#6d0002;font-weight:700">Escribirle por WhatsApp</a></p>` : ''}<h3 style="color:#6d0002">Origen</h3><pre style="font-family:inherit;white-space:pre-wrap">${escaparHtml(origenTexto)}</pre></body></html>`,
      attachments: [{ filename: 'Cotizacion-y-carta-RUTABAR.pdf', content: pdfBase64 }],
    })
  } catch (error) {
    console.error('No se pudo enviar el aviso interno', { tipo: error instanceof Error ? error.name : 'unknown' })
  }

  await enviarLeadMeta({
    request,
    eventoId: datos.eventoId,
    correo: datos.correo,
    telefono: datos.whatsapp,
    nombre: datos.nombre,
    valor: total,
    servicio: datos.servicio.nombre,
    urlOrigen: datos.origen.landing,
    fbclid: datos.origen.fbclid,
  })

  return Response.json({ enviado: true, total, porPersona, eventoId: datos.eventoId }, { status: 200 })
}
