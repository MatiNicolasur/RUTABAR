import { useId } from 'react'

/**
 * Ilustración vectorial de un trago: vaso, líquido, hielo y decoración.
 * Se usa en la carta y en los packs para los tragos que todavía no tienen foto
 * propia. Todo es SVG, así que no pesa y escala sin perder calidad.
 */

export type Vaso = 'rocks' | 'alto' | 'coupe' | 'martini' | 'vino' | 'flauta' | 'taza' | 'cobre' | 'shot' | 'irish' | 'margarita'
export type Decoracion =
  | 'naranja' | 'limon' | 'menta' | 'cereza' | 'frutilla' | 'canela' | 'cafe' | 'romero'
  | 'pina' | 'maracuya' | 'sal' | 'pajita' | 'vapor' | 'crema' | 'burbujas' | 'helado'

export type Receta = {
  vaso: Vaso
  /** Color del líquido (arriba) y, opcional, color de abajo para degradado o capas. */
  color: string
  fondo?: string
  /** Nivel del líquido entre 0 y 1. */
  nivel?: number
  hielo?: boolean
  espuma?: string
  decoracion?: Decoracion[]
}

type Geometria = {
  /** Contorno del vaso. */
  vaso: string
  /** Interior, para recortar el líquido. */
  interior: string
  /** Altura del interior: de `arriba` (borde) a `abajo` (fondo del líquido). */
  arriba: number
  abajo: number
  /** Punto del borde donde se apoya la decoración. */
  borde: [number, number]
  extra?: string
}

const GEOMETRIA: Record<Vaso, Geometria> = {
  rocks: {
    vaso: 'M52 128 L148 128 L142 222 Q141 230 133 230 L67 230 Q59 230 58 222 Z',
    interior: 'M56 130 L144 130 L139 218 L61 218 Z',
    arriba: 132, abajo: 218, borde: [142, 130],
  },
  alto: {
    vaso: 'M64 70 L136 70 L131 226 Q130 232 124 232 L76 232 Q70 232 69 226 Z',
    interior: 'M68 72 L132 72 L128 220 L72 220 Z',
    arriba: 74, abajo: 220, borde: [132, 72],
  },
  coupe: {
    vaso: 'M40 104 L160 104 Q156 150 106 156 L104 214 L134 222 L66 222 L96 214 L94 156 Q44 150 40 104 Z',
    interior: 'M44 106 L156 106 Q151 146 100 150 Q49 146 44 106 Z',
    arriba: 108, abajo: 150, borde: [154, 106],
  },
  martini: {
    vaso: 'M36 92 L164 92 L104 158 L104 216 L136 224 L64 224 L96 216 L96 158 Z',
    interior: 'M42 94 L158 94 L100 154 Z',
    arriba: 96, abajo: 154, borde: [156, 94],
  },
  margarita: {
    vaso: 'M38 100 L162 100 Q158 124 128 128 Q112 132 108 150 L104 214 L134 222 L66 222 L96 214 L92 150 Q88 132 72 128 Q42 124 38 100 Z',
    interior: 'M42 102 L158 102 Q154 122 126 124 Q108 128 100 146 Q92 128 74 124 Q46 122 42 102 Z',
    arriba: 104, abajo: 146, borde: [156, 102],
  },
  vino: {
    vaso: 'M58 80 L142 80 Q150 150 104 168 L104 216 L134 224 L66 224 L96 216 L96 168 Q50 150 58 80 Z',
    interior: 'M62 82 L138 82 Q144 146 100 162 Q56 146 62 82 Z',
    arriba: 84, abajo: 162, borde: [139, 82],
  },
  flauta: {
    vaso: 'M78 62 L122 62 Q126 140 104 160 L104 216 L130 224 L70 224 L96 216 L96 160 Q74 140 78 62 Z',
    interior: 'M81 64 L119 64 Q122 136 100 154 Q78 136 81 64 Z',
    arriba: 66, abajo: 154, borde: [120, 64],
  },
  taza: {
    vaso: 'M54 118 L138 118 L134 222 Q133 230 125 230 L67 230 Q59 230 58 222 Z',
    interior: 'M58 120 L134 120 L130 218 L62 218 Z',
    arriba: 122, abajo: 218, borde: [136, 120],
    extra: 'M136 140 Q166 140 164 170 Q162 196 132 196',
  },
  cobre: {
    vaso: 'M56 112 L140 112 L136 222 Q135 230 127 230 L69 230 Q61 230 60 222 Z',
    interior: 'M60 114 L136 114 L132 218 L64 218 Z',
    arriba: 116, abajo: 218, borde: [138, 114],
    extra: 'M138 134 Q166 134 164 166 Q162 194 134 194',
  },
  shot: {
    vaso: 'M74 160 L126 160 L121 226 Q120 230 115 230 L85 230 Q80 230 79 226 Z',
    interior: 'M77 162 L123 162 L119 222 L81 222 Z',
    arriba: 164, abajo: 222, borde: [124, 162],
  },
  irish: {
    vaso: 'M60 86 L140 86 L134 176 Q132 186 112 188 L106 212 L132 222 L68 222 L94 212 L88 188 Q68 186 66 176 Z',
    interior: 'M64 88 L136 88 L130 172 Q128 182 100 182 Q72 182 70 172 Z',
    arriba: 90, abajo: 182, borde: [138, 88],
    extra: 'M139 104 Q162 106 160 132 Q158 152 136 154',
  },
}

