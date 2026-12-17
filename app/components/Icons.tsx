import type { SVGProps } from "react";

const common: SVGProps<SVGSVGElement> = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.4,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

export function MoonIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...common} {...props}>
      <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" />
    </svg>
  );
}

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...common} {...props}>
      <path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z" />
      <path d="M5 19 13 11" />
    </svg>
  );
}

export function HandIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...common} {...props}>
      <path d="M12 21c4 0 6.5-2.5 6.5-6V9.5a1.5 1.5 0 0 0-3 0V12" />
      <path d="M15.5 11V6.5a1.5 1.5 0 0 0-3 0V11" />
      <path d="M12.5 10.5V5a1.5 1.5 0 0 0-3 0v6" />
      <path d="M9.5 11V7.5a1.5 1.5 0 0 0-3 0V15c0 3.5 2 6 5.5 6" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...common} width={24} height={24} {...props}>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function CloseIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...common} width={24} height={24} {...props}>
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

export const benefitIcons = {
  moon: MoonIcon,
  leaf: LeafIcon,
  hand: HandIcon,
};
