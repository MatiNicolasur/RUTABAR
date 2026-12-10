import Link from 'next/link'
import { PRECIOS, SERVICIO_A_MEDIDA, packsPorTemporada } from '@/data/oferta'
import { TarjetaServicio } from './TarjetaServicio'

/** Grilla de packs temáticos, con los de la temporada primero. */
export function PacksTematicos({ titulo = 'Elige tu ruta', limite }: { titulo?: string; limite?: number }) {
  const packs = packsPorTemporada()
  const visibles = limite ? packs.slice(0, limite) : packs

  return (
    <section className="seccion packs-tematicos" id="packs" aria-labelledby="titulo-packs-tematicos">
      <div className="lienzo">
        <div className="seccion__encabezado">
          <p className="micro">Rutas</p>
          <h2 className="h2" id="titulo-packs-tematicos">{titulo}</h2>
          <p className="lead">Arma tu carta con los tragos que quieras, o elige un pack de seis tragos de un mismo estilo con mocktails, bebidas y agua. Barra libre de {PRECIOS.horasReferencia} horas, ajustable de {PRECIOS.duraciones[0]} a {PRECIOS.duraciones.at(-1)}.</p>
        </div>
      </div>
      {/* En el celular las rutas avanzan solas en una cinta infinita (en sentido
          contrario a la galería). La segunda copia solo existe para el loop:
          no se lee ni se enfoca, y en escritorio se oculta y queda la grilla. */}
      <div className="cinta-rutas">
        <div className="cinta-rutas__pista">
          {['', '-copia'].map((sufijo) => (
            <div className={sufijo ? 'grilla-servicios cinta-rutas__copia' : 'grilla-servicios'} key={sufijo} aria-hidden={sufijo ? true : undefined} inert={sufijo ? true : undefined}>
              <TarjetaServicio servicio={SERVICIO_A_MEDIDA} destacada idSufijo={sufijo} />
              {visibles.map((pack) => <TarjetaServicio servicio={pack} key={pack.id} idSufijo={sufijo} />)}
            </div>
          ))}
        </div>
      </div>
      <div className="lienzo">
        {limite && packs.length > limite ? (
          <p className="packs-tematicos__mas"><Link className="boton boton--fantasma" href="/packs">Ver los {packs.length} packs</Link></p>
        ) : null}
        <p className="nota-pie">Precios por persona con IVA para {PRECIOS.personasReferencia} invitados y {PRECIOS.horasReferencia} horas. Cotiza y te enviamos el total exacto por correo.</p>
      </div>
    </section>
  )
}
