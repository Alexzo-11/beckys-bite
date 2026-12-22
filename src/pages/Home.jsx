import { useMemo, useState } from 'react'
import Hero from '../components/Hero'
import ChristmasCombos from '../components/ChristmasCombos'
import ProductCard from '../components/ProductCard'
import HowItWorks from '../components/HowItWorks'
import WhyUs from '../components/WhyUs'
import BulkCta from '../components/BulkCta'
import { menu } from '../data/menu'

export default function Home() {
  const categories = useMemo(() => ['All', ...new Set(menu.map(p => p.category))], [])
  const [active, setActive] = useState('All')

  const visible = active === 'All' ? menu : menu.filter(p => p.category === active)

  return (
    <>
      <Hero />
      <ChristmasCombos />

      <section id="menu" className="scroll-mt-24 px-4 py-16 md:px-6 md:py-20">
        <div className="mx-auto max-w-6xl">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-pink">Our services</p>
          <h2 className="mt-2 font-display text-3xl font-bold text-brand-plum md:text-4xl">
            Pick your treats
          </h2>
          <p className="mt-3 max-w-xl text-brand-ink/65">
            Everything is made fresh after you order. Add items to your cart and confirm on WhatsApp.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`rounded-full px-4 py-2 text-sm font-semibold backdrop-blur transition ${
                  active === cat
                    ? 'bg-brand-plum/90 text-white'
                    : 'border border-white/60 bg-white/50 text-brand-ink/70 hover:bg-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      <HowItWorks />
      <WhyUs />
      <BulkCta />
    </>
  )
}