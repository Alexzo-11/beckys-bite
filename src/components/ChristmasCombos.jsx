import { useCart } from '../context/CartContext'
import { christmasCombos } from '../data/menu'
import { site } from '../data/site'
import LocalImage from './LocalImage'

const groups = ['Cupcakes', 'Doughnut', 'Cookies', 'ChinChin']

export default function ChristmasCombos() {
  const { addItem } = useCart()

  return (
    <section id="christmas" className="scroll-mt-24 px-4 py-16 md:px-6 md:py-20">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-brand-plum">
        <LocalImage
          src="/images/christmas-bg.jpg"
          alt="Christmas treats"
          className="absolute inset-0 h-full w-full object-cover"
          fallback={<div className="absolute inset-0 bg-brand-plum" />}
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-plum/95 via-brand-plum/85 to-[#5E2A7A]/90" />

        <div className="relative px-5 py-16 text-white md:px-10 md:py-20">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-brand-gold">
              🎄 Limited holiday packs
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold italic md:text-5xl">
              Christmas Price List
            </h2>
            <div className="mx-auto mt-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-white backdrop-blur">
              <span>❄</span> Combos & Bulk Packs <span>❄</span>
            </div>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {groups.map(group => {
              const items = christmasCombos.filter(i => i.group === group)
              const cover = items[0]?.image
              return (
                <div key={group} className="glass overflow-hidden rounded-3xl text-brand-ink">
                  <div className="relative h-36 overflow-hidden bg-brand-blush">
                    <LocalImage
                      src={cover}
                      alt={group}
                      className="h-full w-full object-cover"
                      fallback={
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-plum to-brand-pink text-4xl text-white">
                          {items[0]?.emoji || '🎄'}
                        </div>
                      }
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-plum/60 to-transparent" />
                    <div className="absolute bottom-3 left-4 inline-block rounded-full bg-brand-plum/90 px-4 py-1.5 backdrop-blur">
                      <h3 className="font-display text-lg font-bold italic text-white">
                        {group}
                      </h3>
                    </div>
                  </div>

                  <ul className="divide-y divide-brand-plum/10 px-5">
                    {items.map(item => (
                      <li
                        key={item.id}
                        className="flex items-center justify-between gap-3 py-3.5"
                      >
                        <div>
                          <p className="font-semibold text-brand-plum">{item.size}</p>
                          {item.badge && (
                            <span className="mt-0.5 inline-block rounded-full bg-brand-gold/30 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-brand-plum">
                              {item.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex items-center gap-3">
                          <span className="font-bold text-brand-pink">
                            ₦{item.price.toLocaleString()}
                          </span>
                          <button
                            onClick={() => addItem(item)}
                            className="rounded-full bg-brand-plum/90 px-4 py-1.5 text-xs font-bold text-white backdrop-blur transition hover:bg-brand-pink"
                          >
                            + Add
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/25 bg-white/10 px-6 py-5 backdrop-blur-xl">
            <div>
              <p className="font-display text-2xl font-bold italic">Becky's Bite</p>
              <p className="text-sm text-white/80">
                Christmas combos available while the season lasts.
              </p>
            </div>
            <a
              href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
                "Hello Becky's Bite 👋 I'd like to order a Christmas combo pack."
              )}`}
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-brand-gold px-6 py-3 text-sm font-bold text-brand-plum transition hover:bg-white"
            >
              📞 Order on WhatsApp · {site.phoneDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}