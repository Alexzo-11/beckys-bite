import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import {
  buildInviteMessage,
  buildSplitLink,
  makeSplitRef,
  saveSplitSession,
  splitAmounts,
} from '../utils/split'

export default function SplitModal({ open, onClose, items, mode = 'product' }) {
  const navigate = useNavigate()
  const { replaceWithItems } = useCart()

  const [qty, setQty] = useState(1)
  const [pct, setPct] = useState(50)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [generated, setGenerated] = useState(null)
  const [copied, setCopied] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (open) {
      setQty(1)
      setPct(50)
      setName('')
      setPhone('')
      setGenerated(null)
      setCopied(false)
      setError('')
    }
  }, [open])

  const effectiveItems = useMemo(() => {
    if (!items?.length) return []
    if (mode === 'product') {
      const p = items[0]
      return [{ id: p.id, name: p.name, price: p.price, emoji: p.emoji || '🧁', qty }]
    }
    return items.map(i => ({
      id: i.id,
      name: i.name,
      price: i.price,
      emoji: i.emoji || '🧁',
      qty: i.qty,
    }))
  }, [items, mode, qty])

  const total = useMemo(
    () => effectiveItems.reduce((s, i) => s + i.price * i.qty, 0),
    [effectiveItems]
  )

  const { inviterShare, inviteeShare, inviterPct, inviteePct } = useMemo(
    () => splitAmounts(total, pct),
    [total, pct]
  )

  if (!open) return null

  const generate = () => {
    if (!name.trim()) {
      setError('Please enter your name so your friend knows who invited them.')
      return
    }
    if (!effectiveItems.length) {
      setError('There are no items to split.')
      return
    }

    setError('')
    const ref = makeSplitRef()
    const payload = {
      r: ref,
      i: effectiveItems.map(i => ({ id: i.id, n: i.name, p: i.price, q: i.qty, e: i.emoji })),
      pct,
      by: name.trim(),
      ph: phone.trim(),
      at: Date.now(),
    }

    setGenerated({ ref, link: buildSplitLink(payload), pct, name: name.trim() })
  }

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(generated.link)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {}
  }

  const continueToOrder = () => {
    saveSplitSession({
      ref: generated.ref,
      pct: generated.pct,
      role: 'inviter',
      byName: generated.name,
      byPhone: phone.trim(),
      items: effectiveItems,
      link: generated.link,
      createdAt: Date.now(),
    })
    if (mode === 'product') replaceWithItems(effectiveItems)
    onClose()
    navigate('/order')
  }

  const inviteMsg = generated
    ? buildInviteMessage({
        items: effectiveItems,
        total,
        ref: generated.ref,
        inviterName: generated.name,
        inviterPct: generated.pct,
        link: generated.link,
      })
    : ''

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-brand-plum/40 p-4 backdrop-blur-sm">
      <div className="glass max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">Split pay</p>
            <h2 className="mt-1 font-display text-2xl font-bold text-brand-plum">
              🤝 Split this order with a friend
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="Close"
            className="rounded-full bg-white/70 px-3 py-1 text-lg font-bold text-brand-plum backdrop-blur hover:bg-brand-gold"
          >
            ×
          </button>
        </div>

        {!generated ? (
          <>
            <div className="mt-5 space-y-2 rounded-2xl border border-white/60 bg-white/50 p-4 backdrop-blur-md">
              {effectiveItems.map(item => (
                <div key={item.id} className="flex items-center justify-between gap-3 text-sm">
                  <span className="text-brand-ink/80">
                    {item.emoji} {item.name}
                    {mode === 'product' ? '' : ` × ${item.qty}`}
                  </span>
                  <span className="font-semibold text-brand-plum">
                    ₦{(item.price * item.qty).toLocaleString()}
                  </span>
                </div>
              ))}

              {mode === 'product' && (
                <div className="flex items-center justify-between border-t border-brand-plum/10 pt-3">
                  <span className="text-sm font-semibold text-brand-plum">Quantity</span>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="h-8 w-8 rounded-full bg-white/80 font-bold text-brand-plum hover:bg-brand-gold"
                    >
                      −
                    </button>
                    <span className="w-6 text-center font-semibold">{qty}</span>
                    <button
                      onClick={() => setQty(q => q + 1)}
                      className="h-8 w-8 rounded-full bg-white/80 font-bold text-brand-plum hover:bg-brand-gold"
                    >
                      +
                    </button>
                  </div>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-brand-plum/10 pt-3">
                <span className="font-semibold text-brand-plum">Total</span>
                <span className="font-display text-lg font-bold text-brand-pink">
                  ₦{total.toLocaleString()}
                </span>
              </div>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl bg-brand-plum/90 p-4 text-white backdrop-blur">
                <p className="text-xs uppercase tracking-wide text-brand-gold">You pay ({inviterPct}%)</p>
                <p className="mt-1 font-display text-2xl font-bold">₦{inviterShare.toLocaleString()}</p>
              </div>
              <div className="rounded-2xl border border-white/60 bg-white/60 p-4 text-brand-plum backdrop-blur">
                <p className="text-xs uppercase tracking-wide text-brand-pink">
                  Friend pays ({inviteePct}%)
                </p>
                <p className="mt-1 font-display text-2xl font-bold">₦{inviteeShare.toLocaleString()}</p>
              </div>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-sm">
                <label className="font-semibold text-brand-plum">Your share</label>
                <button
                  type="button"
                  onClick={() => setPct(50)}
                  className="text-xs font-semibold text-brand-pink underline"
                >
                  Reset to 50/50
                </button>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                step="5"
                value={pct}
                onChange={e => setPct(Number(e.target.value))}
                className="mt-2 w-full accent-brand-pink"
              />
              <p className="mt-1 text-xs text-brand-ink/60">
                Default is 50/50 — half each. You can adjust if you want to cover more or less.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              <input
                placeholder="Your name *"
                value={name}
                onChange={e => setName(e.target.value)}
                className="glass-input w-full"
              />
              <input
                placeholder="Your WhatsApp number (optional)"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="glass-input w-full"
              />
            </div>

            {error && <p className="mt-3 text-sm font-medium text-brand-pink">{error}</p>}

            <button
              onClick={generate}
              className="mt-5 w-full rounded-full bg-brand-plum/90 px-6 py-3 font-semibold text-white backdrop-blur transition hover:bg-brand-pink"
            >
              Generate split link
            </button>
          </>
        ) : (
          <>
            <div className="mt-5 rounded-2xl border border-white/60 bg-white/55 p-5 backdrop-blur-md">
              <p className="text-center text-3xl">🎉</p>
              <p className="mt-2 text-center font-semibold text-brand-plum">Your split invite is ready</p>
              <p className="mt-1 text-center text-sm text-brand-ink/65">
                Send this link to your friend. Either of you can place the order once you both send your halves.
              </p>

              <div className="mt-4 flex items-center justify-center gap-2">
                <span className="rounded-full bg-brand-plum px-4 py-1.5 text-xs font-bold tracking-wide text-white">
                  {generated.ref}
                </span>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 text-center text-sm">
                <div className="rounded-xl bg-white/80 p-3">
                  <p className="text-xs text-brand-ink/55">Your half ({generated.pct}%)</p>
                  <p className="mt-1 font-bold text-brand-plum">₦{inviterShare.toLocaleString()}</p>
                </div>
                <div className="rounded-xl bg-white/80 p-3">
                  <p className="text-xs text-brand-ink/55">Friend's half ({100 - generated.pct}%)</p>
                  <p className="mt-1 font-bold text-brand-pink">₦{inviteeShare.toLocaleString()}</p>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <input
                  readOnly
                  value={generated.link}
                  className="min-w-0 flex-1 rounded-xl border border-white/70 bg-white/80 px-3 py-2 text-xs text-brand-ink/70"
                />
                <button
                  onClick={copyLink}
                  className="shrink-0 rounded-xl bg-brand-plum px-4 py-2 text-xs font-bold text-white hover:bg-brand-pink"
                >
                  {copied ? 'Copied ✓' : 'Copy'}
                </button>
              </div>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(inviteMsg)}`}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block w-full rounded-full bg-brand-pink px-6 py-3 text-center text-sm font-bold text-white transition hover:bg-brand-plum"
              >
                Share on WhatsApp
              </a>

              <a
                href={generated.link}
                target="_blank"
                rel="noreferrer"
                className="mt-3 block text-center text-xs font-semibold text-brand-plum underline"
              >
                Preview what your friend sees
              </a>
            </div>

            <div className="mt-4 flex gap-3">
              <button
                onClick={() => setGenerated(null)}
                className="glass-btn-outline flex-1 py-3"
              >
                Back
              </button>
              <button
                onClick={continueToOrder}
                className="flex-1 rounded-full bg-brand-plum/90 px-5 py-3 text-sm font-semibold text-white backdrop-blur hover:bg-brand-pink"
              >
                Continue to my order
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}