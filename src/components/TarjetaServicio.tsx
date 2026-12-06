import Image from 'next/image'
import Link from 'next/link'
import { contenidoServicio, opcionesServicio, precioReferencia, type Servicio } from '@/data/oferta'
import { clp } from '@/lib/formato'

/** Tarjeta de un servicio o pack: foto, tragos, precio "desde" y dos acciones. */
export function TarjetaServicio({ servicio, destacada = false }: { servicio: Servicio; destacada?: boolean }) {
  const { tragos } = contenidoServicio(servicio)
  const muestra = tragos.filter((trago) => trago.estilo !== 'sin-alcohol' || servicio.id === 'sin-alcohol').slice(0, 6)
  const resto = tragos.length - muestra.length
  const tituloId = `titulo-servicio-${servicio.id}`

  return (
    <article className={destacada ? 'tarjeta-servicio tarjeta-servicio--destacada' : 'tarjeta-servicio'} aria-labelledby={tituloId}>
      <Link className="tarjeta-servicio__foto" href={`/packs/${servicio.slug}`} tabIndex={-1} aria-hidden="true">
        <Image src={servicio.imagen} alt="" fill sizes="(min-width: 78rem) 340px, (min-width: 48rem) 45vw, 90vw" quality={65} />
        {servicio.temporada ? <span className="tarjeta-servicio__sello">Temporada de {servicio.temporada}</span> : null}
      </Link>
      <div className="tarjeta-servicio__cuerpo">
        <p className="tarjeta-servicio__bajada">{servicio.bajada}</p>
        <h3 id={tituloId}><Link href={`/packs/${servicio.slug}`}>{servicio.nombre}</Link></h3>
        <ul className="tarjeta-servicio__tragos">
          {muestra.map((trago) => <li key={trago.id}>{trago.nombre}</li>)}
          {resto > 0 ? <li className="tarjeta-servicio__mas">+{resto} más</li> : null}
        </ul>
        <p className="tarjeta-servicio__detalle">{opcionesServicio(servicio)} opciones · mocktails, bebidas y agua incluidos</p>
        <div className="tarjeta-servicio__pie">
          <p className="tarjeta-servicio__precio">
            <span>desde</span>
            <strong>{clp(precioReferencia(servicio))}</strong>
            <span>por persona</span>
          </p>
          <Link className="boton tarjeta-servicio__accion" href={`/cotizar?servicio=${servicio.id}`}>Ver mi precio</Link>
        </div>
      </div>
    </article>
  )
}
