import { ShieldCheck } from "lucide-react";
import type { CaseStudy } from "@/data/portfolio";
import { FlowDiagram } from "./flow-diagram";

type CaseDetailPanelProps = {
  caseStudy: CaseStudy;
};

export function CaseDetailPanel({ caseStudy }: CaseDetailPanelProps) {
  return (
    <article className="case-panel" id="case-detail-panel">
      <div>
        <h3>{caseStudy.title}</h3>
        <p className="case-panel__subtitle">{caseStudy.subtitle}</p>

        <div className="case-panel__grid">
          <div className="case-note">
            <strong>문제</strong>
            <p>{caseStudy.problem}</p>
          </div>
          <div className="case-note">
            <strong>왜 중요했나</strong>
            <p>{caseStudy.why}</p>
          </div>
          <div className="case-note">
            <strong>판단</strong>
            <p>{caseStudy.judgment}</p>
          </div>
          <div className="case-note">
            <strong>공개 경계</strong>
            <p>{caseStudy.publicBoundary}</p>
          </div>
        </div>

        <div className="case-panel__section">
          <h4>구현</h4>
          <ul className="bullet-list">
            {caseStudy.implementation.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="case-panel__section">
          <h4>결과</h4>
          <ul className="bullet-list">
            {caseStudy.result.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="tag-list">
          <span className="tag">
            <ShieldCheck size={13} strokeWidth={2.5} />
            Public-safe
          </span>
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
