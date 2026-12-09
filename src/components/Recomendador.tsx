'use client'

import Link from 'next/link'
import { useState } from 'react'
import { TARIFA_POR_NIVEL, precioReferencia, servicioPorId } from '@/data/oferta'
import { clp } from '@/lib/formato'

const PREGUNTAS = [
  {
    id: 'evento',
    texto: '¿Qué estás celebrando?',
    opciones: [
      { valor: 'matrimonio', etiqueta: 'Matrimonio' },
      { valor: 'cumpleanos', etiqueta: 'Cumpleaños o fiesta' },
      { valor: 'empresa', etiqueta: 'Evento de empresa' },
      { valor: 'asado', etiqueta: 'Asado o reunión en casa' },
    ],
  },
  {
    id: 'momento',
    texto: '¿Cuándo y dónde?',
    opciones: [
      { valor: 'dia', etiqueta: 'De día o con piscina' },
      { valor: 'noche', etiqueta: 'De noche' },
      { valor: 'frio', etiqueta: 'Con frío (mayo a septiembre)' },
    ],
  },
  {
    id: 'gusto',
    texto: '¿Qué toman tus invitados?',
    opciones: [
      { valor: 'variado', etiqueta: 'De todo, que haya para todos' },
      { valor: 'clasico', etiqueta: 'Lo clásico: pisco sour, mojito, gin' },
      { valor: 'fuerte', etiqueta: 'Whisky y tragos fuertes' },
      { valor: 'liviano', etiqueta: 'Livianos y con burbujas' },
      { valor: 'sin', etiqueta: 'Sin alcohol' },
    ],
  },
] as const

type Respuestas = Partial<Record<(typeof PREGUNTAS)[number]['id'], string>>

function recomendar({ evento, momento, gusto }: Respuestas): string {
  if (gusto === 'sin') return 'a-tu-medida'
  if (momento === 'frio') return 'ruta-invierno'
  if (gusto === 'fuerte') return 'ruta-fuerte'
  if (gusto === 'liviano') return 'ruta-spritz'
  if (gusto === 'clasico') return evento === 'asado' ? 'ruta-chilena' : 'ruta-clasica'
  if (evento === 'asado') return 'ruta-chilena'
  if (momento === 'dia') return 'ruta-verano'
  if (gusto === 'variado') return 'a-tu-medida'
  if (evento === 'matrimonio') return 'ruta-spritz'
  return 'ruta-clasica'
}

/** Recomendador de 3 preguntas: sugiere un pack y abre el cotizador con ese pack. */
export function Recomendador() {
  const [respuestas, setRespuestas] = useState<Respuestas>({})
  const completo = PREGUNTAS.every((pregunta) => respuestas[pregunta.id])
  const sugerido = completo ? servicioPorId(recomendar(respuestas)) : undefined
  const extraBarista = respuestas.evento === 'matrimonio' || respuestas.evento === 'empresa'

  return (
    <div className="recomendador">
      {PREGUNTAS.map((pregunta) => (
        <fieldset key={pregunta.id}>
          <legend>{pregunta.texto}</legend>
          <div className="cotizador2__chips">
            {pregunta.opciones.map((opcion) => (
              <button
                type="button"
                key={opcion.valor}
                className={respuestas[pregunta.id] === opcion.valor ? 'cotizador2__chip cotizador2__chip--activo' : 'cotizador2__chip'}
                aria-pressed={respuestas[pregunta.id] === opcion.valor}
                onClick={() => setRespuestas((actuales) => ({ ...actuales, [pregunta.id]: opcion.valor }))}
              >
                {opcion.etiqueta}
              </button>
            ))}
          </div>
        </fieldset>
      ))}
      {sugerido ? (
        <div className="recomendador__resultado" aria-live="polite">
          <p className="micro">Te recomendamos</p>
          <p className="h3">{sugerido.nombre}</p>
          <p>{sugerido.bajada}. Desde {clp(precioReferencia(sugerido.tipo === 'medida' ? { ...sugerido, tipo: 'pack', tarifaPorPersona: TARIFA_POR_NIVEL.A } : sugerido))} por persona.{extraBarista ? ' Para la sobremesa, pregúntanos por Ruta Barista.' : ''}</p>
          <div className="pack-cabecera__acciones">
            <Link className="boton" href={`/cotizar?servicio=${sugerido.id}`}>{sugerido.tipo === 'medida' ? 'Armar mi carta' : 'Cotizar este pack'}</Link>
            {sugerido.tipo === 'pack' ? <Link className="boton boton--fantasma" href={`/packs/${sugerido.slug}`}>Ver qué incluye</Link> : null}
          </div>
        </div>
      ) : null}
    </div>
  )
}
