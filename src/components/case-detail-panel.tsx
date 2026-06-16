import type { CaseStudy } from "@/data/portfolio";
import { FlowDiagram } from "./flow-diagram";

type CaseDetailPanelProps = {
  caseStudy: CaseStudy;
};

export function CaseDetailPanel({ caseStudy }: CaseDetailPanelProps) {
  return (
    <article
      className="case-panel"
      id="case-detail-panel"
      role="region"
      aria-labelledby={`case-detail-title-${caseStudy.id}`}
    >
      <div className="case-panel__hero">
        <span aria-hidden="true">{caseStudy.index}</span>
        <div>
          <p className="case-panel__kicker">{caseStudy.tossSignal}</p>
          <h3 id={`case-detail-title-${caseStudy.id}`}>{caseStudy.title}</h3>
          <p className="case-panel__subtitle">{caseStudy.subtitle}</p>
        </div>
      </div>

      <div className="case-panel__grid">
        <div className="case-note">
          <strong>Problem</strong>
          <p>{caseStudy.problem}</p>
        </div>
        <div className="case-note">
          <strong>Why it mattered</strong>
          <p>{caseStudy.why}</p>
        </div>
        <div className="case-note case-note--wide">
          <strong>Judgment</strong>
          <p>{caseStudy.judgment}</p>
        </div>
      </div>

      <div className="case-panel__columns">
        <section className="case-panel__section">
          <h4>Implementation</h4>
          <ol className="number-list">
            {caseStudy.implementation.map((item, index) => (
              <li key={item}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item}
              </li>
            ))}
          </ol>
        </section>
        <section className="case-panel__section">
          <h4>Result</h4>
          <ul className="result-list">
            {caseStudy.result.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <div className="case-panel__footer">
        <p>{caseStudy.publicBoundary}</p>
        <div className="tag-list">
          {caseStudy.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      <FlowDiagram steps={caseStudy.flow} />
    </article>
  );
}
