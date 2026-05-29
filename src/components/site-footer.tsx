import { Github } from "lucide-react";
import { links } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__inner">
        <span>Siyeol Lee · Frontend Developer</span>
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
            SITI App Store
          </a>
        </div>
      </div>
    </footer>
  );
}
