const Logo = ({ size = 32, showText = true, className = "" }) => (
  <div className={`flex items-center gap-2 ${className}`}>
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <defs>
        <linearGradient id="qbGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ff6452" />
          <stop offset="100%" stopColor="#d6391f" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill="url(#qbGrad)" />
      {/* Fork tines (left) */}
      <path
        d="M14 10v9a4 4 0 0 0 4 4v0a4 4 0 0 0 4-4v-9"
        stroke="white"
        strokeWidth="2.2"
        strokeLinecap="round"
        fill="none"
      />
      <line x1="18" y1="23" x2="18" y2="38" stroke="white" strokeWidth="2.2" strokeLinecap="round" />
      {/* Lightning bolt (speed/quick) cutting across */}
      <path
        d="M29 8 L20 25 H27 L23 40 L36 20 H29 L33 8 Z"
        fill="white"
        stroke="white"
        strokeWidth="0.5"
        strokeLinejoin="round"
      />
    </svg>
    {showText && (
      <span className="font-display text-2xl font-semibold tracking-tight text-neutral-900">
        Quick<span className="text-brand-500">Bites</span>
      </span>
    )}
  </div>
);

export default Logo;
