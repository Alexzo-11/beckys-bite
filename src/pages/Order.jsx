import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import SplitModal from '../components/SplitModal'
import { site } from '../data/site'
import {
  clearSplitSession,
  loadSplitSession,
  normalizePhone,
  splitAmounts,
} from '../utils/split'

export default function Order() {
  const { items, total, removeItem, setQty, clear } = useCart()

  const [split, setSplit] = useState(() => loadSplitSession())
  const [splitModalOpen, setSplitModalOpen] = useState(false)
  const [myShareSent, setMyShareSent] = useState(false)
  const [copiedLink, setCopiedLink] = useState(false)

  const [customer, setCustomer] = useState(() => {
    const s = loadSplitSession()
    if (s?.role === 'invitee') {
      return {
        name: s.inviteeName || '',
        phone: s.inviteePhone || '',
        address: '',
        date: '',
        notes: '',
      }
    }
    if (s?.role === 'inviter') {
      return {
        name: s.byName || '',
        phone: s.byPhone || '',
        address: '',
        date: '',
        notes: '',
      }
    }
    return { name: '', phone: '', address: '', date: '', notes: '' }
  })

  const [receiptName, setReceiptName] = useState('')
  const [copied, setCopied] = useState(false)

  const update = (key) => (e) => setCustomer(c => ({ ...c, [key]: e.target.value }))

  const canSend =
    items.length > 0 && customer.name.trim() !== '' && customer.phone.trim() !== ''

  const splitInfo = useMemo(() => {
    if (!split || items.length === 0) return null
    const inviterPct = split.pct ?? 50
    const { inviterShare, inviteeShare } = splitAmounts(total, inviterPct)
    const isInviter = split.role === 'inviter'

    return {
      ref: split.ref,
      isInviter,
      inviteLink: split.link,
      friendName: isInviter ? 'Your friend' : split.byName || 'Your friend',
      friendPhone: isInviter ? '' : split.byPhone || '',
      myShare: isInviter ? inviterShare : inviteeShare,
      friendShare: isInviter ? inviteeShare : inviterShare,
      myPct: isInviter ? inviterPct : 100 - inviterPct,
      friendPct: isInviter ? 100 - inviterPct : inviterPct,
    }
  }, [split, items.length, total])

  const orderMessage = useMemo(() => {
    const lines = [
      "Hello Becky's Bite 👋 I'd like to place an order.",
      '',
      'ORDER',
      ...items.map(i => `• ${i.name} × ${i.qty} — ₦${(i.price * i.qty).toLocaleString()}`),
      '',
      `Total: ₦${total.toLocaleString()}`,
      '',
      'CUSTOMER',
      `Name: ${customer.name || '—'}`,
      `Phone: ${customer.phone || '—'}`,
      `Address: ${customer.address || '—'}`,
      `Date needed: ${customer.date || '—'}`,
      `Notes: ${customer.notes || '—'}`,
      `Receipt uploaded: ${receiptName || 'will send in chat'}`,
    ]

    if (splitInfo) {
      lines.push(
        '',
        'SPLIT PAYMENT',
        `Ref: ${splitInfo.ref}`,
        `Split: ${splitInfo.myPct}% (${customer.name || 'me'}) / ${splitInfo.friendPct}% (${splitInfo.friendName})`,
        `My share: ₦${splitInfo.myShare.toLocaleString()} — ${myShareSent ? 'sent' : 'to send'}`,
        `Friend's share: ₦${splitInfo.friendShare.toLocaleString()}`,
        `Placed by: ${customer.name || '—'}`,
        `Please match both transfers using ref ${splitInfo.ref}.`
      )
    }

    return lines.join('\n')
  }, [items, total, customer, receiptName, splitInfo, myShareSent])

  const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(orderMessage)}`

  const copyAccount = async () => {
    const text = `${site.bank.bank} | ${site.bank.accountNumber} | ${site.bank.accountName}${
      splitInfo ? ` | Ref: ${splitInfo.ref}` : ''
    }`
    try {
      await navigator.clipboard.writeText(text)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const copyInviteLink = async () => {
    if (!splitInfo?.inviteLink) return
    try {
      await navigator.clipboard.writeText(splitInfo.inviteLink)
      setCopiedLink(true)
      setTimeout(() => setCopiedLink(false), 1800)
    } catch {
      /* clipboard unavailable */
    }
  }

  const removeSplit = () => {
    clearSplitSession()
    setSplit(null)
    setMyShareSent(false)
  }

  const clearAll = () => {
    clear()
    removeSplit()
  }

  const friendIntl = normalizePhone(splitInfo?.friendPhone || '')
  const friendMessage = `Hi ${splitInfo?.friendName || ''}, about our Becky's Bite split order ${splitInfo?.ref}: my share is ₦${splitInfo?.myShare.toLocaleString()} and yours is ₦${splitInfo?.friendShare.toLocaleString()}. Please send your half to Becky's account and send me the receipt so I can place the order 💜`

  return (
    <section className="mx-auto max-w-3xl px-4 py-14 md:px-6 md:py-20">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-pink">
        Checkout
      </p>
      <h1 className="mt-2 font-display text-3xl font-bold text-brand-plum md:text-4xl">
        Your order
      </h1>

      {items.length === 0 ? (
        <div className="glass mt-8 rounded-3xl p-8 text-center">
          <p className="text-3xl">🧺</p>
          <p className="mt-3 font-semibold text-brand-plum">Your cart is empty</p>
          <p className="mt-1 text-sm text-brand-ink/60">
            Add a few treats from the menu and come back.
          </p>
          <Link
            to="/"
            className="mt-5 inline-block rounded-full bg-brand-plum/90 px-6 py-2.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-brand-pink"
          >
            Browse the menu
          </Link>
        </div>
      ) : (
        <>
          <ul className="glass mt-8 divide-y divide-brand-plum/10 rounded-3xl px-5">
            {items.map(item => (
              <li key={item.id} className="flex items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold text-brand-plum">{item.name}</p>
                  <p className="text-sm text-brand-ink/60">
                    ₦{item.price.toLocaleString()} each
                  </p>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    onClick={() => setQty(item.id, item.qty - 1)}
                    aria-label={`Decrease ${item.name}`}
                    className="h-8 w-8 rounded-full border border-white/60 bg-white/60 font-bold text-brand-plum backdrop-blur transition hover:bg-brand-gold"
                  >
                    −
                  </button>
                  <span className="w-6 text-center text-sm font-semibold">{item.qty}</span>
                  <button
                    onClick={() => setQty(item.id, item.qty + 1)}
                    aria-label={`Increase ${item.name}`}
                    className="h-8 w-8 rounded-full border border-white/60 bg-white/60 font-bold text-brand-plum backdrop-blur transition hover:bg-brand-gold"
                  >
                    +
                  </button>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="ml-2 text-xs font-semibold text-brand-pink underline"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={clearAll}
                className="text-sm font-semibold text-brand-ink/50 underline hover:text-brand-pink"
              >
                Clear cart
              </button>
              <button
                onClick={() => setSplitModalOpen(true)}
                className="glass-btn-outline text-xs"
              >
                🤝 {splitInfo ? 'Update split' : 'Split with a friend'}
              </button>
            </div>
            <p className="text-xl font-bold text-brand-plum">
              Total: <span className="text-brand-pink">₦{total.toLocaleString()}</span>
            </p>
          </div>

          {splitInfo && (
            <div className="glass mt-6 rounded-3xl p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
                    🤝 Split order active
                  </p>
                  <p className="mt-1 text-sm font-bold text-brand-plum">{splitInfo.ref}</p>
                </div>
                <button
                  onClick={removeSplit}
                  className="text-xs font-semibold text-brand-pink underline"
                >
                  Remove split
                </button>
              </div>

              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/60 bg-white/60 p-4 backdrop-blur-md">
                  <p className="text-xs text-brand-ink/55">
                    Your share ({splitInfo.myPct}%)
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-brand-plum">
                    ₦{splitInfo.myShare.toLocaleString()}
                  </p>
                </div>
                <div className="rounded-2xl border border-white/60 bg-white/60 p-4 backdrop-blur-md">
                  <p className="text-xs text-brand-ink/55">
                    {splitInfo.friendName}'s share ({splitInfo.friendPct}%)
                  </p>
                  <p className="mt-1 font-display text-2xl font-bold text-brand-pink">
                    ₦{splitInfo.friendShare.toLocaleString()}
                  </p>
                </div>
              </div>

              <p className="mt-3 text-xs leading-relaxed text-brand-ink/70">
                Both halves go directly to Becky's {site.bank.bank} account. Put{' '}
                <strong>{splitInfo.ref}</strong> in your transfer description. Either of you
                can place this order.
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <button
                  onClick={copyAccount}
                  className="rounded-full bg-brand-plum/90 px-4 py-2 text-xs font-bold text-white backdrop-blur transition hover:bg-brand-pink"
                >
                  {copied ? 'Copied ✓' : 'Copy account details + ref'}
                </button>

                {splitInfo.isInviter && splitInfo.inviteLink && (
                  <button
                    onClick={copyInviteLink}
                    className="glass-btn-outline text-xs"
                  >
                    {copiedLink ? 'Link copied ✓' : 'Copy invite link'}
                  </button>
                )}

                {!splitInfo.isInviter && friendIntl && (
                  <a
                    href={`https://wa.me/${friendIntl}?text=${encodeURIComponent(friendMessage)}`}
                    target="_blank"
                    rel="noreferrer"
                    className="glass-btn-outline text-xs"
                  >
                    Message {splitInfo.friendName}
                  </a>
                )}
              </div>

              <label className="mt-4 flex items-center gap-2 text-sm text-brand-ink/80">
                <input
                  type="checkbox"
                  checked={myShareSent}
                  onChange={e => setMyShareSent(e.target.checked)}
                  className="h-4 w-4 accent-brand-pink"
                />
                I have sent my share to Becky
              </label>
            </div>
          )}

          <div className="mt-10 grid gap-8">
            {/* Delivery details */}
            <div className="glass rounded-3xl p-6">
              <h2 className="font-display text-xl font-bold text-brand-plum">
                Delivery details
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <input
                  placeholder="Full name *"
                  value={customer.name}
                  onChange={update('name')}
                  className="glass-input"
                />
                <input
                  placeholder="Phone number (WhatsApp) *"
                  value={customer.phone}
                  onChange={update('phone')}
                  className="glass-input"
                />
                <input
                  placeholder="Delivery address in Lagos"
                  value={customer.address}
                  onChange={update('address')}
                  className="glass-input sm:col-span-2"
                />
                <input
                  placeholder="Date needed (e.g. Sat, 14 June)"
                  value={customer.date}
                  onChange={update('date')}
                  className="glass-input"
                />
                <input
                  placeholder="Notes (flavour, colours, message…)"
                  value={customer.notes}
                  onChange={update('notes')}
                  className="glass-input"
                />
              </div>
            </div>

            {/* Payment */}
            <div className="glass-dark rounded-3xl p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-gold">
                    Step 2 — Pay by transfer
                  </p>
                  <p className="mt-3 text-sm text-white/75">Transfer exactly</p>
                  <p className="font-display text-3xl font-bold text-brand-gold">
                    ₦{total.toLocaleString()}
                  </p>
                  {splitInfo && (
                    <p className="mt-1 text-xs text-white/70">
                      Your half: ₦{splitInfo.myShare.toLocaleString()} · Friend's half: ₦
                      {splitInfo.friendShare.toLocaleString()} · Ref {splitInfo.ref}
                    </p>
                  )}
                </div>
                <button
                  onClick={copyAccount}
                  className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/20"
                >
                  {copied ? 'Copied ✓' : 'Copy account details'}
                </button>
              </div>

              <div className="mt-5 grid gap-2 rounded-2xl border border-white/15 bg-white/10 p-4 text-sm sm:grid-cols-3">
                <p>
                  <span className="text-white/60">Bank</span>
                  <br />
                  <strong>{site.bank.bank}</strong>
                </p>
                <p>
                  <span className="text-white/60">Account number</span>
                  <br />
                  <strong>{site.bank.accountNumber}</strong>
                </p>
                <p>
                  <span className="text-white/60">Account name</span>
                  <br />
                  <strong>{site.bank.accountName}</strong>
                </p>
              </div>

              <label className="mt-5 block text-sm font-medium text-white/90">
                Upload receipt screenshot (optional — you can also send it in chat)
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={e => setReceiptName(e.target.files?.[0]?.name || '')}
                className="mt-2 block w-full text-sm text-white/70 file:mr-4 file:rounded-full file:border-0 file:bg-brand-gold file:px-4 file:py-2 file:text-sm file:font-semibold file:text-brand-plum"
              />
              {receiptName && (
                <p className="mt-2 text-xs text-white/60">Selected: {receiptName}</p>
              )}
            </div>

            {/* Confirm */}
            <div className="glass rounded-3xl p-6 text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-pink">
                Step 3 — Confirm
              </p>
              <h2 className="mt-2 font-display text-xl font-bold text-brand-plum">
                Send your order on WhatsApp
              </h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-brand-ink/65">
                Tap the button below — your items, total
                {splitInfo ? ', split ref and shares' : ''} and details are pre-filled. We
                reply with confirmation and delivery time.
              </p>
              {canSend ? (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block rounded-full bg-brand-pink px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-pink/20 transition hover:bg-brand-plum"
                >
                  Send order on WhatsApp
                </a>
              ) : (
                <button
                  disabled
                  className="mt-5 inline-block cursor-not-allowed rounded-full bg-brand-pink/50 px-8 py-3.5 text-sm font-bold text-white"
                >
                  Send order on WhatsApp
                </button>
              )}
              {!canSend && (
                <p className="mt-2 text-xs text-brand-ink/50">
                  Add your name and phone number above to enable this button.
                </p>
              )}
            </div>
          </div>
        </>
      )}

      <SplitModal
        open={splitModalOpen}
        onClose={() => setSplitModalOpen(false)}
        items={items}
        mode="cart"
      />
    </section>
  )
}