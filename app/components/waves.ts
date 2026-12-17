/** Shape of the hero wave lines, shared by the static markup and the animation. */
export const waves = [
  { y: 470, amp: 34, len: 520, speed: 0.55, amp2: 14, len2: 260, speed2: -0.9, phase: 0 },
  { y: 530, amp: 28, len: 600, speed: 0.42, amp2: 12, len2: 300, speed2: -0.7, phase: 1.6 },
  { y: 590, amp: 24, len: 680, speed: 0.34, amp2: 10, len2: 340, speed2: -0.55, phase: 3.1 },
];

export function wavePath(w: (typeof waves)[number], t: number, calm = 1) {
  const pts: string[] = [];
  for (let x = -40; x <= 1480; x += 16) {
    // a gentle overall swell so the lines are not flat across the page
    const swell = Math.sin((x / 1440) * Math.PI * 1.4 + 0.6) * 40;
    const y =
      w.y +
      swell +
      calm *
        (w.amp * Math.sin((x / w.len) * Math.PI * 2 + t * w.speed + w.phase) +
          w.amp2 * Math.sin((x / w.len2) * Math.PI * 2 + t * w.speed2 + w.phase));
    pts.push(`${x} ${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}
