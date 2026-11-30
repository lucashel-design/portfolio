import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "solid" | "outline";
  className?: string;
} & (
  // A discriminated union: it is EITHER a link (href) OR a button (onClick),
  // never both. TypeScript enforces this at compile time.
  | { href: string; onClick?: never; type?: never }
  | { href?: never; onClick?: () => void; type?: "button" | "submit" }
);

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium " +
  "transition-colors duration-(--duration-fast) ease-out-expo";

const variants = {
  // Inverts automatically in dark sections, because it uses semantic colors.
  solid: "bg-fg text-surface hover:bg-accent hover:text-paper",
  outline: "border border-fg text-fg hover:border-accent hover:text-accent",
};

// Renders a Next.js <Link> for navigation and a <button> for actions.
// Using the right element matters: screen readers announce them differently.
export function Button({ children, variant = "solid", className = "", ...props }: ButtonProps) {
  const classes = `${base} ${variants[variant]} ${className}`;

  if (props.href !== undefined) {
    return (
      <Link href={props.href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={props.type ?? "button"} onClick={props.onClick} className={classes}>
      {children}
    </button>
  );
}
