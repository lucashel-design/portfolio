import type { ReactNode } from "react";
import { Container } from "./Container";

type SectionProps = {
  children: ReactNode;
  // Art direction: each section decides its own mood.
  theme?: "light" | "dark";
  id?: string;
  className?: string;
};

// A full-width band of the page. Setting data-theme switches every
// semantic color inside it (see "THEMES" in globals.css).
export function Section({ children, theme = "light", id, className = "" }: SectionProps) {
  return (
    <section
      id={id}
      data-theme={theme}
      className={`bg-surface text-fg py-(--space-section) ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}
