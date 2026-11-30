import { Label } from "./Label";

type ProjectCoverProps = {
  title: string;
  stack: string[];
  featured?: boolean;
};

// Typographic placeholder used until real screenshots exist.
// When they do, this component is the only place to switch to next/image.
export function ProjectCover({ title, stack, featured = false }: ProjectCoverProps) {
  return (
    <div
      data-theme={featured ? "dark" : undefined}
      className={`flex flex-col justify-between bg-surface-2 p-6 text-fg transition-transform duration-(--duration-base) ease-out-expo group-hover:scale-[1.01] ${
        featured ? "aspect-video md:aspect-21/9" : "aspect-4/3"
      }`}
    >
      <Label>{stack.join(" · ")}</Label>
      <p aria-hidden="true" className={`font-medium tracking-tight ${featured ? "text-h1" : "text-h2"}`}>
        {title}
      </p>
    </div>
  );
}