const CREMA = 'var(--ilustracion-trazo, #f6eadb)'

function Hielo({ x, y, tamano = 22 }: { x: number; y: number; tamano?: number }) {
  return <rect x={x} y={y} width={tamano} height={tamano} rx={5} fill="#fff" fillOpacity={0.28} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.5} transform={`rotate(${(x * 7) % 24 - 12} ${x + tamano / 2} ${y + tamano / 2})`} />
}

function decorar(decoracion: Decoracion, [x, y]: [number, number], geometria: Geometria, indice: number) {
  const clave = `${decoracion}-${indice}`
  switch (decoracion) {
    case 'naranja':
    case 'limon': {
      const color = decoracion === 'naranja' ? '#f28c28' : '#e9dc5b'
      return (
        <g key={clave} transform={`translate(${x - 6} ${y - 18})`}>
          <circle r={20} fill={color} stroke={CREMA} strokeWidth={3} />
          <circle r={14} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={2} />
          {[0, 60, 120].map((angulo) => <line key={angulo} x1={0} y1={-14} x2={0} y2={14} stroke="#fff" strokeOpacity={0.55} strokeWidth={1.6} transform={`rotate(${angulo})`} />)}
        </g>
      )
    }
    case 'menta':
    case 'romero':
      return (
        <g key={clave} transform={`translate(${x - 26} ${geometria.arriba - 4})`}>
          <path d="M0 0 C -4 -20 6 -36 10 -46" stroke="#4f8f3a" strokeWidth={3} fill="none" />
          {decoracion === 'menta'
            ? [[-8, -14], [12, -22], [-4, -32], [14, -40]].map(([dx, dy], i) => <ellipse key={i} cx={dx} cy={dy} rx={9} ry={5} fill="#7dbe6a" stroke={CREMA} strokeWidth={1.5} transform={`rotate(${i % 2 ? 30 : -30} ${dx} ${dy})`} />)
            : Array.from({ length: 8 }, (_, i) => <line key={i} x1={4 - i} y1={-6 - i * 5} x2={(i % 2 ? 12 : -6) - i} y2={-10 - i * 5} stroke="#5c9a49" strokeWidth={2.5} strokeLinecap="round" />)}
        </g>
      )
    case 'cereza':
      return (
        <g key={clave}>
          <path d={`M${x - 30} ${geometria.arriba + 10} Q ${x - 28} ${geometria.arriba - 30} ${x - 10} ${geometria.arriba - 44}`} stroke="#5a3a1a" strokeWidth={2.5} fill="none" />
          <circle cx={x - 30} cy={geometria.arriba + 14} r={10} fill="#a3001b" stroke={CREMA} strokeWidth={2} />
        </g>
      )
    case 'frutilla':
      return (
        <g key={clave} transform={`translate(${x - 4} ${y - 14})`}>
          <path d="M0 -14 Q 16 -12 14 4 Q 10 18 0 22 Q -10 18 -14 4 Q -16 -12 0 -14 Z" fill="#e23b4b" stroke={CREMA} strokeWidth={2} />
          <path d="M-8 -14 L0 -22 L8 -14 L0 -16 Z" fill="#6ab04c" />
        </g>
      )
    case 'pina':
      return (
        <g key={clave} transform={`translate(${x - 4} ${y - 10})`}>
          <path d="M-18 6 L18 6 L0 -22 Z" fill="#f5c842" stroke={CREMA} strokeWidth={2} />
          <path d="M-6 -20 L-12 -36 M0 -22 L0 -40 M6 -20 L12 -36" stroke="#6ab04c" strokeWidth={4} strokeLinecap="round" />
        </g>
      )
    case 'maracuya':
      return (
        <g key={clave} transform={`translate(${x - 30} ${geometria.arriba - 4})`}>
          <path d="M-18 0 A 18 18 0 0 1 18 0 Z" fill="#f6b73c" stroke={CREMA} strokeWidth={2.5} />
          {[-9, -2, 5, 11].map((dx, i) => <circle key={i} cx={dx} cy={-6 - (i % 2) * 4} r={2} fill="#3b2416" />)}
        </g>
      )
    case 'canela':
      return <g key={clave}><rect x={x - 34} y={geometria.arriba - 50} width={8} height={62} rx={3} fill="#8b4a22" stroke={CREMA} strokeWidth={1.5} transform={`rotate(14 ${x - 30} ${geometria.arriba})`} /></g>
    case 'cafe':
      return (
        <g key={clave}>
          {[-14, 0, 14].map((dx, i) => (
            <g key={i} transform={`translate(${100 + dx} ${geometria.arriba + 4}) rotate(${i * 40 - 30})`}>
              <ellipse rx={6} ry={4} fill="#3b2416" />
              <line x1={-5} y1={0} x2={5} y2={0} stroke="#b07a4f" strokeWidth={1} />
            </g>
          ))}
        </g>
      )
    case 'sal':
      return <line key={clave} x1={200 - x} y1={y} x2={x} y2={y} stroke="#fff" strokeWidth={6} strokeDasharray="2 3" />
    case 'pajita':
      return <line key={clave} x1={x - 30} y1={geometria.abajo - 20} x2={x + 10} y2={geometria.arriba - 46} stroke="#f6eadb" strokeWidth={6} strokeLinecap="round" />
    case 'vapor':
      return (
        <g key={clave} fill="none" stroke={CREMA} strokeOpacity={0.75} strokeWidth={3} strokeLinecap="round">
          {[-20, 0, 20].map((dx) => <path key={dx} d={`M${96 + dx} ${geometria.arriba - 12} q -10 -14 0 -26 q 10 -12 0 -26`} />)}
        </g>
      )
    case 'helado':
      return <path key={clave} d={`M${72} ${geometria.arriba + 4} q 10 -26 28 -24 q 18 -12 30 6 q 6 12 -2 18 z`} fill="#f9e9a6" stroke={CREMA} strokeWidth={2} />
    case 'burbujas':
      return (
        <g key={clave} fill="#fff" fillOpacity={0.6}>
          {[[0, 20], [-8, 40], [6, 58], [-4, 76], [8, 92]].map(([dx, dy], i) => <circle key={i} cx={100 + dx} cy={geometria.arriba + dy} r={2 + (i % 2)} />)}
        </g>
      )
    case 'crema':
      return null
    default:
      return null
  }
}

