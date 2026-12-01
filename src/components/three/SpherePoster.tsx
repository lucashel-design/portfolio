"use client";

// Small screens get a still image of the particle sphere instead of the live
// 3D scene: three.js is never downloaded there (ADR 008). The image is a
// render of the real scene (public/hero/sphere.webp, ~38 KB).
// It turns slowly in CSS; during the scroll story, StoryPin rotates, scales
// and fades it ([data-poster]) in step with the chapters.
// A valid 1×1 transparent GIF: what wide screens get instead of the poster.
const EMPTY_GIF = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

export function SpherePoster() {
  return (
    <div
      data-poster
      className="absolute top-[32%] left-1/2 aspect-square w-[96vw] -translate-x-1/2 -translate-y-1/2 md:hidden"
    >
      {/* <picture> picks a source by screen size BEFORE downloading: on wide
          screens it gets a 1×1 inline GIF, so desktops never fetch the image.
          On phones the image is the largest element of the first screen (the
          LCP), so it loads eagerly with high priority. */}
      <picture>
        <source media="(min-width: 768px)" srcSet={EMPTY_GIF} />
        <img
          src="/hero/sphere.webp"
          alt=""
          width={748}
          height={748}
          fetchPriority="high"
          className="size-full animate-[spin_120s_linear_infinite] [mask-image:radial-gradient(circle,black_60%,transparent_72%)]"
        />
      </picture>
    </div>
  );
}
