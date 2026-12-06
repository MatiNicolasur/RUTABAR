import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { generarCotizacionPdf } from '../src/lib/cotizacion-pdf'
import { SERVICIOS, calcularPrecio } from '../src/data/oferta'

/** Genera un PDF de ejemplo por servicio en output/pdf para revisarlos sin enviar correos. */
async function main() {
  const carpeta = path.join(process.cwd(), 'output', 'pdf')
  await mkdir(carpeta, { recursive: true })
  for (const servicio of SERVICIOS) {
    const tragosElegidos = servicio.tipo === 'medida' ? ['negroni', 'pisco-sour', 'aperol-spritz', 'mojito', 'mocktail-tropical'] : []
    const asistentes = 60
    const duracion = 5
    const { total, porPersona } = calcularPrecio(servicio, asistentes, duracion, tragosElegidos)
    const montoReserva = Math.round(total / 2)
    const pdf = await generarCotizacionPdf({
      nombre: 'Cliente de prueba', fecha: '2027-01-16', ciudad: 'Las Condes', lugar: '',
      asistentes, whatsapp: '+56 9 1234 5678', cartaId: servicio.id, tragosElegidos, duracion,
      total, porPersona, montoReserva, montoSaldo: total - montoReserva, solicitaCartaDigital: true,
    })
    const archivo = path.join(carpeta, `cotizacion-${servicio.slug}.pdf`)
    await writeFile(archivo, pdf)
    process.stdout.write(`${archivo}\n`)
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : 'No se pudo generar el PDF'}\n`)
  process.exitCode = 1
})
