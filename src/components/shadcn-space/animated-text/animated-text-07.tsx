"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type TextMorphProps = {
  words?: string[];
  interval?: number;
  className?: string;
};

const defaultWords = ["Algebra", "Geometry", "Calculus"];

export function TextMorph({
  words = defaultWords,
  interval = 2800,
  className,
}: TextMorphProps) {
  const prefersReduced = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!words.length || prefersReduced) return;

    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, interval);

    return () => clearInterval(timer);
  }, [words, interval, prefersReduced]);

  if (!words.length) return null;
  const activeWord = words[index] ?? "";

  if (prefersReduced) {
    return <span className={cn("inline-block", className)}>{activeWord}</span>;
  }

  return (
    <span className="inline-block overflow-hidden align-baseline">
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={activeWord}
          className={cn("inline-block", className)}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
        >
          {activeWord}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

const TextMorphMotion = () => {
  return (
    <TextMorph
      words={["Algebra", "Geometry", "Calculus"]}
      className="text-xl sm:text-2xl text-accent"
    />
  );
};

export default TextMorphMotion;
