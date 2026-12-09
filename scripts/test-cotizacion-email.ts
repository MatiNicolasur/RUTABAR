import assert from 'node:assert/strict'
import { PDFArray, PDFDocument, PDFRawStream, decodePDFRawStream } from 'pdf-lib'
import { POST } from '../src/app/api/cotizaciones/route'
import { POST as generarPdfDescargable } from '../src/app/api/cotizaciones/pdf/route'
import { generarCotizacionPdf } from '../src/lib/cotizacion-pdf'
import { CARTA_TOTAL, SERVICIOS, SERVICIOS_WEB, calcularPrecio, itemCarta, opcionesServicio, servicioPorId, servicioPublico } from '../src/data/oferta'

function solicitud(cuerpo: unknown) {
  return new Request('http://localhost/api/cotizaciones', {
    method: 'POST', headers: { 'Content-Type': 'application/json', 'user-agent': 'prueba' },
    body: JSON.stringify(cuerpo),
  })
}

async function textoPdf(pdf: Buffer): Promise<string> {
  const documento = await PDFDocument.load(pdf)
  const contenidos = documento.getPages()[0].node.Contents()
  assert(contenidos instanceof PDFArray)
  return contenidos.asArray().map((referencia) => {
    const stream = documento.context.lookup(referencia)
    assert(stream instanceof PDFRawStream)
    return Buffer.from(decodePDFRawStream(stream).decode()).toString('latin1')
  }).join('\n')
}

const enPdf = (operaciones: string, texto: string) => operaciones.includes(Buffer.from(texto, 'latin1').toString('hex').toUpperCase())

