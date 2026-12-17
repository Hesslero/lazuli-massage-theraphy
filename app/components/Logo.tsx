import { brand } from "../content";

/** Text-based logo until the real one is supplied. */
export function Logo({ light = false }: { light?: boolean }) {
  return (
    <span className="flex flex-col leading-none">
      <span
        className={`font-serif text-2xl font-semibold tracking-wide ${
          light ? "text-white" : "text-lapis"
        }`}
      >
        {brand.shortName}
        <span className="text-gold" aria-hidden>
          .
        </span>
      </span>
      <span
        className={`mt-1 text-[0.65rem] font-medium tracking-[0.2em] ${
          light ? "text-white/70" : "text-royal"
        }`}
      >
        {brand.tagline.toUpperCase()}
      </span>
    </span>
  );
}
