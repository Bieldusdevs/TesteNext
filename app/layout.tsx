import type { Metadata, Viewport } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Maison Aurum — High Jewelry E-Commerce',
  description: 'Joalheria contemporânea internacional de alto padrão: luxo silencioso, diamantes éticos e experiência de compra imersiva.',
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://maison-aurum.vercel.app'),
  openGraph: {
    title: 'Maison Aurum — Timeless Elegance, Crafted for Eternity',
    description: 'Uma experiência premium de e-commerce de joias contemporâneas.',
    type: 'website',
    images: ['/assets/hero-jewelry.png']
  },
  robots: { index: true, follow: true }
}

export const viewport: Viewport = {
  themeColor: '#050505',
  width: 'device-width',
  initialScale: 1
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body className="luxury-grain font-sans antialiased">{children}</body>
    </html>
  )
}
