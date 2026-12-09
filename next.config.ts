import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { qualities: [65, 75] },
  // Esencial, Full y Zero se retiraron: sus páginas llevan a las rutas que las reemplazan.
  async redirects() {
    return [
      { source: '/packs/ruta-esencial', destination: '/packs/ruta-clasica', permanent: true },
      { source: '/packs/ruta-full', destination: '/cotizar?servicio=a-tu-medida', permanent: true },
      { source: '/packs/ruta-zero', destination: '/cotizar?servicio=a-tu-medida', permanent: true },
    ]
  },
  outputFileTracingIncludes: {
    '/api/cotizaciones': ['./public/carta-pdf/*.png', './public/carta-pdf/*.ttf', './public/carta-pdf/iconos/*.png'],
  },
}

export default nextConfig
