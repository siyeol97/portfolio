import { ExternalLink, Github } from "lucide-react";
import { links } from "@/data/portfolio";

const navItems = [
  { href: "#fit", label: "적합도" },
  { href: "#product", label: "제품 구조" },
  { href: "#cases", label: "대표 사례" },
  { href: "#side", label: "52!" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a className="site-header__brand" href="#top" aria-label="맨 위로 이동">
          <span className="site-header__name">Siyeol Lee</span>
          <span className="site-header__role">Frontend Developer</span>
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
          <a
            className="button-link"
            href={links.sitiAppStore}
            target="_blank"
            rel="noreferrer"
          >
            SITI 보기
            <ExternalLink size={15} strokeWidth={2.5} />
          </a>
        </div>
      </div>
    </header>
  );
}
