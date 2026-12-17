import type { ServiceIcon } from "../content";

const paths: Record<ServiceIcon | "check", string> = {
  leaf: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14ZM5 19l8-8",
  hand: "M12 21c4 0 6.5-2.5 6.5-6V9.5a1.5 1.5 0 0 0-3 0V12M15.5 11V6.5a1.5 1.5 0 0 0-3 0V11M12.5 10.5V5a1.5 1.5 0 0 0-3 0v6M9.5 11V7.5a1.5 1.5 0 0 0-3 0V15c0 3.5 2 6 5.5 6",
  stone: "M4 15c0-2.5 3.6-4 8-4s8 1.5 8 4-3.6 4-8 4-8-1.5-8-4ZM7 10.5C7 8.6 9.2 7 12 7s5 1.6 5 3.5",
  drop: "M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3Z",
  check: "M5 12.5l4.5 4.5L19 7.5",
};

export function Icon({ name, size = 24 }: { name: ServiceIcon | "check"; size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d={paths[name]} />
    </svg>
  );
}
