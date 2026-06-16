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
        <p>LEE SI YEOL</p>
        <p>FRONTEND DEVELOPER</p>
        <p>2025-2026</p>
      </motion.div>

      <motion.div
        className="cover__statement"
        initial={fadeUpInitial}
        animate={{ opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion ? { duration: 0 } : { duration: 0.46, delay: 0.14 }
        }
      >
        <p className="eyebrow">SITI · WebView · Internal Product</p>
        <h2>
          Frontend developer who built SITI across user web, mobile WebView,
          and internal operations.
        </h2>
        <p>
          사용자 제품, 앱 셸, 운영 도구를 하나의 프론트엔드 시스템으로 설계하고
          운영했습니다.
        </p>
      </motion.div>

      <div className="cover__label">PRODUCT SYSTEMS</div>
    </section>
  );
}
