import type { Receta } from '@/components/IlustracionTrago'

/** Cómo se dibuja cada trago de la Carta Total (vaso, color, hielo y decoración). */
export const ILUSTRACIONES: Record<string, Receta> = {
  // Clásicos
  'pisco-sour': { vaso: 'coupe', color: '#efe2a6', espuma: '#fffaf0', decoracion: ['limon'] },
  mojito: { vaso: 'alto', color: '#d9f0c8', fondo: '#b7dc9c', hielo: true, decoracion: ['menta', 'limon', 'pajita'] },
  'gin-tonic': { vaso: 'vino', color: '#e8f4f2', hielo: true, decoracion: ['romero', 'limon', 'burbujas'] },
  'tom-collins': { vaso: 'alto', color: '#f3f0cf', hielo: true, decoracion: ['cereza', 'limon', 'burbujas'] },
  'moscow-mule': { vaso: 'cobre', color: '#e9e2b8', decoracion: ['menta', 'limon'] },
  'cuba-libre': { vaso: 'alto', color: '#6b3418', fondo: '#3a1c12', hielo: true, decoracion: ['limon', 'pajita', 'burbujas'] },
  margarita: { vaso: 'margarita', color: '#e6ea9a', decoracion: ['sal', 'limon'] },
  daiquiri: { vaso: 'coupe', color: '#f1f0c4', decoracion: ['limon'] },
  'whisky-sour': { vaso: 'rocks', color: '#e8b866', espuma: '#fff6e2', hielo: true, decoracion: ['cereza', 'naranja'] },

  // Fuertes
  'old-fashioned': { vaso: 'rocks', color: '#c9741f', fondo: '#8e4512', hielo: true, nivel: 0.7, decoracion: ['cereza', 'naranja'] },
  manhattan: { vaso: 'martini', color: '#9c3a1a', fondo: '#6e1f0f', decoracion: ['cereza'] },
  negroni: { vaso: 'rocks', color: '#d7263d', fondo: '#9e0f24', hielo: true, nivel: 0.75, decoracion: ['naranja'] },
  boulevardier: { vaso: 'rocks', color: '#a8321e', fondo: '#6e1a10', hielo: true, nivel: 0.72, decoracion: ['naranja'] },
  tequilazo: { vaso: 'shot', color: '#f3ebcc', decoracion: ['sal', 'limon'] },
  'whisky-coca-cola': { vaso: 'alto', color: '#7b3a16', fondo: '#3a1c12', hielo: true, decoracion: ['limon', 'burbujas'] },
  'fernet-coca-cola': { vaso: 'alto', color: '#4a2416', fondo: '#1f0f0a', hielo: true, espuma: '#c99a6b', decoracion: ['pajita'] },

  // Verano
  'gin-tropical': { vaso: 'vino', color: '#fbd34d', fondo: '#f6a33c', hielo: true, decoracion: ['maracuya', 'burbujas'] },
  'vodka-tropical': { vaso: 'alto', color: '#fcd46a', fondo: '#f39a2b', hielo: true, decoracion: ['pina', 'pajita'] },
  palomami: { vaso: 'alto', color: '#f9c6c0', fondo: '#f4a3a0', hielo: true, decoracion: ['sal', 'limon', 'burbujas'] },
  'passion-sour': { vaso: 'coupe', color: '#fbc548', espuma: '#fff6dc', decoracion: ['maracuya'] },
  caipirinha: { vaso: 'rocks', color: '#e9efc6', hielo: true, decoracion: ['limon'] },
  'caipiroska-frutilla': { vaso: 'rocks', color: '#f37a86', fondo: '#d93a4c', hielo: true, decoracion: ['frutilla'] },
  'pina-colada': { vaso: 'alto', color: '#fbf3dc', fondo: '#f4e2b0', decoracion: ['pina', 'cereza', 'pajita'] },
  'mango-sour': { vaso: 'coupe', color: '#ffb547', espuma: '#fff3d6', decoracion: ['naranja'] },
  'chelada-michelada': { vaso: 'alto', color: '#f6c453', fondo: '#e79a26', espuma: '#fff7e0', decoracion: ['sal', 'limon'] },

  // Spritz y burbujas
  'aperol-spritz': { vaso: 'vino', color: '#ff8a3d', fondo: '#f0641e', hielo: true, decoracion: ['naranja', 'burbujas'] },
  'ramazzotti-rosato-spritz': { vaso: 'vino', color: '#f78aa0', fondo: '#e85a7a', hielo: true, decoracion: ['naranja', 'burbujas'] },
  'hugo-spritz': { vaso: 'vino', color: '#eef4cf', hielo: true, decoracion: ['menta', 'limon', 'burbujas'] },
  mimosa: { vaso: 'flauta', color: '#ffc14d', fondo: '#f7a21c', decoracion: ['naranja', 'burbujas'] },
  'copa-espumante': { vaso: 'flauta', color: '#f6e8a8', decoracion: ['burbujas'] },

  // Chilenos
  piscola: { vaso: 'alto', color: '#6b3418', fondo: '#3a1c12', hielo: true, decoracion: ['limon', 'burbujas'] },
  terremoto: { vaso: 'alto', color: '#f2d27a', fondo: '#e0a63e', decoracion: ['helado', 'pajita'] },
  borgona: { vaso: 'vino', color: '#8e1530', fondo: '#5e0b1f', decoracion: ['frutilla'] },
  'cola-de-mono': { vaso: 'rocks', color: '#d8b48a', fondo: '#b8875a', hielo: true, decoracion: ['canela', 'cafe'] },

  // Invierno
  'vino-navegado': { vaso: 'taza', color: '#7a1428', decoracion: ['vapor', 'canela', 'naranja'] },
  'hot-toddy': { vaso: 'irish', color: '#e0a14a', fondo: '#b8701f', decoracion: ['vapor', 'canela', 'limon'] },
  'ponche-caliente': { vaso: 'taza', color: '#c2552a', decoracion: ['vapor', 'naranja'] },
  'chocolate-baileys': { vaso: 'taza', color: '#5a3420', espuma: '#f4e4cf', decoracion: ['vapor'] },

  // Barista
  'espresso-martini': { vaso: 'martini', color: '#3b2416', fondo: '#1f120b', espuma: '#c99a6b', decoracion: ['cafe'] },
  carajillo: { vaso: 'rocks', color: '#6a3b1e', fondo: '#d39a4a', hielo: true, nivel: 0.75 },
  'irish-coffee': { vaso: 'irish', color: '#3b2416', espuma: '#f6ead6', decoracion: ['vapor'] },
  'cafe-baileys': { vaso: 'taza', color: '#6b4429', espuma: '#f4e4cf', decoracion: ['vapor', 'cafe'] },

  // Cerveza y vino
  schop: { vaso: 'alto', color: '#f6c453', fondo: '#e8a024', espuma: '#fffaf0', decoracion: ['burbujas'] },
  cerveza: { vaso: 'alto', color: '#f6c453', fondo: '#e8a024', espuma: '#fffaf0', decoracion: ['burbujas'] },
  'vino-tinto': { vaso: 'vino', color: '#7a1028', fondo: '#4e0818', nivel: 0.55 },
  'vino-blanco': { vaso: 'vino', color: '#f4e7a6', nivel: 0.55 },

  // Sin alcohol
  'mocktail-citrico': { vaso: 'alto', color: '#f3f2c9', hielo: true, decoracion: ['limon', 'pajita', 'burbujas'] },
  'mocktail-tropical': { vaso: 'alto', color: '#fcd46a', fondo: '#f6a33c', hielo: true, decoracion: ['pina', 'pajita'] },
  'mocktail-mojito': { vaso: 'alto', color: '#e2f3d4', hielo: true, decoracion: ['menta', 'limon'] },
  'mocktail-ginger-tropical': { vaso: 'cobre', color: '#f6c453', decoracion: ['maracuya'] },
  'pina-colada-virgen': { vaso: 'alto', color: '#fbf3dc', fondo: '#f4e2b0', decoracion: ['pina', 'pajita'] },
  'limonada-menta-jengibre': { vaso: 'alto', color: '#e9f2c4', hielo: true, decoracion: ['menta', 'limon'] },
  'cold-brew-tonic': { vaso: 'alto', color: '#5a3420', fondo: '#e9e2c8', hielo: true, decoracion: ['naranja', 'burbujas'] },
  'navegado-sin-alcohol': { vaso: 'taza', color: '#6c1a3a', decoracion: ['vapor', 'canela', 'naranja'] },

  // Bebidas y agua
  'coca-cola': { vaso: 'alto', color: '#4a2416', fondo: '#2a120a', hielo: true, decoracion: ['limon', 'burbujas'] },
  sprite: { vaso: 'alto', color: '#eef6e4', hielo: true, decoracion: ['limon', 'burbujas'] },
  jugo: { vaso: 'alto', color: '#ffb547', fondo: '#f7931e', decoracion: ['naranja'] },
  'otra-bebida': { vaso: 'alto', color: '#f7b0b8', fondo: '#ef7f8e', hielo: true, decoracion: ['pajita', 'burbujas'] },
  agua: { vaso: 'alto', color: '#e3f1f6', hielo: true, nivel: 0.7, decoracion: ['limon'] },
}
