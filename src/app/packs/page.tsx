import { PacksTematicos } from '@/components/PacksTematicos'
import { Recomendador } from '@/components/Recomendador'
import { RutasServicio } from '@/components/RutasServicio'
import { metadataPagina } from '@/lib/seo'

export const metadata = metadataPagina(
  'Packs de barra libre',
  'Packs de barra libre por estilo: chilena, clásica, verano, spritz, invierno, fuerte y barista. Más los servicios Esencial, Full y Zero. Cotiza en un minuto.',
  '/packs',
)

export default function PaginaPacks() {
  return (
    <>
      <header className="pagina-cabecera">
        <div className="lienzo pagina-cabecera__interior">
          <p className="micro">Packs y servicios</p>
          <h1>Elige el estilo de tu barra.</h1>
          <p className="lead">Siete packs por estilo, tres servicios base y una ruta a tu medida. Todos con barra libre, bartenders e insumos.</p>
        </div>
      </header>

      <section className="seccion seccion--papel-hondo" aria-labelledby="titulo-recomendador">
        <div className="lienzo">
          <div className="seccion__encabezado">
            <p className="micro">¿No sabes cuál?</p>
            <h2 className="h2" id="titulo-recomendador">Te recomendamos uno en 3 preguntas</h2>
          </div>
          <Recomendador />
        </div>
      </section>

      <PacksTematicos titulo="Packs por estilo" />
      <RutasServicio vista="servicios" />
    </>
  )
}
