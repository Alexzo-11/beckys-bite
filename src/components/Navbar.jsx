import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { site } from '../data/site'
import Logo from './Logo'

export default function Navbar() {
  const { count } = useCart()

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-6 md:pt-4">
      <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2.5 md:px-6">
        <Link to="/" aria-label="Becky's Bite home">
          <Logo size="md" />
        </Link>

        <div className="flex items-center gap-2 text-sm font-semibold md:gap-4">
          <a href="/#menu" className="hidden text-brand-ink/75 hover:text-brand-pink sm:inline">
            Menu
          </a>
          <a href="/#christmas" className="hidden text-brand-ink/75 hover:text-brand-pink md:inline">
            Christmas
          </a>
          <a
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full border border-brand-plum/20 bg-white/50 px-4 py-2 text-brand-plum backdrop-blur transition hover:bg-white md:inline"
          >
            Chat us
          </a>
          <Link
            to="/order"
            className="relative rounded-full bg-brand-plum/90 px-4 py-2 text-white backdrop-blur transition hover:bg-brand-pink"
          >
            Cart
            {count > 0 && (
              <span className="ml-2 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-gold px-1.5 text-xs font-bold text-brand-plum">
                {count}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  )
}