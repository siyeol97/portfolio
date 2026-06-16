import { cn } from "@/lib/cn";
import type { CaseStudy } from "@/data/portfolio";

type CaseCardProps = {
  caseStudy: CaseStudy;
  active: boolean;
  onSelect: () => void;
};

export function CaseCard({ caseStudy, active, onSelect }: CaseCardProps) {
  return (
    <button
      className={cn("case-index-button", active && "case-index-button--active")}
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-controls="case-detail-panel"
    >
      <span aria-hidden="true">{caseStudy.index}</span>
      <strong>{caseStudy.title}</strong>
      <em>{caseStudy.tossSignal}</em>
    </button>
  );
}
