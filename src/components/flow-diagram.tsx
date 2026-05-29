import type { FlowStep } from "@/data/portfolio";

type FlowDiagramProps = {
  steps: FlowStep[];
};

export function FlowDiagram({ steps }: FlowDiagramProps) {
  return (
    <aside className="flow" aria-label="문제 해결 흐름">
      <h4>흐름</h4>
      <div className="flow__steps">
        {steps.map((step, index) => (
          <div className="flow__step" key={`${step.label}-${index}`}>
            <span className="flow__index">{index + 1}</span>
            <div>
              <p className="flow__label">{step.label}</p>
              <p className="flow__detail">{step.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </aside>
  );
}
