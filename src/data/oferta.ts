/**
 * Oferta de RUTABAR en un solo lugar: Carta Total, servicios base, packs
 * temáticos y la fórmula de precios. La web, el cotizador, la API y el PDF
 * leen de aquí, así que lo que dice cada página coincide con lo que se cotiza.
 *
 * Las recetas marcadas con `nuevo: true` todavía no tienen costeo ni foto
 * propia: se muestran con su ícono y se confirman al cerrar la carta.
 */

export type Estilo =
  | 'clasico'
  | 'fuerte'
  | 'verano'
  | 'burbujas'
  | 'chileno'
  | 'invierno'
  | 'barista'
  | 'cerveza-vino'
  | 'sin-alcohol'
  | 'bebidas'

export type Nivel = 'A' | 'B' | 'C'

export type ItemCarta = {
  id: string
  nombre: string
  estilo: Estilo
  /** Detalle para el cliente; las dosis y costos quedan en finanzas. */
  descripcion: string
  /** Ícono de `public/carta-pdf/iconos` (también existe en `data/iconos.ts`). */
  icono: string
  imagen?: string
  vaso?: string
  conAlcohol: boolean
  nuevo?: boolean
  /** Requiere agua caliente o café preparado: hay que coordinar un enchufe o termos. */
  caliente?: boolean
}

export const ESTILOS: Record<Estilo, { nombre: string; nivel: Nivel; corto: string }> = {
  clasico: { nombre: 'Clásicos', nivel: 'B', corto: 'Los de siempre, bien hechos' },
  fuerte: { nombre: 'Fuertes', nivel: 'C', corto: 'Whisky, amargos y destilados' },
  verano: { nombre: 'Verano', nivel: 'B', corto: 'Frutales, frescos y tropicales' },
  burbujas: { nombre: 'Spritz y burbujas', nivel: 'B', corto: 'Espumante, spritz y aperitivos' },
  chileno: { nombre: 'Chilenos', nivel: 'A', corto: 'Pisco, pipeño y tradición' },
  invierno: { nombre: 'Invierno', nivel: 'B', corto: 'Calientes y especiados' },
  barista: { nombre: 'Barista', nivel: 'C', corto: 'Cócteles con café para la sobremesa' },
  'cerveza-vino': { nombre: 'Cerveza y vino', nivel: 'A', corto: 'Schop, cerveza y vinos' },
  'sin-alcohol': { nombre: 'Sin alcohol', nivel: 'A', corto: 'Mocktails para todos' },
  bebidas: { nombre: 'Bebidas y agua', nivel: 'A', corto: 'Bebidas, jugo y agua' },
}

/** Orden en que se muestran los estilos en la carta. */
export const ORDEN_ESTILOS: Estilo[] = ['clasico', 'verano', 'burbujas', 'chileno', 'fuerte', 'invierno', 'barista', 'cerveza-vino', 'sin-alcohol', 'bebidas']

const item = (valor: ItemCarta): ItemCarta => valor

