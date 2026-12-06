'use client'

import { useState, type ReactNode } from 'react'

type Opcion = { valor: string; etiqueta: string; cantidad: number }

type Props = {
  opciones: Opcion[]
  total: number
  /** Las tarjetas, ya renderizadas en el servidor. */
  children: ReactNode
}

/**
 * Filtro de la carta por estilo.
 *
 * Las tarjetas llegan renderizadas desde el servidor y este componente solo
 * cambia un atributo del contenedor; el filtrado lo hace el CSS (ver
 * `CartaInteractiva`). Así los íconos de marca no viajan en el bundle.
 */
export function CartaFiltro({ opciones, total, children }: Props) {
  const [estilo, setEstilo] = useState('todos')
  const visibles = estilo === 'todos' ? total : opciones.find((opcion) => opcion.valor === estilo)?.cantidad ?? 0

  return (
    <div className="carta-int" data-estilo={estilo}>
      <div className="carta-int__barra">
        <div className="carta-int__familias" role="group" aria-label="Filtrar la carta por estilo">
          {[{ valor: 'todos', etiqueta: 'Todos', cantidad: total }, ...opciones].map((opcion) => (
            <button
              key={opcion.valor}
              type="button"
              className="carta-int__tab"
              aria-pressed={estilo === opcion.valor}
              onClick={() => setEstilo(opcion.valor)}
            >
              {opcion.etiqueta} <span aria-hidden="true">({opcion.cantidad})</span>
            </button>
          ))}
        </div>
        <p className="carta-int__cuenta" aria-live="polite">{visibles} opciones</p>
      </div>
      {children}
    </div>
  )
}
