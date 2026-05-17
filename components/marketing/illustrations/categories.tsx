// TODO(art): swap each of these placeholder SVGs for commissioned artwork.
// They follow the brand palette (royal, gold, sand) and stay metaphorical —
// no figural rep of the Prophet ﷺ, no Vodou imagery, no clichés.

import { cn } from "@/lib/utils";

type Props = { className?: string };

const VB = "0 0 320 200";

function Frame({ children, className }: Props & { children: React.ReactNode }) {
  return (
    <svg
      viewBox={VB}
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
      aria-hidden
    >
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F8F4ED" />
          <stop offset="1" stopColor="#EFE7DA" />
        </linearGradient>
      </defs>
      <rect width="320" height="200" fill="url(#bg)" />
      {children}
    </svg>
  );
}

// 01 — hand reaching for light
export function IllusKisaIzlam(p: Props) {
  return (
    <Frame {...p}>
      <radialGradient id="kix-glow" cx="0.7" cy="0.35" r="0.4">
        <stop offset="0" stopColor="#D4A548" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D4A548" stopOpacity="0" />
      </radialGradient>
      <rect width="320" height="200" fill="url(#kix-glow)" />
      <circle cx="225" cy="70" r="22" fill="#D4A548" />
      <path
        d="M70 170 L 90 110 L 110 130 L 120 90 L 135 130 L 150 100 L 165 145 L 180 120 L 195 160 Z"
        fill="#0B2E8A"
      />
    </Frame>
  );
}

// 02 — sun behind mountains
export function IllusAllah(p: Props) {
  return (
    <Frame {...p}>
      <circle cx="160" cy="120" r="48" fill="#D4A548" />
      <path d="M0 170 L 100 90 L 180 150 L 240 110 L 320 160 L 320 200 L 0 200 Z" fill="#0B2E8A" />
      <path d="M0 175 L 60 140 L 140 175 L 220 150 L 320 180 L 320 200 L 0 200 Z" fill="#04153F" />
    </Frame>
  );
}

// 03 — compass star
export function IllusEgziste(p: Props) {
  return (
    <Frame {...p}>
      <circle cx="160" cy="100" r="62" fill="none" stroke="#0B2E8A" strokeWidth="2" />
      <circle cx="160" cy="100" r="40" fill="none" stroke="#0B2E8A" strokeWidth="1" opacity="0.5" />
      <path d="M160 30 L 175 100 L 160 170 L 145 100 Z" fill="#D4A548" />
      <path d="M90 100 L 160 85 L 230 100 L 160 115 Z" fill="#0B2E8A" />
      <circle cx="160" cy="100" r="6" fill="#D61F2C" />
    </Frame>
  );
}

// 04 — luminous dot in concentric rings (tawhid)
export function IllusTawhid(p: Props) {
  return (
    <Frame {...p}>
      <circle cx="160" cy="100" r="80" fill="none" stroke="#0B2E8A" strokeWidth="1" opacity="0.35" />
      <circle cx="160" cy="100" r="60" fill="none" stroke="#0B2E8A" strokeWidth="1.2" opacity="0.55" />
      <circle cx="160" cy="100" r="40" fill="none" stroke="#0B2E8A" strokeWidth="1.5" opacity="0.8" />
      <circle cx="160" cy="100" r="22" fill="#D4A548" />
      <circle cx="160" cy="100" r="10" fill="#FFFFFF" />
    </Frame>
  );
}

// 05 — calligraphic crescent (Prophet ﷺ — non-figural)
export function IllusPwofet(p: Props) {
  return (
    <Frame {...p}>
      <path
        d="M210 100 a 70 70 0 1 1 -40 -60 a 55 55 0 1 0 40 60 z"
        fill="#0B2E8A"
      />
      <circle cx="225" cy="55" r="4" fill="#D4A548" />
      <path
        d="M70 160 Q 160 120 250 160"
        stroke="#D4A548"
        strokeWidth="2"
        fill="none"
      />
    </Frame>
  );
}

// 06 — open book with gold gilding (Qur'an)
export function IllusKoran(p: Props) {
  return (
    <Frame {...p}>
      <path d="M40 50 L 160 70 L 280 50 L 280 160 L 160 180 L 40 160 Z" fill="#0B2E8A" />
      <path d="M160 70 L 160 180" stroke="#04153F" strokeWidth="2" />
      <path d="M60 80 L 150 95 M 60 100 L 150 113 M 60 120 L 150 131 M 60 140 L 150 149" stroke="#D4A548" strokeWidth="1.5" opacity="0.9" />
      <path d="M170 95 L 260 80 M 170 113 L 260 100 M 170 131 L 260 120 M 170 149 L 260 140" stroke="#D4A548" strokeWidth="1.5" opacity="0.9" />
      <circle cx="160" cy="55" r="4" fill="#D4A548" />
    </Frame>
  );
}

