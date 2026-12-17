const paths = {
  calendar: "M4 6h16v14H4zM4 10h16M8 3v5M16 3v5",
  leaf: "M5 19c0-8 5-13 14-14-1 9-6 14-14 14ZM5 19l8-8",
  hand: "M12 21c4 0 6.5-2.5 6.5-6V9.5a1.5 1.5 0 0 0-3 0V12M15.5 11V6.5a1.5 1.5 0 0 0-3 0V11M12.5 10.5V5a1.5 1.5 0 0 0-3 0v6M9.5 11V7.5a1.5 1.5 0 0 0-3 0V15c0 3.5 2 6 5.5 6",
  moon: "M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z",
};

export type IconName = keyof typeof paths;

export function Icon({ name }: { name: IconName }) {
  return (
    <svg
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
