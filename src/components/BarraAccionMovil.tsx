'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { SITIO } from '@/lib/seo'

/**
 * Barra fija en el celular con "Cotizar" y WhatsApp. Aparece recién cuando la
 * persona baja más allá del primer pantallazo (el hero ya tiene sus botones) y
 * se esconde al volver arriba.
 */
export function BarraAccionMovil() {
  const ruta = usePathname()
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function revisar() {
      setVisible(window.scrollY > window.innerHeight * 0.75)
    }
    revisar()
    window.addEventListener('scroll', revisar, { passive: true })
    window.addEventListener('resize', revisar)
    return () => {
      window.removeEventListener('scroll', revisar)
      window.removeEventListener('resize', revisar)
    }
  }, [ruta])

  // En /cotizar y en cada pack, el resumen del cotizador ya queda fijo abajo con las mismas acciones.
  if (ruta?.startsWith('/cotizar') || ruta?.startsWith('/packs/')) return null

  const numero = SITIO.telefono.replace(/\D/g, '')
  const enlaceWhatsApp = `https://wa.me/${numero}?text=${encodeURIComponent('Hola, quiero cotizar una barra libre para mi evento.')}`

  return (
    <nav className="barra-accion-movil" data-visible={visible} aria-label="Acciones rápidas" aria-hidden={!visible} inert={!visible ? true : undefined}>
      <Link className="barra-accion-movil__cotizar" href="/cotizar">Cotizar mi evento</Link>
      <a className="barra-accion-movil__whatsapp" href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer" data-paso="barra-movil">
        WhatsApp
      </a>
    </nav>
  )
}
