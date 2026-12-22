import { site } from '../data/site'
import LocalImage from './LocalImage'

export default function BulkCta() {
  const msg = encodeURIComponent("Hello Becky's Bite 👋 I'd like a quote for an event / bulk order.")

  return (
    <section id="bulk" className="scroll-mt-24 px-4 pb-16 md:px-6 md:pb-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand-plum">
        <LocalImage
          src="/images/bulk-bg.jpg"
          alt="Event treats"
          className="absolute inset-0 h-full w-full object-cover"
          fallback={<div className="absolute inset-0 bg-gradient-to-br from-brand-plum to-brand-pink" />}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-plum/90 to-brand-pink/80" />

        <div className="relative px-6 py-16 text-center text-white md:px-12 md:py-20">
          <div className="glass-dark mx-auto max-w-2xl rounded-3xl px-6 py-10 md:px-10 md:py-12">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-gold">
              Parties · Weddings · Offices
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold md:text-4xl">
              Planning something big? Let's cater it.
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-white/85">
              Wedding cakes, party small chops, corporate gift packages and surprise boxes — send us your date and
              headcount for a custom quote.
            </p>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${msg}`}
              target="_blank"
              rel="noreferrer"
              className="mt-8 inline-block rounded-full bg-brand-gold px-8 py-3.5 text-sm font-bold text-brand-plum shadow-lg shadow-black/20 transition hover:bg-white"
            >
              Request a quote on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}