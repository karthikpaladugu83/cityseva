// Adapted from Magic UI via 21st.dev, dillionverma/blur-fade (MIT)
"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
export function BlurFade({
  children,
  className,
  variant = undefined,
  duration = 0.78,
  delay = 0,
  yOffset = 24,
  inView = true,

  blur = "6px",
}) {
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const inViewResult = useInView(ref, { once: true, margin: "-48px" });
  const isInView = reduced || !inView || inViewResult;
  const defaultVariants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: `blur(0px)` },
  };
  const combinedVariants = variant || defaultVariants;
  return (
    <motion.div
      ref={ref}
      data-revealed={isInView ? "" : undefined}
      initial={reduced ? false : "hidden"}
      animate={isInView ? "visible" : "hidden"}

      variants={combinedVariants}
      transition={{
        delay: 0.04 + delay,
        duration,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
