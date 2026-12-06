import Link from 'next/link'
import { PRECIOS, SERVICIOS_BASE, SERVICIO_A_MEDIDA, TARIFA_POR_NIVEL, calcularPrecio } from '@/data/oferta'
import { clp } from '@/lib/formato'
import { Sello } from './Sello'
import { TarjetaServicio } from './TarjetaServicio'

/** Servicios base (Esencial, Full, Zero) y la opción a medida. */
export function RutasServicio({ vista = 'inicio' }: { vista?: 'inicio' | 'servicios' }) {
  const esServicios = vista === 'servicios'
  const desdeMedida = calcularPrecio({ ...SERVICIO_A_MEDIDA, tarifaPorPersona: TARIFA_POR_NIVEL.A }, PRECIOS.personasReferencia, PRECIOS.horasReferencia).porPersona

  return (
    <section className="seccion rutas-servicio" id={esServicios ? 'modalidades' : 'servicios'} aria-labelledby="titulo-rutas-servicio">
      <div className="lienzo">
        <div className="seccion__encabezado">
          <p className="micro">Servicios base</p>
          <h2 className="h2" id="titulo-rutas-servicio">Elige tu ruta.</h2>
          <p className="lead">Barra libre con bartenders, cristalería e insumos. Precio por persona para {PRECIOS.personasReferencia} invitados y {PRECIOS.horasReferencia} horas; el cotizador ajusta el total a tu evento.</p>
        </div>

        <div className="grilla-servicios">
          {SERVICIOS_BASE.map((servicio) => <TarjetaServicio servicio={servicio} destacada={servicio.id === 'completa'} key={servicio.id} />)}

          <article className="tarjeta-servicio tarjeta-servicio--medida" aria-labelledby="titulo-ruta-medida">
            <div className="tarjeta-servicio__arte" aria-hidden="true"><Sello tamano={150} /></div>
            <div className="tarjeta-servicio__cuerpo">
              <p className="tarjeta-servicio__bajada">{SERVICIO_A_MEDIDA.bajada}</p>
              <h3 id="titulo-ruta-medida">{SERVICIO_A_MEDIDA.nombre}</h3>
              <p className="tarjeta-servicio__detalle">Arma tu carta con 4 a 8 tragos de la Carta Total. El precio depende de los estilos que elijas.</p>
              <div className="tarjeta-servicio__pie">
                <p className="tarjeta-servicio__precio"><span>desde</span><strong>{clp(desdeMedida)}</strong><span>por persona</span></p>
                <Link className="boton tarjeta-servicio__accion" href="/cotizar?servicio=a-tu-medida">Armar mi carta</Link>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
