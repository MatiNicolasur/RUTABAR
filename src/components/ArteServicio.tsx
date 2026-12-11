import Image from 'next/image'
import { ILUSTRACIONES } from '@/data/ilustraciones'
import type { Servicio } from '@/data/oferta'
import { IlustracionTrago } from './IlustracionTrago'

type Props = {
  servicio: Servicio
  sizes: string
  priority?: boolean
  /** `mini`: un solo trago, para miniaturas como las del cotizador. */
  variante?: 'normal' | 'mini'
  className?: string
}

/**
 * Imagen de un servicio: la foto propia si la tiene, o una composición de sus
 * tragos ilustrados mientras no haya foto que calce con el estilo.
 */
export function ArteServicio({ servicio, sizes, priority, variante = 'normal', className }: Props) {
  if (!servicio.ilustracion?.length) {
    return variante === 'mini'
      ? <Image className={className} src={servicio.imagen} alt="" width={64} height={64} sizes="64px" style={{ objectPosition: servicio.imagenPosicion }} />
      : <Image className={className} src={servicio.imagen} alt={servicio.imagenAlt} fill priority={priority} sizes={sizes} quality={65} style={{ objectPosition: servicio.imagenPosicion }} />
  }

  const tragos = variante === 'mini' ? servicio.ilustracion.slice(0, 1) : servicio.ilustracion
  return (
    <div className={`arte-servicio arte-servicio--${variante} ${className ?? ''}`} role={variante === 'mini' ? undefined : 'img'} aria-label={variante === 'mini' ? undefined : servicio.imagenAlt} aria-hidden={variante === 'mini' ? true : undefined}>
      {tragos.map((id) => <IlustracionTrago key={id} receta={ILUSTRACIONES[id]} />)}
    </div>
  )
}
