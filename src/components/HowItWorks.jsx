const steps = [
  { n: '01', title: 'Pick your treats', body: 'Choose from cakes, pastries, small chops and gift packages. Your cart total updates as you go.' },
  { n: '02', title: 'Transfer & upload receipt', body: 'Transfer the exact total to our Opay account and attach your receipt screenshot on the order page.' },
  { n: '03', title: 'Confirm on WhatsApp', body: 'Tap the WhatsApp button — your order details are pre-filled. We confirm and start baking right away.' },
]

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-24 px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-pink">Simple ordering</p>
        <h2 className="mt-2 font-display text-3xl font-bold text-brand-plum md:text-4xl">
          Three steps, under a minute
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {steps.map(s => (
            <div key={s.n} className="glass rounded-2xl p-7">
              <span className="font-display text-2xl font-bold text-brand-gold">{s.n}</span>
              <h3 className="mt-3 font-semibold text-brand-plum">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-brand-ink/65">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}