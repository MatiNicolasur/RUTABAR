import Link from 'next/link'
import { CotizacionForm } from '@/components/CotizacionForm'
import { Ranura } from '@/components/Ranura'
import { PAGO } from '@/data/pago'
import { asistentesEnRango, servicioPublico } from '@/data/oferta'
import { metadataPagina } from '@/lib/seo'

export const metadata = metadataPagina(
  'Cotiza tu evento',
  'Elige tu barra libre, indica invitados y horas, y recibe en minutos la cotización con el precio final en tu correo.',
  '/cotizar',
)

type Parametros = {
  servicio?: string
  pack?: string
  carta?: string
  invitados?: string
  horas?: string
  tragos?: string
}

/** Cotizador público: el precio se calcula con la misma fórmula que usa la API. */
export default async function PaginaCotizar({
  searchParams,
}: {
  searchParams: Promise<Parametros>
}) {
  const parametros = await searchParams
  const servicio = servicioPublico(parametros.servicio ?? parametros.pack ?? parametros.carta)
  const invitados = Number(parametros.invitados)
  const tragos = parametros.tragos?.split(',').map((id) => id.trim()).filter(Boolean)

  return (
    <>
      <header className="pagina-cabecera pagina-cabecera--compacta">
        <div className="lienzo pagina-cabecera__interior">
          <p className="micro">Cotizar</p>
          <h1>Cotiza en un minuto.</h1>
          <p className="lead">Elige tu barra, cuéntanos de tu evento y te enviamos al correo el precio final con IVA, la carta en PDF y las condiciones.</p>
        </div>
      </header>

      <section className="seccion seccion--cotizador" aria-label="Cotizador">
        <div className="lienzo">
          <CotizacionForm
            servicioInicial={servicio?.id ?? (tragos?.length ? 'a-tu-medida' : undefined)}
            asistentesIniciales={asistentesEnRango(invitados) ? invitados : undefined}
            duracionInicial={Number(parametros.horas) || undefined}
            tragosIniciales={tragos}
            enfocado={Boolean(servicio) && servicio?.tipo !== 'medida'}
          />
        </div>
      </section>

      <Ranura
        id="titulo-que-incluye"
        micro="Incluido en el servicio"
        titulo="Una barra libre, atendida por nuestro equipo."
        imagen="/fotos/bartender-cotizando.jpg"
        imagenAlt="Bartender entrega un cóctel frente a una barra al aire libre"
        medida="retrato"
        invertida
        enfoque="center 45%"
      >
        <ul className="lista-marcada">
          <li>Barra montada y operativa en el lugar del evento.</li>
          <li>Cristalería, hielo, mixers, insumos y guarniciones frescas.</li>
          <li>Servicio de barra libre durante las horas contratadas.</li>
          <li>Montaje antes del evento y desmontaje al terminar.</li>
          <li>La comuna y el traslado se confirman en la cotización.</li>
        </ul>
      </Ranura>

      <section className="seccion seccion--tinta" aria-labelledby="titulo-condiciones-cotizacion">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">Reserva y beneficios</p>
            <h2 className="h2" id="titulo-condiciones-cotizacion">{PAGO.resumen}</h2>
            <p className="lead">{PAGO.detalle}</p>
          </div>
          <div className="rejilla rejilla--2">
            <article className="condicion">
              <h3 className="condicion__titulo">Servicio de barra libre</h3>
              <p>Tu cotización considera servicio libre de las bebidas de la carta elegida durante todas las horas contratadas.</p>
            </article>
            <article className="condicion">
              <h3 className="condicion__titulo">Carta digital con branding</h3>
              <p>Si la quieres, puedes solicitarla sin costo y con al menos 5 días de anticipación.</p>
            </article>
          </div>
          <p className="nota-pie">
            ¿Quieres ver qué incluye cada carta?{' '}
            <Link className="enlace" href="/carta">Revisa la carta</Link> antes de enviar tu solicitud.
          </p>
        </div>
      </section>
    </>
  )
}
