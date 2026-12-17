import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "light";

const base =
  "inline-flex h-12 items-center justify-center gap-2 rounded-md px-6 text-[0.95rem] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary:
    "bg-lapis text-white hover:bg-royal active:bg-midnight focus-visible:outline-lapis",
  secondary:
    "border border-lapis/30 text-lapis hover:border-lapis hover:bg-lapis/5 active:bg-lapis/10 focus-visible:outline-lapis",
  light:
    "bg-white text-lapis hover:bg-ivory active:bg-ivory/80 focus-visible:outline-gold",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: Variant }) {
  return <a className={buttonClass(variant, className)} {...props} />;
}
