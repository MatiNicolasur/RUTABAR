'use client'

import Image from 'next/image'
import { useEffect, useRef } from 'react'

type Pieza =
  | { tipo: 'foto'; src: string; alt: string }
  | { tipo: 'video'; src: string; poster: string; alt: string }

const PIEZAS: Pieza[] = [
  { tipo: 'video', src: '/eventos/video-servicio-fuerte.mp4', poster: '/eventos/video-servicio-fuerte.jpg', alt: 'Bartender sirviendo whisky en vasos de cristal tallado' },
  { tipo: 'foto', src: '/eventos/bartender-preparando.jpg', alt: 'Bartender preparando un cóctel bajo el quitasol de la barra' },
  { tipo: 'video', src: '/eventos/video-estacion.mp4', poster: '/eventos/video-estacion.jpg', alt: 'Estación de trabajo de la barra con vasos, hielo y utensilios' },
  { tipo: 'foto', src: '/eventos/invitadas-barra.jpg', alt: 'Invitadas en la barra con copas y limones en una terraza' },
  { tipo: 'foto', src: '/eventos/limones-copas.jpg', alt: 'Limones recién cortados sobre una tabla junto a una fila de copas' },
  { tipo: 'video', src: '/eventos/video-montaje.mp4', poster: '/eventos/video-montaje.jpg', alt: 'Barra montada junto a la piscina antes del evento' },
  { tipo: 'foto', src: '/eventos/barra-piscina.jpg', alt: 'Barra de madera con quitasol azul junto a una piscina' },
  { tipo: 'video', src: '/eventos/video-servicio-vasos.mp4', poster: '/eventos/video-servicio-vasos.jpg', alt: 'Bartender sirviendo una ronda de tragos en la barra' },
]

/** Video corto que se reproduce sin sonido solo mientras está en pantalla. */
function VideoEnVista({ src, poster, alt }: { src: string; poster: string; alt?: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducir) return
    const observador = new IntersectionObserver(([entrada]) => {
      if (entrada.isIntersecting) {
        if (!video.src) video.src = src
        video.play().catch(() => {})
      } else {
        video.pause()
      }
    }, { threshold: 0.35 })
    observador.observe(video)
    return () => observador.disconnect()
  }, [src])

  return <video ref={ref} poster={poster} muted loop playsInline preload="none" aria-label={alt} aria-hidden={alt ? undefined : true} />
}

/** Fotos y videos reales de eventos: prueba social para quien llega desde un anuncio. */
export function GaleriaEventos({ titulo = 'Así se ve RUTABAR en tu evento' }: { titulo?: string }) {
  return (
    <section className="seccion galeria-eventos" aria-labelledby="titulo-galeria-eventos">
      <div className="lienzo">
        <div className="seccion__encabezado">
          <p className="micro">Eventos reales</p>
          <h2 className="h2" id="titulo-galeria-eventos">{titulo}</h2>
          <p className="lead">Montamos la barra, la atendemos de principio a fin y la retiramos. Tú solo te preocupas de tus invitados.</p>
        </div>
      </div>
      {/* Cinta infinita: la lista va dos veces y la animación recorre justo una copia. */}
      <div className="galeria-eventos__cinta">
        <div className="galeria-eventos__pista">
          {[0, 1].map((copia) => (
            <ul className="galeria-eventos__lista" key={copia} aria-hidden={copia === 1 ? true : undefined}>
              {PIEZAS.map((pieza) => (
                <li key={pieza.src} className="galeria-eventos__pieza">
                  {pieza.tipo === 'foto'
                    ? <Image src={pieza.src} alt={copia === 0 ? pieza.alt : ''} fill sizes="(min-width: 48rem) 15rem, 11rem" quality={70} />
                    : <VideoEnVista src={pieza.src} poster={pieza.poster} alt={copia === 0 ? pieza.alt : undefined} />}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}
