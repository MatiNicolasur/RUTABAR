import Link from 'next/link'
import { Hero } from '@/components/Hero'
import { Icono } from '@/components/Icono'
import { Preguntas } from '@/components/Preguntas'
import { Ranura } from '@/components/Ranura'
import { Reveal } from '@/components/Reveal'
import { GaleriaEventos } from '@/components/GaleriaEventos'
import { PacksTematicos } from '@/components/PacksTematicos'
import { RutasServicio } from '@/components/RutasServicio'
import { SistemaServicio } from '@/components/SistemaServicio'
import { ICONOS } from '@/data/iconos'
import { PACKS, SERVICIOS_BASE, precioReferencia } from '@/data/oferta'
import { clp } from '@/lib/formato'

const ESTANDAR = [
  {
    palabra: 'Sabor',
    texto: 'El sabor empieza en lo simple: recetas bien pensadas, ingredientes seleccionados y cada trago preparado con cuidado.',
  },
  {
    palabra: 'Barra',
    texto: 'Una buena barra hace más que servir: escucha, recomienda y mantiene el servicio fluido durante todo el evento.',
  },
  {
    palabra: 'Ritmo',
    texto: 'Cada celebración tiene su propio ritmo. Nuestra barra se adapta a él y deja que lo importante ocurra entre las personas.',
  },
]

const ICONOS_MARCA = Object.keys(ICONOS)

export default function Home() {
  const desde = Math.min(...[...SERVICIOS_BASE, ...PACKS].filter((servicio) => servicio.id !== 'sin-alcohol').map((servicio) => precioReferencia(servicio)))

  return (
    <>
      <Hero
        diseno="retrato"
        imagen="/fotos/cocteles-speakeasy-grano.jpg"
        imagenRespaldo="/fotos/cocteles-speakeasy.jpg"
        imagenAlt="Cócteles en primer plano en una barra speakeasy iluminada en rojo, con personas conversando al fondo"
        lineas={['Servicio de barra móvil', 'a la puerta de tu evento']}
        lead={`Barra libre con bartenders desde ${clp(desde)} por persona. Cotiza en un minuto.`}
        accion={{ label: 'Cotizar mi evento', href: '/cotizar' }}
        accionSecundaria={{ label: 'Ver packs', href: '/packs' }}
        marca="rutabar"
        ubicacion={'Bar móvil en\nSantiago de Chile'}
      />

      <div className="franja-confianza" role="note">
        <span><strong>Cotización en minutos</strong> a tu correo</span>
        <span>Bartenders, cristalería e insumos <strong>incluidos</strong></span>
        <span>Traslado en Santiago, montaje y desmontaje</span>
        <span>Reserva con <strong>50%</strong></span>
      </div>

      <RutasServicio />

      <PacksTematicos titulo="O elige un estilo" limite={4} />

      <GaleriaEventos />

      <section className="seccion" aria-labelledby="titulo-estandar">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <h2 className="h2 estandar__titulo" id="titulo-estandar" aria-label="Sabor. Barra. Ritmo.">
              <span className="punto">Sabor</span>{' '}
              <span className="punto">Barra</span>{' '}
              <span className="punto">Ritmo</span>
            </h2>
          </div>

          <div className="estandar">
            <div className="estandar__lista">
              {ESTANDAR.map((item, indice) => (
                <Reveal className="estandar__bloque" key={item.palabra} retraso={indice * 60}>
                  <h3 className="estandar__palabra" id={`ruta-${item.palabra.toLowerCase()}`}>{item.palabra}</h3>
                  <p className="estandar__texto">{item.texto}</p>
                </Reveal>
              ))}
            </div>
            <div className="estandar__figura" aria-hidden="true">
              <Icono nombre="35" tamano={240} />
            </div>
          </div>
        </div>
      </section>


      <section className="seccion seccion--sistema" aria-labelledby="titulo-sistema">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">Todo lo necesario</p>
            <h2 className="h2" id="titulo-sistema">Tú solo disfruta</h2>
          </div>
          <SistemaServicio />
        </div>
      </section>

      <Ranura
        id="titulo-carta"
        micro="La carta"
        accion={{ label: 'Explorar la carta', href: '/carta' }}
        titulo="Tu ruta favorita, vaso a vaso."
        imagen="/fotos/garnituras.jpg"
        imagenAlt="Estación de guarniciones: cítricos, flores comestibles, limones y sales preparados antes del servicio"
        medida="retrato"
        enfoque="center 45%"
        mano="la guarnición se corta el mismo día"
        confeti
      >
        <p className="lead">
          Más de 50 tragos, mocktails y bebidas ordenados por estilo. Elige un pack o arma tu propia ruta.
        </p>
      </Ranura>

      <section className="seccion seccion--rojo cierre-visual" aria-labelledby="titulo-cierre">
        <div className="cierre-visual__iconos" aria-hidden="true">
          {ICONOS_MARCA.map((nombre, indice) => (
            <span className="cierre-visual__icono" key={nombre}>
              <Icono nombre={nombre} tamano={52 + (indice % 3) * 16} />
            </span>
          ))}
        </div>
        <div className="lienzo cierre-visual__contenido">
          <h2 className="h2" id="titulo-cierre">Cotiza en un minuto</h2>
          <div className="cierre__acciones">
            <Link className="boton boton--claro" href="/cotizar">Cotizar mi evento</Link>
          </div>
        </div>
      </section>

      <section className="seccion" aria-labelledby="titulo-preguntas">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">Preguntas frecuentes</p>
            <h2 className="h2" id="titulo-preguntas">Lo que se pregunta antes de reservar.</h2>
          </div>
          <Preguntas />
        </div>
      </section>
    </>
  )
}
