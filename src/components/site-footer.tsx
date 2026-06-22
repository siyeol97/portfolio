import { FileText, Github } from "lucide-react";
import { links } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer" id="archive">
      <div className="site-footer__inner">
        <div>
          <p className="site-footer__eyebrow">Archive</p>
          <strong>Name Placeholder · Role Placeholder</strong>
        </div>
        <div className="site-footer__links">
          <a className="icon-link" href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub 열기">
            <Github size={18} strokeWidth={2.4} />
          </a>
          <a className="icon-link" href={links.resume} target="_blank" rel="noreferrer" aria-label="Resume 열기">
            <FileText size={18} strokeWidth={2.4} />
          </a>
        </div>
      </div>
    </footer>
  );
}
