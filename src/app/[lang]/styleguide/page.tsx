import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { Label } from "@/components/ui/Label";
import { Button } from "@/components/ui/Button";

// Internal page that shows the whole design system on one screen.
// It is in English only on purpose (it is a developer tool, not content),
// and hidden from search engines.
export const metadata: Metadata = {
  title: "Styleguide",
  robots: { index: false, follow: false },
};

const swatches = [
  { name: "ink", className: "bg-ink", value: "#0a0a0a" },
  { name: "paper", className: "bg-paper", value: "#f4f4f0" },
  { name: "accent-on-paper", className: "bg-accent-on-paper", value: "#2348ff" },
  { name: "accent-on-ink", className: "bg-accent-on-ink", value: "#6b8cff" },
  { name: "muted-on-paper", className: "bg-muted-on-paper", value: "#5f5f5a" },
  { name: "muted-on-ink", className: "bg-muted-on-ink", value: "#a1a19c" },
];

function ThemeDemo({ theme }: { theme: "light" | "dark" }) {
  return (
    <Section theme={theme}>
      <Label>{theme} theme</Label>

      <div className="mt-12 space-y-10">
        <p className="text-display font-medium">Display</p>
        <h1 className="text-h1 font-medium">Heading 1 — I build interfaces.</h1>
        <h2 className="text-h2 font-medium">Heading 2 — Selected work</h2>
        <p className="max-w-2xl text-lead text-muted">
          Lead — Career changer turning ideas into fast, accessible interfaces.
        </p>
        <p className="max-w-2xl">
          Body — The default size for paragraphs. Links look{" "}
          <a href="#" className="text-accent underline underline-offset-4">
            like this
          </a>
          .
        </p>
        <Label>Label — 01 / Projects</Label>
      </div>

      <div className="mt-12 flex flex-wrap gap-4">
        <Button href="#">Solid button</Button>
        <Button href="#" variant="outline">
          Outline button
        </Button>
      </div>

      <hr className="mt-12 border-line" />
    </Section>
  );
}

export default function StyleguidePage() {
  return (
    <main>
      <Section theme="light">
        <Label>Design system</Label>
        <h1 className="mt-6 text-h1 font-medium">Styleguide</h1>

        <ul className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-3">
          {swatches.map((swatch) => (
            <li key={swatch.name}>
              <div className={`aspect-square border border-line ${swatch.className}`} />
              <p className="mt-3 text-sm font-medium">{swatch.name}</p>
              <Label>{swatch.value}</Label>
            </li>
          ))}
        </ul>
      </Section>

      <ThemeDemo theme="light" />
      <ThemeDemo theme="dark" />
    </main>
  );
}
