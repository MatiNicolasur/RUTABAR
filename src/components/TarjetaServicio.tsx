import Link from 'next/link'
import { CARTA_TOTAL, TARIFA_POR_NIVEL, contenidoServicio, opcionesServicio, precioReferencia, type Servicio } from '@/data/oferta'
import { clp } from '@/lib/formato'
import { ArteServicio } from './ArteServicio'

/** Tarjeta de un servicio o pack: foto, tragos, precio "desde" y dos acciones. */
export function TarjetaServicio({ servicio, destacada = false, idSufijo = '' }: { servicio: Servicio; destacada?: boolean; idSufijo?: string }) {
  const esMedida = servicio.tipo === 'medida'
  const { tragos } = contenidoServicio(servicio)
  const muestra = tragos.filter((trago) => trago.estilo !== 'sin-alcohol').slice(0, 6)
  const resto = tragos.length - muestra.length
  const tituloId = `titulo-servicio-${servicio.id}${idSufijo}`
  // La copia de la cinta del celular se puede tocar, pero no entra al recorrido del teclado.
  const tab = idSufijo ? -1 : undefined
  // La ruta a medida no tiene página propia: lleva directo al cotizador.
  const enlace = esMedida ? '/cotizar?servicio=a-tu-medida' : `/packs/${servicio.slug}`
  const desde = esMedida ? precioReferencia({ ...servicio, tipo: 'pack', tarifaPorPersona: TARIFA_POR_NIVEL.A }) : precioReferencia(servicio)

  return (
    <article className={destacada ? 'tarjeta-servicio tarjeta-servicio--destacada' : 'tarjeta-servicio'} aria-labelledby={tituloId}>
      <Link className="tarjeta-servicio__foto" href={enlace} tabIndex={-1} aria-hidden="true">
        <ArteServicio servicio={servicio} sizes="(min-width: 78rem) 340px, (min-width: 48rem) 45vw, 90vw" />
        {servicio.temporada ? <span className="tarjeta-servicio__sello">Temporada de {servicio.temporada}</span> : null}
      </Link>
      <div className="tarjeta-servicio__cuerpo">
        <p className="tarjeta-servicio__bajada">{servicio.bajada}</p>
        <h3 id={tituloId}><Link href={enlace} tabIndex={tab}>{servicio.nombre}</Link></h3>
        {esMedida ? (
          <p className="tarjeta-servicio__detalle">Elige de 4 a 8 tragos entre {CARTA_TOTAL.length} opciones de la Carta Total: clásicos, verano, spritz, fuertes, calientes, café y sin alcohol. Cerveza, bebidas y agua incluidas.</p>
        ) : (
          <>
            <ul className="tarjeta-servicio__tragos">
              {muestra.map((trago) => <li key={trago.id}>{trago.nombre}</li>)}
              {resto > 0 ? <li className="tarjeta-servicio__mas">+{resto} más</li> : null}
            </ul>
            <p className="tarjeta-servicio__detalle">{opcionesServicio(servicio)} opciones · mocktails, bebidas y agua incluidos</p>
          </>
        )}
        <div className="tarjeta-servicio__pie">
          <p className="tarjeta-servicio__precio">
            <span>desde</span>
            <strong>{clp(desde)}</strong>
            <span>por persona</span>
          </p>
          <Link className="boton tarjeta-servicio__accion" href={`/cotizar?servicio=${servicio.id}`} tabIndex={tab}>{esMedida ? 'Armar mi carta' : 'Cotizar'}</Link>
        </div>
      </div>
    </article>
  )
}
