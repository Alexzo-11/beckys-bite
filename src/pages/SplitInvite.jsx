import { useMemo, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { site } from '../data/site'
import {
  decodeSplit,
  normalizePhone,
  saveSplitSession,
  splitAmounts,
} from '../utils/split'

export default function SplitInvite() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { replaceWithItems } = useCart()

  const [inviteeName, setInviteeName] = useState('')
  const [inviteePhone, setInviteePhone] = useState('')
  const [error, setError] = useState('')
  const [paidClicked, setPaidClicked] = useState(false)
  const [copied, setCopied] = useState(false)

  const payload = useMemo(() => {
    const d = searchParams.get('d')
    return d ? decodeSplit(d) : null
  }, [searchParams])

  const items = useMemo(() => {
    if (!payload?.i?.length) return []
    return payload.i.map(x => ({
      id: x.id,
      name: x.n,
      price: x.p,
      emoji: x.e || '🧁',
      qty: x.q || 1,
    }))
  }, [payload])

  const total = useMemo(
    () => items.reduce((s, i) => s + i.price * i.qty, 0),
    [items]
  )

  if (!payload || !items.length) {
    return (
      <section className="mx-auto max-w-xl px-4 py-20 text-center md:px-6">
        <div className="glass rounded-3xl p-10">
          <p className="text-5xl">🎀</p>
          <h1 className="mt-4 font-display text-2xl font-bold text-brand-plum">
            This split link is invalid or incomplete
          </h1>
          <p className="mt-2 text-sm text-brand-ink/65">
            Ask your friend to send the Becky's Bite split link again.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-full bg-brand-plum/90 px-6 py-3 text-sm font-semibold text-white backdrop-blur transition hover:bg-brand-pink"
          >
            Browse the menu
          </Link>
        </div>
      </section>
    )
  }

  const ref = payload.r
  const inviterName = payload.by || 'Your friend'
  const inviterPhone = payload.ph || ''
  const inviterPct = payload.pct ?? 50

  const { inviterShare, inviteeShare, inviteePct } = splitAmounts(total, inviterPct)

  const ensureName = () => {
    if (!inviteeName.trim()) {
      setError(
        'Please enter your name so Becky and your friend know who is paying this half.'
      )
      return false
    }
    setError('')
    return true
  }

  const copyAccount = async () => {
    const text = `${site.bank.bank} | ${site.bank.accountNumber} | ${site.bank.accountName} | Ref: ${ref}`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const payMyShare = () => {
    if (!ensureName()) return

    const msg = [
      "Hello Becky's Bite 👋",
      `I'm paying my ${inviteePct}% share of a split order.`,
      '',
      `Order ref: ${ref}`,
      ...items.map(i => `• ${i.name} × ${i.qty} — ₦${(i.price * i.qty).toLocaleString()}`),
      '',
      `Total: ₦${total.toLocaleString()}`,
      `My share (${inviteePct}%): ₦${inviteeShare.toLocaleString()}`,
      `Other half (${inviterPct}%): ₦${inviterShare.toLocaleString()} — ${inviterName}`,
      `My name: ${inviteeName.trim()}`,
      inviteePhone.trim() ? `My phone: ${inviteePhone.trim()}` : '',
      '',
      "I'll send my transfer receipt here.",
    ]
      .filter(Boolean)
      .join('\n')

    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noreferrer'
    )
    setPaidClicked(true)
  }

  const notifyInviter = () => {
    const num = normalizePhone(inviterPhone)
    if (!num) return
    const msg = `Hi ${inviterName}, I've paid my ${inviteePct}% share (₦${inviteeShare.toLocaleString()}) for Becky's Bite split order ${ref}. Please go ahead and place the order or confirm with Becky 💜`
    window.open(
      `https://wa.me/${num}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noreferrer'
    )
  }

  const placeOrder = () => {
    if (!ensureName()) return

    replaceWithItems(items)
    saveSplitSession({
      ref,
      pct: inviterPct,
      role: 'invitee',
      byName: inviterName,
      byPhone: inviterPhone,
      inviteeName: inviteeName.trim(),
      inviteePhone: inviteePhone.trim(),
      items,
      link: window.location.href,
      createdAt: Date.now(),
    })
    navigate('/order')
  }

  return (
    <section className="mx-auto max-w-2xl px-4 py-14 md:px-6 md:py-20">
      <div className="glass overflow-hidden rounded-[2rem]">
        {/* Header */}
        <div className="relative overflow-hidden bg-brand-plum/90 px-6 py-8 text-center text-white backdrop-blur-xl">
          <div className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full bg-brand-pink/30 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-brand-gold/25 blur-3xl" />
          <div className="relative">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-brand-gold">
              🎀 Split invite
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold">
              {inviterName} invited you to split this order
            </h1>
            <p className="mt-2 text-sm text-white/75">
              You pay your {inviteePct}% · they pay their {inviterPct}%
            </p>
            <span className="mt-4 inline-block rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-bold tracking-wide backdrop-blur">
              Ref: {ref}
            </span>
          </div>
        </div>

        <div className="p-6">
          {/* Order items */}
          <div className="rounded-2xl border border-white/60 bg-white/55 p-4 backdrop-blur-md">
            <p className="text-xs font-semibold uppercase tracking-wide text-brand-pink">
              Order items
            </p>
            <ul className="mt-3 divide-y divide-brand-plum/10">
              {items.map(item => (
                <li
                  key={item.id}
                  className="flex items-center justify-between py-2.5 text-sm"
                >
                  <span className="text-brand-ink/80">
                    {item.emoji} {item.name} × {item.qty}
                  </span>
                  <span className="font-semibold text-brand-plum">
                    ₦{(item.price * item.qty).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-between border-t border-brand-plum/10 pt-3">
              <span className="font-semibold text-brand-plum">Total</span>
              <span className="font-display text-xl font-bold text-brand-pink">
                ₦{total.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Shares */}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/60 bg-white/60 p-4 backdrop-blur-md">
              <p className="text-xs uppercase tracking-wide text-brand-ink/55">
                {inviterName}'s half ({inviterPct}%)
              </p>
              <p className="mt-1 font-display text-2xl font-bold text-brand-plum">
                ₦{inviterShare.toLocaleString()}
              </p>
            </div>
            <div className="rounded-2xl bg-brand-plum/90 p-4 text-white backdrop-blur-md">
              <p className="text-xs uppercase tracking-wide text-brand-gold">
                Your half ({inviteePct}%)
              </p>
              <p className="mt-1 font-display text-2xl font-bold">
                ₦{inviteeShare.toLocaleString()}
              </p>
            </div>
          </div>

          {/* How split works */}
          <div className="mt-6 rounded-2xl border border-brand-gold/50 bg-white/50 p-4 text-sm text-brand-ink/75 backdrop-blur-md">
            <p className="font-semibold text-brand-plum">How split payment works</p>
            <p className="mt-1">
              Both halves go directly to Becky's account — never send money to your friend.
              Include the ref <strong>{ref}</strong> in your transfer note. Either of you can
              place the final order.
            </p>
            <div className="mt-3 rounded-xl border border-white/70 bg-white/80 p-3 text-xs sm:text-sm">
              <p>
                <span className="text-brand-ink/55">Bank:</span>{' '}
                <strong>{site.bank.bank}</strong>
              </p>
              <p>
                <span className="text-brand-ink/55">Account number:</span>{' '}
                <strong>{site.bank.accountNumber}</strong>
              </p>
              <p>
                <span className="text-brand-ink/55">Account name:</span>{' '}
                <strong>{site.bank.accountName}</strong>
              </p>
              <button
                onClick={copyAccount}
                className="mt-2 rounded-full bg-brand-plum/90 px-4 py-1.5 text-xs font-bold text-white backdrop-blur transition hover:bg-brand-pink"
              >
                {copied ? 'Copied ✓' : 'Copy account details + ref'}
              </button>
            </div>
          </div>

          {/* Inputs */}
          <div className="mt-6 space-y-3">
            <input
              placeholder="Your name *"
              value={inviteeName}
              onChange={e => setInviteeName(e.target.value)}
              className="glass-input w-full"
            />
            <input
              placeholder="Your WhatsApp number (optional)"
              value={inviteePhone}
              onChange={e => setInviteePhone(e.target.value)}
              className="glass-input w-full"
            />
          </div>

          {error && <p className="mt-3 text-sm font-medium text-brand-pink">{error}</p>}

          {/* Actions */}
          <div className="mt-6 space-y-3">
            <button
              onClick={payMyShare}
              className="w-full rounded-full bg-brand-pink px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-pink/20 transition hover:bg-brand-plum"
            >
              💸 Pay my {inviteePct}% share (₦{inviteeShare.toLocaleString()}) on WhatsApp
            </button>
            <p className="text-center text-xs text-brand-ink/55">
              Choose this if {inviterName} will place the order after you pay your half.
            </p>

            {paidClicked && inviterPhone && (
              <button
                onClick={notifyInviter}
                className="glass-btn-outline w-full py-3 text-sm"
              >
                Let {inviterName} know I've paid
              </button>
            )}

            <div className="flex items-center gap-3 py-2">
              <span className="h-px flex-1 bg-brand-plum/10" />
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-ink/45">
                or
              </span>
              <span className="h-px flex-1 bg-brand-plum/10" />
            </div>

            <button
              onClick={placeOrder}
              className="w-full rounded-full bg-brand-plum/90 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-brand-pink"
            >
              🛒 I'll place the order
            </button>
            <p className="text-center text-xs text-brand-ink/55">
              Takes you to checkout with this order pre-filled and the split details attached
              to your WhatsApp message.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}