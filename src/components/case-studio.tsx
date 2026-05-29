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
    <section className="section" id="cases">
      <div className="section__header">
        <div>
          <p className="eyebrow">Case Studio</p>
          <h2>대표 사례를 한 페이지 안에서 깊게 확인할 수 있게 했습니다.</h2>
        </div>
        <p>
          클릭 시 페이지 이동 없이 문제, 판단, 구현, 결과, 공개 가능 범위를
          펼쳐 봅니다.
        </p>
      </div>

      <div className="case-grid">
        {caseStudies.map((caseStudy, index) => (
          <CaseCard
            key={caseStudy.id}
            caseStudy={caseStudy}
            index={index}
            active={caseStudy.id === activeId}
            onSelect={() => setActiveId(caseStudy.id)}
          />
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeCase.id}
          initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          <CaseDetailPanel caseStudy={activeCase} />
        </motion.div>
      </AnimatePresence>
    </section>
  );
}
