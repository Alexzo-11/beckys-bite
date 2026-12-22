import { site } from '../data/site'
import LocalImage from './LocalImage'

export default function Hero() {
  return (
    <section className="relative mx-auto mt-6 max-w-6xl px-4 md:px-6">
      <div className="relative overflow-hidden rounded-[2rem] bg-brand-plum">
        <LocalImage
          src="/images/hero-bg.jpg"
          alt="Becky's Bite treats"
          className="absolute inset-0 h-full w-full object-cover"
          fallback={<div className="absolute inset-0 bg-gradient-to-br from-brand-plum to-brand-pink" />}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-plum/85 via-brand-plum/70 to-brand-pink/60" />

        <div className="relative px-6 py-20 text-center text-white md:px-12 md:py-28">
          <div className="glass-dark mx-auto max-w-3xl rounded-3xl px-6 py-12 md:px-12 md:py-16">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">
              {site.city} · Freshly made to order
            </p>
            <h1 className="font-display text-4xl font-bold leading-tight md:text-6xl">
              Deliciousness that
              <br />
              <span className="text-brand-gold">fills the tummy.</span>
            </h1>
            <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/85">
              Cakes, pastries, small chops, and thoughtful gift packages — handcrafted by Becky for birthdays,
              weddings, and every occasion worth celebrating.
            </p>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              <a
                href="#menu"
                className="rounded-full bg-brand-pink px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/20 transition hover:bg-brand-gold hover:text-brand-plum"
              >
                Browse the menu
              </a>
              <a
                href="#bulk"
                className="rounded-full border border-white/40 bg-white/10 px-7 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Bulk & events
              </a>
            </div>
            <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-white/80">
              <span>✓ Bank transfer</span>
              <span>✓ Receipt upload</span>
              <span>✓ WhatsApp confirmation</span>
              <span>✓ Split 50/50 with a friend</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}