export function IlustracionTrago({ receta, titulo, className }: { receta: Receta; titulo?: string; className?: string }) {
  const id = useId().replace(/:/g, '')
  const geometria = GEOMETRIA[receta.vaso]
  const nivel = receta.nivel ?? 0.82
  const altoInterior = geometria.abajo - geometria.arriba
  const superficie = geometria.abajo - altoInterior * nivel
  const espuma = receta.espuma ? Math.max(6, altoInterior * 0.12) : 0
  const decoraciones = receta.decoracion ?? []
  const atras = decoraciones.filter((decoracion) => ['menta', 'romero', 'pajita', 'canela', 'cereza'].includes(decoracion))
  const delante = decoraciones.filter((decoracion) => !atras.includes(decoracion))
  const esCobre = receta.vaso === 'cobre'
  const esTaza = receta.vaso === 'taza'

  return (
    <svg className={className} viewBox="0 0 200 250" role={titulo ? 'img' : undefined} aria-hidden={titulo ? undefined : true} aria-label={titulo}>
      <defs>
        <clipPath id={`${id}-interior`}><path d={geometria.interior} /></clipPath>
        <linearGradient id={`${id}-liquido`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={receta.color} />
          <stop offset="1" stopColor={receta.fondo ?? receta.color} />
        </linearGradient>
      </defs>

      <ellipse cx={100} cy={234} rx={62} ry={6} fill="#000" fillOpacity={0.22} />

      {atras.map((decoracion, indice) => decorar(decoracion, geometria.borde, geometria, indice))}

      {esCobre || esTaza ? <path d={geometria.vaso} fill={esCobre ? '#b8693a' : '#f6eadb'} /> : <path d={geometria.vaso} fill="#fff" fillOpacity={0.08} />}

      {!esCobre && !esTaza ? (
        <g clipPath={`url(#${id}-interior)`}>
          <rect x={0} y={superficie} width={200} height={250} fill={`url(#${id}-liquido)`} />
          {espuma ? <rect x={0} y={superficie - 1} width={200} height={espuma} fill={receta.espuma} /> : null}
          {receta.hielo ? (
            <>
              <Hielo x={geometria.borde[0] - 66} y={superficie + 4} />
              <Hielo x={geometria.borde[0] - 40} y={superficie + 18} />
              {altoInterior > 90 ? <Hielo x={geometria.borde[0] - 60} y={superficie + 44} /> : null}
            </>
          ) : null}
          <rect x={geometria.borde[0] - 30} y={geometria.arriba} width={8} height={altoInterior} fill="#fff" fillOpacity={0.18} />
        </g>
      ) : null}

      {esTaza && receta.espuma ? <ellipse cx={96} cy={geometria.arriba + 4} rx={36} ry={5} fill={receta.espuma} /> : null}
      {esTaza ? <ellipse cx={96} cy={geometria.arriba + 2} rx={38} ry={5} fill={receta.color} /> : null}

      <path d={geometria.vaso} fill="none" stroke={CREMA} strokeWidth={4} strokeLinejoin="round" />
      {geometria.extra ? <path d={geometria.extra} fill="none" stroke={esCobre ? '#b8693a' : CREMA} strokeWidth={esCobre || esTaza ? 9 : 4} strokeLinecap="round" /> : null}
      {esCobre ? <path d={geometria.vaso} fill="none" stroke="#e7a273" strokeWidth={2} strokeOpacity={0.6} transform="translate(6 0) scale(0.97 1)" /> : null}

      {delante.map((decoracion, indice) => decorar(decoracion, geometria.borde, geometria, indice))}
    </svg>
  )
}
