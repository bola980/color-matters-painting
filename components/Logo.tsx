/* Recreated Color Matters Painting logo, from the real mark on the
   company's own homepage (rainbow-bristle paintbrush + "Color Matters
   Painting" wordmark). The brush is a crisp inline SVG; the wordmark is
   set in the page fonts so it stays sharp at every size. The lockup is
   stacked (brush left, wordmark right) so it reads cleanly on mobile. */

export function BrushMark({ className = "h-10 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 84"
      fill="none"
      className={className}
      role="img"
      aria-label="Color Matters Painting paintbrush"
    >
      {/* Rainbow bristles: six bars, center tallest, rounded tops */}
      <rect x="4" y="10" width="4.6" height="16" rx="2.3" fill="#E53935" />
      <rect x="9.6" y="7" width="4.6" height="19" rx="2.3" fill="#FB8C00" />
      <rect x="15.2" y="4" width="4.6" height="22" rx="2.3" fill="#FDD835" />
      <rect x="20.8" y="4" width="4.6" height="22" rx="2.3" fill="#43A047" />
      <rect x="26.4" y="7" width="4.6" height="19" rx="2.3" fill="#1E88E5" />
      <rect x="32" y="10" width="4.6" height="16" rx="2.3" fill="#8E24AA" />
      {/* Silver ferrule */}
      <path d="M5 27 L35 27 L32.5 40 L7.5 40 Z" fill="#C9CDD3" />
      <path d="M5 27 L35 27 L34.4 30.5 L5.6 30.5 Z" fill="#AEB4BC" />
      {/* Black handle, tapering, rounded base */}
      <path
        d="M7.5 40 L32.5 40 L30.5 74 Q30 80 24.5 80 L15.5 80 Q10 80 9.5 74 Z"
        fill="#1B1B1B"
      />
      <rect x="12.5" y="44" width="2.2" height="28" rx="1.1" fill="#3A3A3A" />
    </svg>
  );
}

export default function Logo({
  dark = false,
  className = "",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <span className={`flex shrink-0 items-center gap-2.5 ${className}`}>
      <BrushMark className="h-10 w-7 shrink-0 sm:h-11 sm:w-8" />
      <span className="flex flex-col leading-none">
        <span
          className={`whitespace-nowrap font-display text-[17px] font-extrabold tracking-tight sm:text-xl ${
            dark ? "text-white" : "text-navy"
          }`}
        >
          Color Matters
        </span>
        <span
          className="font-script text-[19px] italic leading-none sm:text-[22px]"
          style={{ color: dark ? "#E8834F" : "#D95D24" }}
        >
          Painting
        </span>
      </span>
    </span>
  );
}
