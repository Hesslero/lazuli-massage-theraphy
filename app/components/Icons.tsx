import type { ServiceIcon, SocialIcon } from "../content";

type IconName = ServiceIcon | SocialIcon | "check" | "cap" | "award" | "language" | "license";

const paths: Record<IconName, string> = {
  leaf: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14ZM5 19l8-8",
  hand: "M12 21c4 0 6.5-2.5 6.5-6V9.5a1.5 1.5 0 0 0-3 0V12M15.5 11V6.5a1.5 1.5 0 0 0-3 0V11M12.5 10.5V5a1.5 1.5 0 0 0-3 0v6M9.5 11V7.5a1.5 1.5 0 0 0-3 0V15c0 3.5 2 6 5.5 6",
  stone: "M4 15c0-2.5 3.6-4 8-4s8 1.5 8 4-3.6 4-8 4-8-1.5-8-4ZM7 10.5C7 8.6 9.2 7 12 7s5 1.6 5 3.5",
  drop: "M12 3s6 6.2 6 10.5a6 6 0 0 1-12 0C6 9.2 12 3 12 3Z",
  heart: "M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z",
  foot: "M9 21c-2.2 0-3.5-1.7-3-4 .4-2-.5-3.300-.5-5.500C5.500 8.500 7.500 7 10 7s4.500 1.800 4.500 4.500c0 3-2 3.700-2.300 6C12 19.700 11 21 9 21ZM9 4h.01M12.500 4.200h.01M15.500 5.700h.01M17.500 8h.01",
  spark: "M13 3 6 13.500h5.500L11 21l7-10.500h-5.500L13 3Z",
  cup: "M6 16c0-5.500 2.400-9 6-9s6 3.500 6 9M4.500 16h15v2.500h-15ZM12 7V4M10 4h4",
  chair: "M7 4v9h9M7 13l-2 7M16 13l2 7M7 8h5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  cap: "M2.5 9.5 12 5l9.5 4.5L12 14 2.5 9.5ZM6.5 11.5V16c0 1.3 2.5 2.8 5.5 2.8s5.5-1.5 5.5-2.8v-4.5M21.5 9.5V15",
  award: "M12 14.5a5.5 5.5 0 1 0 0-11 5.5 5.5 0 0 0 0 11ZM8.6 13.3 7.5 21l4.5-2.4 4.5 2.4-1.1-7.7",
  language: "M3.5 5.5h9M8 3.5v2M5.5 5.5c.6 3 2.6 5.4 5.5 7M10.5 5.5c-.8 3.4-3.3 6.2-7 7.8M13 20.5l4-9 4 9M14.4 17.5h5.2",
  license: "M3.5 5.5h17v13h-17ZM7.5 10h3v4h-3ZM13.5 10h3.5M13.5 14h3.5",
  instagram: "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5ZM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17.5 6.5h.01",
  facebook: "M14 21v-7.5h2.6l.4-3H14V8.7c0-.9.3-1.6 1.6-1.6H17V4.4a19 19 0 0 0-2.4-.1C12.2 4.3 11 5.8 11 8.3v2.2H8.5v3H11V21",
};

export function Icon({ name, size = 24 }: { name: IconName; size?: number }) {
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
