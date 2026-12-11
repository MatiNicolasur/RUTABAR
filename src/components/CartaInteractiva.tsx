import { CARTA_TOTAL, ESTILOS, ORDEN_ESTILOS, serviciosConTrago } from '@/data/oferta'
import { CartaFiltro } from './CartaFiltro'
import { ILUSTRACIONES } from '@/data/ilustraciones'
import { IlustracionTrago } from './IlustracionTrago'
import { TarjetaTrago } from './TarjetaTrago'

// Una regla por estilo: el filtro solo cambia `data-estilo` del contenedor.
const REGLAS_FILTRO = ORDEN_ESTILOS
  .map((estilo) => `.carta-int[data-estilo='${estilo}'] .trago-card:not([data-estilo='${estilo}']){display:none}`)
  .join('')

/** La Carta Total se compone en el servidor; cada tarjeta maneja su apertura en el cliente. */
export function CartaInteractiva() {
  const opciones = ORDEN_ESTILOS.map((estilo) => ({
    valor: estilo,
    etiqueta: ESTILOS[estilo].nombre,
    cantidad: CARTA_TOTAL.filter((trago) => trago.estilo === estilo).length,
  })).filter((opcion) => opcion.cantidad > 0)
  const tragos = ORDEN_ESTILOS.flatMap((estilo) => CARTA_TOTAL.filter((trago) => trago.estilo === estilo))

  return (
    <div className="carta-publica">
      <style>{REGLAS_FILTRO}</style>
      <CartaFiltro opciones={opciones} total={tragos.length}>
        <ul className="carta-lista">
          {tragos.map((trago) => (
            <TarjetaTrago
              key={trago.id}
              trago={trago}
              arte={trago.imagen ? undefined : <IlustracionTrago receta={ILUSTRACIONES[trago.id]} />}
              servicios={serviciosConTrago(trago.id).map((servicio) => servicio.nombre)}
            />
          ))}
        </ul>
      </CartaFiltro>
    </div>
  )
}
