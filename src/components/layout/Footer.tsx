import type { Dictionary } from "@/i18n/get-dictionary";
import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

export function Footer({ dict }: { dict: Dictionary }) {
  return (
    <footer data-theme="dark" className="bg-surface text-muted">
      <Container className="flex flex-col gap-4 border-t border-line py-8 font-mono text-label uppercase md:flex-row md:justify-between">
        <span>© {site.year} {site.name}</span>
        <span>{dict.footer.built}</span>
        <a href="#top" className="transition-colors hover:text-fg">{dict.footer.top} ↑</a>
      </Container>
    </footer>
  );
}
