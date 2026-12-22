const reasons = [
  { emoji: '🎂', title: 'Made fresh to order', body: 'No day-old stock. Every cake, pastry and pack is prepared after your order is confirmed.' },
  { emoji: '✨', title: 'Beautiful presentation', body: 'From wedding centrepieces to gift boxes, everything arrives looking as good as it tastes.' },
  { emoji: '🔒', title: 'Secure & simple payment', body: 'Pay by bank transfer, upload your receipt, and confirm on WhatsApp — no card details needed.' },
  { emoji: '🛵', title: 'Lagos delivery', body: 'Fast delivery within Lagos, with pickup available for last-minute orders.' },
]

export default function WhyUs() {
  return (
    <section className="px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-pink">Why Becky's Bite</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-brand-plum md:text-4xl">
          Made with love, packed with care
        </h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map(r => (
            <div key={r.title} className="glass rounded-2xl p-6">
              <span className="text-2xl">{r.emoji}</span>
              <h3 className="mt-3 font-semibold text-brand-pink">{r.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{r.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}