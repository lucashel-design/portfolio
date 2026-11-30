import type { ReactNode } from "react";

type ContainerProps = {
  children: ReactNode;
  className?: string;
};

// Centers content, limits its width (max-w-site) and adds the side gutters.
// Every section uses it, so the left edge of all content lines up.
export function Container({ children, className = "" }: ContainerProps) {
  return (
    <div className={`mx-auto w-full max-w-site px-(--space-gutter) ${className}`}>
      {children}
    </div>
  );
}
