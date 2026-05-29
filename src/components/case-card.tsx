import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { CaseStudy } from "@/data/portfolio";

type CaseCardProps = {
  caseStudy: CaseStudy;
  index: number;
  active: boolean;
  onSelect: () => void;
};

export function CaseCard({
  caseStudy,
  index,
  active,
  onSelect,
}: CaseCardProps) {
  return (
    <button
      className={cn("case-card", active && "case-card--active")}
      type="button"
      onClick={onSelect}
      aria-pressed={active}
      aria-controls="case-detail-panel"
    >
      <div>
        <span className="case-card__number">
          {String(index + 1).padStart(2, "0")}
        </span>
        <h3>{caseStudy.title}</h3>
        <p>{caseStudy.summary}</p>
      </div>
      <span className="case-card__footer">
        자세히 보기
        <ArrowRight size={16} strokeWidth={2.5} />
      </span>
    </button>
  );
}
