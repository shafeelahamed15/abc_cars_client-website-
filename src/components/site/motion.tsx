"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  animate,
  type Variants,
} from "motion/react";

// ===== Easing / timing tokens (from the design spec) =====
const EASE = [0.25, 0.46, 0.45, 0.94] as const;
const ENTRANCE_DURATION = 0.7;
const STAGGER = 0.09;

// ---- Reveal: blur-slide-up entrance on viewport entry ----
export function Reveal({
  children,
  className,
  delay = 0,
  as = "div",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "span" | "li";
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];

  const hidden = reduce
    ? { opacity: 0 }
    : { opacity: 0, filter: "blur(12px)", y: 28 };
  const shown = reduce
    ? { opacity: 1 }
    : { opacity: 1, filter: "blur(0px)", y: 0 };

  return (
    <MotionTag
      className={className}
      initial={hidden}
      whileInView={shown}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: ENTRANCE_DURATION, ease: EASE, delay }}
    >
      {children}
    </MotionTag>
  );
}

// ---- Stagger container + item for grids/lists ----
export function Stagger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={{ show: { transition: { staggerChildren: STAGGER } } }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const variants: Variants = reduce
    ? { hidden: { opacity: 0 }, show: { opacity: 1 } }
    : {
        hidden: { opacity: 0, filter: "blur(12px)", y: 28 },
        show: {
          opacity: 1,
          filter: "blur(0px)",
          y: 0,
          transition: { duration: ENTRANCE_DURATION, ease: EASE },
        },
      };
  return (
    <motion.div className={className} variants={variants}>
      {children}
    </motion.div>
  );
}

// ---- Word-by-word animated headline ----
export type HeadingWord = { text: string; className?: string };

export function AnimatedHeading({
  words,
  className,
}: {
  words: HeadingWord[];
  className?: string;
}) {
  const reduce = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  // SSR / pre-mount / reduced-motion: render plain (visible) text so the
  // server HTML matches the first client render (avoids hydration mismatch).
  if (!mounted || reduce) {
    return (
      <h1 className={className}>
        {words.map((w, i) => (
          <span key={i} className={w.className}>
            {w.text}
            {i < words.length - 1 ? " " : ""}
          </span>
        ))}
      </h1>
    );
  }

  return (
    <h1
      className={className}
      style={{ display: "flex", flexWrap: "wrap", rowGap: "0.1em" }}
    >
      {words.map((w, i) => (
        <motion.span
          key={i}
          className={w.className}
          style={{ display: "inline-block", marginRight: "0.28em" }}
          initial={{ filter: "blur(10px)", opacity: 0, y: 40 }}
          animate={{
            filter: ["blur(10px)", "blur(4px)", "blur(0px)"],
            opacity: [0, 0.5, 1],
            y: [40, -4, 0],
          }}
          transition={{
            duration: ENTRANCE_DURATION,
            times: [0, 0.5, 1],
            delay: (i * 100) / 1000,
            ease: EASE,
          }}
        >
          {w.text}
        </motion.span>
      ))}
    </h1>
  );
}

// ---- Spring hover wrapper for cards ----
export function HoverCard({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      whileHover={reduce ? undefined : { y: -7, scale: 1.018 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
    >
      {children}
    </motion.div>
  );
}

// ---- Number counter (0 -> value on viewport entry) ----
export function Counter({
  value,
  suffix = "",
  className,
}: {
  value: number;
  suffix?: string;
  className?: string;
}) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(value);
      return;
    }
    const controls = animate(mv, value, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, value, reduce, mv]);

  return (
    <span ref={ref} className={className}>
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}
