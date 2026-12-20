// Flowing parallel gravitational contour ribbons inspired by genesisinnovation.io,
// echoing Gargantua's spacetime curvature down through the page without adding clutter.
export default function SpacetimeContours({
  variant = "top-right",
  tone = "ion",
  className = "",
}) {
  const stroke = tone === "ember" ? "#ffb454" : "#7dd3fc";
  const lines = Array.from({ length: 10 }, (_, i) => i);

  if (variant === "bottom-left") {
    return (
      <svg
        viewBox="0 0 1440 520"
        fill="none"
        preserveAspectRatio="none"
        className={`pointer-events-none select-none ${className}`}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`ct-bl-${tone}`} x1="0" y1="0" x2="1440" y2="520" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={stroke} stopOpacity="0" />
            <stop offset="28%" stopColor={stroke} stopOpacity="0.24" />
            <stop offset="70%" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="100%" stopColor={stroke} stopOpacity="0" />
          </linearGradient>
        </defs>
        {lines.map((i) => {
          const dy = i * 15;
          const dx = i * 24;
          return (
            <path
              key={i}
              d={`M${-120 + dx} ${120 + dy} C${280 + dx * 0.6} ${380 - dy * 0.4}, ${740 - dx * 0.5} ${150 + dy * 0.8}, ${1560} ${420 - dy * 0.5}`}
              stroke={`url(#ct-bl-${tone})`}
              strokeWidth="1"
              opacity={1 - i * 0.065}
            />
          );
        })}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 1440 520"
      fill="none"
      preserveAspectRatio="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`ct-tr-${tone}`} x1="0" y1="0" x2="1440" y2="520" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor={stroke} stopOpacity="0" />
          <stop offset="32%" stopColor="#ffffff" stopOpacity="0.12" />
          <stop offset="68%" stopColor={stroke} stopOpacity="0.24" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      {lines.map((i) => {
        const dy = i * 14;
        const dx = i * 22;
        return (
          <path
            key={i}
            d={`M${-80} ${360 - dy * 0.6} C${420 + dx * 0.5} ${80 + dy * 0.9}, ${940 - dx * 0.4} ${340 - dy * 0.5}, ${1540 - dx * 0.3} ${90 + dy}`}
            stroke={`url(#ct-tr-${tone})`}
            strokeWidth="1"
            opacity={1 - i * 0.065}
          />
        );
      })}
    </svg>
  );
}
