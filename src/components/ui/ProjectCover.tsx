import Image from "next/image";
import { Label } from "./Label";

type ProjectCoverProps = {
  title: string;
  stack: string[];
  featured?: boolean;
  /** A real screenshot; without it, the typographic placeholder is shown. */
  image?: { src: string; alt: string };
  /** Load early: the cover is the largest image above the fold. */
  priority?: boolean;
};

export function ProjectCover({ title, stack, featured = false, image, priority = false }: ProjectCoverProps) {
  const ratio = featured ? "aspect-video md:aspect-21/9" : "aspect-4/3";

  if (image) {
    return (
      <div data-theme="dark" className={`relative overflow-hidden bg-surface-2 ${ratio}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority={priority}
          sizes={featured ? "(min-width: 1280px) 1200px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
          className="object-cover transition-transform duration-(--duration-base) ease-out-expo group-hover:scale-[1.01]"
        />
      </div>
    );
  }

  // Typographic placeholder for projects without screenshots yet.
  return (
    <div
      data-theme={featured ? "dark" : undefined}
      className={`flex flex-col justify-between bg-surface-2 p-6 text-fg transition-transform duration-(--duration-base) ease-out-expo group-hover:scale-[1.01] ${ratio}`}
    >
      <Label>{stack.join(" · ")}</Label>
      <p aria-hidden="true" className={`font-medium tracking-tight ${featured ? "text-h1" : "text-h2"}`}>
        {title}
      </p>
    </div>
  );
}
