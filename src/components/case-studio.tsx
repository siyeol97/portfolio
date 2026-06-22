"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { caseStudies } from "@/data/portfolio";
import { CaseCard } from "./case-card";
import { CaseDetailPanel } from "./case-detail-panel";

export function CaseStudio() {
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeCase =
    caseStudies.find((caseStudy) => caseStudy.id === activeId) ?? caseStudies[0];

  return (
    <section className="section indexed-section" id="cases">
      <div className="section-index" aria-hidden="true">
        03
      </div>
      <div className="section__header">
        <div>
          <p className="eyebrow">Case Index Placeholder</p>
          <h2>Problem, 판단, 구현, 결과, 검증 흐름을 보여주는 제목 Placeholder입니다.</h2>
        </div>
        <p>
          대표 사례를 어떤 기준으로 고르고 어떤 면접 질문에 대응하게 만들지
          설명하는 문구 Placeholder입니다.
        </p>
      </div>
      <div className="case-index-layout">
        <div
          className="case-index-list"
          role="group"
          aria-label="대표 사례 선택"
        >
          {caseStudies.map((caseStudy) => (
            <CaseCard
              key={caseStudy.id}
              caseStudy={caseStudy}
              active={caseStudy.id === activeId}
              onSelect={() => setActiveId(caseStudy.id)}
            />
          ))}
        </div>
        <div className="case-index-stage">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCase.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { duration: 0.24, ease: "easeOut" }
              }
            >
              <CaseDetailPanel caseStudy={activeCase} />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