export const CARTA_TOTAL: ItemCarta[] = [
  // Clásicos
  item({ id: 'pisco-sour', nombre: 'Pisco Sour', estilo: 'clasico', descripcion: 'Pisco Sour Campanario, listo para servir y decorar.', icono: '5', imagen: '/tragos/pisco-sour.webp', vaso: 'Copa sour 250 ml', conAlcohol: true }),
  item({ id: 'mojito', nombre: 'Mojito', estilo: 'clasico', descripcion: 'Ron Maddero blanco, limón, menta, azúcar y soda.', icono: '7', imagen: '/tragos/mojito.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'gin-tonic', nombre: 'Gin Tonic', estilo: 'clasico', descripcion: 'Gin, tónica, limón y romero.', icono: '18', imagen: '/tragos/gin-tonic.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'tom-collins', nombre: 'Tom Collins', estilo: 'clasico', descripcion: 'Gin, limón, jarabe de azúcar y soda.', icono: '22', imagen: '/tragos/tom-collins.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'moscow-mule', nombre: 'Moscow Mule', estilo: 'clasico', descripcion: 'Vodka Absolut, ginger beer Jesuita y limón.', icono: '19', imagen: '/tragos/moscow-mule.webp', vaso: 'Jarra de cobre 400 ml', conAlcohol: true }),
  item({ id: 'cuba-libre', nombre: 'Cuba Libre', estilo: 'clasico', descripcion: 'Ron, Coca-Cola y limón.', icono: '22', vaso: 'Vaso alto 400 ml', conAlcohol: true, nuevo: true }),
  item({ id: 'margarita', nombre: 'Margarita', estilo: 'clasico', descripcion: 'Tequila, triple sec y limón con borde de sal.', icono: '5', vaso: 'Copa margarita', conAlcohol: true, nuevo: true }),
  item({ id: 'daiquiri', nombre: 'Daiquiri', estilo: 'clasico', descripcion: 'Ron blanco, limón y jarabe de azúcar.', icono: '27', vaso: 'Copa coupe', conAlcohol: true, nuevo: true }),
  item({ id: 'whisky-sour', nombre: 'Whisky Sour', estilo: 'clasico', descripcion: 'Whisky, limón, jarabe de azúcar y amargo de Angostura.', icono: '2', vaso: 'Vaso bajo rocks', conAlcohol: true, nuevo: true }),

  // Fuertes
  item({ id: 'old-fashioned', nombre: 'Old Fashioned', estilo: 'fuerte', descripcion: "Jack Daniel's Old No. 7, Angostura, azúcar y piel de naranja.", icono: '2', vaso: 'Vaso bajo rocks', conAlcohol: true }),
  item({ id: 'manhattan', nombre: 'Manhattan', estilo: 'fuerte', descripcion: "Jack Daniel's Old No. 7, vermouth Cinzano Rosso y Angostura.", icono: '3', vaso: 'Copa coupe', conAlcohol: true }),
  item({ id: 'negroni', nombre: 'Negroni', estilo: 'fuerte', descripcion: 'Gin, Campari y vermouth rosso con piel de naranja.', icono: '2', vaso: 'Vaso bajo rocks', conAlcohol: true, nuevo: true }),
  item({ id: 'boulevardier', nombre: 'Boulevardier', estilo: 'fuerte', descripcion: 'Whisky, Campari y vermouth rosso.', icono: '2', vaso: 'Vaso bajo rocks', conAlcohol: true, nuevo: true }),
  item({ id: 'tequilazo', nombre: 'Tequilazo', estilo: 'fuerte', descripcion: 'Shot de tequila Don Julio Blanco con sal y limón.', icono: '23', imagen: '/tragos/tequilazo.webp', vaso: 'Shot 60 ml', conAlcohol: true }),
  item({ id: 'whisky-coca-cola', nombre: 'Whisky con Coca-Cola', estilo: 'fuerte', descripcion: "Jack Daniel's Old No. 7 con Coca-Cola y hielo.", icono: '22', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'fernet-coca-cola', nombre: 'Fernet con Coca-Cola', estilo: 'fuerte', descripcion: 'Fernet Branca con Coca-Cola y hielo.', icono: '22', vaso: 'Vaso alto 400 ml', conAlcohol: true }),

  // Verano
  item({ id: 'gin-tropical', nombre: 'Gin Tropical', estilo: 'verano', descripcion: 'Gin, Red Bull Yellow, maracuyá y limón.', icono: '4', imagen: '/tragos/gin-tropical.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'vodka-tropical', nombre: 'Vodka Tropical', estilo: 'verano', descripcion: 'Vodka, maracuyá, piña y limón.', icono: '4', imagen: '/tragos/vodka-tropical.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true, nuevo: true }),
  item({ id: 'palomami', nombre: 'Palomami', estilo: 'verano', descripcion: 'Tequila Don Julio Blanco, Fanta Pomelo y limón con sal.', icono: '18', imagen: '/tragos/palomami.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'passion-sour', nombre: 'Passion Sour', estilo: 'verano', descripcion: 'Sour de maracuyá Campanario, listo para servir y decorar.', icono: '5', imagen: '/tragos/passion-sour.webp', vaso: 'Copa sour 250 ml', conAlcohol: true }),
  item({ id: 'caipirinha', nombre: 'Caipirinha', estilo: 'verano', descripcion: 'Cachaça, limón y azúcar.', icono: '18', vaso: 'Vaso bajo rocks', conAlcohol: true, nuevo: true }),
  item({ id: 'caipiroska-frutilla', nombre: 'Caipiroska de frutilla', estilo: 'verano', descripcion: 'Vodka, frutilla, limón y azúcar.', icono: '18', vaso: 'Vaso bajo rocks', conAlcohol: true, nuevo: true }),
  item({ id: 'pina-colada', nombre: 'Piña Colada', estilo: 'verano', descripcion: 'Ron, piña y crema de coco.', icono: '4', vaso: 'Vaso alto 400 ml', conAlcohol: true, nuevo: true }),
  item({ id: 'mango-sour', nombre: 'Mango Sour', estilo: 'verano', descripcion: 'Pisco, mango y limón.', icono: '5', vaso: 'Copa sour 250 ml', conAlcohol: true, nuevo: true }),
  item({ id: 'chelada-michelada', nombre: 'Chelada / Michelada', estilo: 'verano', descripcion: 'Cerveza Corona, limón y sal; versión michelada con ají.', icono: '22', imagen: '/tragos/chelada-michelada.webp', vaso: 'Vaso alto 400 ml', conAlcohol: true }),

  // Spritz y burbujas
  item({ id: 'aperol-spritz', nombre: 'Aperol Spritz', estilo: 'burbujas', descripcion: 'Aperol, espumante brut y soda con naranja.', icono: '24', imagen: '/tragos/aperol-spritz.webp', vaso: 'Copa de vino 350 ml', conAlcohol: true }),
  item({ id: 'ramazzotti-rosato-spritz', nombre: 'Ramazzotti Rosato Spritz', estilo: 'burbujas', descripcion: 'Ramazzotti Rosato, espumante brut y soda con naranja.', icono: '24', imagen: '/tragos/ramazzotti-rosato-spritz.webp', vaso: 'Copa de vino 350 ml', conAlcohol: true }),
  item({ id: 'hugo-spritz', nombre: 'Hugo Spritz', estilo: 'burbujas', descripcion: 'Licor de flor de saúco, espumante, menta y soda.', icono: '24', vaso: 'Copa de vino 350 ml', conAlcohol: true, nuevo: true }),
  item({ id: 'mimosa', nombre: 'Mimosa', estilo: 'burbujas', descripcion: 'Espumante y jugo de naranja.', icono: '21', vaso: 'Copa flauta', conAlcohol: true, nuevo: true }),
  item({ id: 'copa-espumante', nombre: 'Copa de espumante Brut', estilo: 'burbujas', descripcion: 'Espumante Undurraga Brut, servido frío.', icono: '21', vaso: 'Copa flauta 125 ml', conAlcohol: true }),

  // Chilenos
  item({ id: 'piscola', nombre: 'Piscola', estilo: 'chileno', descripcion: 'Pisco Alto del Carmen 35° con Coca-Cola, limón y hielo.', icono: '22', vaso: 'Vaso alto 400 ml', conAlcohol: true }),
  item({ id: 'terremoto', nombre: 'Terremoto', estilo: 'chileno', descripcion: 'Pipeño, helado de piña y granadina.', icono: '24', vaso: 'Vaso alto 400 ml', conAlcohol: true, nuevo: true }),
  item({ id: 'borgona', nombre: 'Borgoña', estilo: 'chileno', descripcion: 'Vino tinto con frutillas y azúcar.', icono: '21', vaso: 'Copa de vino', conAlcohol: true, nuevo: true }),
  item({ id: 'cola-de-mono', nombre: 'Cola de mono', estilo: 'chileno', descripcion: 'Aguardiente, leche, café, canela y clavo. Trago de temporada en diciembre.', icono: '19', vaso: 'Vaso bajo', conAlcohol: true, nuevo: true }),

  // Invierno
  item({ id: 'vino-navegado', nombre: 'Vino navegado', estilo: 'invierno', descripcion: 'Vino tinto caliente con naranja, canela y clavo.', icono: '19', vaso: 'Taza', conAlcohol: true, nuevo: true, caliente: true }),
  item({ id: 'hot-toddy', nombre: 'Hot Toddy', estilo: 'invierno', descripcion: 'Whisky, miel, limón y agua caliente.', icono: '19', vaso: 'Taza', conAlcohol: true, nuevo: true, caliente: true }),
  item({ id: 'ponche-caliente', nombre: 'Ponche caliente de frutas', estilo: 'invierno', descripcion: 'Ron, frutas de estación y especias.', icono: '19', vaso: 'Taza', conAlcohol: true, nuevo: true, caliente: true }),
  item({ id: 'chocolate-baileys', nombre: 'Chocolate con Baileys', estilo: 'invierno', descripcion: 'Chocolate caliente con Baileys.', icono: '19', vaso: 'Taza', conAlcohol: true, nuevo: true, caliente: true }),

  // Barista
  item({ id: 'espresso-martini', nombre: 'Espresso Martini', estilo: 'barista', descripcion: 'Vodka, licor de café y espresso.', icono: '3', vaso: 'Copa martini', conAlcohol: true, nuevo: true, caliente: true }),
  item({ id: 'carajillo', nombre: 'Carajillo', estilo: 'barista', descripcion: 'Licor 43 y espresso con hielo.', icono: '2', vaso: 'Vaso bajo rocks', conAlcohol: true, nuevo: true, caliente: true }),
  item({ id: 'irish-coffee', nombre: 'Irish Coffee', estilo: 'barista', descripcion: 'Whisky, café, azúcar y crema.', icono: '19', vaso: 'Copa irish', conAlcohol: true, nuevo: true, caliente: true }),
  item({ id: 'cafe-baileys', nombre: 'Café con Baileys', estilo: 'barista', descripcion: 'Café, Baileys y crema.', icono: '19', vaso: 'Taza', conAlcohol: true, nuevo: true, caliente: true }),

  // Cerveza y vino
  item({ id: 'schop', nombre: 'Schop Pilsen Lager', estilo: 'cerveza-vino', descripcion: 'Pilsen Lager servida fría desde barril.', icono: '22', vaso: 'Shopero 330 ml', conAlcohol: true }),
  item({ id: 'cerveza', nombre: 'Cerveza', estilo: 'cerveza-vino', descripcion: 'Cerveza fría.', icono: '22', conAlcohol: true }),
  item({ id: 'vino-tinto', nombre: 'Vino tinto', estilo: 'cerveza-vino', descripcion: 'Vino tinto por copa.', icono: '21', vaso: 'Copa de vino', conAlcohol: true }),
  item({ id: 'vino-blanco', nombre: 'Vino blanco', estilo: 'cerveza-vino', descripcion: 'Vino blanco por copa.', icono: '21', vaso: 'Copa de vino', conAlcohol: true }),

  // Sin alcohol
  item({ id: 'mocktail-citrico', nombre: 'Mocktail Cítrico', estilo: 'sin-alcohol', descripcion: 'Limón, jarabe de azúcar y soda.', icono: '18', imagen: '/tragos/mocktail-citrico.webp', vaso: 'Vaso alto 400 ml', conAlcohol: false }),
  item({ id: 'mocktail-tropical', nombre: 'Mocktail Tropical', estilo: 'sin-alcohol', descripcion: 'Maracuyá, piña, limón, jarabe de azúcar y soda.', icono: '23', imagen: '/tragos/mocktail-tropical.webp', vaso: 'Vaso alto 400 ml', conAlcohol: false }),
  item({ id: 'mocktail-mojito', nombre: 'Mocktail Mojito', estilo: 'sin-alcohol', descripcion: 'Menta, limón, jarabe de azúcar y soda.', icono: '7', imagen: '/tragos/mocktail-mojito.webp', vaso: 'Vaso alto 400 ml', conAlcohol: false }),
  item({ id: 'mocktail-ginger-tropical', nombre: 'Mocktail Ginger Tropical', estilo: 'sin-alcohol', descripcion: 'Ginger beer, maracuyá, piña, limón y jarabe de azúcar.', icono: '19', imagen: '/tragos/mocktail-ginger-tropical.webp', vaso: 'Jarra de cobre 400 ml', conAlcohol: false }),
  item({ id: 'pina-colada-virgen', nombre: 'Piña Colada sin alcohol', estilo: 'sin-alcohol', descripcion: 'Piña y crema de coco.', icono: '4', vaso: 'Vaso alto 400 ml', conAlcohol: false, nuevo: true }),
  item({ id: 'limonada-menta-jengibre', nombre: 'Limonada menta-jengibre', estilo: 'sin-alcohol', descripcion: 'Limón, menta y jengibre.', icono: '7', vaso: 'Vaso alto 400 ml', conAlcohol: false, nuevo: true }),
  item({ id: 'cold-brew-tonic', nombre: 'Cold Brew Tonic', estilo: 'sin-alcohol', descripcion: 'Café cold brew, tónica y naranja.', icono: '18', vaso: 'Vaso alto 400 ml', conAlcohol: false, nuevo: true }),
  item({ id: 'navegado-sin-alcohol', nombre: 'Navegado sin alcohol', estilo: 'sin-alcohol', descripcion: 'Jugo de uva caliente con naranja y especias.', icono: '19', vaso: 'Taza', conAlcohol: false, nuevo: true, caliente: true }),

  // Bebidas y agua
  item({ id: 'coca-cola', nombre: 'Coca-Cola', estilo: 'bebidas', descripcion: 'Coca-Cola Original.', icono: '22', conAlcohol: false }),
  item({ id: 'sprite', nombre: 'Sprite', estilo: 'bebidas', descripcion: 'Sprite.', icono: '22', conAlcohol: false }),
  item({ id: 'jugo', nombre: 'Jugo', estilo: 'bebidas', descripcion: 'Jugo de fruta.', icono: '4', conAlcohol: false }),
  item({ id: 'otra-bebida', nombre: 'Otra bebida a elección', estilo: 'bebidas', descripcion: 'Una bebida sin alcohol a elección.', icono: '22', conAlcohol: false }),
  item({ id: 'agua', nombre: 'Agua', estilo: 'bebidas', descripcion: 'Agua purificada.', icono: '24', conAlcohol: false }),
]

const POR_ID = new Map(CARTA_TOTAL.map((trago) => [trago.id, trago]))

export function itemCarta(id: string): ItemCarta {
  const encontrado = POR_ID.get(id)
  if (!encontrado) throw new Error(`Trago desconocido en la oferta: ${id}`)
  return encontrado
}

/** Tragos y mocktails que se pueden elegir en "Ruta a tu medida" (sin bebidas ni agua). */
export const ELEGIBLES_A_MEDIDA = CARTA_TOTAL.filter((trago) => trago.estilo !== 'bebidas' && trago.id !== 'cerveza')

export const MOCKTAILS_BASE = ['mocktail-citrico', 'mocktail-tropical', 'mocktail-mojito', 'mocktail-ginger-tropical']

// --- Servicios ----------------------------------------------------------------

export type TipoServicio = 'base' | 'pack' | 'medida'

export type Servicio = {
  /** Los ids de los servicios base se conservan para no romper enlaces de anuncios. */
  id: string
  slug: string
  tipo: TipoServicio
  nombre: string
  bajada: string
  paraQuien: string
  nivel: Nivel
  /** Tarifa por persona a 5 horas, sin el cargo base, con IVA. */
  tarifaPorPersona: number
  tragos: string[]
  mocktailsAElegir?: { cantidad: number; de: string[] }
  /** Bebidas incluidas (cerveza, bebidas, agua). */
  incluye: string[]
  imagen: string
  imagenAlt: string
  /** Encuadre de la foto (object-position), para fotos verticales en tarjetas horizontales. */
  imagenPosicion?: string
  /** Tragos ilustrados que reemplazan la foto mientras no haya una propia que calce con el estilo. */
  ilustracion?: string[]
  temporada?: 'verano' | 'invierno'
}

export const SERVICIOS: Servicio[] = [
  {
    id: 'reducida', slug: 'ruta-esencial', tipo: 'base', nombre: 'Ruta Esencial',
    bajada: 'Clásicos para celebrar', paraQuien: 'Cumpleaños y reuniones donde se busca lo conocido.',
    nivel: 'A', tarifaPorPersona: 10_200,
    tragos: ['mojito', 'gin-tonic', 'pisco-sour', 'gin-tropical'],
    mocktailsAElegir: { cantidad: 3, de: MOCKTAILS_BASE },
    incluye: ['cerveza', 'vino-tinto', 'vino-blanco', 'coca-cola', 'sprite', 'jugo', 'agua'],
    imagen: '/fotos/pack-ruta-esencial-movil.jpg', imagenAlt: 'Mojito sobre una barra móvil negra en un cumpleaños de patio',
  },
  {
    id: 'completa', slug: 'ruta-full', tipo: 'base', nombre: 'Ruta Full',
    bajada: 'La carta general completa', paraQuien: 'Matrimonios y fiestas grandes con gustos para todos.',
    nivel: 'B', tarifaPorPersona: 13_200,
    tragos: [
      'aperol-spritz', 'ramazzotti-rosato-spritz', 'copa-espumante', 'chelada-michelada', 'gin-tonic', 'gin-tropical', 'tom-collins',
      'mojito', 'moscow-mule', 'palomami', 'passion-sour', 'pisco-sour', 'piscola', 'fernet-coca-cola', 'old-fashioned',
      'manhattan', 'whisky-coca-cola', 'tequilazo', 'schop', ...MOCKTAILS_BASE,
    ],
    incluye: ['vino-tinto', 'vino-blanco', 'coca-cola', 'sprite', 'jugo', 'otra-bebida', 'agua'],
    imagen: '/fotos/pack-ruta-full-movil.jpg', imagenAlt: 'Cócteles sobre una barra móvil negra en un matrimonio al aire libre',
  },
  {
    id: 'sin-alcohol', slug: 'ruta-zero', tipo: 'base', nombre: 'Ruta Zero',
    bajada: 'La experiencia sin alcohol', paraQuien: 'Eventos de día, colegios, empresas y celebraciones sin alcohol.',
    nivel: 'A', tarifaPorPersona: 8_200,
    tragos: [...MOCKTAILS_BASE],
    incluye: ['coca-cola', 'sprite', 'jugo', 'otra-bebida', 'agua'],
    imagen: '/fotos/pack-ruta-zero-movil.jpg', imagenAlt: 'Mocktails sobre una barra móvil negra con luces rojas',
  },
  {
    id: 'ruta-chilena', slug: 'ruta-chilena', tipo: 'pack', nombre: 'Ruta Chilena',
    bajada: 'Pisco, pipeño y tradición', paraQuien: 'Asados, Fiestas Patrias y cumpleaños grandes.',
    nivel: 'A', tarifaPorPersona: 9_900,
    tragos: ['piscola', 'pisco-sour', 'mango-sour', 'terremoto', 'borgona', 'schop'],
    mocktailsAElegir: { cantidad: 2, de: MOCKTAILS_BASE },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/eventos/limones-copas.jpg', imagenAlt: 'Limones recién cortados junto a una fila de copas en la barra', imagenPosicion: '50% 66%',
  },
  {
    id: 'ruta-clasica', slug: 'ruta-clasica', tipo: 'pack', nombre: 'Ruta Clásica',
    bajada: 'Los de siempre, bien hechos', paraQuien: 'Cumpleaños, titulaciones y matrimonios.',
    nivel: 'B', tarifaPorPersona: 11_900,
    tragos: ['pisco-sour', 'mojito', 'gin-tonic', 'cuba-libre', 'margarita', 'whisky-sour'],
    mocktailsAElegir: { cantidad: 2, de: MOCKTAILS_BASE },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/fotos/cocteles-speakeasy.jpg', imagenAlt: 'Cócteles clásicos en una barra iluminada en rojo',
  },
  {
    id: 'ruta-verano', slug: 'ruta-verano', tipo: 'pack', nombre: 'Ruta Verano',
    bajada: 'Frutales, frescos y tropicales', paraQuien: 'Piscina, jardín y fiestas de día.',
    nivel: 'B', tarifaPorPersona: 11_900,
    tragos: ['gin-tropical', 'palomami', 'caipiroska-frutilla', 'pina-colada', 'passion-sour', 'chelada-michelada'],
    mocktailsAElegir: { cantidad: 2, de: MOCKTAILS_BASE },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/fotos/brindis-piscina.jpg', imagenAlt: 'Brindis con cócteles frutales junto a una piscina',
    temporada: 'verano',
  },
  {
    id: 'ruta-spritz', slug: 'ruta-spritz', tipo: 'pack', nombre: 'Ruta Spritz',
    bajada: 'Espumante, spritz y aperitivos', paraQuien: 'Matrimonios civiles, brunch y eventos de marca.',
    nivel: 'B', tarifaPorPersona: 11_900,
    tragos: ['aperol-spritz', 'ramazzotti-rosato-spritz', 'hugo-spritz', 'mimosa', 'copa-espumante', 'tom-collins'],
    mocktailsAElegir: { cantidad: 2, de: MOCKTAILS_BASE },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/fotos/brindis-margaritas.jpg', imagenAlt: 'Brindis con tragos decorados con flores',
    temporada: 'verano',
  },
  {
    id: 'ruta-invierno', slug: 'ruta-invierno', tipo: 'pack', nombre: 'Ruta Invierno',
    bajada: 'Calientes y especiados', paraQuien: 'Eventos de mayo a septiembre, terrazas y fogatas.',
    nivel: 'B', tarifaPorPersona: 11_900,
    tragos: ['vino-navegado', 'hot-toddy', 'ponche-caliente', 'chocolate-baileys', 'irish-coffee', 'old-fashioned'],
    mocktailsAElegir: { cantidad: 2, de: ['navegado-sin-alcohol', ...MOCKTAILS_BASE] },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/fotos/bartender-patio-editorial.webp', imagenAlt: 'Bartender atendiendo una barra de noche en una terraza',
    temporada: 'invierno',
  },
  {
    id: 'ruta-fuerte', slug: 'ruta-fuerte', tipo: 'pack', nombre: 'Ruta Fuerte',
    bajada: 'Whisky, amargos y destilados', paraQuien: 'Despedidas, cumpleaños de adultos y eventos de noche.',
    nivel: 'C', tarifaPorPersona: 14_900,
    tragos: ['old-fashioned', 'manhattan', 'negroni', 'boulevardier', 'tequilazo', 'fernet-coca-cola'],
    mocktailsAElegir: { cantidad: 2, de: MOCKTAILS_BASE },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/eventos/servicio-fuerte.jpg', imagenAlt: 'Bartender sirviendo whisky en vasos de cristal tallado', imagenPosicion: '50% 55%',
  },
  {
    id: 'ruta-barista', slug: 'ruta-barista', tipo: 'pack', nombre: 'Ruta Barista',
    bajada: 'Cócteles con café para la sobremesa', paraQuien: 'Sobremesa de matrimonios y cenas corporativas.',
    nivel: 'C', tarifaPorPersona: 14_900,
    tragos: ['espresso-martini', 'carajillo', 'irish-coffee', 'cafe-baileys', 'cold-brew-tonic', 'mocktail-citrico'],
    mocktailsAElegir: { cantidad: 1, de: MOCKTAILS_BASE.filter((id) => id !== 'mocktail-citrico') },
    incluye: ['coca-cola', 'sprite', 'agua'],
    imagen: '/fotos/barra-editorial.webp', imagenAlt: 'Barra móvil montada en una terraza al atardecer',
  },
  {
    id: 'a-tu-medida', slug: 'ruta-a-tu-medida', tipo: 'medida', nombre: 'Ruta a tu medida',
    bajada: 'Tus tragos de la Carta Total', paraQuien: 'Para quien ya sabe qué quiere servir.',
    nivel: 'B', tarifaPorPersona: 11_900,
    tragos: [],
    incluye: ['cerveza', 'coca-cola', 'sprite', 'agua'],
    imagen: '/eventos/bartender-preparando.jpg', imagenAlt: 'Bartender preparando un cóctel en la barra', imagenPosicion: '50% 40%',
  },
]

export const MAX_TRAGOS_A_MEDIDA = 8
export const MIN_TRAGOS_A_MEDIDA = 4

/**
 * Esencial, Full y Zero ya no se ofrecen en la web. Se conservan solo para que
 * el PDF del portal de finanzas y los enlaces antiguos de anuncios sigan
 * funcionando; en la web se reemplazan según `REEMPLAZO_RETIRADOS`.
 */
export const SERVICIOS_RETIRADOS = SERVICIOS.filter((servicio) => servicio.tipo === 'base')
export const PACKS = SERVICIOS.filter((servicio) => servicio.tipo === 'pack')
export const SERVICIO_A_MEDIDA = SERVICIOS.find((servicio) => servicio.tipo === 'medida')!
/** Lo que se ofrece en la web: primero la ruta a medida, después los packs. */
export const SERVICIOS_WEB = [SERVICIO_A_MEDIDA, ...PACKS]

const REEMPLAZO_RETIRADOS: Record<string, string> = {
  reducida: 'ruta-clasica', 'ruta-esencial': 'ruta-clasica',
  completa: 'a-tu-medida', 'ruta-full': 'a-tu-medida',
  'sin-alcohol': 'a-tu-medida', 'ruta-zero': 'a-tu-medida',
}

/** Servicio para la web: los retirados se cambian por su reemplazo. */
export function servicioPublico(id: string | undefined | null): Servicio | undefined {
  if (!id) return undefined
  return servicioPorId(REEMPLAZO_RETIRADOS[id] ?? id)
}

export function servicioPorId(id: string | undefined | null): Servicio | undefined {
  if (!id) return undefined
  return SERVICIOS.find((servicio) => servicio.id === id || servicio.slug === id)
}

/** Número de opciones que ve el cliente: tragos + mocktails a elección + bebidas. */
export function opcionesServicio(servicio: Servicio, tragosElegidos: string[] = []): number {
  const tragos = servicio.tipo === 'medida' ? tragosElegidos.length : servicio.tragos.length
  return tragos + (servicio.mocktailsAElegir?.cantidad ?? 0) + servicio.incluye.length
}

/** Packs ordenados según la temporada del mes (en Chile, verano de noviembre a marzo). */
export function packsPorTemporada(fecha = new Date()): Servicio[] {
  const mes = fecha.getMonth() + 1
  const temporada = mes >= 11 || mes <= 3 ? 'verano' : mes >= 5 && mes <= 9 ? 'invierno' : null
  return [...PACKS].sort((a, b) => Number(b.temporada === temporada) - Number(a.temporada === temporada))
}

// --- Precios ------------------------------------------------------------------

export const TARIFA_POR_NIVEL: Record<Nivel, number> = { A: 9_900, B: 11_900, C: 14_900 }

export const PRECIOS = {
  /** Traslado en la zona, montaje, desmontaje y 2 bartenders hasta 50 invitados. Provisorio. */
  cargoBase: 120_000,
  invitadosIncluidos: 50,
  /** Un bartender más cada 50 invitados sobre los incluidos, a 5 horas. Provisorio. */
  bartenderExtra: 60_000,
  invitadosPorBartenderExtra: 50,
  asistentesMin: 20,
  asistentesMax: 300,
  personasReferencia: 40,
  horasReferencia: 5,
  duraciones: [3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const,
  redondeo: 1_000,
} as const

export type Duracion = (typeof PRECIOS.duraciones)[number]

export function factorHoras(horas: number): number {
  if (horas <= 3) return 0.8
  if (horas === 4) return 0.9
  return 1 + (horas - 5) * 0.09
}

export function esDuracion(valor: unknown): valor is Duracion {
  return PRECIOS.duraciones.includes(valor as Duracion)
}

export function asistentesEnRango(asistentes: number): boolean {
  return Number.isSafeInteger(asistentes) && asistentes >= PRECIOS.asistentesMin && asistentes <= PRECIOS.asistentesMax
}

/** Nivel de "Ruta a tu medida": el más caro entre los estilos elegidos. */
export function nivelDeTragos(ids: string[]): Nivel {
  const niveles = ids.map((id) => ESTILOS[itemCarta(id).estilo].nivel)
  if (niveles.includes('C')) return 'C'
  if (niveles.includes('B')) return 'B'
  return 'A'
}

export function tarifaServicio(servicio: Servicio, tragosElegidos: string[] = []): number {
  if (servicio.tipo === 'medida') return TARIFA_POR_NIVEL[nivelDeTragos(tragosElegidos)]
  return servicio.tarifaPorPersona
}

export function bartendersExtra(asistentes: number): number {
  return Math.max(0, Math.ceil((asistentes - PRECIOS.invitadosIncluidos) / PRECIOS.invitadosPorBartenderExtra))
}

export type Precio = { total: number; porPersona: number; bartendersExtra: number }

export function calcularPrecio(servicio: Servicio, asistentes: number, horas: number, tragosElegidos: string[] = []): Precio {
  const factor = factorHoras(horas)
  const extra = bartendersExtra(asistentes)
  const bruto = (PRECIOS.cargoBase
    + asistentes * tarifaServicio(servicio, tragosElegidos)
    + extra * PRECIOS.bartenderExtra) * factor
  const total = Math.round(bruto / PRECIOS.redondeo) * PRECIOS.redondeo
  return { total, porPersona: Math.round(total / asistentes), bartendersExtra: extra }
}

/** Precio por persona de referencia (40 personas, 5 horas) para mostrar "desde". */
export function precioReferencia(servicio: Servicio, tragosElegidos: string[] = []): number {
  return calcularPrecio(servicio, PRECIOS.personasReferencia, PRECIOS.horasReferencia, tragosElegidos).porPersona
}

/** Lista de lo que incluye un servicio, para la web y el PDF. */
export function contenidoServicio(servicio: Servicio, tragosElegidos: string[] = []) {
  const tragos = (servicio.tipo === 'medida' ? tragosElegidos : servicio.tragos).map(itemCarta)
  const mocktails = servicio.mocktailsAElegir
    ? { cantidad: servicio.mocktailsAElegir.cantidad, opciones: servicio.mocktailsAElegir.de.map(itemCarta) }
    : null
  const bebidas = servicio.incluye.map(itemCarta)
  return { tragos, mocktails, bebidas }
}

/** Resumen de una línea: "6 tragos + 2 mocktails a elección + Coca-Cola, Sprite y agua". */
export function resumenServicio(servicio: Servicio, tragosElegidos: string[] = []): string {
  const { tragos, mocktails, bebidas } = contenidoServicio(servicio, tragosElegidos)
  const partes = [
    servicio.tipo === 'medida' ? `${tragos.length} tragos elegidos por ti` : tragos.map((trago) => trago.nombre).join(', '),
    mocktails ? `${mocktails.cantidad} ${mocktails.cantidad === 1 ? 'mocktail' : 'mocktails'} a elección` : '',
    listaNatural(bebidas.map((bebida) => bebida.nombre)),
  ].filter(Boolean)
  return partes.join(' · ')
}

export function listaNatural(partes: string[]): string {
  if (partes.length <= 1) return partes.join('')
  return `${partes.slice(0, -1).join(', ')} y ${partes.at(-1)}`
}

/** Servicios que incluyen un trago (para las etiquetas de la carta). */
export function serviciosConTrago(id: string): Servicio[] {
  return SERVICIOS.filter((servicio) => servicio.tragos.includes(id) || servicio.mocktailsAElegir?.de.includes(id) || servicio.incluye.includes(id))
}
