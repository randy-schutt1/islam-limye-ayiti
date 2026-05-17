// TODO(art): replace with a commissioned Haitian-coastline photograph at
// golden hour. Until then this SVG composition stands in — sky gradient, sea,
// silhouetted palm tree, soft sun glow, and a small Haitian flag accent.

export function HaitianCoastlineSVG({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1600 900"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04153F" />
          <stop offset="0.35" stopColor="#0B2E8A" />
          <stop offset="0.7" stopColor="#B58A33" />
          <stop offset="1" stopColor="#D4A548" />
        </linearGradient>
        <linearGradient id="sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#082369" />
          <stop offset="1" stopColor="#04153F" />
        </linearGradient>
        <radialGradient id="sun" cx="0.7" cy="0.65" r="0.35">
          <stop offset="0" stopColor="#FFE3A8" stopOpacity="0.9" />
          <stop offset="0.4" stopColor="#D4A548" stopOpacity="0.5" />
          <stop offset="1" stopColor="#0B2E8A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="overlay" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#04153F" stopOpacity="0.55" />
          <stop offset="0.5" stopColor="#04153F" stopOpacity="0.25" />
          <stop offset="1" stopColor="#04153F" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* sky */}
      <rect width="1600" height="900" fill="url(#sky)" />
      {/* sun glow */}
      <rect width="1600" height="900" fill="url(#sun)" />
      {/* sun disk */}
      <circle cx="1120" cy="540" r="60" fill="#FFE3A8" opacity="0.95" />
      {/* mountains in haze */}
      <path
        d="M0 560 L260 460 L420 510 L640 430 L900 510 L1180 470 L1400 520 L1600 480 L1600 600 L0 600 Z"
        fill="#082369"
        opacity="0.5"
      />
      {/* sea */}
      <rect x="0" y="600" width="1600" height="300" fill="url(#sea)" />
      {/* sea highlights */}
      <path
        d="M0 640 Q 200 632 400 640 T 800 640 T 1200 640 T 1600 640"
        stroke="#FFFFFF"
        strokeOpacity="0.18"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M0 700 Q 200 692 400 700 T 800 700 T 1200 700 T 1600 700"
        stroke="#FFFFFF"
        strokeOpacity="0.10"
        strokeWidth="1.5"
        fill="none"
      />
      {/* coastline shore */}
      <path
        d="M0 720 Q 240 700 480 720 T 980 730 T 1600 720 L 1600 900 L 0 900 Z"
        fill="#04153F"
        opacity="0.85"
      />

      {/* silhouette palm tree (left) */}
      <g transform="translate(180 730)" fill="#04153F">
        <rect x="-6" y="-220" width="12" height="220" rx="4" />
        <path d="M0 -220 C -90 -240 -150 -200 -180 -160 C -130 -180 -70 -185 0 -200 Z" />
        <path d="M0 -220 C 90 -240 150 -200 180 -160 C 130 -180 70 -185 0 -200 Z" />
        <path d="M0 -220 C -40 -300 0 -340 60 -350 C 30 -310 10 -270 0 -230 Z" />
        <path d="M0 -220 C 40 -300 0 -340 -60 -350 C -30 -310 -10 -270 0 -230 Z" />
      </g>

      {/* secondary palm (smaller, right of center) */}
      <g transform="translate(330 740) scale(0.7)" fill="#04153F">
        <rect x="-6" y="-220" width="12" height="220" rx="4" />
        <path d="M0 -220 C -90 -240 -150 -200 -180 -160 C -130 -180 -70 -185 0 -200 Z" />
        <path d="M0 -220 C 90 -240 150 -200 180 -160 C 130 -180 70 -185 0 -200 Z" />
        <path d="M0 -220 C -40 -300 0 -340 60 -350 C 30 -310 10 -270 0 -230 Z" />
        <path d="M0 -220 C 40 -300 0 -340 -60 -350 C -30 -310 -10 -270 0 -230 Z" />
      </g>

      {/* legibility overlay for hero text */}
      <rect width="1600" height="900" fill="url(#overlay)" />
    </svg>
  );
}

export function HaitianFlagMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 56"
      className={className}
      aria-label="Drapo Ayisyen"
    >
      {/* pole */}
      <rect x="2" y="0" width="2" height="56" fill="#F8F4ED" opacity="0.7" />
      {/* cloth — gentle wave via path */}
      <path
        d="M4 4 Q 30 0 56 6 Q 70 9 76 14 L 76 28 Q 60 24 42 28 L 42 30 Q 60 26 76 30 L 76 30 Q 60 32 42 32 L 4 30 Z"
        fill="#0B2E8A"
      />
      <path
        d="M4 30 L 42 32 Q 60 34 76 30 L 76 44 Q 50 50 26 46 Q 14 44 4 42 Z"
        fill="#D61F2C"
      />
      {/* tiny white emblem square */}
      <rect x="32" y="22" width="14" height="10" fill="#F8F4ED" opacity="0.9" />
    </svg>
  );
}
