'use client'

import { useEffect, useRef, type ReactNode } from 'react'

const VELOCIDAD = 22 // px por segundo
const PAUSA_TRAS_TOCAR = 2500 // ms

/**
 * Cinta de rutas para el celular: un carrusel que se puede deslizar con el
 * dedo y que, cuando nadie lo toca, avanza solo, lento y en loop (hacia la
 * derecha, al revés de la galería de eventos).
 *
 * Se mueve con el scroll nativo (no con una animación CSS), así las tarjetas
 * siempre se pueden tocar y deslizar. El contenido va dos veces: al pasar la
 * mitad, el scroll salta una copia hacia atrás sin que se note.
 * En escritorio no hace nada: la segunda copia se oculta y queda la grilla.
 */
export function CintaRutas({ children, copia }: { children: ReactNode; copia: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return
    const cinta: HTMLDivElement = elemento
    const movil = window.matchMedia('(max-width: 47.99rem)')
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)')

    let posicion = -1
    let anterior = 0
    let pausadaHasta = 0
    let tocando = false
    let cuadro = 0

    const mitad = () => cinta.scrollWidth / 2

    function normalizar(valor: number) {
      const m = mitad()
      if (m <= 0) return valor
      if (valor <= 0) return valor + m
      if (valor >= m) return valor - m
      return valor
    }

    function paso(ahora: number) {
      cuadro = requestAnimationFrame(paso)
      const dt = anterior ? Math.min(ahora - anterior, 64) : 0
      anterior = ahora
      if (!movil.matches || reducir.matches || document.hidden) return
      if (posicion < 0) posicion = mitad() / 2
      if (tocando || ahora < pausadaHasta) {
        posicion = cinta.scrollLeft
        return
      }
      // Se guarda la posición con decimales: algunos navegadores redondean scrollLeft.
      posicion = normalizar(posicion - (VELOCIDAD * dt) / 1000)
      cinta.scrollLeft = posicion
    }

    function alTocar() {
      tocando = true
    }

    function alSoltar() {
      tocando = false
      pausadaHasta = performance.now() + PAUSA_TRAS_TOCAR
    }

    function alDesplazar() {
      // Si la persona desliza hasta un extremo, el loop sigue sin cortes.
      if (!tocando && performance.now() >= pausadaHasta) return
      const corregido = normalizar(cinta.scrollLeft)
      if (corregido !== cinta.scrollLeft) cinta.scrollLeft = corregido
    }

    cinta.addEventListener('pointerdown', alTocar)
    cinta.addEventListener('touchstart', alTocar, { passive: true })
    window.addEventListener('pointerup', alSoltar)
    window.addEventListener('touchend', alSoltar)
    window.addEventListener('touchcancel', alSoltar)
    cinta.addEventListener('scroll', alDesplazar, { passive: true })
    cinta.addEventListener('focusin', alTocar)
    cinta.addEventListener('focusout', alSoltar)
    cuadro = requestAnimationFrame(paso)

    return () => {
      cancelAnimationFrame(cuadro)
      cinta.removeEventListener('pointerdown', alTocar)
      cinta.removeEventListener('touchstart', alTocar)
      window.removeEventListener('pointerup', alSoltar)
      window.removeEventListener('touchend', alSoltar)
      window.removeEventListener('touchcancel', alSoltar)
      cinta.removeEventListener('scroll', alDesplazar)
      cinta.removeEventListener('focusin', alTocar)
      cinta.removeEventListener('focusout', alSoltar)
    }
  }, [])

  return (
    <div className="cinta-rutas" ref={ref}>
      <div className="cinta-rutas__pista">
        {children}
        <div className="grilla-servicios cinta-rutas__copia" aria-hidden="true">{copia}</div>
      </div>
    </div>
  )
}
