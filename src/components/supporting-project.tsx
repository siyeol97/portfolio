import { ArrowUpRight } from "lucide-react";
import { links, supportingProject } from "@/data/portfolio";

export function SupportingProject() {
  return (
    <section className="section" id="side">
      <article className="support-card">
        <div>
          <p className="eyebrow">Supporting Project</p>
          <h2>{supportingProject.title}</h2>
          <p>{supportingProject.description}</p>
          <div className="tag-list">
            {supportingProject.tags.map((tag) => (
              <span className="tag" key={tag}>
                {tag}
              </span>
            ))}
          </div>
        </div>
        <a
          className="button-link"
          href={links.musicDiggingAppStore}
          target="_blank"
          rel="noreferrer"
        >
          App Store
          <ArrowUpRight size={16} strokeWidth={2.6} />
        </a>
      </article>
    </section>
  );
}
