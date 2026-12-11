'use client'

import Image from 'next/image'
import { useId, useState, type ReactNode } from 'react'
import { ESTILOS, type ItemCarta } from '@/data/oferta'

type Props = {
  trago: ItemCarta
  /** Ícono ya renderizado en el servidor, para los tragos sin foto. */
  arte?: ReactNode
  /** Nombres de los servicios y packs que incluyen el trago. */
  servicios?: string[]
}

export function TarjetaTrago({ trago, arte, servicios = [] }: Props) {
  const [modo, setModo] = useState<'cerrada' | 'hover' | 'fija'>('cerrada')
  const abierta = modo !== 'cerrada'
  const detalleId = useId()

  return (
    <li
      className={trago.imagen ? 'trago-card' : 'trago-card trago-card--sin-foto'}
      data-trago={trago.id}
      data-estilo={trago.estilo}
      data-open={abierta}
      onPointerEnter={(evento) => {
        if (evento.pointerType === 'mouse') setModo((actual) => actual === 'cerrada' ? 'hover' : actual)
      }}
      onPointerLeave={(evento) => {
        if (evento.pointerType === 'mouse') setModo((actual) => actual === 'hover' ? 'cerrada' : actual)
      }}
    >
      {trago.imagen ? (
        <Image
          src={trago.imagen}
          alt={`${trago.nombre}${trago.vaso ? ` servido en ${trago.vaso}` : ''}.`}
          fill
          sizes="(min-width: 78rem) 25vw, (min-width: 62rem) 33vw, 45vw"
          className="trago-card__imagen"
        />
      ) : (
        <div className="trago-card__arte" aria-hidden="true">{arte}</div>
      )}

      <span className="trago-card__estilo">{ESTILOS[trago.estilo].nombre}</span>

      <h3 className="trago-card__titulo">
        <button
          type="button"
          className="trago-card__boton"
          aria-label={`${abierta ? 'Ocultar' : 'Ver'} detalles de ${trago.nombre}`}
          aria-expanded={abierta}
          aria-controls={detalleId}
          onClick={() => setModo((actual) => actual === 'fija' ? 'cerrada' : 'fija')}
          onKeyDown={(evento) => {
            if (evento.key === 'Escape') setModo('cerrada')
          }}
        >
          <span className="trago-card__nombre">{trago.nombre}</span>
        </button>
      </h3>

      <div className="trago-card__info" id={detalleId} aria-hidden={!abierta}>
        <p className="trago-card__descripcion">{trago.descripcion}</p>
        {trago.vaso ? <p className="trago-card__ficha">{trago.vaso}</p> : null}
        {servicios.length ? <p className="trago-card__ficha">Está en: {servicios.join(', ')}</p> : null}
      </div>
    </li>
  )
}
