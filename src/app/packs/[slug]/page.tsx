import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArteServicio } from '@/components/ArteServicio'
import { CotizacionForm } from '@/components/CotizacionForm'
import { Icono } from '@/components/Icono'
import Image from 'next/image'
import { IlustracionTrago } from '@/components/IlustracionTrago'
import { ILUSTRACIONES } from '@/data/ilustraciones'
import { TarjetaServicio } from '@/components/TarjetaServicio'
import { PACKS, PRECIOS, SERVICIOS, contenidoServicio, listaNatural, opcionesServicio, precioReferencia } from '@/data/oferta'
import { clp } from '@/lib/formato'
import { metadataPagina } from '@/lib/seo'

type Parametros = { slug: string }

const PUBLICABLES = SERVICIOS.filter((servicio) => servicio.tipo !== 'medida')

export function generateStaticParams() {
  return PUBLICABLES.map((servicio) => ({ slug: servicio.slug }))
}

export async function generateMetadata({ params }: { params: Promise<Parametros> }) {
  const { slug } = await params
  const servicio = PUBLICABLES.find((opcion) => opcion.slug === slug)
  if (!servicio) return {}
  const { tragos } = contenidoServicio(servicio)
  return metadataPagina(
    `${servicio.nombre}: barra libre para eventos`,
    `${servicio.nombre}: ${listaNatural(tragos.slice(0, 6).map((trago) => trago.nombre))}. Barra móvil atendida en Santiago desde ${clp(precioReferencia(servicio))} por persona.`,
    `/packs/${servicio.slug}`,
  )
}

/** Página de destino de cada pack: pensada para que el anuncio de un estilo lleve a ese estilo. */
export default async function PaginaPack({ params }: { params: Promise<Parametros> }) {
  const { slug } = await params
  const servicio = PUBLICABLES.find((opcion) => opcion.slug === slug)
  if (!servicio) notFound()

  const { tragos, mocktails, bebidas } = contenidoServicio(servicio)
  const calientes = tragos.some((trago) => trago.caliente)
  const otros = (servicio.tipo === 'pack' ? PACKS : PUBLICABLES).filter((opcion) => opcion.id !== servicio.id).slice(0, 3)

  return (
    <>
      <header className="pagina-cabecera">
        <div className="lienzo pack-cabecera">
          <div className="pagina-cabecera__interior">
            <p className="micro">{servicio.tipo === 'pack' ? 'Pack por estilo' : 'Servicio base'} · {servicio.bajada}</p>
            <h1>{servicio.nombre}</h1>
            <p className="lead">{servicio.paraQuien} Barra libre atendida con {opcionesServicio(servicio)} opciones, bartenders, cristalería e insumos.</p>
            <p className="pack-cabecera__precio">
              <span>desde</span>
              <strong>{clp(precioReferencia(servicio))}</strong>
              <span>por persona · IVA incluido</span>
            </p>
            <div className="pack-cabecera__acciones">
              <Link className="boton boton--claro" href="#cotizar">Cotizar este pack</Link>
            </div>
          </div>
          <div className="pack-cabecera__foto">
            <ArteServicio servicio={servicio} priority sizes="(min-width: 56rem) 45vw, 100vw" />
          </div>
        </div>
      </header>

      <section className="seccion" aria-labelledby="titulo-incluye-pack">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">La carta</p>
            <h2 className="h2" id="titulo-incluye-pack">Qué se sirve</h2>
          </div>
          <ul className="pack-lista">
            {tragos.map((trago) => (
              <li key={trago.id}>
                <span className="pack-lista__icono pack-lista__icono--ilustrado" aria-hidden="true">{trago.imagen ? <Image src={trago.imagen} alt="" width={48} height={60} sizes="48px" /> : <IlustracionTrago receta={ILUSTRACIONES[trago.id]} />}</span>
                <div><strong>{trago.nombre}</strong><span>{trago.descripcion}</span></div>
              </li>
            ))}
            {mocktails ? (
              <li>
                <span className="pack-lista__icono" aria-hidden="true"><Icono nombre="24" tamano={40} /></span>
                <div>
                  <strong>{mocktails.cantidad} {mocktails.cantidad === 1 ? 'mocktail' : 'mocktails'} a elección</strong>
                  <span>Entre {listaNatural(mocktails.opciones.map((trago) => trago.nombre))}.</span>
                </div>
              </li>
            ) : null}
            <li>
              <span className="pack-lista__icono" aria-hidden="true"><Icono nombre="22" tamano={40} /></span>
              <div><strong>Bebidas y agua</strong><span>{listaNatural(bebidas.map((bebida) => bebida.nombre))}.</span></div>
            </li>
          </ul>
          {calientes ? <p className="pack-aviso">Este pack tiene tragos calientes o con café: coordinamos un punto eléctrico en el lugar o los llevamos preparados en termos.</p> : null}
        </div>
      </section>

      <section className="seccion seccion--papel-hondo seccion--cotizador" id="cotizar" aria-labelledby="titulo-cotizar-pack">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">Cotizar</p>
            <h2 className="h2" id="titulo-cotizar-pack">Cotiza este pack</h2>
            <p className="lead">Cuéntanos de tu evento y te enviamos el precio final al correo. Incluye IVA, traslado en Santiago, montaje y bartenders.</p>
          </div>
          <CotizacionForm servicioInicial={servicio.id} enfocado />
        </div>
      </section>

      <section className="seccion" aria-labelledby="titulo-otros-packs">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">Otras opciones</p>
            <h2 className="h2" id="titulo-otros-packs">También te puede gustar</h2>
          </div>
          <div className="grilla-servicios">
            {otros.map((opcion) => <TarjetaServicio servicio={opcion} key={opcion.id} />)}
          </div>
          <p className="nota-pie">Precios por persona para {PRECIOS.personasReferencia} invitados y {PRECIOS.horasReferencia} horas. <Link className="enlace" href="/packs">Ver todos los packs</Link>.</p>
        </div>
      </section>
    </>
  )
}
