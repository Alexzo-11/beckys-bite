const PREFIX = 'BB-SPLIT'

export function makeSplitRef() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  let s = ''
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)]
  return `${PREFIX}-${s}`
}

export function encodeSplit(payload) {
  const json = JSON.stringify(payload)
  const b64 = btoa(unescape(encodeURIComponent(json)))
  return b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeSplit(encoded) {
  try {
    const b64 = encoded.replace(/-/g, '+').replace(/_/g, '/')
    const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4)
    const json = decodeURIComponent(escape(atob(padded)))
    return JSON.parse(json)
  } catch {
    return null
  }
}

export function buildSplitLink(payload) {
  return `${window.location.origin}/split?d=${encodeSplit(payload)}`
}

export function splitAmounts(total, inviterPct = 50) {
  const pct = Math.min(90, Math.max(10, Number(inviterPct) || 50))
  const inviterShare = Math.round((total * pct) / 100)
  return {
    inviterShare,
    inviteeShare: total - inviterShare,
    inviterPct: pct,
    inviteePct: 100 - pct,
  }
}

export const SPLIT_STORAGE_KEY = 'bb_split_session'

export function saveSplitSession(session) {
  localStorage.setItem(SPLIT_STORAGE_KEY, JSON.stringify(session))
}

export function loadSplitSession() {
  try {
    return JSON.parse(localStorage.getItem(SPLIT_STORAGE_KEY) || 'null')
  } catch {
    return null
  }
}

export function clearSplitSession() {
  localStorage.removeItem(SPLIT_STORAGE_KEY)
}

export function normalizePhone(phone) {
  const digits = String(phone || '').replace(/\D/g, '')
  if (!digits) return ''
  if (digits.startsWith('0')) return `234${digits.slice(1)}`
  if (digits.startsWith('234')) return digits
  return digits
}

export function buildInviteMessage({ items, total, ref, inviterName, inviterPct = 50, link }) {
  const { inviterShare, inviteeShare, inviterPct: pct, inviteePct } = splitAmounts(total, inviterPct)
  const itemLines = items.map(i => `• ${i.name} × ${i.qty}`).join('\n')

  return [
    `Hey! 👋 ${inviterName || 'Your friend'} wants to split this Becky's Bite order with you 💜`,
    '',
    itemLines,
    '',
    `Total: ₦${total.toLocaleString()}`,
    `Their share (${pct}%): ₦${inviterShare.toLocaleString()} · Your share (${inviteePct}%): ₦${inviteeShare.toLocaleString()}`,
    `Order ref: ${ref}`,
    '',
    'Open this link to pay your share and join the order:',
    link,
  ].join('\n')
}