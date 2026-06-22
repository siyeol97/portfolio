"use client";

import { styled } from "@mui/material/styles";
import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

interface Props {
  children: ReactNode;
  delay?: number;
}

export default function RevealBox({ children, delay = 0 }: Props) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <MotionContainer
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={
        shouldReduceMotion
          ? { duration: 0 }
          : { duration: 0.46, delay, ease: "easeOut" }
      }
    >
      {children}
    </MotionContainer>
  );
}

const MotionContainer = styled(motion.div)({
  minWidth: 0,
});
