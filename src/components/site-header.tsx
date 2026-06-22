import { Github } from "lucide-react";
import { links } from "@/data/portfolio";

const navItems = [
  { href: "#siti", label: "Product" },
  { href: "#cases", label: "Cases" },
  { href: "#fit", label: "Fit" },
  { href: "#music-digging", label: "Side" },
  { href: "#archive", label: "Archive" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#top" aria-label="맨 위로 이동">
          <span className="site-header__name">Name Placeholder</span>
          <span className="site-header__role">Role Placeholder</span>
        </a>

        <nav className="site-header__nav" aria-label="페이지 섹션">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="site-header__actions">
          <a
            className="icon-link"
            href={links.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub 열기"
          >
            <Github size={18} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </header>
  );
}
