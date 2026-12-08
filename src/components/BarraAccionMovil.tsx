'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { SITIO } from '@/lib/seo'

/** Barra fija en el celular: cotizar y WhatsApp siempre a un toque. */
export function BarraAccionMovil() {
  const ruta = usePathname()
  // En /cotizar y en cada pack, el resumen del cotizador ya queda fijo abajo con las mismas acciones.
  if (ruta?.startsWith('/cotizar') || ruta?.startsWith('/packs/')) return null

  const numero = SITIO.telefono.replace(/\D/g, '')
  const enlaceWhatsApp = `https://wa.me/${numero}?text=${encodeURIComponent('Hola, quiero cotizar una barra libre para mi evento.')}`

  return (
    <nav className="barra-accion-movil" aria-label="Acciones rápidas">
      <Link className="barra-accion-movil__cotizar" href="/cotizar">Cotizar mi evento</Link>
      <a className="barra-accion-movil__whatsapp" href={enlaceWhatsApp} target="_blank" rel="noopener noreferrer" data-paso="barra-movil">
        WhatsApp
      </a>
    </nav>
  )
}
