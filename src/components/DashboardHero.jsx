import { motion } from 'framer-motion'

// A halftone dot-pattern illustration of a dashboard/chart bursting upward —
// built with the same dot-matrix technique as the reference (dense dots for
// "shadow" areas fading to sparse dots), in place of a mascot illustration.
export default function DashboardHero() {
  return (
    <div className="hero-visual">
      <svg viewBox="0 0 460 620" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <defs>
          <pattern id="dotsSparse" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="1" fill="#2E2C48" />
          </pattern>
          <pattern id="dotsDense" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="3.1" fill="#2E2C48" />
          </pattern>
          <pattern id="dotsMint" width="9" height="9" patternUnits="userSpaceOnUse">
            <circle cx="4.5" cy="4.5" r="2.6" fill="#16C98D" />
          </pattern>
          <linearGradient id="shadeGrad" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="white" />
            <stop offset="55%" stopColor="white" />
            <stop offset="100%" stopColor="black" />
          </linearGradient>
          <mask id="shadeMask">
            <rect x="0" y="0" width="460" height="620" fill="url(#shadeGrad)" />
          </mask>
          <clipPath id="dashSilhouette">
            {/* monitor body */}
            <rect x="30" y="230" width="360" height="270" rx="22" />
            {/* stand neck */}
            <rect x="192" y="490" width="46" height="34" />
            {/* base */}
            <path d="M140 524 L300 524 L330 556 L110 556 Z" />
            {/* browser dots */}
            <circle cx="60" cy="258" r="6" />
            <circle cx="80" cy="258" r="6" />
            <circle cx="100" cy="258" r="6" />
            {/* bar chart bursting from top of the screen */}
            <rect x="55" y="120" width="36" height="150" />
            <rect x="103" y="70" width="36" height="200" />
            <rect x="151" y="150" width="36" height="120" />
            <rect x="199" y="30" width="36" height="240" />
          </clipPath>
        </defs>

        <g clipPath="url(#dashSilhouette)">
          <rect x="0" y="0" width="460" height="620" fill="url(#dotsSparse)" />
          <rect x="0" y="0" width="460" height="620" fill="url(#dotsDense)" mask="url(#shadeMask)" />
        </g>

        {/* ascending trend ribbon + arrowhead, in mint halftone */}
        <g>
          <polygon points="248,270 282,270 420,90 386,90" fill="url(#dotsMint)" />
          <polygon points="392,110 452,84 424,140" fill="url(#dotsMint)" />
        </g>
      </svg>

      <motion.div className="hero-card hero-card-1" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}>
        <div className="k">New Reply</div><div className="v">Sarah Chen <span>Hot</span></div>
      </motion.div>
      <motion.div className="hero-card hero-card-2" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut', delay: 1.4 }}>
        <div className="k">Reply rate uplift</div><div className="v">8.4× <span>▲ live</span></div>
      </motion.div>
    </div>
  )
}