// 07 — crescent moon over horizon
export function IllusApreLanmo(p: Props) {
  return (
    <Frame {...p}>
      <rect width="320" height="130" fill="#04153F" />
      <path
        d="M230 70 a 38 38 0 1 1 -22 -32 a 30 30 0 1 0 22 32 z"
        fill="#D4A548"
      />
      <circle cx="80" cy="40" r="1.5" fill="#F8F4ED" />
      <circle cx="120" cy="60" r="1.2" fill="#F8F4ED" />
      <circle cx="60" cy="80" r="1" fill="#F8F4ED" />
      <circle cx="270" cy="30" r="1.5" fill="#F8F4ED" />
      <rect y="130" width="320" height="70" fill="#0B2E8A" />
      <path d="M0 145 Q 80 137 160 145 T 320 145" stroke="#FFFFFF" strokeOpacity="0.2" fill="none" />
    </Frame>
  );
}

// 08 — dove with olive branch (Jesus)
export function IllusJezi(p: Props) {
  return (
    <Frame {...p}>
      <path d="M70 130 C 90 90 140 80 180 95 L 220 80 L 210 110 C 220 120 230 130 240 145 C 200 150 150 160 100 155 Z" fill="#FFFFFF" stroke="#0B2E8A" strokeWidth="1.5" />
      <circle cx="210" cy="95" r="3" fill="#0B2E8A" />
      <path d="M220 80 L 260 70 M 250 75 L 254 65 M 256 72 L 262 64" stroke="#567A5B" strokeWidth="2" fill="none" />
      <ellipse cx="258" cy="68" rx="4" ry="2" fill="#567A5B" />
    </Frame>
  );
}

// 09 — single candle (Vodou conversation — clarity metaphor)
export function IllusVodou(p: Props) {
  return (
    <Frame {...p}>
      <rect width="320" height="200" fill="#04153F" opacity="0.04" />
      <rect x="150" y="90" width="20" height="80" rx="2" fill="#F8F4ED" stroke="#0B2E8A" strokeWidth="1.5" />
      <path d="M160 90 L 160 60 C 155 55 150 50 160 30 C 170 50 165 55 160 60 Z" fill="#D4A548" />
      <radialGradient id="cdl">
        <stop offset="0" stopColor="#FFE3A8" stopOpacity="0.9" />
        <stop offset="1" stopColor="#D4A548" stopOpacity="0" />
      </radialGradient>
      <circle cx="160" cy="55" r="40" fill="url(#cdl)" />
    </Frame>
  );
}

// 10 — magnifier over a paragraph
export function IllusEre(p: Props) {
  return (
    <Frame {...p}>
      <rect x="60" y="70" width="180" height="6" rx="2" fill="#0B2E8A" opacity="0.25" />
      <rect x="60" y="86" width="160" height="6" rx="2" fill="#0B2E8A" opacity="0.2" />
      <rect x="60" y="102" width="200" height="6" rx="2" fill="#0B2E8A" opacity="0.2" />
      <rect x="60" y="118" width="140" height="6" rx="2" fill="#0B2E8A" opacity="0.18" />
      <circle cx="220" cy="120" r="34" fill="none" stroke="#D61F2C" strokeWidth="4" />
      <rect x="245" y="142" width="28" height="6" rx="3" transform="rotate(45 245 142)" fill="#D61F2C" />
    </Frame>
  );
}

// 11 — flowing scarf (hijab)
export function IllusHijab(p: Props) {
  return (
    <Frame {...p}>
      <path d="M0 120 C 80 90 160 150 240 110 S 320 130 320 130 L 320 200 L 0 200 Z" fill="#0B2E8A" />
      <path d="M0 140 C 80 110 160 170 240 130 S 320 150 320 150 L 320 200 L 0 200 Z" fill="#082369" />
      <path d="M0 160 C 80 130 160 190 240 150 S 320 170 320 170 L 320 200 L 0 200 Z" fill="#04153F" />
      <circle cx="240" cy="55" r="14" fill="#D4A548" />
    </Frame>
  );
}

// 12 — balanced scale with bloom
export function IllusDwaFanm(p: Props) {
  return (
    <Frame {...p}>
      <rect x="158" y="50" width="4" height="100" fill="#0B2E8A" />
      <path d="M70 80 L 250 80" stroke="#0B2E8A" strokeWidth="2.5" />
      <path d="M70 80 L 50 110 L 90 110 Z" fill="#0B2E8A" />
      <path d="M250 80 L 230 110 L 270 110 Z" fill="#0B2E8A" />
      <circle cx="160" cy="50" r="6" fill="#D4A548" />
      <path d="M156 50 C 150 38 160 28 164 22 C 170 30 170 42 164 50 Z" fill="#D4A548" />
      <rect x="120" y="150" width="80" height="6" rx="3" fill="#0B2E8A" opacity="0.4" />
    </Frame>
  );
}

const map: Record<string, React.ComponentType<Props>> = {
  "kisa-izlam-ye": IllusKisaIzlam,
  "kiyes-allah-ye": IllusAllah,
  "poukisa-nou-egziste": IllusEgziste,
  tawhid: IllusTawhid,
  "pwofet-muhammad": IllusPwofet,
  "koran-an": IllusKoran,
  "apre-lanmo": IllusApreLanmo,
  "jezi-nan-izlam": IllusJezi,
  "danje-vodou": IllusVodou,
  "ere-sou-izlam": IllusEre,
  hijab: IllusHijab,
  "dwa-fanm": IllusDwaFanm,
};

export function CategoryIllustration({
  slug,
  className,
}: {
  slug: string;
  className?: string;
}) {
  const C = map[slug] ?? IllusKisaIzlam;
  return <C className={className} />;
}
