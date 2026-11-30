import type { Dictionary } from "@/i18n/get-dictionary";

// The adjectives scroll forever. The list is rendered twice so the loop
// is seamless (the animation moves exactly -50%). Screen readers get the
// list once, as plain text; the moving copy is hidden from them.
export function Marquee({ dict }: { dict: Dictionary }) {
  const items = dict.marquee;
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((word) => (
        <li key={word} className="flex items-center whitespace-nowrap">
          <span className="px-6">{word}</span>
          <span aria-hidden="true" className="text-accent">✦</span>
        </li>
      ))}
    </ul>
  );

  return (
    <div data-theme="dark" className="overflow-hidden border-y border-line bg-surface py-5 text-fg">
      <div className="flex w-max animate-marquee text-h2 font-medium uppercase">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
