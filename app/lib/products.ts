import type { Product } from '@/app/types/product'

export const products: Product[] = [
  {
    id: 'eternel-solitaire-ring',
    name: 'Éternel Solitaire Ring',
    category: 'Ring / Signature',
    price: 12800,
    image: '/assets/ring.png',
    description: 'Diamante central VVS em lapidação brilhante, estrutura arquitetônica em ouro 18k e acabamento espelhado feito à mão.',
    materials: ['Ouro 18k', 'Diamante VVS', 'Platina sob encomenda'],
    stripePriceId: 'price_replace_ring'
  },
  {
    id: 'lumiere-diamond-necklace',
    name: 'Lumière Diamond Necklace',
    category: 'Necklace / High Jewelry',
    price: 18400,
    image: '/assets/necklace.png',
    description: 'Colar fluido em ouro com pontos de diamante posicionados para capturar luz em movimento, inspirado em alta-costura.',
    materials: ['Ouro amarelo', 'Ouro branco', 'Diamantes éticos'],
    stripePriceId: 'price_replace_necklace'
  },
  {
    id: 'nocturne-earrings',
    name: 'Nocturne Earrings',
    category: 'Earrings / Evening',
    price: 9200,
    image: '/assets/earrings.png',
    description: 'Brincos esculturais com brilho controlado, desenhados para silhuetas noturnas, cerimônias e retratos editoriais.',
    materials: ['Diamante', 'Prata Palladium', 'Ouro rosé'],
    stripePriceId: 'price_replace_earrings'
  },
  {
    id: 'aurum-line-bracelet',
    name: 'Aurum Line Bracelet',
    category: 'Bracelet / Icon',
    price: 7600,
    image: '/assets/bracelet.png',
    description: 'Pulseira flexível com módulos em ouro e diamantes cravados, criada para uso diário com presença discreta e definitiva.',
    materials: ['Ouro 18k', 'Diamante', 'Acabamento acetinado'],
    stripePriceId: 'price_replace_bracelet'
  }
]

export const formatPrice = (value: number) =>
  new Intl.NumberFormat('pt-PT', {
    style: 'currency',
    currency: 'EUR',
    maximumFractionDigits: 0
  }).format(value)
