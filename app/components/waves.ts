/**
 * Shape of the hero wave lines, shared by the static markup and the animation.
 *
 * The lines are calm, parallel ripples: they all follow the same long, slow
 * wave, each a little further down and a little behind the one above. The
 * lag is small enough that neighbouring lines never touch or cross
 * (max drift between two lines = 2·AMP·sin(LAG/2) ≈ 8 units < GAP).
 */
const COUNT = 4;
const TOP = 56; // baseline of the first line, in the 1440×200 viewBox
const GAP = 22; // vertical distance between lines
const AMP = 30; // wave height
const LENGTH = 980; // wavelength
const SPEED = 0.5; // radians per second: about one wave every 12 s
const LAG = 0.28; // phase delay between neighbouring lines

export const waves = Array.from({ length: COUNT }, (_, i) => ({ y: TOP + i * GAP, phase: -i * LAG }));

export function wavePath(w: (typeof waves)[number], t: number) {
  // the waves "breathe": their height swells and settles very slowly
  const amp = AMP * (0.85 + 0.15 * Math.sin(t * 0.25));
  const pts: string[] = [];
  for (let x = -40; x <= 1480; x += 20) {
    // a gentle overall swell shared by every line, so they stay parallel
    const swell = Math.sin((x / 1440) * Math.PI * 1.2 + 0.4) * 18;
    const y = w.y + swell + amp * Math.sin((x / LENGTH) * Math.PI * 2 - t * SPEED + w.phase);
    pts.push(`${x} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}
