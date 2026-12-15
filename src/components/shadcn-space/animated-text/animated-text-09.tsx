"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

const DEFAULT_GLYPHS = "∑∫π√Δθλ∞∂≈";

export interface TextDecoderProps {
  text?: string;
  glyphs?: string;
  className?: string;
  inkColor?: string;
  accentColor?: string;
  scrambleColor?: string;
  speed?: number;
  once?: boolean;
}

export function TextDecoder({
  text = "EQUATION",
  glyphs = DEFAULT_GLYPHS,
  className,
  inkColor,
  accentColor,
  scrambleColor,
  speed = 1.25,
  once = true,
}: TextDecoderProps) {
  const reducedMotion = useReducedMotion();
  const rootRef = useRef<HTMLSpanElement>(null);
  const [output, setOutput] = useState(text);
  const [settled, setSettled] = useState(true);
  const [triggered, setTriggered] = useState(false);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || reducedMotion) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [reducedMotion]);

  useEffect(() => {
    const chars = Array.from(text);
    if (!triggered || reducedMotion || chars.length === 0) return;

    const decodeMs = Math.max(520, chars.length * 42) / speed;
    const holdMs = 1800 / speed;
    const encryptMs = 360 / speed;
    const total = once ? decodeMs : decodeMs + holdMs + encryptMs;
    const tick = 45;

    let elapsed = 0;
    const glyph = () => glyphs[Math.floor(Math.random() * glyphs.length)] ?? "∑";

    const id = window.setInterval(() => {
      elapsed += tick;

      if (once && elapsed >= decodeMs) {
        setOutput(text);
        setSettled(true);
        window.clearInterval(id);
        return;
      }

      const cycle = once ? elapsed : elapsed % total;
      let frame = "";
      let isSettled = false;

      if (cycle < decodeMs) {
        const progress = cycle / decodeMs;
        for (let i = 0; i < chars.length; i++) {
          frame +=
            chars[i] === " "
              ? " "
              : i / chars.length < progress
                ? chars[i]
                : glyph();
        }
      } else if (cycle < decodeMs + holdMs) {
        isSettled = true;
        frame = text;
      } else {
        const progress = (cycle - decodeMs - holdMs) / encryptMs;
        for (let i = 0; i < chars.length; i++) {
          frame +=
            chars[i] === " "
              ? " "
              : i / chars.length >= progress
                ? chars[i]
                : glyph();
        }
      }

      setOutput(frame);
      setSettled(isSettled);
    }, tick);

    return () => window.clearInterval(id);
  }, [triggered, text, glyphs, speed, once, reducedMotion]);

  const scramble = scrambleColor ?? "var(--accent-strong)";
  const accent = accentColor ?? "var(--accent-strong)";
  const ink = inkColor ?? "currentColor";

  const style: CSSProperties = {
    color: settled ? ink : scramble,
    textShadow: settled
      ? "none"
      : `0 0 0.35em color-mix(in oklch, ${accent} 32%, transparent)`,
  };

  return (
    <span
      ref={rootRef}
      role="text"
      aria-label={text}
      data-settled={settled}
      className={cn(
        "inline-block font-medium transition-colors duration-200 ease-out motion-reduce:transition-none",
        className
      )}
      style={style}
    >
      {output}
    </span>
  );
}

const TextDecoderDemo = () => {
  return (
    <TextDecoder
      text="EQUATION"
      className="text-2xl sm:text-3xl"
      accentColor="var(--accent-strong)"
      scrambleColor="var(--accent-strong)"
    />
  );
};

export default TextDecoderDemo;