async function main() {
  // Datos: cada servicio apunta a tragos que existen y los ids no se repiten.
  assert.equal(new Set(CARTA_TOTAL.map((trago) => trago.id)).size, CARTA_TOTAL.length)
  for (const servicio of SERVICIOS) {
    for (const id of [...servicio.tragos, ...servicio.incluye, ...(servicio.mocktailsAElegir?.de ?? [])]) itemCarta(id)
  }

  // Precios: con 40 personas y 5 horas, los servicios base cuestan lo mismo que las tarifas anteriores.
  assert.equal(calcularPrecio(servicioPorId('reducida')!, 40, 5).total, 528_000)
  assert.equal(calcularPrecio(servicioPorId('completa')!, 40, 5).total, 648_000)
  assert.equal(calcularPrecio(servicioPorId('sin-alcohol')!, 40, 5).total, 448_000)
  assert.equal(calcularPrecio(servicioPorId('reducida')!, 100, 5).total, 1_200_000)
  assert.equal(calcularPrecio(servicioPorId('reducida')!, 40, 12).total, 861_000)
  assert.equal(calcularPrecio(servicioPorId('a-tu-medida')!, 40, 5, ['negroni']).porPersona, 17_900)
  assert.equal(opcionesServicio(servicioPorId('completa')!), 30)
  assert.equal(opcionesServicio(servicioPorId('sin-alcohol')!), 9)

  // La web ofrece primero la ruta a medida y luego los packs; los retirados se reemplazan.
  assert.equal(SERVICIOS_WEB[0].id, 'a-tu-medida')
  assert(SERVICIOS_WEB.every((servicio) => servicio.tipo !== 'base'))
  assert.equal(servicioPublico('reducida')?.id, 'ruta-clasica')
  assert.equal(servicioPublico('completa')?.id, 'a-tu-medida')
  assert.equal(servicioPublico('ruta-zero')?.id, 'a-tu-medida')
  assert.equal(servicioPublico('ruta-verano')?.id, 'ruta-verano')

  // PDF descargable (portal de finanzas): mantiene el contrato anterior, con los servicios retirados incluidos.
  const total40 = calcularPrecio(servicioPorId('completa')!, 40, 4).total
  const pdfDescargable = await generarPdfDescargable(new Request('http://localhost/api/cotizaciones/pdf', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      nombre: 'Cliente de prueba', fecha: '2026-11-14', ciudad: 'Santiago', lugar: 'Patio de eventos',
      asistentes: 40, whatsapp: '56912345678', cartaId: 'completa', duracion: 4,
      total: total40, totalNeto: Math.round(total40 / 1.19), porPersona: total40 / 40,
      montoReserva: total40 / 2, montoSaldo: total40 / 2, solicitaCartaDigital: false,
    }),
  }))
  assert.equal(pdfDescargable.status, 200)
  assert.equal((await PDFDocument.load(Buffer.from(await pdfDescargable.arrayBuffer()))).getPageCount(), 1)

  // Cada servicio genera un PDF de una página.
  for (const servicio of SERVICIOS) {
    const tragos = servicio.tipo === 'medida' ? ['negroni', 'mojito', 'mocktail-citrico', 'piscola', 'vino-navegado', 'hugo-spritz', 'margarita', 'schop'] : []
    const { total, porPersona } = calcularPrecio(servicio, 300, 12, tragos)
    const archivo = await generarCotizacionPdf({
      nombre: 'Cliente con un nombre bastante largo de prueba', fecha: '', ciudad: 'Por confirmar', lugar: '',
      asistentes: 300, cartaId: servicio.id, tragosElegidos: tragos, duracion: 12, total, porPersona,
      montoReserva: Math.round(total / 2), montoSaldo: total - Math.round(total / 2), solicitaCartaDigital: true,
    })
    assert.equal((await PDFDocument.load(archivo)).getPageCount(), 1, servicio.nombre)
  }

  process.env.RESEND_API_KEY = 'clave-simulada'
  process.env.RESEND_FROM_EMAIL = 'RUTABAR <contacto@rutabar.cl>'
  process.env.RESEND_TO_EMAIL = 'contacto@rutabar.cl'
  process.env.META_PIXEL_ID = '123'
  process.env.META_CAPI_TOKEN = 'token-simulado'

  const envios: { url: string; cuerpo: Record<string, unknown> }[] = []
  const fetchOriginal = globalThis.fetch
  globalThis.fetch = (async (url: RequestInfo | URL, opciones?: RequestInit) => {
    envios.push({ url: String(url), cuerpo: JSON.parse(String(opciones?.body)) as Record<string, unknown> })
    return new Response(JSON.stringify({ id: 'simulado' }), { status: 200 })
  }) as typeof fetch

  try {
    const datos = {
      nombre: 'Cliente de prueba', correo: 'cliente@example.com', whatsapp: '+56 9 1111 2222',
      fecha: '2027-01-16', ciudad: 'Las Condes', asistentes: 20, servicioId: 'ruta-verano', duracion: 5,
      solicitaCartaDigital: true, eventoId: 'evento-prueba',
      origen: { utm_source: 'facebook', utm_campaign: 'verano-2027', fbclid: 'abc', landing: 'https://www.rutabar.cl/packs/ruta-verano' },
    }

    assert.equal((await POST(solicitud({ ...datos, correo: '' }))).status, 400)
    assert.equal((await POST(solicitud({ ...datos, servicioId: 'a-tu-medida', tragosElegidos: ['mojito'] }))).status, 400)
    assert.equal(envios.length, 0)

    const respuesta = await POST(solicitud(datos))
    assert.equal(respuesta.status, 200)
    const { total } = calcularPrecio(servicioPorId('ruta-verano')!, 20, 5)
    assert.deepEqual(await respuesta.json(), { enviado: true, total, porPersona: Math.round(total / 20), eventoId: 'evento-prueba' })

    const [cliente, interno, meta] = envios
    assert.deepEqual(cliente.cuerpo.to, ['cliente@example.com'])
    assert.equal(cliente.cuerpo.bcc, undefined)
    assert.match(String(cliente.cuerpo.html), /Matías Urquiza/)
    assert.match(String(cliente.cuerpo.text), /16\/01\/2027/)
    assert.doesNotMatch(String(cliente.cuerpo.text), /utm_|facebook/)

    assert.deepEqual(interno.cuerpo.to, ['contacto@rutabar.cl'])
    assert.equal(interno.cuerpo.reply_to, 'cliente@example.com')
    assert.match(String(interno.cuerpo.subject), /Ruta Verano/)
    assert.match(String(interno.cuerpo.text), /utm_campaign: verano-2027/)

    assert.match(meta.url, /graph\.facebook\.com\/v21\.0\/123\/events/)
    const evento = (meta.cuerpo.data as Record<string, unknown>[])[0]
    assert.equal(evento.event_name, 'Lead')
    assert.equal(evento.event_id, 'evento-prueba')
    assert.match(String((evento.user_data as Record<string, string[]>).em[0]), /^[a-f0-9]{64}$/)

    const pdf = Buffer.from((cliente.cuerpo.attachments as { content: string }[])[0].content, 'base64')
    const operaciones = await textoPdf(pdf)
    for (const texto of ['Ruta Verano', 'Gin Tropical', '+56 9 1111 2222']) assert(enPdf(operaciones, texto), `Falta ${texto} en el PDF`)

    // Sin fecha ni comuna también se envía; a medida con 4 tragos también.
    envios.length = 0
    const sinFecha = await POST(solicitud({ ...datos, fecha: '', ciudad: '', servicioId: 'a-tu-medida', tragosElegidos: ['negroni', 'mojito', 'piscola', 'mocktail-citrico'] }))
    assert.equal(sinFecha.status, 200)
    assert.match(String(envios[0].cuerpo.text), /Cuando tengas la fecha/)

    // Enlaces antiguos con `cartaId` siguen funcionando.
    envios.length = 0
    const antiguo = await POST(solicitud({ ...datos, servicioId: undefined, cartaId: 'completa', origen: undefined }))
    assert.equal(antiguo.status, 200)
    assert.match(String(envios[1].cuerpo.text), /Sin datos de campaña/)

    process.stdout.write('Prueba correcta: precios, PDF por servicio, correo al cliente, aviso interno con origen y Lead a Meta.\n')
  } finally {
    globalThis.fetch = fetchOriginal
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.stack ?? error.message : 'Falló la prueba'}\n`)
  process.exitCode = 1
})
