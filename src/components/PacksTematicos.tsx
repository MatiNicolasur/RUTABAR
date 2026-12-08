import Link from 'next/link'
import { PRECIOS, packsPorTemporada } from '@/data/oferta'
import { TarjetaServicio } from './TarjetaServicio'

/** Grilla de packs temáticos, con los de la temporada primero. */
export function PacksTematicos({ titulo = 'Packs por estilo', limite }: { titulo?: string; limite?: number }) {
  const packs = packsPorTemporada()
  const visibles = limite ? packs.slice(0, limite) : packs

  return (
    <section className="seccion packs-tematicos" id="packs" aria-labelledby="titulo-packs-tematicos">
      <div className="lienzo">
        <div className="seccion__encabezado">
          <p className="micro">Packs</p>
          <h2 className="h2" id="titulo-packs-tematicos">{titulo}</h2>
          <p className="lead">Seis tragos de un mismo estilo, más mocktails, bebidas y agua. Barra libre de {PRECIOS.horasReferencia} horas, ajustable de {PRECIOS.duraciones[0]} a {PRECIOS.duraciones.at(-1)}.</p>
        </div>
        <div className="grilla-servicios">
          {visibles.map((pack) => <TarjetaServicio servicio={pack} key={pack.id} />)}
        </div>
        {limite && packs.length > limite ? (
          <p className="packs-tematicos__mas"><Link className="boton boton--fantasma" href="/packs">Ver los {packs.length} packs</Link></p>
        ) : null}
        <p className="nota-pie">Precios por persona con IVA para {PRECIOS.personasReferencia} invitados y {PRECIOS.horasReferencia} horas. Cotiza y te enviamos el total exacto por correo.</p>
      </div>
    </section>
  )
}
