import type { ComponentProps } from "react";

const variants = {
  primary: "bg-brand text-brand-foreground shadow-[0_14px_30px_-16px_rgb(253_62_8/0.75)] hover:bg-brand-hover hover:shadow-[0_20px_36px_-16px_rgb(253_62_8/0.85)]",
  secondary:
    "border border-rule bg-surface/90 text-obsidian backdrop-blur hover:border-brand/60 hover:bg-surface",
} as const;

const sizes = {
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-5 text-[15px]",
} as const;

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function ButtonLink({
  variant = "primary",
  size = "lg",
  className = "",
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <a
      className={`group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md font-sans font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:transform-none ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1.5 motion-reduce:transition-none"
      >
        →
      </span>
    </a>
  );
}
