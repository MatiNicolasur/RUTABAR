import Link from 'next/link'
import { CartaInteractiva } from '@/components/CartaInteractiva'
import { CARTA_TOTAL } from '@/data/oferta'
import { metadataPagina } from '@/lib/seo'

export const metadata = metadataPagina(
  'Carta Total de cócteles y mocktails',
  'La Carta Total de RUTABAR: clásicos, verano, spritz, chilenos, fuertes, invierno, barista y sin alcohol. Filtra por estilo y mira en qué pack está cada trago.',
  '/carta',
)

export default function PaginaCarta() {
  return (
    <>
      <header className="pagina-cabecera">
        <div className="lienzo pagina-cabecera__interior">
          <p className="micro">Carta Total</p>
          <h1>{CARTA_TOTAL.length} opciones, por estilo.</h1>
          <p className="lead">Filtra por estilo y toca un trago para ver qué lleva y en qué pack viene. Si quieres elegir tú, arma tu ruta a medida con 4 a 8 tragos.</p>
        </div>
      </header>
      <section className="seccion carta-evento" aria-label="Carta de cócteles y mocktails">
        <div className="lienzo">
          <CartaInteractiva />
          <div className="carta-cta">
            <p><strong>¿Ya sabes qué quieres servir?</strong> Elige tus tragos y mira el precio al instante.</p>
            <div className="pack-cabecera__acciones">
              <Link className="boton boton--claro" href="/cotizar?servicio=a-tu-medida">Armar mi carta</Link>
              <Link className="boton boton--fantasma" href="/packs">Ver packs</Link>
            </div>
          </div>
          <p className="nota-pie">Los tragos ilustrados en vez de fotografiados son recetas nuevas: se confirman al cerrar la carta. El servicio con alcohol es solo para mayores de 18 años.</p>
        </div>
      </section>
    </>
  )
}
