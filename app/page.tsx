import { Cursor } from '@/app/components/Cursor'
import { IntroExperience } from '@/app/components/IntroExperience'
import { Loader } from '@/app/components/Loader'
import { LuxuryStore } from '@/app/components/LuxuryStore'

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'JewelryStore',
    name: 'Maison Aurum',
    description: 'International contemporary high-jewelry maison.',
    url: process.env.NEXT_PUBLIC_SITE_URL || 'https://maison-aurum.vercel.app',
    sameAs: ['https://www.instagram.com/', 'https://www.pinterest.com/'],
    makesOffer: [
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Éternel Solitaire Ring' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Product', name: 'Lumière Diamond Necklace' } }
    ]
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Loader />
      <IntroExperience />
      <Cursor />
      <LuxuryStore />
    </>
  )
}
