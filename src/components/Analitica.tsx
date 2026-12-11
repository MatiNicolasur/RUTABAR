'use client'

import Script from 'next/script'
import { usePathname } from 'next/navigation'
import { useEffect, useRef } from 'react'
import { GOOGLE_ADS_ID, META_PIXEL_ID, guardarOrigen, medirWhatsApp } from '@/lib/medicion'

const GOOGLE_ANALYTICS_ID = process.env.NEXT_PUBLIC_GA_ID || 'G-WM1J2FQE7P'

/**
 * Carga GA4 (+ Google Ads si hay ID) y el píxel de Meta (si hay ID), guarda el
 * origen de la campaña y mide los clics a WhatsApp de todo el sitio con un solo
 * listener: cualquier enlace a wa.me cuenta, con `data-servicio` y `data-valor`
 * si el enlace los trae.
 */
export function Analitica() {
  const ruta = usePathname()
  const primeraRuta = useRef(true)

  useEffect(() => {
    guardarOrigen()
  }, [ruta])

  useEffect(() => {
    // El píxel registra la primera vista al cargar; las navegaciones internas de Next se registran acá.
    if (primeraRuta.current) {
      primeraRuta.current = false
      return
    }
    window.fbq?.('track', 'PageView')
  }, [ruta])

  useEffect(() => {
    function alHacerClic(evento: MouseEvent) {
      const enlace = (evento.target as Element | null)?.closest?.('a[href*="wa.me/"]') as HTMLAnchorElement | null
      if (!enlace || enlace.dataset.medido === 'propio') return
      medirWhatsApp({
        servicio: enlace.dataset.servicio,
        valor: enlace.dataset.valor ? Number(enlace.dataset.valor) : undefined,
        paso: enlace.dataset.paso ?? window.location.pathname,
      })
    }
    document.addEventListener('click', alHacerClic, { capture: true })
    return () => document.removeEventListener('click', alHacerClic, { capture: true })
  }, [])

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GOOGLE_ANALYTICS_ID}`} strategy="afterInteractive" />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          gtag('js', new Date());
          gtag('config', '${GOOGLE_ANALYTICS_ID}');
          ${GOOGLE_ADS_ID ? `gtag('config', '${GOOGLE_ADS_ID}', { allow_enhanced_conversions: true });` : ''}
        `}
      </Script>
      {META_PIXEL_ID ? (
        <Script id="meta-pixel" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
            n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
            document,'script','https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${META_PIXEL_ID}');
            fbq('track', 'PageView');
          `}
        </Script>
      ) : null}
    </>
  )
}
