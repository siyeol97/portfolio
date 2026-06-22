"use client";

import { caseStudies } from "@/data/portfolio";
import CaseExplorer from "./case-explorer";
import SectionShell from "./section-shell";

export default function CaseStudio() {
  return (
    <SectionShell
      id="cases"
      index="04"
      eyebrow="Case Explorer Placeholder"
      title="Problem, 판단, 구현, 결과, 검증 흐름을 비교하는 영역 Placeholder입니다."
      description="대표 사례를 같은 구조로 비교해 실제 문제 해결 방식을 보여주는 문구 Placeholder입니다."
    >
      <CaseExplorer caseStudies={caseStudies} />
    </SectionShell>
  );
}
