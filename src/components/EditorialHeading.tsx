"use client";

import { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const EASE_OUT_EXPO: [number, number, number, number] = [0.16, 1, 0.3, 1];

export interface EditorialLine {
  text: string;
  accent?: boolean;
  muted?: boolean;
}

interface EditorialHeadingProps {
  as?: "h1" | "h2" | "h3";
  id?: string;
  lines: EditorialLine[];
  className?: string;
  immediate?: boolean;
  underlineLast?: boolean;
}

export function EditorialHeading({
  as = "h2",
  id,
  lines,
  className = "",
  immediate = false,
  underlineLast = false,
}: EditorialHeadingProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(headingRef, { once: true, amount: 0.05 });
  const prefersReduced = useReducedMotion();
  const visible = immediate || inView || Boolean(prefersReduced);
  const Tag = as;

  return (
    <Tag ref={headingRef} id={id} className={className}>
      {lines.map((line, idx) => {
        const isLast = idx === lines.length - 1;
        const toneClass = line.accent
          ? "text-accent"
          : line.muted
            ? "text-muted"
            : "";

        return (
          <motion.span
            key={`${idx}-${line.text}`}
            className={`relative block ${toneClass}`}
            initial={prefersReduced ? false : { y: 10 }}
            animate={visible ? { y: 0 } : undefined}
            transition={{
              duration: 0.55,
              delay: idx * 0.07,
              ease: EASE_OUT_EXPO,
            }}
          >
            <span className="relative inline-block">
              {line.text}
              {underlineLast && isLast && (
                <motion.span
                  aria-hidden="true"
                  className="mt-1.5 block h-[2px] w-full bg-accent/65"
                  initial={prefersReduced ? false : { scaleX: 0 }}
                  animate={visible ? { scaleX: 1 } : undefined}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.07 + 0.16,
                    ease: EASE_OUT_EXPO,
                  }}
                  style={{ transformOrigin: "left center" }}
                />
              )}
            </span>
          </motion.span>
        );
      })}
    </Tag>
  );
}
