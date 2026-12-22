import { useState } from 'react'

const SIZES = {
  sm: { emblem: 34, text: 'text-lg', tagline: 'text-[10px]' },
  md: { emblem: 46, text: 'text-2xl', tagline: 'text-[11px]' },
  lg: { emblem: 64, text: 'text-4xl', tagline: 'text-xs' },
}

export function Emblem({ size = 46, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="bbBowl" x1="14" y1="34" x2="50" y2="58" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFFFFF" />
          <stop offset="1" stopColor="#FDE7F0" />
        </linearGradient>
        <linearGradient id="bbRed" x1="42" y1="14" x2="24" y2="44" gradientUnits="userSpaceOnUse">
          <stop stopColor="#E2334B" />
          <stop offset="1" stopColor="#B3122E" />
        </linearGradient>
        <linearGradient id="bbPlum" x1="12" y1="30" x2="52" y2="56" gradientUnits="userSpaceOnUse">
          <stop stopColor="#7A1C5B" />
          <stop offset="1" stopColor="#4B1E5A" />
        </linearGradient>
      </defs>

      {/* Hearts floating up */}
      <g fill="url(#bbRed)">
        <path d="M29.5 9.5c-.9-1.4-3-1.1-3.5.5-.6-1.6-2.7-1.9-3.6-.5-1 1.6.2 3.3 3.5 5.4 3.3-2.1 4.6-3.8 3.6-5.4Z" />
        <path d="M24.8 17.2c-.7-1-2.2-.8-2.6.4-.4-1.2-2-1.4-2.7-.4-.7 1.2.2 2.5 2.6 4 2.4-1.5 3.4-2.8 2.7-4Z" />
        <path d="M35.6 15.6c-.8-1.2-2.6-.9-3 .5-.5-1.4-2.3-1.7-3.1-.5-.8 1.4.2 2.9 3 4.7 2.8-1.8 3.9-3.3 3.1-4.7Z" />
      </g>

      {/* Whisk handle — angled from top-right into bowl */}
      <g>
        <rect
          x="38.5"
          y="10.5"
          width="7"
          height="19"
          rx="3.5"
          transform="rotate(32 42 20)"
          fill="url(#bbRed)"
        />
        <rect
          x="40.2"
          y="12"
          width="2"
          height="15"
          rx="1"
          transform="rotate(32 42 20)"
          fill="#FF8A96"
          opacity="0.55"
        />
        {/* Whisk neck */}
        <path
          d="M34.8 27.2l-2.8 4.4"
          stroke="#4B1E5A"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        {/* Whisk wires */}
        <g stroke="#4B1E5A" strokeWidth="1.5" strokeLinecap="round" fill="none">
          <path d="M32 31.6c-4.6 3.2-6.4 8.4-4.6 13.2" />
          <path d="M32 31.6c-2.4 3.8-2.8 9-1.2 13.8" />
          <path d="M32 31.6c.2 4.2-1.2 9.4-4.2 13.2" />
          <path d="M32 31.6c3.2 3.4 4.4 8.6 2.6 13.2" />
        </g>
      </g>

      {/* Bowl body */}
      <path
        d="M11.5 35.5c1.6 12.2 10.2 20.5 20.5 20.5s18.9-8.3 20.5-20.5H11.5Z"
        fill="url(#bbBowl)"
        stroke="url(#bbPlum)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />

      {/* Bowl rim */}
      <ellipse
        cx="32"
        cy="35.5"
        rx="20.5"
        ry="5.2"
        fill="#FFF9F5"
        stroke="url(#bbPlum)"
        strokeWidth="2.4"
      />

      {/* Inner rim shadow */}
      <ellipse
        cx="32"
        cy="36.2"
        rx="16.5"
        ry="3.4"
        fill="none"
        stroke="#E0B04B"
        strokeWidth="1"
        opacity="0.55"
      />

      {/* Bowl highlight */}
      <path
        d="M17.5 41.5c2.4 5.6 7.4 9.4 13.2 10"
        stroke="#FFFFFF"
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  )
}

export default function Logo({
  size = 'md',
  theme = 'light',      // 'light' = plum text · 'dark' = white text
  showTagline = false,
  className = '',
  useImage = false,     // set true if using /public/logo.png
}) {
  const [imgFailed, setImgFailed] = useState(false)
  const s = SIZES[size] || SIZES.md

  if (useImage && !imgFailed) {
    return (
      <img
        src="/logo.png"
        alt="Becky's Bite"
        className={`h-auto w-auto ${className}`}
        style={{ height: s.emblem }}
        onError={() => setImgFailed(true)}
      />
    )
  }

  const primary = theme === 'dark' ? 'text-white' : 'text-brand-plum'
  const accent = theme === 'dark' ? 'text-brand-gold' : 'text-brand-pink'
  const taglineColor = theme === 'dark' ? 'text-white/70' : 'text-brand-ink/55'

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <Emblem size={s.emblem} />
      <span className="flex flex-col leading-none">
        <span className={`font-script ${s.text} ${primary} leading-none`}>
          Becky's <span className={accent}>Bite</span>
        </span>
        {showTagline && (
          <span className={`mt-1 font-display italic ${s.tagline} ${taglineColor}`}>
            Deliciousness that fills the tummy.
          </span>
        )}
      </span>
    </span>
  )
}