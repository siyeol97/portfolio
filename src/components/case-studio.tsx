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
          <p className="eyebrow">SITI Case Index</p>
          <h2>문제, 판단, 구현, 결과가 면접 질문으로 바로 이어지게 구성합니다.</h2>
        </div>
        <p>
          케이스는 토스 공고의 고객 보이스, WebView, Internal Product, 개발환경
          개선 요구사항에 맞춰 정렬했습니다.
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
