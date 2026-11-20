// src/components/HeroArt.jsx
// A decorative "scales of justice" illustration drawn with SVG code.
// It needs no image file and uses the same gold as the rest of the theme.
// To change the colour, edit GOLD below.

const GOLD = '#e3c15b';

export default function HeroArt() {
  return (
    <svg viewBox="0 0 480 480" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">
      {/* Soft rings in the background */}
      <circle cx="240" cy="230" r="170" fill="none" stroke={GOLD} strokeOpacity="0.15" strokeWidth="1.5" />
      <circle cx="240" cy="230" r="120" fill="none" stroke={GOLD} strokeOpacity="0.22" strokeWidth="1.5" />
      <circle cx="240" cy="230" r="70" fill="none" stroke={GOLD} strokeOpacity="0.3" strokeWidth="1.5" />

      {/* Central pillar, top knob and base */}
      <rect x="234" y="140" width="12" height="236" rx="4" fill={GOLD} />
      <circle cx="240" cy="136" r="11" fill={GOLD} />
      <rect x="170" y="376" width="140" height="16" rx="5" fill={GOLD} />
      <rect x="148" y="392" width="184" height="10" rx="4" fill={GOLD} fillOpacity="0.6" />

      {/* Beam */}
      <rect x="110" y="146" width="260" height="8" rx="4" fill={GOLD} />
      <circle cx="110" cy="150" r="6" fill={GOLD} />
      <circle cx="370" cy="150" r="6" fill={GOLD} />

      {/* Strings */}
      <g stroke={GOLD} strokeWidth="2.5" strokeLinecap="round">
        <line x1="110" y1="150" x2="50" y2="262" />
        <line x1="110" y1="150" x2="170" y2="262" />
        <line x1="370" y1="150" x2="310" y2="262" />
        <line x1="370" y1="150" x2="430" y2="262" />
      </g>

      {/* Pans */}
      <g fill={GOLD} fillOpacity="0.15" stroke={GOLD} strokeWidth="3" strokeLinejoin="round">
        <path d="M50 262 H170 C170 300 145 316 110 316 C75 316 50 300 50 262 Z" />
        <path d="M310 262 H430 C430 300 405 316 370 316 C335 316 310 300 310 262 Z" />
      </g>
    </svg>
  );
}