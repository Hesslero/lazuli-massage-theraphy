/**
 * Stand-in for real photography (design.md §7). Swap for next/image
 * once the business supplies its own photos.
 */
export function PhotoPlaceholder({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={`Photo placeholder: ${label}`}
      className={`relative flex items-end overflow-hidden rounded-lg bg-[#e9e4da] ${className}`}
    >
      {/* soft, abstract shapes so the layout reads like a photo */}
      <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50" />
      <div className="absolute -bottom-24 -left-10 h-72 w-72 rounded-full bg-lapis/10" />
      <div className="absolute bottom-10 right-10 h-px w-16 bg-gold" />
      <p className="relative m-5 rounded bg-white/80 px-3 py-1.5 text-xs text-midnight/70">
        Photo coming soon · {label}
      </p>
    </div>
  );
}
