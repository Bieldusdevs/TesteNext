'use client'

import dynamic from 'next/dynamic'
import Image from 'next/image'
import { AnimatePresence, motion, useScroll, useTransform, type Variants } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { products, formatPrice } from '@/app/lib/products'
import type { Product } from '@/app/types/product'

const ProductOrb = dynamic(() => import('./ProductOrb').then((module) => module.ProductOrb), { ssr: false })

type CartItem = Product & { quantity: number; material: string }

const luxuryEase = [0.19, 1, 0.22, 1] as const

const reveal: Variants = {
  hidden: { opacity: 0, y: 34 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: luxuryEase } }
}

export function LuxuryStore() {
  const heroRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroY = useTransform(scrollYProgress, [0, 1], [0, 160])
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.14])

  const [activeProduct, setActiveProduct] = useState<Product | null>(null)
  const [cart, setCart] = useState<CartItem[]>([])
  const [cartOpen, setCartOpen] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState('Ouro 18k')
  const [toast, setToast] = useState('')
  const [mobileNav, setMobileNav] = useState(false)

  const subtotal = useMemo(() => cart.reduce((total, item) => total + item.price * item.quantity, 0), [cart])
  const quantity = useMemo(() => cart.reduce((total, item) => total + item.quantity, 0), [cart])

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('[data-gsap-reveal]').forEach((element) => {
        gsap.fromTo(
          element,
          { autoAlpha: 0, y: 64 },
          { autoAlpha: 1, y: 0, duration: 1.2, ease: 'power4.out', scrollTrigger: { trigger: element, start: 'top 84%' } }
        )
      })
      gsap.to('[data-cinematic-panel]', {
        yPercent: -10,
        ease: 'none',
        scrollTrigger: { trigger: '[data-atelier]', start: 'top bottom', end: 'bottom top', scrub: true }
      })
    })
    return () => ctx.revert()
  }, [])

  const notify = (message: string) => {
    setToast(message)
    window.clearTimeout((notify as unknown as { timer?: number }).timer)
    ;(notify as unknown as { timer?: number }).timer = window.setTimeout(() => setToast(''), 2600)
  }

  const addToCart = (product: Product, material = selectedMaterial) => {
    setCart((items) => {
      const current = items.find((item) => item.id === product.id && item.material === material)
      if (current) return items.map((item) => (item === current ? { ...item, quantity: item.quantity + 1 } : item))
      return [...items, { ...product, quantity: 1, material }]
    })
    notify(`${product.name} adicionado ao carrinho`)
  }

  const checkout = async () => {
    if (!cart.length) return notify('Adicione uma joia antes de iniciar o checkout.')
    try {
      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: cart.map(({ id, quantity, material }) => ({ id, quantity, material })) })
      })
      const data = await response.json()
      if (data.url) window.location.href = data.url
      else notify(data.message || 'Checkout demo reservado. Configure Stripe para pagamento real.')
    } catch {
      notify('Checkout demo reservado. Configure Stripe para pagamento real.')
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between border-white/0 px-4 py-5 transition md:px-10 lg:px-14">
        <a href="#hero" className="flex items-center gap-3 font-serif text-xs uppercase tracking-[.2em] md:text-sm">
          <span>Maison</span><i className="h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_18px_#c8a96a]"/><span>Aurum</span>
        </a>
        <nav className={`${mobileNav ? 'pointer-events-auto translate-y-0 opacity-100' : 'pointer-events-none -translate-y-4 opacity-0'} fixed inset-x-4 top-20 grid gap-5 rounded-3xl border border-white/10 bg-obsidian/95 p-6 text-xs uppercase tracking-[.18em] text-ivory/75 backdrop-blur-2xl transition lg:pointer-events-auto lg:static lg:flex lg:translate-y-0 lg:gap-9 lg:border-0 lg:bg-transparent lg:p-0 lg:opacity-100 lg:backdrop-blur-0`}>
          {['collection', 'product', 'atelier', 'trust', 'journal'].map((item) => <a key={item} className="editorial-line" href={`#${item}`} onClick={() => setMobileNav(false)}>{item}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={() => setCartOpen(true)} className="rounded-full border border-white/10 bg-white/[.03] px-4 py-3 text-xs uppercase tracking-[.14em] transition hover:border-gold/70 hover:bg-gold/10">
            Bag <span className="text-champagne">{quantity}</span>
          </button>
          <button onClick={() => setMobileNav((value) => !value)} className="grid h-11 w-11 place-items-center rounded-full border border-white/10 lg:hidden" aria-label="Abrir menu">☰</button>
        </div>
      </header>

      <main>
        <section ref={heroRef} id="hero" className="relative grid min-h-screen place-items-center overflow-hidden px-4 pb-24 pt-32">
          <motion.div className="absolute inset-0" style={{ y: heroY, scale: heroScale }}>
            <Image src="/assets/hero-jewelry.png" alt="Joias de luxo sobre mármore preto" fill priority sizes="100vw" className="object-cover saturate-90" />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,5,5,.78),rgba(5,5,5,.25)_48%,rgba(5,5,5,.84)),radial-gradient(circle_at_50%_48%,transparent_0_20%,rgba(5,5,5,.55)_68%)]" />
            <motion.div className="absolute inset-[-20%] bg-[linear-gradient(105deg,transparent_35%,rgba(255,245,210,.18)_45%,transparent_55%)] mix-blend-screen" animate={{ x: ['-70%', '70%'] }} transition={{ duration: 6.8, repeat: Infinity, ease: [0.19, 1, 0.22, 1] }} />
          </motion.div>
          <motion.div className="relative z-10 w-full max-w-7xl" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
            <motion.p variants={reveal} className="mb-5 text-xs uppercase tracking-[.24em] text-champagne">High Jewelry / 2026</motion.p>
            <motion.h1 variants={reveal} className="max-w-6xl font-serif text-[clamp(4rem,12vw,12.5rem)] leading-[.88] tracking-[-.06em] text-balance">Timeless Elegance, Crafted for Eternity</motion.h1>
            <motion.p variants={reveal} className="mt-8 max-w-xl text-base leading-8 text-ivory/70 md:text-xl">Uma maison contemporânea onde diamantes éticos, ouro luminoso e artesanato excepcional encontram a linguagem silenciosa da alta moda.</motion.p>
            <motion.div variants={reveal} className="mt-10 flex flex-wrap gap-3">
              <a className="rounded-full bg-gold px-6 py-4 text-xs uppercase tracking-[.16em] text-black shadow-gold transition hover:-translate-y-1" href="#collection">Explore Collection</a>
              <button onClick={() => setActiveProduct(products[0])} className="rounded-full border border-white/15 px-6 py-4 text-xs uppercase tracking-[.16em] text-ivory transition hover:border-gold hover:text-champagne">Ver assinatura</button>
            </motion.div>
          </motion.div>
        </section>

        <section className="grid gap-10 border-b border-white/10 px-4 py-24 md:grid-cols-[.35fr_1.25fr_.8fr] md:px-14 lg:py-40">
          <div data-gsap-reveal className="font-serif text-7xl leading-none text-gold/45 md:text-9xl">01</div>
          <h2 data-gsap-reveal className="font-serif text-[clamp(2.8rem,6vw,7.2rem)] leading-none tracking-[-.055em]">Luxo silencioso, lapidado para uma nova geração de colecionadores.</h2>
          <p data-gsap-reveal className="leading-8 text-ivory/65">Inspirada por maisons icônicas e pelo ritmo editorial das passarelas, a Maison Aurum constrói uma experiência de compra íntima, tátil e cinematográfica.</p>
        </section>

        <section id="collection" className="px-4 py-24 md:px-14 lg:py-40">
          <div className="mb-12 flex items-end justify-between gap-6">
            <div><p data-gsap-reveal className="mb-5 text-xs uppercase tracking-[.24em] text-champagne">Featured Collection</p><h2 data-gsap-reveal className="font-serif text-[clamp(3rem,7vw,8rem)] leading-none tracking-[-.055em]">Objects of Light</h2></div>
            <span className="hidden text-xs uppercase tracking-[.18em] text-champagne md:block">Curated 2026</span>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {products.map((product, index) => (
              <motion.article key={product.id} data-gsap-reveal data-cursor className={`group overflow-hidden rounded-[1.8rem] border border-white/10 bg-white/[.035] ${index % 2 ? 'xl:mt-20' : ''}`} whileHover={{ y: -8 }} transition={{ duration: 0.55, ease: [0.19, 1, 0.22, 1] }}>
                <button onClick={() => setActiveProduct(product)} className="relative h-[380px] w-full overflow-hidden bg-black md:h-[460px]">
                  <Image src={product.image} alt={product.name} fill sizes="(max-width:768px) 100vw, 25vw" className="object-cover transition duration-1000 group-hover:scale-110 group-hover:rotate-1" />
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(241,221,174,.18),transparent_40%),linear-gradient(180deg,transparent,rgba(5,5,5,.42))]" />
                </button>
                <div className="p-6"><h3 className="font-serif text-3xl tracking-[-.04em]">{product.name}</h3><div className="mt-3 flex justify-between gap-4 text-sm text-ivory/60"><span>{product.category}</span><strong className="text-champagne">{formatPrice(product.price)}</strong></div><div className="mt-6 flex gap-2"><button onClick={() => setActiveProduct(product)} className="flex-1 rounded-full border border-white/10 py-3 text-xs uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold/10">Preview</button><button onClick={() => addToCart(product)} className="flex-1 rounded-full border border-white/10 py-3 text-xs uppercase tracking-[.14em] transition hover:border-gold hover:bg-gold/10">Add</button></div></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="product" className="grid items-center gap-12 px-4 py-24 md:px-14 lg:grid-cols-[1.05fr_.75fr] lg:py-40">
          <div data-gsap-reveal><ProductOrb /></div>
          <article data-gsap-reveal>
            <p className="mb-5 text-xs uppercase tracking-[.24em] text-champagne">React Three Fiber / Signature Product</p>
            <h2 className="font-serif text-[clamp(3rem,5vw,6rem)] leading-none tracking-[-.055em]">Éternel Solitaire Ring</h2>
            <p className="my-6 font-serif text-3xl text-champagne">€ 12.800</p>
            <p className="leading-8 text-ivory/65">Rotação 3D suave com Three.js/React Three Fiber, galeria macro e seleção refinada de materiais para uma experiência de produto premium.</p>
            <div className="my-8 flex flex-wrap gap-3">
              {products[0].materials.map((material) => <button key={material} onClick={() => setSelectedMaterial(material)} className={`rounded-full border px-4 py-3 text-xs uppercase tracking-[.12em] transition ${selectedMaterial === material ? 'border-gold bg-gold/15 text-champagne' : 'border-white/10 text-ivory'}`}>{material}</button>)}
            </div>
            <div className="flex flex-wrap gap-3"><button onClick={() => { addToCart(products[0]); setCartOpen(true) }} className="rounded-full bg-gold px-6 py-4 text-xs uppercase tracking-[.16em] text-black shadow-gold">Comprar agora</button><button onClick={() => setActiveProduct(products[0])} className="rounded-full border border-white/15 px-6 py-4 text-xs uppercase tracking-[.16em]">Detalhes</button></div>
          </article>
        </section>

        <section id="atelier" data-atelier className="border-y border-white/10">
          <div className="grid min-h-[82vh] place-items-center overflow-hidden bg-[radial-gradient(circle_at_50%_50%,rgba(200,169,106,.14),transparent_44%),#050505] px-4 text-center">
            <h2 data-cinematic-panel data-gsap-reveal className="max-w-6xl font-serif text-[clamp(3.2rem,8vw,9rem)] leading-none tracking-[-.055em]">Every stone has a silence. We shape it into memory.</h2>
          </div>
          <div className="grid gap-10 bg-gradient-to-br from-[#111] to-obsidian px-4 py-24 md:grid-cols-2 md:px-14 lg:py-36">
            <p data-gsap-reveal className="text-lg leading-9 text-ivory/65">Fundada entre Lisboa, Paris e Milão, a Maison Aurum nasce da obsessão por proporção, luz e permanência. Cada peça passa por desenho manual, prototipagem lenta e polimento final feito por mestres ourives.</p>
            <p data-gsap-reveal className="text-lg leading-9 text-ivory/65">Nossa estética evita excesso: linhas limpas, metais nobres e pedras selecionadas para refletir personalidade, não tendências.</p>
          </div>
        </section>

        <section id="trust" className="px-4 py-24 md:px-14 lg:py-40">
          <p data-gsap-reveal className="mb-5 text-xs uppercase tracking-[.24em] text-champagne">Assurance</p>
          <h2 data-gsap-reveal className="mb-12 font-serif text-[clamp(3rem,7vw,8rem)] leading-none tracking-[-.055em]">Proof of provenance</h2>
          <div className="grid gap-5 md:grid-cols-3">
            {[['01','Certificado de Autenticidade','Documento digital e físico com origem, quilatagem, lote e assinatura do atelier.'],['02','Artesanato Premium','Peças finalizadas à mão, testadas em acabamento, simetria e resistência de cravação.'],['03','Ethical Sourcing','Diamantes rastreáveis e metais adquiridos com compromisso socioambiental.']].map(([n,title,copy]) => <article key={n} data-gsap-reveal className="rounded-[1.8rem] border border-white/10 bg-white/[.035] p-8"><span className="font-serif text-6xl text-gold/45">{n}</span><h3 className="mt-10 font-serif text-3xl">{title}</h3><p className="mt-4 leading-7 text-ivory/60">{copy}</p></article>)}
          </div>
        </section>

        <section id="journal" className="grid min-h-[70vh] place-items-center bg-[linear-gradient(90deg,rgba(5,5,5,.88),rgba(5,5,5,.5)),url('/assets/bracelet.png')] bg-cover bg-fixed bg-center px-4 py-24 md:px-14">
          <div className="w-full"><p data-gsap-reveal className="mb-5 text-xs uppercase tracking-[.24em] text-champagne">Maison Journal</p><div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end"><h2 data-gsap-reveal className="max-w-5xl font-serif text-[clamp(3rem,7vw,8rem)] leading-none tracking-[-.055em]">A private appointment with light, texture and intention.</h2><a data-gsap-reveal href="mailto:concierge@maisonaurum.com" className="rounded-full border border-white/15 px-6 py-4 text-xs uppercase tracking-[.16em]">Agendar consulta</a></div></div>
        </section>
      </main>

      <footer className="grid gap-10 border-t border-white/10 px-4 py-14 text-ivory/65 md:grid-cols-[1fr_1fr_.6fr] md:px-14">
        <div><div className="mb-4 flex items-center gap-3 font-serif text-sm uppercase tracking-[.2em] text-ivory"><span>Maison</span><i className="h-1.5 w-1.5 rounded-full bg-gold"/><span>Aurum</span></div><p>Contemporary high jewelry, made with ethical sourcing.</p></div>
        <form onSubmit={(event) => { event.preventDefault(); notify('Inscrição recebida. Bem-vindo à lista privada.') }}><label className="mb-4 block text-xs uppercase tracking-[.18em] text-champagne">Newsletter privada</label><div className="flex max-w-lg border-b border-white/10"><input required type="email" placeholder="seu@email.com" className="flex-1 bg-transparent px-1 py-4 outline-none"/><button className="text-xs uppercase tracking-[.14em] text-champagne">Entrar</button></div></form>
        <nav className="grid items-start gap-3 text-sm uppercase tracking-[.1em]"><a className="editorial-line" href="#collection">Collection</a><a className="editorial-line" href="#atelier">Atelier</a><a className="editorial-line" href="#trust">Certificates</a><a className="editorial-line" href="https://instagram.com">Instagram</a></nav>
      </footer>

      <AnimatePresence>
        {activeProduct && (
          <motion.div className="fixed inset-0 z-[120] grid place-items-center bg-black/70 p-3 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="relative grid max-h-[92vh] w-full max-w-6xl overflow-auto rounded-[2rem] border border-white/10 bg-obsidian/95 shadow-editorial md:grid-cols-[1.05fr_.9fr]" initial={{ y: 40, scale: .96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 40, scale: .96 }} transition={{ ease: [0.19, 1, 0.22, 1], duration: .55 }}>
              <button onClick={() => setActiveProduct(null)} className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5"><X size={18}/></button>
              <div className="relative min-h-[380px] bg-black md:min-h-[650px]"><Image src={activeProduct.image} alt={activeProduct.name} fill sizes="50vw" className="object-cover" /></div>
              <div className="flex flex-col justify-center p-8 md:p-14"><p className="mb-5 text-xs uppercase tracking-[.24em] text-champagne">{activeProduct.category}</p><h2 className="font-serif text-[clamp(2.8rem,5vw,6rem)] leading-none tracking-[-.055em]">{activeProduct.name}</h2><p className="my-6 font-serif text-3xl text-champagne">{formatPrice(activeProduct.price)}</p><p className="leading-8 text-ivory/65">{activeProduct.description}</p><div className="my-8 flex flex-wrap gap-3">{activeProduct.materials.map((material) => <button key={material} onClick={() => setSelectedMaterial(material)} className={`rounded-full border px-4 py-3 text-xs uppercase tracking-[.12em] ${selectedMaterial === material ? 'border-gold bg-gold/15 text-champagne' : 'border-white/10'}`}>{material}</button>)}</div><button onClick={() => addToCart(activeProduct)} className="rounded-full bg-gold px-6 py-4 text-xs uppercase tracking-[.16em] text-black shadow-gold">Adicionar ao carrinho</button></div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen && <motion.aside className="fixed inset-y-0 right-0 z-[130] flex w-full max-w-md flex-col border-l border-white/10 bg-obsidian/95 backdrop-blur-2xl" initial={{ x: '105%' }} animate={{ x: 0 }} exit={{ x: '105%' }} transition={{ ease: [0.19, 1, 0.22, 1], duration: .65 }}><div className="flex items-start justify-between border-b border-white/10 p-7"><div><p className="mb-3 text-xs uppercase tracking-[.24em] text-champagne">Shopping Bag</p><h2 className="font-serif text-4xl">Sua seleção</h2></div><button onClick={() => setCartOpen(false)} className="grid h-10 w-10 place-items-center rounded-full border border-white/10"><X size={18}/></button></div><div className="flex-1 overflow-auto p-6">{cart.length ? cart.map((item) => <div key={`${item.id}-${item.material}`} className="grid grid-cols-[82px_1fr_auto] gap-4 border-b border-white/10 py-4"><Image src={item.image} alt={item.name} width={82} height={82} className="h-20 w-20 rounded-2xl object-cover"/><div><h3 className="font-serif text-xl">{item.name}</h3><p className="text-sm text-ivory/60">{item.material} · Qtd. {item.quantity}</p><p className="text-sm text-champagne">{formatPrice(item.price)}</p></div><button onClick={() => setCart((items) => items.filter((candidate) => candidate !== item))} className="text-champagne">×</button></div>) : <p className="text-sm leading-7 text-ivory/55">Sua seleção está vazia. Explore a coleção para adicionar joias ao carrinho.</p>}</div><div className="border-t border-white/10 p-7"><div className="mb-5 flex justify-between"><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><button onClick={checkout} className="w-full rounded-full bg-gold px-6 py-4 text-xs uppercase tracking-[.16em] text-black shadow-gold"><ShoppingBag className="mr-2 inline" size={16}/> Checkout seguro</button><p className="mt-4 text-xs leading-5 text-ivory/50">Stripe-ready. Se as variáveis não estiverem configuradas, o endpoint retorna modo demonstração.</p></div></motion.aside>}
      </AnimatePresence>

      <AnimatePresence>{toast && <motion.div className="fixed bottom-6 left-1/2 z-[160] -translate-x-1/2 rounded-full border border-gold/35 bg-obsidian/90 px-5 py-4 text-center text-sm text-champagne backdrop-blur-xl" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 30 }}>{toast}</motion.div>}</AnimatePresence>
    </>
  )
}
