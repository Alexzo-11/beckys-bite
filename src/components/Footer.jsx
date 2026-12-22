import { Link } from 'react-router-dom'
import { site } from '../data/site'
import Logo from './Logo'

const DESIGNER = {
  name: 'Alexander Innocent',
  whatsappDisplay: '0810 650 9069',
  whatsappLink: 'https://wa.me/2348106509069',
}

export default function Footer() {
  const links = [
    { label: 'Menu', href: '/#menu' },
    { label: 'Christmas', href: '/#christmas' },
    { label: 'How it works', href: '/#how' },
    { label: 'Bulk & events', href: '/#bulk' },
  ]

  return (
    <footer className="mt-16 px-4 pb-6 md:px-6 md:pb-8">
      <div className="glass mx-auto max-w-6xl rounded-3xl px-6 py-8 md:px-10">
        <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
          <Link to="/" aria-label="Becky's Bite home">
            <Logo size="md" showTagline />
          </Link>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-medium text-brand-ink/65">
            {links.map(l => (
              <a key={l.label} href={l.href} className="transition hover:text-brand-pink">
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4 text-sm text-brand-ink/60">
            <a
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-brand-pink"
            >
              WhatsApp
            </a>
            <span className="text-brand-ink/20">·</span>
            <span>{site.instagram}</span>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-brand-plum/10 pt-5 text-xs text-brand-ink/45 md:flex-row">
          <p>© {new Date().getFullYear()} Becky's Bite. All rights reserved.</p>
          <p>{site.city} · {site.phoneDisplay}</p>
        </div>

        {/* Designer credit */}
        <div className="mt-4 border-t border-brand-plum/10 pt-4 text-center text-xs text-brand-ink/50">
          Designed by{' '}
          <a
            href={DESIGNER.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-brand-plum underline decoration-brand-pink/40 underline-offset-2 transition hover:text-brand-pink"
          >
            {DESIGNER.name}
          </a>{' '}
          · WhatsApp{' '}
          <a
            href={DESIGNER.whatsappLink}
            target="_blank"
            rel="noreferrer"
            className="font-semibold text-brand-plum underline decoration-brand-pink/40 underline-offset-2 transition hover:text-brand-pink"
          >
            {DESIGNER.whatsappDisplay}
          </a>
        </div>
      </div>
    </footer>
  )
}