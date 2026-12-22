import { useState } from 'react'
import { useCart } from '../context/CartContext'
import SplitModal from './SplitModal'
import LocalImage from './LocalImage'

export default function ProductCard({ product }) {
  const { addItem } = useCart()
  const [splitOpen, setSplitOpen] = useState(false)

  return (
    <>
      <article className="glass group flex flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-plum/15">
        <div className="relative h-48 overflow-hidden bg-brand-blush">
          <LocalImage
            src={product.image}
            alt={product.name}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            fallback={
              <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-brand-blush via-white to-brand-blush text-6xl">
                {product.emoji}
              </div>
            }
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
          {product.badge && (
            <span className="absolute left-3 top-3 rounded-full bg-brand-gold px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-brand-plum shadow-md">
              {product.badge}
            </span>
          )}
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="font-display text-lg font-bold text-brand-plum">{product.name}</h3>
          <p className="mt-1 flex-1 text-sm leading-relaxed text-brand-ink/65">
            {product.description}
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <span className="font-semibold text-brand-pink">
              ₦{product.price.toLocaleString()}
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setSplitOpen(true)}
                title="Split 50/50 with a friend"
                className="glass-btn-outline px-3 py-2 text-xs"
              >
                🤝 Split
              </button>
              <button
                onClick={() => addItem(product)}
                className="rounded-full bg-brand-plum/90 px-4 py-2 text-sm font-semibold text-white backdrop-blur transition hover:bg-brand-pink"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      </article>

      <SplitModal
        open={splitOpen}
        onClose={() => setSplitOpen(false)}
        items={[{ ...product, qty: 1 }]}
        mode="product"
      />
    </>
  )
}