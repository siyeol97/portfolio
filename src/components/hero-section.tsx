"use client";

import { motion, useReducedMotion } from "motion/react";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  const fadeUpInitial = shouldReduceMotion ? false : { opacity: 0, y: 18 };
  const fadeSideInitial = shouldReduceMotion ? false : { opacity: 0, x: 18 };
  const baseTransition = shouldReduceMotion ? { duration: 0 } : { duration: 0.46 };

  return (
    <section className="cover" id="top">
      <motion.div
        className="cover__title"
        initial={fadeUpInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={baseTransition}
      >
        <span aria-hidden="true">00</span>
        <h1>portfolio.</h1>
      </motion.div>

      <motion.div
        className="cover__identity"
        initial={fadeSideInitial}
        animate={{ opacity: 1, x: 0 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.46, delay: 0.08 }
        }
      >
        <p>NAME PLACEHOLDER</p>
        <p>ROLE PLACEHOLDER</p>
        <p>YEAR RANGE</p>
      </motion.div>

      <motion.div
        className="cover__statement"
        initial={fadeUpInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.46, delay: 0.14 }
        }
      >
        <p className="eyebrow">MAIN PRODUCT · WEBVIEW · INTERNAL PRODUCT</p>
        <h2>
          대표 프로젝트의 문제 해결 관점과 프론트엔드 역할을 압축해 보여주는
          헤드라인 Placeholder입니다.
        </h2>
        <p>
          제품 범위, 본인 역할, 검증 방식, 지원 포지션과의 연결점을 2~3줄로
          정리할 소개 문구 Placeholder입니다.
        </p>
      </motion.div>

      <div className="cover__label">PORTFOLIO PLACEHOLDER</div>
    </section>
  );
}
