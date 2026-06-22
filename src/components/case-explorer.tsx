"use client";

import { Box } from "@mui/material";
import { styled } from "@mui/material/styles";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import type { CaseStudy } from "@/data/portfolio";
import CaseCard from "./case-card";
import CaseDetailPanel from "./case-detail-panel";

interface Props {
  caseStudies: CaseStudy[];
}

export default function CaseExplorer({ caseStudies }: Props) {
  const [activeId, setActiveId] = useState(caseStudies[0].id);
  const shouldReduceMotion = useReducedMotion();
  const activeCase =
    caseStudies.find((caseStudy) => caseStudy.id === activeId) ?? caseStudies[0];

  return (
    <ContainerBox>
      <ListBox role="tablist" aria-label="대표 사례 선택">
        {caseStudies.map((caseStudy) => (
          <CaseCard
            key={caseStudy.id}
            caseStudy={caseStudy}
            active={caseStudy.id === activeId}
            onSelect={() => setActiveId(caseStudy.id)}
          />
        ))}
      </ListBox>
      <StageBox>
        <AnimatePresence mode="wait">
          <MotionPanelBox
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
          </MotionPanelBox>
        </AnimatePresence>
      </StageBox>
    </ContainerBox>
  );
}

const ContainerBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gridTemplateColumns: "320px minmax(0, 1fr)",
  gap: theme.spacing(4),
  minWidth: 0,
  alignItems: "start",
  [theme.breakpoints.down("md")]: {
    gridTemplateColumns: "1fr",
  },
}));

const ListBox = styled(Box)(({ theme }) => ({
  display: "grid",
  gap: theme.spacing(2),
  minWidth: 0,
  [theme.breakpoints.down("md")]: {
    display: "flex",
    overflowX: "auto",
    paddingBottom: theme.spacing(1),
    scrollSnapType: "x proximity",
  },
}));

const StageBox = styled(Box)({
  minWidth: 0,
});

const MotionPanelBox = styled(motion.div)({
  minWidth: 0,
});
