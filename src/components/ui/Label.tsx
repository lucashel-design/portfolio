import type { ReactNode } from "react";

// Small monospaced, uppercase text: section numbers, tags, metadata.
// A typical "agency" detail that contrasts with the huge headings.
export function Label({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span className={`font-mono text-label uppercase text-muted ${className}`}>{children}</span>
  );
}
