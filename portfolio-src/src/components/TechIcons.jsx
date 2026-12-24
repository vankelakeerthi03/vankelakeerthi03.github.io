/**
 * Recognizable custom inline SVG icons for the 8 confirmed technologies only.
 * Inline SVGs guarantee crisp rendering at any DPI with zero external CDN failures.
 */
export function TechIcon({ id, size = 32, className = '' }) {
  const props = {
    width: size,
    height: size,
    viewBox: '0 0 48 48',
    fill: 'none',
    className,
    'aria-hidden': 'true',
  }

  switch (id) {
    case 'python':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="pyBlue" x1="8" y1="6" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60A5FA" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id="pyGold" x1="20" y1="20" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FBBF24" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path
            d="M23.8 6c-7.6 0-7.1 3.3-7.1 3.3v3.4h7.3v1.1H13.8S8 13.1 8 20.7s5 7.4 5 7.4h3v-3.6s-.2-5 4.9-5h7.1s4.7.1 4.7-4.6V10.6S33.4 6 23.8 6zm-4.1 2.7a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3z"
            fill="url(#pyBlue)"
          />
          <path
            d="M24.2 42c7.6 0 7.1-3.3 7.1-3.3v-3.4H24v-1.1h10.2S40 34.9 40 27.3s-5-7.4-5-7.4h-3v3.6s.2 5-4.9 5H20s-4.7-.1-4.7 4.6v4.3S14.6 42 24.2 42zm4.1-2.7a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"
            fill="url(#pyGold)"
          />
        </svg>
      )

    case 'sql':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="sqlGrad" x1="8" y1="6" x2="40" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <ellipse cx="24" cy="12" rx="14" ry="5.5" stroke="url(#sqlGrad)" strokeWidth="2.8" fill="rgba(56,189,248,0.16)" />
          <path d="M10 12v8.5c0 3.04 6.27 5.5 14 5.5s14-2.46 14-5.5V12" stroke="url(#sqlGrad)" strokeWidth="2.8" />
          <path d="M10 20.5V29c0 3.04 6.27 5.5 14 5.5s14-2.46 14-5.5v-8.5" stroke="url(#sqlGrad)" strokeWidth="2.8" />
          <path d="M10 29v7.5C10 39.54 16.27 42 24 42s14-2.46 14-5.5V29" stroke="url(#sqlGrad)" strokeWidth="2.8" />
          <circle cx="31" cy="22" r="1.6" fill="#E9D5FF" />
          <circle cx="31" cy="30.5" r="1.6" fill="#EC4899" />
        </svg>
      )

    case 'javascript':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="jsBg" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="100%" stopColor="#F59E0B" />
            </linearGradient>
          </defs>
          <rect x="7" y="7" width="34" height="34" rx="7" fill="url(#jsBg)" />
          <path
            d="M20.6 20.2v12.1c0 3.1-1.8 4.4-4.5 4.4-1.8 0-3-.8-3.7-2l2.1-1.4c.4.7.8 1.2 1.6 1.2s1.4-.4 1.4-2V20.2h3.1zm12.7 10.6c0 3.4-2.5 5.6-6.2 5.6-2.9 0-4.9-1.3-5.9-3.2l2.5-1.5c.5.9 1.2 1.7 3 1.7 1.4 0 2.7-.6 2.7-2 0-1.3-1-1.8-2.8-2.6l-.9-.4c-2.6-1.1-4.3-2.5-4.3-5.2 0-2.6 2-4.6 5.2-4.6 2.2 0 3.8.8 5 2.7l-2.4 1.5c-.5-1-1.2-1.4-2.3-1.4-1 0-1.8.6-1.8 1.5 0 1 .7 1.5 2.3 2.2l.9.4c3 1.3 5 2.6 5 5.3z"
            fill="#140821"
          />
        </svg>
      )

    case 'html5':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="htmlGrad" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="50%" stopColor="#F97316" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <path d="M9 7h30l-2.7 30.2L24 41l-12.3-3.8L9 7z" fill="url(#htmlGrad)" />
          <path d="M24 10v27.8l9.8-3 2.2-24.8H24z" fill="rgba(255,255,255,0.14)" />
          <path
            d="M15.4 14.5h17.2l-.4 4.2H20l.4 4.3h11.4l-.9 9.8-6.9 2-6.9-2-.5-5.2h4.1l.2 2.2 3.1.9 3.1-.9.4-3.7H16.2l-.8-11.6z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'css3':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="cssGrad" x1="10" y1="6" x2="38" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38BDF8" />
              <stop offset="55%" stopColor="#818CF8" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
          </defs>
          <path d="M9 7h30l-2.7 30.2L24 41l-12.3-3.8L9 7z" fill="url(#cssGrad)" />
          <path d="M24 10v27.8l9.8-3 2.2-24.8H24z" fill="rgba(255,255,255,0.14)" />
          <path
            d="M15.3 14.5h17.4l-.4 4.2h-6.4l6 .1-.4 4.1H17.1l.3 3.9h13.7l-.5 5.9-6.6 2-6.6-2-.4-4.2h4.1l.2 1.8 2.7.8 2.7-.8.3-3.2H16.2l-.9-12.6z"
            fill="#FFFFFF"
          />
        </svg>
      )

    case 'react':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="reactGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#67E8F9" />
              <stop offset="55%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <circle cx="24" cy="24" r="3.4" fill="url(#reactGrad)" />
          <ellipse cx="24" cy="24" rx="18" ry="7.2" stroke="url(#reactGrad)" strokeWidth="2.4" />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7.2"
            transform="rotate(60 24 24)"
            stroke="url(#reactGrad)"
            strokeWidth="2.4"
          />
          <ellipse
            cx="24"
            cy="24"
            rx="18"
            ry="7.2"
            transform="rotate(120 24 24)"
            stroke="url(#reactGrad)"
            strokeWidth="2.4"
          />
        </svg>
      )

    case 'django':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="djGrad" x1="6" y1="6" x2="42" y2="42" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#34D399" />
              <stop offset="55%" stopColor="#10B981" />
              <stop offset="100%" stopColor="#6D28D9" />
            </linearGradient>
          </defs>
          <rect x="6" y="6" width="36" height="36" rx="9" fill="rgba(16,185,129,0.14)" stroke="url(#djGrad)" strokeWidth="2.4" />
          <text
            x="24"
            y="31"
            textAnchor="middle"
            fontFamily="Space Grotesk, system-ui, sans-serif"
            fontWeight="700"
            fontSize="20"
            letterSpacing="-1"
            fill="#6EE7B7"
          >
            dj
          </text>
        </svg>
      )

    case 'drf':
      return (
        <svg {...props}>
          <defs>
            <linearGradient id="drfGrad" x1="6" y1="8" x2="42" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#EC4899" />
              <stop offset="50%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#9D4EDD" />
            </linearGradient>
          </defs>
          <rect x="6" y="9" width="36" height="30" rx="8" fill="rgba(236,72,153,0.12)" stroke="url(#drfGrad)" strokeWidth="2.4" />
          <path d="M16 18l-5 6 5 6M32 18l5 6-5 6M26 16l-4 16" stroke="url(#drfGrad)" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      )

    default:
      return null
  }
}

export function GithubIcon({ size = 20, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  )
}

